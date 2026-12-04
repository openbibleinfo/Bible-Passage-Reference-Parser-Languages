import { buildRecursive } from "./regexps";

type ProcessedBook = {
	osis: string | string[];
	texts: TextSpec[];
	hasBefore: boolean;
	sourceId?: number;
};

type TextSpec = {
	text: string;
	normalize?: "none";
};

type BookRegexpObject = {
	osis: string[];
	testament: string;
	testament_books?: Record<string, string>;
	regexp: RegExp;
};

const testamentMap = makeValidOsises();

type ExpandCharacters = Record<string, string[]>;
type ExpandCharacterEntry = {
	character?: unknown;
	expand?: unknown;
};

function normalizeExpandCharacters(options: Record<string, unknown> | undefined): ExpandCharacters {
	const out: ExpandCharacters = {};
	if (!options) return out;

	const entries = Array.isArray(options.expand_characters)
		? (options.expand_characters as ExpandCharacterEntry[])
		: [];
	for (const entry of entries) {
		if (!entry || typeof entry !== "object") continue;
		const key = String(entry.character ?? "");
		const values = Array.isArray(entry.expand) ? entry.expand.map((v) => String(v)) : [];
		if (!key || values.length === 0) continue;
		const set = new Set<string>(values);
		set.add(key);
		out[key] = Array.from(set);
	}

	const alternateApostrophes = Array.isArray(options.alternate_straight_apostrophe_characters)
		? options.alternate_straight_apostrophe_characters.map((v) => String(v))
		: [];
	if (alternateApostrophes.length > 0) {
		const set = new Set<string>(out["'"] ?? ["'"]);
		for (const alt of alternateApostrophes) set.add(alt);
		out["'"] = Array.from(set);
	}

	return out;
}

