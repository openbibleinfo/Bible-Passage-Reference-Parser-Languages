import { readFile } from "fs/promises";
import YAML from "yaml";

type UnknownRecord = Record<string, unknown>;

// Keys an overrides file may contain. Anything else is rejected so a typo can't silently do nothing.
const ALLOWED_KEYS = new Set(["remove_books", "books", "variables", "options", "tests"]);

function isRecord(value: unknown): value is UnknownRecord {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

// A book entry's `osis` is usually a plain string but can be a list or a structured value; only identical values match.
function osisKey(osis: unknown): string {
	return typeof osis === "string" ? osis : JSON.stringify(osis);
}

// Apply hand-maintained changes to one language's parsed data, in place. `source` only labels error messages.
export function applyLanguageOverrides(data: UnknownRecord, overrides: unknown, source = "overrides"): void {
	if (overrides === null || overrides === undefined) return;
	if (!isRecord(overrides)) {
		throw new Error(`${source}: expected a mapping at the top level`);
	}
	for (const key of Object.keys(overrides)) {
		if (!ALLOWED_KEYS.has(key)) {
			throw new Error(`${source}: unknown key "${key}" (allowed: ${[...ALLOWED_KEYS].join(", ")})`);
		}
	}
	for (const key of ["remove_books", "books", "tests"]) {
		if (overrides[key] !== undefined && !Array.isArray(overrides[key])) {
			throw new Error(`${source}: "${key}" must be a list`);
		}
	}
	for (const key of ["variables", "options"]) {
		if (overrides[key] !== undefined && !isRecord(overrides[key])) {
			throw new Error(`${source}: "${key}" must be a mapping`);
		}
	}

	// Removals run first so that an override can replace a book's entries outright.
	if (Array.isArray(overrides.remove_books)) {
		const remove = new Set(overrides.remove_books.map(osisKey));
		const books = Array.isArray(data.books) ? data.books : [];
		const found = new Set<string>();
		data.books = books.filter((book) => {
			if (!isRecord(book)) return true;
			const key = osisKey(book.osis);
			if (!remove.has(key)) return true;
			found.add(key);
			return false;
		});
		for (const key of remove) {
			if (!found.has(key)) {
				throw new Error(`${source}: remove_books lists "${key}", which has no entry to remove`);
			}
		}
	}
	if (Array.isArray(overrides.books)) {
		data.books = [...(Array.isArray(data.books) ? data.books : []), ...overrides.books];
	}
	if (Array.isArray(overrides.tests)) {
		data.tests = [...(Array.isArray(data.tests) ? data.tests : []), ...overrides.tests];
	}
	if (isRecord(overrides.variables)) {
		data.variables = { ...(isRecord(data.variables) ? data.variables : {}), ...overrides.variables };
	}
	if (isRecord(overrides.options)) {
		data.options = { ...(isRecord(data.options) ? data.options : {}), ...overrides.options };
	}
}

// Read `<langDir>/overrides/<fileBase>.yaml`, if there is one, and apply it to `data` in place.
export async function applyLanguageOverridesFile(data: UnknownRecord, langDir: string, fileBase: string): Promise<void> {
	const overridesPath = `${langDir}/overrides/${fileBase}.yaml`;
	let content: string;
	try {
		content = await readFile(overridesPath, "utf8");
	} catch {
		// Most languages have no overrides.
		return;
	}
	applyLanguageOverrides(data, YAML.parse(content), overridesPath);
}
