#!/usr/bin/env node

// src/build_spec.ts
import fs from "fs/promises";
import path from "path";
import YAML2 from "yaml";
import { fileURLToPath } from "url";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";

// src/lang_code_utils.ts
var RESERVED_THREE_LETTER_BASENAMES = /* @__PURE__ */ new Set(["con", "prn", "aux", "nul"]);
function langCodeToFileBase(langCode) {
  if (langCode.length !== 3) return langCode;
  return RESERVED_THREE_LETTER_BASENAMES.has(langCode) ? `${langCode}_` : langCode;
}
function fileBaseToLangCode(fileBase) {
  if (!fileBase.endsWith("_")) return fileBase;
  const base = fileBase.slice(0, -1);
  if (base.length !== 3) return fileBase;
  return RESERVED_THREE_LETTER_BASENAMES.has(base.toLowerCase()) ? base : fileBase;
}

// src/overrides.ts
import { readFile } from "fs/promises";
import YAML from "yaml";
var ALLOWED_KEYS = /* @__PURE__ */ new Set(["remove_books", "books", "variables", "options", "tests"]);
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function osisKey(osis) {
  return typeof osis === "string" ? osis : JSON.stringify(osis);
}
function applyLanguageOverrides(data, overrides, source = "overrides") {
  if (overrides === null || overrides === void 0) return;
  if (!isRecord(overrides)) {
    throw new Error(`${source}: expected a mapping at the top level`);
  }
  for (const key of Object.keys(overrides)) {
    if (!ALLOWED_KEYS.has(key)) {
      throw new Error(`${source}: unknown key "${key}" (allowed: ${[...ALLOWED_KEYS].join(", ")})`);
    }
  }
  for (const key of ["remove_books", "books", "tests"]) {
    if (overrides[key] !== void 0 && !Array.isArray(overrides[key])) {
      throw new Error(`${source}: "${key}" must be a list`);
    }
  }
  for (const key of ["variables", "options"]) {
    if (overrides[key] !== void 0 && !isRecord(overrides[key])) {
      throw new Error(`${source}: "${key}" must be a mapping`);
    }
  }
  if (Array.isArray(overrides.remove_books)) {
    const remove = new Set(overrides.remove_books.map(osisKey));
    const books = Array.isArray(data.books) ? data.books : [];
    const found = /* @__PURE__ */ new Set();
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
    data.books = [...Array.isArray(data.books) ? data.books : [], ...overrides.books];
  }
  if (Array.isArray(overrides.tests)) {
    data.tests = [...Array.isArray(data.tests) ? data.tests : [], ...overrides.tests];
  }
  if (isRecord(overrides.variables)) {
    data.variables = { ...isRecord(data.variables) ? data.variables : {}, ...overrides.variables };
  }
  if (isRecord(overrides.options)) {
    data.options = { ...isRecord(data.options) ? data.options : {}, ...overrides.options };
  }
}
async function applyLanguageOverridesFile(data, langDir, fileBase) {
  const overridesPath = `${langDir}/overrides/${fileBase}.yaml`;
  let content;
  try {
    content = await readFile(overridesPath, "utf8");
  } catch {
    return;
  }
  applyLanguageOverrides(data, YAML.parse(content), overridesPath);
}