export function buildBookRegexps(
	processedBooks: ProcessedBook[],
	options: Record<string, any> = {},
	normalize: "none" | "combining_characters" = "combining_characters",
	replaceSpacesWith: { regexp: string; replacement: string } | null = null,
	strictLiterals = false
): BookRegexpObject[] {
	const bookRegexps: BookRegexpObject[] = [];
	const expandCharacters = normalizeExpandCharacters(options);

	const orderedBooks = reorderNumberedBooks(processedBooks);
	const markSensitiveNames = normalize === "none" ? new Set<string>() : findMarkSensitiveNames(orderedBooks);
	const builtNames: string[][] = [];
	
	// A name like "Yohánɛs 1" (1 John) collides with "Yohánɛs 1:1" (John 1:1) when "Yohánɛs" alone is another book. Prefer the chapter-verse reading: such a name doesn't match when a verse separator and number follow it.
	const allNamesByOsis = new Map<string, string>();
	for (const book of orderedBooks) {
		const osisKey = Array.isArray(book.osis) ? book.osis.join(",") : book.osis;
		for (const spec of book.texts) {
			const key = spec.text.normalize("NFC").toLowerCase();
			if (!allNamesByOsis.has(key)) allNamesByOsis.set(key, osisKey);
		}
	}
	const extraCvSeparators = typeof options.extra_chapter_verse_separators === "string"
		? options.extra_chapter_verse_separators.replace(/[\\\]\[^-]/g, "\\$&")
		: "";
	const notChapterVerse = `(?![\\s*]*[:.${extraCvSeparators}][\\s*]*\\d)`;
	const isChapterLikeName = (text: string): boolean => {
		const match = /^(.*[^\s\d.])[\s.]*\d+$/u.exec(text);
		if (!match) return false;
		// The rest of the name can also be another name for this same book ("1 Yoane 1" next to "1 Yoane").
		return allNamesByOsis.has(match[1].normalize("NFC").toLowerCase());
	};
	const strictSpaces = replaceSpacesWith
		? {
			regexp: replaceSpacesWith.regexp,
			replacement: replaceSpacesWith.replacement.replace("\\s*", "\\s+")
		}
		: null;
	const expand = (names: string[]) => {
		if (Object.keys(expandCharacters).length === 0) return names;
		return expandCharacterVariants(names, expandCharacters);
	};
	const buildNamesPattern = (specs: TextSpec[]): { names: string[]; pattern: string } => {
		const normalNames: string[] = [];
		const noNormalizeNames: string[] = [];
		const markSensitive: string[] = [];
		for (const spec of specs) {
			if (spec.normalize === "none") {
				noNormalizeNames.push(spec.text);
			} else if (markSensitiveNames.has(spec.text)) {
				markSensitive.push(spec.text);
			} else {
				normalNames.push(spec.text);
			}
		}
		const expandedNormal = expand(normalNames);
		const expandedNoNormalize = expand(noNormalizeNames);
		const expandedMarkSensitive = expand(markSensitive);
		const names = [...expandedNormal, ...expandedNoNormalize, ...expandedMarkSensitive];
		if (names.length === 0) return { names, pattern: "" };
		// Build recursive regexp pattern, moving names that get shadowed by shorter
		// prefixes to the front as a separate alternation.
		let pattern = "";
		if (strictLiterals) {
			pattern = buildLiteralAlternation(names, replaceSpacesWith);
		} else {
			const parts: string[] = [];
			if (expandedNoNormalize.length > 0) {
				parts.push(buildBookPattern(expandedNoNormalize, options, "none", strictSpaces));
			}
			if (expandedNormal.length > 0) {
				parts.push(buildBookPattern(expandedNormal, options, normalize, replaceSpacesWith));
			}
			if (expandedMarkSensitive.length > 0) {
				// Keep the marks, but treat spaces the same way as in every other name.
				parts.push(buildBookPattern(expandedMarkSensitive, options, "none", replaceSpacesWith));
			}
			if (parts.length === 1) {
				pattern = parts[0];
			} else {
				pattern = `(?:${parts.join("|")})`;
			}
			const shadowed = findShadowedNames(names, pattern, options.after_book_allowed_characters?.regexp);
			if (shadowed.length > 0 && shadowed.length < names.length) {
				const literal = buildLiteralAlternation(shadowed, replaceSpacesWith);
				pattern = `(?:${literal}|${pattern})`;
			}
		}
		return { names, pattern };
	};

	for (const book of orderedBooks) {
		const chapterLikeSpecs = book.texts.filter((spec) => isChapterLikeName(spec.text));
		const regular = buildNamesPattern(chapterLikeSpecs.length > 0 ? book.texts.filter((spec) => !chapterLikeSpecs.includes(spec)) : book.texts);
		const chapterLike = buildNamesPattern(chapterLikeSpecs);
		const namesArray = [...chapterLike.names, ...regular.names];

		if (namesArray.length === 0) {
			const osisDisplay = Array.isArray(book.osis) ? book.osis.join(', ') : book.osis;
			console.warn(`Skipping book ${osisDisplay}: no texts found`);
			continue;
		}

		let patternString = regular.pattern;
		if (chapterLike.pattern) {
			const guarded = `${chapterLike.pattern}${notChapterVerse}`;
			patternString = regular.pattern ? `(?:${guarded}|${regular.pattern})` : `(?:${guarded})`;
		}
		
		// Determine testament(s) and create testament_books if needed
		const osisArray = Array.isArray(book.osis) ? book.osis : [book.osis];
		const testaments = new Set<string>();
		const testamentBooks: Record<string, string> = {};
		
		for (const osis of osisArray) {
			const testament = testamentMap[osis] || "o"; // Default to Old Testament if unknown
			testaments.add(testament);
			testamentBooks[osis] = testament;
		}
		
		// Create testament string by sorting and joining unique testaments
		const testamentString = Array.from(testaments).sort().join("");
		
		// Create regexp with appropriate flags and anchoring based on options
		const beforeChars = options.before_book_allowed_characters.regexp;
		const afterChars = options.after_book_allowed_characters.regexp;
		const beforeEveryBook = options.before_every_book.regexp;
		const afterEveryBook = options.after_every_book.regexp;
		const isNumberedOsis = osisArray.some((osis) => /^\d/.test(osis));
		// A name that starts with a number needs the stricter prefix whatever its book: otherwise the verse in "1:1 Ezra" can be read as the number in "1 Ezra" (a name some languages give plain Ezra), as can the "1" before a one-letter abbreviation such as "1 M".
		const hasNumberLedName = namesArray.some((name) => /^\p{N}/u.test(name));
		const preBookPattern = buildPreBookPattern(beforeChars, isNumberedOsis || hasNumberLedName);
		
		// Anything `before_every_book` / `after_every_book` consume (Chinese title marks) goes inside the capturing group: the parser works out where a reference starts and ends from the captured text, so characters matched outside it would shorten the reported position.
		const regexPattern = `${preBookPattern}(${beforeEveryBook}${patternString}${afterEveryBook})(?:(?=${afterChars})|$)`;
		const regexp = new RegExp(regexPattern, "giu");
		
		const regexpObject: BookRegexpObject = {
			osis: osisArray,
			testament: testamentString,
			regexp
		};
		
		// Only add testament_books if there are multiple testaments
		if (testaments.size > 1) {
			regexpObject.testament_books = testamentBooks;
		}
		
		bookRegexps.push(regexpObject);
		builtNames.push(namesArray);
	}
	
	// Cross-language builds set their own precedence between languages, so leave their order alone.
	return strictLiterals ? bookRegexps : repairBookOrder(bookRegexps, builtNames);
}

// Different books sometimes have names that differ only in their combining marks (Bengali যিহো / যিহি, or Köl / Kol). Making the marks optional would let the earlier book match the later book's name, so these names keep their marks.
function findMarkSensitiveNames(books: ProcessedBook[]): Set<string> {
	const stripMarks = (text: string): string => text.normalize("NFD").replace(/\p{M}+/gu, "").toLowerCase();
	const byStripped = new Map<string, Array<{ osisKey: string; text: string }>>();
	for (const book of books) {
		const osisKey = Array.isArray(book.osis) ? book.osis.join(",") : book.osis;
		for (const spec of book.texts) {
			const stripped = stripMarks(spec.text);
			const existing = byStripped.get(stripped);
			if (existing) {
				existing.push({ osisKey, text: spec.text });
			} else {
				byStripped.set(stripped, [{ osisKey, text: spec.text }]);
			}
		}
	}
	const out = new Set<string>();
	for (const entries of byStripped.values()) {
		if (new Set(entries.map((entry) => entry.osisKey)).size < 2) continue;
		// Identical names in different books are a data ambiguity that keeping marks can't resolve.
		if (new Set(entries.map((entry) => entry.text.normalize("NFC").toLowerCase())).size < 2) continue;
		for (const entry of entries) out.add(entry.text);
	}
	return out;
}