// src/build_spec.ts
var BASE_PARSER_OPTIONS = {
  book_alone_strategy: "ignore",
  book_sequence_strategy: "ignore",
  osis_compaction_strategy: "bc",
  captive_end_digits_strategy: "delete",
  testaments: "ona"
};
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var repoRoot = path.resolve(__dirname, "..");
var namesDir = path.join(repoRoot, "book_names", "all");
var preferredDir = path.join(repoRoot, "book_names", "preferred");
var testDir = path.join(repoRoot, "test");
var translationsPath = path.join(repoRoot, "translation_systems", "default.yaml");
var dataDir = path.join(repoRoot, "data");
function isRecord2(value) {
  return Boolean(value) && typeof value === "object";
}
function isBookNameEntry(value) {
  if (!isRecord2(value)) return false;
  if (!("osis" in value) || !("texts" in value)) return false;
  const osis = value.osis;
  const texts = value.texts;
  const hasValidOsis = typeof osis === "string" || Array.isArray(osis);
  return hasValidOsis && Array.isArray(texts);
}
function addParserBoilerplate(lines) {
  lines.push("	let p = {}");
  lines.push("	beforeEach(() => {");
  lines.push("		p = new bcv_parser(lang);");
  lines.push(`		p.set_options(${JSON.stringify(BASE_PARSER_OPTIONS)});`);
  lines.push("	});");
}
function addExpectation(lines, sample, expected) {
  lines.push(`		expect(p.parse(${JSON.stringify(sample)}).osis()).toEqual(${JSON.stringify(expected)});`);
}
function addExpectationMethod(lines, sample, method, expectedLiteral) {
  lines.push(`		expect(p.parse(${JSON.stringify(sample)}).${method}()).toEqual(${expectedLiteral});`);
}
function addPositionSpec(lines, title, samples) {
  lines.push(`	it(${JSON.stringify(title)}, () => {`);
  lines.push("		const samples = [");
  for (const sample of samples) {
    lines.push(`			${JSON.stringify(sample)},`);
  }
  lines.push("		];");
  lines.push("		for (const text of samples) {");
  lines.push("			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);");
  lines.push("		}");
  lines.push("	});");
}
function buildBookBlock(langCode, osisList, texts, shouldIncludeSample = null) {
  const label = osisList.join(",");
  const expected = `${osisList[0]}.1.1`;
  const lines = [];
  const samples = [];
  lines.push(`describe("Localized book ${label} (${langCode})", () => {`);
  addParserBoilerplate(lines);
  lines.push(`	it("should handle book: ${label} (${langCode})", () => {`);
  const seen = /* @__PURE__ */ new Set();
  for (const rawText of texts) {
    if (rawText == null) continue;
    const text = String(rawText);
    if (text.length === 0) continue;
    const variants = [text];
    for (const variant of variants) {
      const sample = `${variant} 1:1`;
      if (shouldIncludeSample && !shouldIncludeSample(sample, osisList)) {
        continue;
      }
      const key = `${sample}\0${expected}`;
      if (seen.has(key)) continue;
      seen.add(key);
      addExpectation(lines, sample, expected);
      samples.push(sample);
    }
  }
  if (samples.length === 0) {
    return [];
  }
  lines.push("	});");
  addPositionSpec(lines, `should report the position of the whole reference: ${label} (${langCode})`, samples);
  lines.push("});");
  return lines;
}
function toCustomTests(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const row of value) {
    if (!isRecord2(row)) continue;
    if (typeof row.text !== "string" || typeof row.osis !== "string") continue;
    const item = {
      text: row.text,
      osis: row.osis
    };
    if (typeof row.it === "string") {
      item.it = row.it;
    }
    if (Array.isArray(row.indices) && row.indices.every((pair) => Array.isArray(pair) && pair.length === 2 && pair.every((n) => typeof n === "number"))) {
      item.indices = row.indices;
    }
    out.push(item);
  }
  return out;
}
function addCustomTests(lines, langCode, customTests) {
  if (!customTests || customTests.length === 0) return;
  const testsByName = /* @__PURE__ */ new Map();
  for (const test of customTests) {
    const name = test.it && typeof test.it === "string" ? test.it : "should handle custom tests";
    const existing = testsByName.get(name);
    if (existing) {
      existing.push(test);
    } else {
      testsByName.set(name, [test]);
    }
  }
  lines.push(`describe("Custom tests (${langCode})", () => {`);
  addParserBoilerplate(lines);
  for (const [name, tests] of testsByName) {
    lines.push(`	it(${JSON.stringify(name)}, () => {`);
    for (const test of tests) {
      addExpectation(lines, test.text, test.osis);
      if (test.indices) {
        lines.push(`		expect(p.parse(${JSON.stringify(test.text)}).osis_and_indices().map((found) => found.indices)).toEqual(${JSON.stringify(test.indices)});`);
      }
    }
    lines.push("	});");
  }
  lines.push("});");
}
function getVariableTexts(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const item of value) {
    if (typeof item === "string" && item.length > 0) {
      out.push(item);
      continue;
    }
    if (isRecord2(item) && typeof item.text === "string" && item.text.length > 0) {
      out.push(item.text);
    }
  }
  return [...new Set(out)];
}
function parseTranslationRows(rows = []) {
  const out = [];
  for (const row of rows) {
    if (typeof row === "string") {
      const parts = row.split(",");
      const text = String(parts[0] ?? "").trim();
      const osis = String(parts[1] ?? "").trim();
      if (!text) continue;
      out.push({ text, osis: osis || text });
      continue;
    }
    if (isRecord2(row) && typeof row.text === "string") {
      const text = row.text.trim();
      const osis = typeof row.osis === "string" ? row.osis.trim() : "";
      if (!text) continue;
      out.push({ text, osis: osis || text });
    }
  }
  return out;
}
function getFirstBookTextByOsis(data, osis) {
  if (!Array.isArray(data)) return "";
  for (const entry of data) {
    if (!isBookNameEntry(entry)) continue;
    const osisList = Array.isArray(entry.osis) ? entry.osis.map(String) : [String(entry.osis)];
    if (!osisList.includes(osis)) continue;
    if (!Array.isArray(entry.texts) || entry.texts.length === 0) continue;
    const text = String(entry.texts[0] ?? "");
    if (text) return text;
  }
  return "";
}
function addMiscTests(lines, langCode, mergedData, namesData, supports, declaredVariables) {
  const vars = mergedData.variables ?? {};
  const to = getVariableTexts(vars.to).slice(0, 6);
  const chapter = getVariableTexts(vars.chapter).slice(0, 6);
  const verse = getVariableTexts(vars.verse).slice(0, 6);
  const and = getVariableTexts(vars.and).slice(0, 6);
  const title = getVariableTexts(vars.title).slice(0, 6);
  const ff = getVariableTexts(vars.ff).slice(0, 6);
  const next = getVariableTexts(vars.next).slice(0, 6);
  const translations = parseTranslationRows(mergedData.translations ?? []).slice(0, 20);
  const sampleBookPattern = /\b(?:Titus|Matt|Phlm|Exod|Ps|Rev|Jude|Gen|Lev)\b/g;
  const knowsSampleBooks = (candidate) => {
    const sampleBooks = [...new Set(candidate.sample.match(sampleBookPattern) ?? [])];
    return sampleBooks.every((book) => supports({ sample: `${book} 1:1`, expected: `${book}.1.1` }));
  };
  const addSection = (label, candidates, variable) => {
    if (!candidates || candidates.length === 0) return;
    const required = variable !== void 0 && declaredVariables.has(variable);
    const valid = [];
    for (const candidate of candidates) {
      if (supports(candidate)) {
        valid.push(candidate);
        continue;
      }
      if (!required || !knowsSampleBooks(candidate)) continue;
      const caseSensitive = { ...candidate, setup: { ...candidate.setup ?? {}, case_sensitive: "books" } };
      valid.push(supports(caseSensitive) ? caseSensitive : candidate);
    }
    if (valid.length === 0) return;
    lines.push(`describe(${JSON.stringify(`Parser helper ${label}`)}, () => {`);
    addParserBoilerplate(lines);
    lines.push(`	it(${JSON.stringify(label)}, () => {`);
    let hasCustomOptions = false;
    for (const candidate of valid) {
      if (candidate.setup) {
        lines.push(`		p.set_options(${JSON.stringify({ ...BASE_PARSER_OPTIONS, ...candidate.setup })});`);
        hasCustomOptions = true;
      } else if (hasCustomOptions) {
        lines.push(`		p.set_options(${JSON.stringify(BASE_PARSER_OPTIONS)});`);
        hasCustomOptions = false;
      }
      if (candidate.method === "osis_and_translations") {
        addExpectationMethod(lines, candidate.sample, "osis_and_translations", candidate.expectedLiteral);
      } else {
        addExpectation(lines, candidate.sample, candidate.expected);
      }
    }
    lines.push("	});");
    lines.push("});");
  };
  addSection(`should handle ranges (${langCode})`, to.flatMap((token) => [
    { sample: `Titus 1:1 ${token} 2`, expected: "Titus.1.1-Titus.1.2" },
    { sample: `Matt 1${token}2`, expected: "Matt.1-Matt.2" },
    { sample: `Phlm 2 ${token} 3`, expected: "Phlm.1.2-Phlm.1.3" }
  ]), "to");
  addSection(`should handle chapters (${langCode})`, chapter.flatMap((token) => [
    { sample: `Titus 1:1, ${token} 2`, expected: "Titus.1.1,Titus.2" },
    { sample: `Matt 3:4 ${token} 6`, expected: "Matt.3.4,Matt.6" }
  ]), "chapter");
  addSection(`should handle verses (${langCode})`, verse.flatMap((token) => [
    { sample: `Exod 1:1 ${token} 3`, expected: "Exod.1.1,Exod.1.3" },
    { sample: `Phlm ${token} 6`, expected: "Phlm.1.6" }
  ]), "verse");
  addSection(`should handle 'and' (${langCode})`, and.flatMap((token) => [
    { sample: `Exod 1:1 ${token} 3`, expected: "Exod.1.1,Exod.1.3" },
    { sample: `Phlm 2 ${token} 6`, expected: "Phlm.1.2,Phlm.1.6" }
  ]), "and");
  addSection(`should handle titles (${langCode})`, title.flatMap((token) => [
    { sample: `Ps 3 ${token}, 4:2, 5:${token}`, expected: "Ps.3.1,Ps.4.2,Ps.5.1" }
  ]), "title");
  addSection(`should handle 'ff' (${langCode})`, ff.flatMap((token) => [
    { sample: `Rev 3${token}, 4:2${token}`, expected: "Rev.3-Rev.22,Rev.4.2-Rev.4.11" }
  ]), "ff");
  addSection(`should handle 'next' (${langCode})`, next.flatMap((token) => [
    { sample: `Rev 3:1${token}, 4:2${token}`, expected: "Rev.3.1-Rev.3.2,Rev.4.2-Rev.4.3" },
    { sample: `Jude 1${token}, 2${token}`, expected: "Jude.1.1-Jude.1.2,Jude.1.2-Jude.1.3" },
    { sample: `Gen 1:31${token}`, expected: "Gen.1.31-Gen.2.1" }
  ]), "next");
  addSection(`should handle translations (${langCode})`, translations.map((tr) => ({
    sample: `Lev 1 (${tr.text})`,
    method: "osis_and_translations",
    expectedLiteral: JSON.stringify([["Lev.1", tr.osis]])
  })));
  const oneJohn = getFirstBookTextByOsis(namesData, "1John");
  const threeJohn = getFirstBookTextByOsis(namesData, "3John");
  if (oneJohn && threeJohn) {
    addSection(`should handle book ranges (${langCode})`, to.slice(0, 3).map((token) => ({
      sample: `${oneJohn} ${token} ${threeJohn}`,
      expected: "1John.1-3John.1",
      setup: { book_alone_strategy: "full", book_range_strategy: "include" }
    })));
  }
  addSection(`should handle boundaries (${langCode})`, [
    { sample: "—Matt—", expected: "Matt.1-Matt.28", setup: { book_alone_strategy: "full" } },
    { sample: "“Matt 1:1”", expected: "Matt.1.1", setup: { book_alone_strategy: "full" } }
  ]);
}
function collectPreferredNames(preferredYaml) {
  const out = /* @__PURE__ */ new Map();
  if (!isRecord2(preferredYaml)) return out;
  const addEntry = (osis, names) => {
    if (!osis || !isRecord2(names)) return;
    const set = out.get(osis) ?? /* @__PURE__ */ new Set();
    for (const value of Object.values(names)) {
      if (typeof value === "string" && value.length > 0) {
        set.add(value);
      }
    }
    out.set(osis, set);
  };
  const defaults = isRecord2(preferredYaml.default) ? preferredYaml.default : {};
  for (const [osis, names] of Object.entries(defaults)) {
    addEntry(osis, names);
  }
  const translations = isRecord2(preferredYaml.translations) ? preferredYaml.translations : {};
  for (const system of Object.values(translations)) {
    if (!isRecord2(system)) continue;
    for (const [osis, names] of Object.entries(system)) {
      addEntry(osis, names);
    }
  }
  return out;
}
function addPreferredTests(lines, langCode, preferredNames, existingNamesByOsis, allowedOsis) {
  if (!preferredNames || preferredNames.size === 0) return;
  const entries = [];
  for (const [osis, names] of preferredNames.entries()) {
    if (!allowedOsis.has(osis)) continue;
    const existing = new Set([...existingNamesByOsis.get(osis) ?? []].map((value) => value.normalize("NFC")));
    for (const name of names) {
      if (!existing.has(name.normalize("NFC"))) {
        entries.push({ osis, name });
      }
    }
  }
  if (entries.length === 0) return;
  lines.push(`describe("Preferred book names (${langCode})", () => {`);
  addParserBoilerplate(lines);
  lines.push(`	it("should handle preferred book names (${langCode})", () => {`);
  for (const entry of entries) {
    addExpectation(lines, `${entry.name} 1:1`, `${entry.osis}.1.1`);
  }
  lines.push("	});");
  addPositionSpec(lines, `should report the position of the whole reference for preferred book names (${langCode})`, entries.map((entry) => `${entry.name} 1:1`));
  lines.push("});");
}
function getAllowedOsis(translationsYaml) {
  if (!isRecord2(translationsYaml)) return /* @__PURE__ */ new Set();
  const defaultEntry = isRecord2(translationsYaml.default) ? translationsYaml.default : {};
  const order = isRecord2(defaultEntry.order) ? defaultEntry.order : {};
  return new Set(Object.keys(order));
}
function getExistingNamesByOsis(data, allowedOsis) {
  const existingNamesByOsis = /* @__PURE__ */ new Map();
  if (!Array.isArray(data)) return existingNamesByOsis;
  for (const entry of data) {
    if (!isBookNameEntry(entry)) continue;
    const osisList = Array.isArray(entry.osis) ? entry.osis.map(String) : [String(entry.osis)];
    const texts = Array.isArray(entry.texts) ? entry.texts : [];
    for (const osis of osisList) {
      if (!allowedOsis.has(osis)) continue;
      const set = existingNamesByOsis.get(osis) ?? /* @__PURE__ */ new Set();
      for (const text of texts) {
        if (text == null) continue;
        const value = String(text);
        if (value.length > 0) set.add(value);
      }
      existingNamesByOsis.set(osis, set);
    }
  }
  return existingNamesByOsis;
}
function getMergedData(defaultsYaml, langYaml) {
  const defaultVariables = isRecord2(defaultsYaml.variables) ? defaultsYaml.variables : {};
  const langVariables = isRecord2(langYaml.variables) ? langYaml.variables : {};
  const defaultOptions = isRecord2(defaultsYaml.options) ? defaultsYaml.options : {};
  const langOptions = isRecord2(langYaml.options) ? langYaml.options : {};
  const translations = Array.isArray(langYaml.translations) ? langYaml.translations : [];
  return {
    variables: { ...defaultVariables, ...langVariables },
    options: { ...defaultOptions, ...langOptions },
    translations
  };
}
async function loadLangYaml(dataPath) {
  try {
    const dataRaw = await fs.readFile(dataPath, "utf8");
    const parsed = YAML2.parse(dataRaw);
    const langYaml = isRecord2(parsed) ? parsed : {};
    try {
      await applyLanguageOverridesFile(langYaml, path.dirname(dataPath), path.basename(dataPath, ".yaml"));
    } catch (error) {
      console.warn(String(error));
    }
    return {
      dataFileExists: true,
      customTests: toCustomTests(langYaml.tests),
      langYaml
    };
  } catch {
    return { dataFileExists: false, customTests: [], langYaml: {} };
  }
}
async function loadPreferredNames(fileBase) {
  try {
    const preferredRaw = await fs.readFile(path.join(preferredDir, `${fileBase}.yaml`), "utf8");
    return collectPreferredNames(YAML2.parse(preferredRaw));
  } catch {
    return /* @__PURE__ */ new Map();
  }
}
async function loadLangModule(fileBase) {
  try {
    return await import(path.join(repoRoot, "lang", `${fileBase}.js`));
  } catch {
    return null;
  }
}
function makeSupportCheck(langModule) {
  const probe = new bcv_parser(langModule);
  probe.set_options(BASE_PARSER_OPTIONS);
  return (candidate) => {
    try {
      probe.set_options(candidate.setup ? { ...BASE_PARSER_OPTIONS, ...candidate.setup } : BASE_PARSER_OPTIONS);
      if (candidate.method === "osis_and_translations") {
        const actual = probe.parse(candidate.sample).osis_and_translations();
        return JSON.stringify(actual) === candidate.expectedLiteral;
      }
      return probe.parse(candidate.sample).osis() === candidate.expected;
    } catch {
      return false;
    }
  };
}
function makeCrossSampleFilter(langModule) {
  try {
    const probe = new bcv_parser(langModule);
    probe.set_options(BASE_PARSER_OPTIONS);
    return (sample, osisList) => {
      try {
        const parsed = probe.parse(sample).osis();
        if (!parsed) return false;
        return osisList.some((osis) => parsed === `${osis}.1.1`);
      } catch {
        return false;
      }
    };
  } catch {
    return null;
  }
}
async function main() {
  const translationsRaw = await fs.readFile(translationsPath, "utf8");
  const translations = YAML2.parse(translationsRaw);
  const allowedOsis = getAllowedOsis(translations);
  const argLang = process.argv[2];
  let files = (await fs.readdir(namesDir)).filter((f) => f.endsWith(".yaml")).sort();
  if (argLang) {
    const fileBase = langCodeToFileBase(argLang);
    files = files.filter((f) => path.basename(f, ".yaml") === fileBase);
    if (files.length === 0) {
      throw new Error(`No language yaml found for ${argLang}`);
    }
  }
  await fs.mkdir(testDir, { recursive: true });
  const defaultsRaw = await fs.readFile(path.join(dataDir, "_defaults.yaml"), "utf8");
  const defaultsParsed = YAML2.parse(defaultsRaw);
  const defaultsYaml = isRecord2(defaultsParsed) ? defaultsParsed : {};
  const total = files.length;
  for (let i = 0; i < files.length; i += 1) {
    const file = files[i];
    const fileBase = path.basename(file, ".yaml");
    const langCode = fileBaseToLangCode(fileBase);
    if (!argLang) {
      console.log(`[${i + 1} / ${total}] ${langCode}`);
    }
    const yamlPath = path.join(namesDir, file);
    const outPath = path.join(testDir, `${fileBase}.spec.js`);
    const raw = await fs.readFile(yamlPath, "utf8");
    const data = YAML2.parse(raw);
    const existingNamesByOsis = getExistingNamesByOsis(data, allowedOsis);
    const dataPath = path.join(dataDir, `${fileBase}.yaml`);
    const { dataFileExists, customTests, langYaml } = await loadLangYaml(dataPath);
    const mergedData = getMergedData(defaultsYaml, langYaml);
    const langModule = await loadLangModule(fileBase);
    const isCrossLike = langCode.length !== 3 || !dataFileExists;
    const shouldIncludeSample = isCrossLike && langModule ? makeCrossSampleFilter(langModule) : null;
    const lines = [];
    lines.push('"use strict";');
    lines.push('import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";');
    lines.push(`import * as lang from "../lang/${fileBase}.js";`);
    lines.push("");
    if (Array.isArray(data)) {
      const textsByLabel = /* @__PURE__ */ new Map();
      for (const entry of data) {
        if (!isBookNameEntry(entry)) continue;
        const osisList = Array.isArray(entry.osis) ? entry.osis.map(String) : [String(entry.osis)];
        if (!osisList.every((osis) => allowedOsis.has(osis))) {
          continue;
        }
        const texts = Array.isArray(entry.texts) ? entry.texts : [];
        const label = osisList.join(",");
        const existing = textsByLabel.get(label);
        if (existing) {
          existing.texts.push(...texts);
        } else {
          textsByLabel.set(label, { osisList, texts: [...texts] });
        }
      }
      for (const { osisList, texts } of textsByLabel.values()) {
        const block = buildBookBlock(langCode, osisList, texts, shouldIncludeSample);
        lines.push(...block);
      }
    }
    const preferredNames = await loadPreferredNames(fileBase);
    addPreferredTests(lines, langCode, preferredNames, existingNamesByOsis, allowedOsis);
    if (!isCrossLike && langModule) {
      addMiscTests(lines, langCode, mergedData, data, makeSupportCheck(langModule), new Set(Object.keys(isRecord2(langYaml.variables) ? langYaml.variables : {})));
    }
    addCustomTests(lines, langCode, customTests);
    lines.push("");
    await fs.writeFile(outPath, lines.join("\n"), "utf8");
  }
}
main().catch((err) => {
  console.error(err);
  process.exit(1);
});