// The parser tries book regexps in order, so a book can "steal" part or all of a name that belongs to a later book ("John" matching inside "1 John"). Check every name against the built regexps the way the parser applies them; where an earlier book steals a name, move the rightful book in front of it, as long as doing so leaves fewer stolen names overall. Languages with no stolen names keep their order.
function repairBookOrder(bookRegexps: BookRegexpObject[], builtNames: string[][]): BookRegexpObject[] {
	type Entry = { book: BookRegexpObject; names: string[]; osisKey: string };
	type Stolen = { rightful: number; thief: number };
	let order: Entry[] = bookRegexps.map((book, index) => ({ book, names: builtNames[index], osisKey: book.osis.join(",") }));

	const matchLength = (entry: Entry, sample: string, nameLength: number): "full" | "partial" | null => {
		entry.book.regexp.lastIndex = 0;
		const match = entry.book.regexp.exec(sample);
		entry.book.regexp.lastIndex = 0;
		if (!match) return null;
		return match.index === 0 && match[0].length === nameLength ? "full" : "partial";
	};
	const findStolen = (entries: Entry[]): Stolen[] => {
		const stolen: Stolen[] = [];
		for (const [index, entry] of entries.entries()) {
			for (const name of entry.names) {
				const sample = `${name} 1:1`;
				for (let i = 0; i < entries.length; i++) {
					const result = matchLength(entries[i], sample, name.length);
					if (result == null) continue;
					// The first book to match wins. It's only a problem if it isn't a full match by a book with the right OSIS.
					if (result === "full" && entries[i].osisKey === entry.osisKey) break;
					if (i < index) {
						stolen.push({ rightful: index, thief: i });
					} else {
						// The first match comes from this entry (partially) or a later one; an even later full match by the same OSIS could still be moved up.
						const rightful = entries.findIndex((candidate, j) => j > i && candidate.osisKey === entry.osisKey && matchLength(candidate, sample, name.length) === "full");
						if (rightful > i) stolen.push({ rightful, thief: i });
						else stolen.push({ rightful: -1, thief: i });
					}
					break;
				}
			}
		}
		return stolen;
	};

	const initial = order;
	let stolen = findStolen(order);
	const initialCount = stolen.length;
	// A move that fixes one name can expose another (moving "Esther" up can make it steal from "Greek Esther"), so also accept moves that don't make things worse, and keep going. Remembering every order tried prevents cycles; the cap bounds build time.
	const signature = (entries: Entry[]): string => entries.map((entry) => initial.indexOf(entry)).join(",");
	const seen = new Set<string>([signature(order)]);
	let sidewaysInARow = 0;
	for (let pass = 0; stolen.length > 0 && pass < 200 && sidewaysInARow < 12; pass++) {
		let best: { order: Entry[]; stolen: Stolen[] } | null = null;
		const pairs = new Set<string>();
		for (const { rightful, thief } of stolen) {
			if (rightful < 0 || rightful <= thief) continue;
			const pair = `${rightful}:${thief}`;
			if (pairs.has(pair)) continue;
			pairs.add(pair);
			// Either move the rightful book up to just before the thief, or move the thief down to just after the rightful book; which one is safe depends on what else each of them overlaps with.
			const moveUp = order.slice();
			moveUp.splice(thief, 0, ...moveUp.splice(rightful, 1));
			const moveDown = order.slice();
			moveDown.splice(rightful, 0, ...moveDown.splice(thief, 1));
			for (const candidate of [moveUp, moveDown]) {
				const candidateSignature = signature(candidate);
				if (seen.has(candidateSignature)) continue;
				const candidateStolen = findStolen(candidate);
				if (candidateStolen.length > stolen.length) {
					seen.add(candidateSignature);
					continue;
				}
				if (!best || candidateStolen.length < best.stolen.length) {
					best = { order: candidate, stolen: candidateStolen };
				}
			}
		}
		if (!best) break;
		sidewaysInARow = best.stolen.length < stolen.length ? 0 : sidewaysInARow + 1;
		seen.add(signature(best.order));
		order = best.order;
		stolen = best.stolen;
	}
	// Sideways moves are only worth keeping if they led somewhere.
	if (stolen.length >= initialCount) return bookRegexps;
	return order.map((entry) => entry.book);
}

function expandCharacterVariants(names: string[], expandCharacters: ExpandCharacters): string[] {
	const out = new Set<string>();
	const keys = Object.keys(expandCharacters);
	for (const name of names) {
		if (keys.length === 0) {
			out.add(name);
			continue;
		}
		let variants: string[] = [""];
		for (const ch of name) {
			const alternates = expandCharacters[ch];
			const next: string[] = [];
			if (alternates && alternates.length > 0) {
				for (const v of variants) {
					for (const alt of alternates) {
						next.push(v + alt);
					}
				}
			} else {
				for (const v of variants) next.push(v + ch);
			}
			variants = next;
		}
		for (const v of variants) out.add(v);
	}
	return [...out];
}

function buildLiteralAlternation(
	names: string[],
	replaceSpacesWith: { regexp: string; replacement: string } | null
): string {
	const escaped = names
		.slice()
		.sort((a, b) => b.length - a.length)
		.map((name) => escapeBookLiteral(name, replaceSpacesWith));
	return escaped.length === 1 ? escaped[0] : `(?:${escaped.join("|")})`;
}

function escapeBookLiteral(
	text: string,
	replaceSpacesWith: { regexp: string; replacement: string } | null
): string {
	const escapeRegex = (value: string): string => value.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
	let out = "";
	for (const ch of text) {
		if (ch === " " && replaceSpacesWith) {
			out += replaceSpacesWith.replacement;
		} else {
			out += escapeRegex(ch);
		}
	}
	return out;
}

function buildBookPattern(
	names: string[],
	options: Record<string, any>,
	normalize: "none" | "combining_characters",
	replaceSpacesWith: { regexp: string; replacement: string } | null
): string {
	const patternString = buildRecursive(names, 1, normalize, replaceSpacesWith);
	const bad = findShadowedNames(names, patternString, options.after_book_allowed_characters?.regexp);
	if (bad.length === 0 || bad.length === names.length) {
		return patternString;
	}
	const good = names.filter((name) => !bad.includes(name));
	return `(?:${buildLiteralAlternation(bad, replaceSpacesWith)}|${buildBookPattern(good, options, normalize, replaceSpacesWith)})`;
}

function findShadowedNames(
	names: string[],
	patternString: string,
	afterCharsPattern?: string
): string[] {
	if (!afterCharsPattern) return [];
	let afterChars: RegExp | null = null;
	try {
		afterChars = new RegExp(afterCharsPattern, "u");
	} catch {
		return [];
	}
	const bad = new Set<string>();
	const candidates = [" ", "-", "–", "—", ".", ":", ";", "/", "؟"];
	const suffixes = candidates.filter((ch) => afterChars!.test(ch));
	const testRegexp = new RegExp(`^(${patternString})(?:(?=${afterCharsPattern})|$)`, "iu");
	for (const name of names) {
		let matchedFull = false;
		const trySuffixes = suffixes.length > 0 ? suffixes : [" "];
		for (const suffix of trySuffixes) {
			const testStr = `${name}${suffix}`;
			const match = testRegexp.exec(testStr);
			if (match && match[1] === name) {
				matchedFull = true;
				break;
			}
		}
		if (!matchedFull) bad.add(name);
	}
	return [...bad];
}

function buildPreBookPattern(beforeChars: string, usePreNumberBook: boolean): string {
	if (!usePreNumberBook) return `(?:^|(?<=${beforeChars}))`;
	const needsLookbehind = /\p\{L\}/.test(beforeChars);
	const expanded = expandNegatedCharClass(beforeChars, needsLookbehind);
	const lookbehind = needsLookbehind ? `(?<!\\d:(?=\\d))` : "";
	return `(?:^|(?<=${expanded})${lookbehind})`;
}

function expandNegatedCharClass(base: string, useUnicodeNumbers: boolean): string {
	const match = base.match(/^\[\^([^\]]+)\]$/);
	if (!match) return base;
	const chars = match[1];
	if (useUnicodeNumbers && chars.includes("\\p{N}")) return base;
	if (!useUnicodeNumbers && chars.includes("0-9")) return base;
	const numberClass = useUnicodeNumbers ? "\\p{N}" : "0-9";
	return `[^${chars}${numberClass}]`;
}

function reorderNumberedBooks(books: ProcessedBook[]): ProcessedBook[] {
	const entries = books.map((book, index) => {
		const osisArray = Array.isArray(book.osis) ? book.osis : [book.osis];
		const baseKeys = osisArray.map((osis) => osis.replace(/^\d+/, ""));
		const textValues = book.texts.map((spec) => spec.text);
		const textSet = new Set(textValues);
		const maxTextLength = textValues.reduce((max, text) => Math.max(max, text.length), 0);
		return {
			book,
			index,
			osisArray,
			baseKeys,
			hasNumberedOsis: osisArray.some((osis) => /^\d/.test(osis)),
			texts: textValues,
			textSet,
			sourceId: book.sourceId,
			maxTextLength
		};
	});

	entries.sort((a, b) => {
		if (a.sourceId !== b.sourceId) {
			return a.index - b.index;
		}
		if (a.sourceId === b.sourceId && a.book.hasBefore !== b.book.hasBefore) {
			return a.book.hasBefore ? -1 : 1;
		}
		const sharesText = a.textSet && b.textSet && a.texts.some((text) => b.textSet.has(text));
		if (sharesText && a.maxTextLength !== b.maxTextLength) {
			return b.maxTextLength - a.maxTextLength;
		}
		const sharesBaseKey = a.baseKeys.some((key) => b.baseKeys.includes(key));
		const sameOsisList = a.osisArray.join("|") === b.osisArray.join("|");
		if (sameOsisList && a.book.hasBefore !== b.book.hasBefore) {
			return a.book.hasBefore ? -1 : 1;
		}
		if (sharesBaseKey && a.book.hasBefore !== b.book.hasBefore) {
			return a.book.hasBefore ? -1 : 1;
		}
		if (sharesText && a.hasNumberedOsis !== b.hasNumberedOsis) {
			return a.hasNumberedOsis ? -1 : 1;
		}
		if (a.hasNumberedOsis !== b.hasNumberedOsis) {
			const aBefore = a.hasNumberedOsis && a.baseKeys.some((key) => b.osisArray.includes(key));
			const bBefore = b.hasNumberedOsis && b.baseKeys.some((key) => a.osisArray.includes(key));
			if (aBefore || bBefore) return aBefore ? -1 : 1;
		}
		return a.index - b.index;
	});

	return entries.map((entry) => entry.book);
}

// Create testament map
function makeValidOsises(): Record<string, string> {
	const validOsises = [
		"Gen", "Exod", "Lev", "Num", "Deut", "Josh", "Judg", "Ruth", "1Sam", "2Sam", 
		"1Kgs", "2Kgs", "1Chr", "2Chr", "Ezra", "Neh", "Esth", "Job", "Ps", "Prov", 
		"Eccl", "Song", "Isa", "Jer", "Lam", "Ezek", "Dan", "Hos", "Joel", "Amos", 
		"Obad", "Jonah", "Mic", "Nah", "Hab", "Zeph", "Hag", "Zech", "Mal",
		"Matt", "Mark", "Luke", "John", "Acts", "Rom", "1Cor", "2Cor", "Gal", "Eph", 
		"Phil", "Col", "1Thess", "2Thess", "1Tim", "2Tim", "Titus", "Phlm", "Heb", "Jas", 
		"1Pet", "2Pet", "1John", "2John", "3John", "Jude", "Rev",
		"Tob", "Jdt", "GkEsth", "Wis", "Sir", "Bar", "PrAzar", "Sus", "Bel", "SgThree", 
		"EpJer", "1Macc", "2Macc", "3Macc", "4Macc", "1Esd", "2Esd", "PrMan", "AddEsth", "AddDan"
	];
	
	const out: Record<string, string> = {};
	let type = 'o';
	
	for (const osis of validOsises) {
		if (osis === 'Matt') type = 'n';
		if (osis === 'Tob') type = 'a';
		out[osis] = type;
	}
	
	return out;
}
