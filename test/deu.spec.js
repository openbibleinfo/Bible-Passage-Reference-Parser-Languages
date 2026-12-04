"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/deu.js";

describe("Localized book Gen (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (deu)", () => {
		expect(p.parse("Erste Buch Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Erste Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Erste. Buch Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Erste. Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Ersten Buch Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Ersten Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Ersten. Buch Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Ersten. Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Erster Buch Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Erster Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Erster. Buch Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Erster. Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Erstes Buch Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Erstes Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Erstes. Buch Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Erstes. Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1 Buch Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1 Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1. Buch Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1. Mose 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genesis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1. Mos 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1. Mo 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1 Mos 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1 Mo 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gen 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gn 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (deu)", () => {
		const samples = [
			"Erste Buch Mose 1:1",
			"Erste Mose 1:1",
			"Erste. Buch Mose 1:1",
			"Erste. Mose 1:1",
			"Ersten Buch Mose 1:1",
			"Ersten Mose 1:1",
			"Ersten. Buch Mose 1:1",
			"Ersten. Mose 1:1",
			"Erster Buch Mose 1:1",
			"Erster Mose 1:1",
			"Erster. Buch Mose 1:1",
			"Erster. Mose 1:1",
			"Erstes Buch Mose 1:1",
			"Erstes Mose 1:1",
			"Erstes. Buch Mose 1:1",
			"Erstes. Mose 1:1",
			"1 Buch Mose 1:1",
			"1 Mose 1:1",
			"1. Buch Mose 1:1",
			"1. Mose 1:1",
			"Genesis 1:1",
			"1. Mos 1:1",
			"1. Mo 1:1",
			"1 Mos 1:1",
			"1 Mo 1:1",
			"Gen 1:1",
			"Gn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (deu)", () => {
		expect(p.parse("Zweite Buch Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweite Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweite. Buch Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweite. Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweiten Buch Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweiten Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweiten. Buch Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweiten. Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweiter Buch Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweiter Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweiter. Buch Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweiter. Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweites Buch Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweites Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweites. Buch Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zweites. Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2 Buch Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2 Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2. Buch Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2. Mose 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2. Mos 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exodus 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2. Mo 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2 Mos 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2 Mo 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exod 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Ex 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (deu)", () => {
		const samples = [
			"Zweite Buch Mose 1:1",
			"Zweite Mose 1:1",
			"Zweite. Buch Mose 1:1",
			"Zweite. Mose 1:1",
			"Zweiten Buch Mose 1:1",
			"Zweiten Mose 1:1",
			"Zweiten. Buch Mose 1:1",
			"Zweiten. Mose 1:1",
			"Zweiter Buch Mose 1:1",
			"Zweiter Mose 1:1",
			"Zweiter. Buch Mose 1:1",
			"Zweiter. Mose 1:1",
			"Zweites Buch Mose 1:1",
			"Zweites Mose 1:1",
			"Zweites. Buch Mose 1:1",
			"Zweites. Mose 1:1",
			"2 Buch Mose 1:1",
			"2 Mose 1:1",
			"2. Buch Mose 1:1",
			"2. Mose 1:1",
			"2. Mos 1:1",
			"Exodus 1:1",
			"2. Mo 1:1",
			"2 Mos 1:1",
			"2 Mo 1:1",
			"Exod 1:1",
			"Ex 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (deu)", () => {
		expect(p.parse("Dritte Buch Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Dritte Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Dritte. Buch Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Dritte. Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Dritten Buch Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Dritten Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Dritten. Buch Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Dritten. Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Dritter Buch Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Dritter Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Dritter. Buch Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Dritter. Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Drittes Buch Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Drittes Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Drittes. Buch Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Drittes. Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3 Buch Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3 Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3. Buch Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3. Mose 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levitikus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3. Mos 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3. Mo 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3 Mos 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3 Mo 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lev 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lv 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (deu)", () => {
		const samples = [
			"Dritte Buch Mose 1:1",
			"Dritte Mose 1:1",
			"Dritte. Buch Mose 1:1",
			"Dritte. Mose 1:1",
			"Dritten Buch Mose 1:1",
			"Dritten Mose 1:1",
			"Dritten. Buch Mose 1:1",
			"Dritten. Mose 1:1",
			"Dritter Buch Mose 1:1",
			"Dritter Mose 1:1",
			"Dritter. Buch Mose 1:1",
			"Dritter. Mose 1:1",
			"Drittes Buch Mose 1:1",
			"Drittes Mose 1:1",
			"Drittes. Buch Mose 1:1",
			"Drittes. Mose 1:1",
			"3 Buch Mose 1:1",
			"3 Mose 1:1",
			"3. Buch Mose 1:1",
			"3. Mose 1:1",
			"Levitikus 1:1",
			"3. Mos 1:1",
			"3. Mo 1:1",
			"3 Mos 1:1",
			"3 Mo 1:1",
			"Lev 1:1",
			"Lv 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (deu)", () => {
		expect(p.parse("Vierte Buch Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Vierte Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Vierte. Buch Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Vierte. Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Vierten Buch Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Vierten Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Vierten. Buch Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Vierten. Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Viertes Buch Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Viertes Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Viertes. Buch Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Viertes. Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4 Buch Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4 Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4. Buch Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4. Mose 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4. Mos 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Numeri 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4. Mo 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4 Mos 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4 Mo 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Num 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Nm 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (deu)", () => {
		const samples = [
			"Vierte Buch Mose 1:1",
			"Vierte Mose 1:1",
			"Vierte. Buch Mose 1:1",
			"Vierte. Mose 1:1",
			"Vierten Buch Mose 1:1",
			"Vierten Mose 1:1",
			"Vierten. Buch Mose 1:1",
			"Vierten. Mose 1:1",
			"Viertes Buch Mose 1:1",
			"Viertes Mose 1:1",
			"Viertes. Buch Mose 1:1",
			"Viertes. Mose 1:1",
			"4 Buch Mose 1:1",
			"4 Mose 1:1",
			"4. Buch Mose 1:1",
			"4. Mose 1:1",
			"4. Mos 1:1",
			"Numeri 1:1",
			"4. Mo 1:1",
			"4 Mos 1:1",
			"4 Mo 1:1",
			"Num 1:1",
			"Nm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (deu)", () => {
		expect(p.parse("Fünftes Buch Mose 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Fünftes Mose 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Fünftes. Buch Mose 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Fünftes. Mose 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5 Buch Mose 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5 Mose 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5. Buch Mose 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5. Mose 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deuteronomium 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5. Mos 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5. Mo 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5 Mos 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5 Mo 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deut 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Dtn 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Dt 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (deu)", () => {
		const samples = [
			"Fünftes Buch Mose 1:1",
			"Fünftes Mose 1:1",
			"Fünftes. Buch Mose 1:1",
			"Fünftes. Mose 1:1",
			"5 Buch Mose 1:1",
			"5 Mose 1:1",
			"5. Buch Mose 1:1",
			"5. Mose 1:1",
			"Deuteronomium 1:1",
			"5. Mos 1:1",
			"5. Mo 1:1",
			"5 Mos 1:1",
			"5 Mo 1:1",
			"Deut 1:1",
			"Dtn 1:1",
			"Dt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bel (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (deu)", () => {
		expect(p.parse("Bel und Vom Drachen 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel und der Drache 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel und Drache 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel 1:1").osis()).toEqual("Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (deu)", () => {
		const samples = [
			"Bel und Vom Drachen 1:1",
			"Bel und der Drache 1:1",
			"Bel und Drache 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sir (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (deu)", () => {
		expect(p.parse("Ecclesiasticus 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Jesus Sirach 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sir 1:1").osis()).toEqual("Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (deu)", () => {
		const samples = [
			"Ecclesiasticus 1:1",
			"Jesus Sirach 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Wis (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (deu)", () => {
		expect(p.parse("Weisheit Salomos 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Weisheit 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Weish 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wis 1:1").osis()).toEqual("Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (deu)", () => {
		const samples = [
			"Weisheit Salomos 1:1",
			"Weisheit 1:1",
			"Weish 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (deu)", () => {
		expect(p.parse("Klagelieder Jeremias 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Klagelieder 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Klag 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Klgl 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lam 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (deu)", () => {
		const samples = [
			"Klagelieder Jeremias 1:1",
			"Klagelieder 1:1",
			"Klag 1:1",
			"Klgl 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book EpJer (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (deu)", () => {
		expect(p.parse("Brief des Jeremia 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Br Jer 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("EpJer 1:1").osis()).toEqual("EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (deu)", () => {
		const samples = [
			"Brief des Jeremia 1:1",
			"Br Jer 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (deu)", () => {
		expect(p.parse("Offenbarung 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Offb 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Rev 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (deu)", () => {
		const samples = [
			"Offenbarung 1:1",
			"Offb 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrMan (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (deu)", () => {
		expect(p.parse("Das Gebet des Manasse 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Das Gebet Manasses 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Gebet des Manasse 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Gebet Manasses 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Gebet Manasse 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Geb Man 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Or Man 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("PrMan 1:1").osis()).toEqual("PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (deu)", () => {
		const samples = [
			"Das Gebet des Manasse 1:1",
			"Das Gebet Manasses 1:1",
			"Gebet des Manasse 1:1",
			"Gebet Manasses 1:1",
			"Gebet Manasse 1:1",
			"Geb Man 1:1",
			"Or Man 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (deu)", () => {
		expect(p.parse("Josua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Josh 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Jos 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (deu)", () => {
		const samples = [
			"Josua 1:1",
			"Josh 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (deu)", () => {
		expect(p.parse("Richter 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Judg 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Rich 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Ri 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (deu)", () => {
		const samples = [
			"Richter 1:1",
			"Judg 1:1",
			"Rich 1:1",
			"Ri 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (deu)", () => {
		expect(p.parse("Ruth 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rut 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Ru 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (deu)", () => {
		const samples = [
			"Ruth 1:1",
			"Rut 1:1",
			"Ru 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Esd (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (deu)", () => {
		expect(p.parse("Erste Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Erste. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Ersten Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Ersten. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Erster Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Erster. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Erstes Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Erstes. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Esdr 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Esra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Esr 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Esdr 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Esra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Es 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Esr 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Es 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Erste Esra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Erste. Esra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Ersten Esra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Ersten. Esra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Erster Esra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Erster. Esra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Erstes Esra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Erstes. Esra 1:1").osis()).toEqual("1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (deu)", () => {
		const samples = [
			"Erste Esdra 1:1",
			"Erste. Esdra 1:1",
			"Ersten Esdra 1:1",
			"Ersten. Esdra 1:1",
			"Erster Esdra 1:1",
			"Erster. Esdra 1:1",
			"Erstes Esdra 1:1",
			"Erstes. Esdra 1:1",
			"1 Esdra 1:1",
			"1. Esdra 1:1",
			"1. Esdr 1:1",
			"1. Esra 1:1",
			"1. Esr 1:1",
			"1 Esdr 1:1",
			"1 Esra 1:1",
			"1. Es 1:1",
			"1 Esr 1:1",
			"1 Es 1:1",
			"1Esd 1:1",
			"Erste Esra 1:1",
			"Erste. Esra 1:1",
			"Ersten Esra 1:1",
			"Ersten. Esra 1:1",
			"Erster Esra 1:1",
			"Erster. Esra 1:1",
			"Erstes Esra 1:1",
			"Erstes. Esra 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Esd (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (deu)", () => {
		expect(p.parse("Zweite Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweite. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweiten Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweiten. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweiter Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweiter. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweites Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweites. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Esdr 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Esra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Esr 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Esdr 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Esra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Es 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Esr 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Es 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweite Esra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweite. Esra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweiten Esra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweiten. Esra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweiter Esra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweiter. Esra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweites Esra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Zweites. Esra 1:1").osis()).toEqual("2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (deu)", () => {
		const samples = [
			"Zweite Esdra 1:1",
			"Zweite. Esdra 1:1",
			"Zweiten Esdra 1:1",
			"Zweiten. Esdra 1:1",
			"Zweiter Esdra 1:1",
			"Zweiter. Esdra 1:1",
			"Zweites Esdra 1:1",
			"Zweites. Esdra 1:1",
			"2 Esdra 1:1",
			"2. Esdra 1:1",
			"2. Esdr 1:1",
			"2. Esra 1:1",
			"2. Esr 1:1",
			"2 Esdr 1:1",
			"2 Esra 1:1",
			"2. Es 1:1",
			"2 Esr 1:1",
			"2 Es 1:1",
			"2Esd 1:1",
			"Zweite Esra 1:1",
			"Zweite. Esra 1:1",
			"Zweiten Esra 1:1",
			"Zweiten. Esra 1:1",
			"Zweiter Esra 1:1",
			"Zweiter. Esra 1:1",
			"Zweites Esra 1:1",
			"Zweites. Esra 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (deu)", () => {
		expect(p.parse("Esra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Esr 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (deu)", () => {
		const samples = [
			"Esra 1:1",
			"Ezra 1:1",
			"Esr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (deu)", () => {
		expect(p.parse("Isaias 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Jesaja 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Jes 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (deu)", () => {
		const samples = [
			"Isaias 1:1",
			"Jesaja 1:1",
			"Isa 1:1",
			"Jes 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (deu)", () => {
		expect(p.parse("Erste Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Erste. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Ersten Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Ersten. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Erster Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Erster. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Erstes Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Erstes. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Sam 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (deu)", () => {
		const samples = [
			"Erste Samuel 1:1",
			"Erste. Samuel 1:1",
			"Ersten Samuel 1:1",
			"Ersten. Samuel 1:1",
			"Erster Samuel 1:1",
			"Erster. Samuel 1:1",
			"Erstes Samuel 1:1",
			"Erstes. Samuel 1:1",
			"1 Samuel 1:1",
			"1. Samuel 1:1",
			"1. Sam 1:1",
			"1. Sa 1:1",
			"1 Sam 1:1",
			"1 Sa 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (deu)", () => {
		expect(p.parse("Zweite Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Zweite. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Zweiten Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Zweiten. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Zweiter Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Zweiter. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Zweites Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Zweites. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Sam 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (deu)", () => {
		const samples = [
			"Zweite Samuel 1:1",
			"Zweite. Samuel 1:1",
			"Zweiten Samuel 1:1",
			"Zweiten. Samuel 1:1",
			"Zweiter Samuel 1:1",
			"Zweiter. Samuel 1:1",
			"Zweites Samuel 1:1",
			"Zweites. Samuel 1:1",
			"2 Samuel 1:1",
			"2. Samuel 1:1",
			"2. Sam 1:1",
			"2. Sa 1:1",
			"2 Sam 1:1",
			"2 Sa 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (deu)", () => {
		expect(p.parse("Erste Koenige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Erste Könige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Erste. Koenige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Erste. Könige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Ersten Koenige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Ersten Könige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Ersten. Koenige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Ersten. Könige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Erster Koenige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Erster Könige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Erster. Koenige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Erster. Könige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Erstes Koenige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Erstes Könige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Erstes. Koenige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Erstes. Könige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Koenige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Könige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Koenige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Könige 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Koen 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kng 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Koe 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Koen 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kön 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kng 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Koe 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kö 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kön 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kö 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Kgs 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (deu)", () => {
		const samples = [
			"Erste Koenige 1:1",
			"Erste Könige 1:1",
			"Erste. Koenige 1:1",
			"Erste. Könige 1:1",
			"Ersten Koenige 1:1",
			"Ersten Könige 1:1",
			"Ersten. Koenige 1:1",
			"Ersten. Könige 1:1",
			"Erster Koenige 1:1",
			"Erster Könige 1:1",
			"Erster. Koenige 1:1",
			"Erster. Könige 1:1",
			"Erstes Koenige 1:1",
			"Erstes Könige 1:1",
			"Erstes. Koenige 1:1",
			"Erstes. Könige 1:1",
			"1 Koenige 1:1",
			"1 Könige 1:1",
			"1. Koenige 1:1",
			"1. Könige 1:1",
			"1. Koen 1:1",
			"1. Kng 1:1",
			"1. Koe 1:1",
			"1 Koen 1:1",
			"1. Kön 1:1",
			"1 Kng 1:1",
			"1 Koe 1:1",
			"1. Kö 1:1",
			"1 Kön 1:1",
			"1 Kö 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (deu)", () => {
		expect(p.parse("Zweite Koenige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweite Könige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweite. Koenige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweite. Könige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweiten Koenige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweiten Könige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweiten. Koenige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweiten. Könige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweiter Koenige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweiter Könige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweiter. Koenige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweiter. Könige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweites Koenige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweites Könige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweites. Koenige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Zweites. Könige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Koenige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Könige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Koenige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Könige 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Koen 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kng 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Koe 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Koen 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kön 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kng 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Koe 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kö 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kön 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kö 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Kgs 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (deu)", () => {
		const samples = [
			"Zweite Koenige 1:1",
			"Zweite Könige 1:1",
			"Zweite. Koenige 1:1",
			"Zweite. Könige 1:1",
			"Zweiten Koenige 1:1",
			"Zweiten Könige 1:1",
			"Zweiten. Koenige 1:1",
			"Zweiten. Könige 1:1",
			"Zweiter Koenige 1:1",
			"Zweiter Könige 1:1",
			"Zweiter. Koenige 1:1",
			"Zweiter. Könige 1:1",
			"Zweites Koenige 1:1",
			"Zweites Könige 1:1",
			"Zweites. Koenige 1:1",
			"Zweites. Könige 1:1",
			"2 Koenige 1:1",
			"2 Könige 1:1",
			"2. Koenige 1:1",
			"2. Könige 1:1",
			"2. Koen 1:1",
			"2. Kng 1:1",
			"2. Koe 1:1",
			"2 Koen 1:1",
			"2. Kön 1:1",
			"2 Kng 1:1",
			"2 Koe 1:1",
			"2. Kö 1:1",
			"2 Kön 1:1",
			"2 Kö 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (deu)", () => {
		expect(p.parse("Erste Chronik 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Erste. Chronik 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Ersten Chronik 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Ersten. Chronik 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Erster Chronik 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Erster. Chronik 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Erstes Chronik 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Erstes. Chronik 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chronik 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Chronik 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Chron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Chr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Chr 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (deu)", () => {
		const samples = [
			"Erste Chronik 1:1",
			"Erste. Chronik 1:1",
			"Ersten Chronik 1:1",
			"Ersten. Chronik 1:1",
			"Erster Chronik 1:1",
			"Erster. Chronik 1:1",
			"Erstes Chronik 1:1",
			"Erstes. Chronik 1:1",
			"1 Chronik 1:1",
			"1. Chronik 1:1",
			"1. Chron 1:1",
			"1 Chron 1:1",
			"1. Chr 1:1",
			"1 Chr 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (deu)", () => {
		expect(p.parse("Zweite Chronik 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Zweite. Chronik 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Zweiten Chronik 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Zweiten. Chronik 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Zweiter Chronik 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Zweiter. Chronik 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Zweites Chronik 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Zweites. Chronik 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chronik 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Chronik 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Chron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Chr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Chr 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (deu)", () => {
		const samples = [
			"Zweite Chronik 1:1",
			"Zweite. Chronik 1:1",
			"Zweiten Chronik 1:1",
			"Zweiten. Chronik 1:1",
			"Zweiter Chronik 1:1",
			"Zweiter. Chronik 1:1",
			"Zweites Chronik 1:1",
			"Zweites. Chronik 1:1",
			"2 Chronik 1:1",
			"2. Chronik 1:1",
			"2. Chron 1:1",
			"2 Chron 1:1",
			"2. Chr 1:1",
			"2 Chr 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (deu)", () => {
		expect(p.parse("Nehemia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Neh 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (deu)", () => {
		const samples = [
			"Nehemia 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book GkEsth (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (deu)", () => {
		expect(p.parse("Ester (Griechisch) 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("GkEsth 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Gr Est 1:1").osis()).toEqual("GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (deu)", () => {
		const samples = [
			"Ester (Griechisch) 1:1",
			"GkEsth 1:1",
			"Gr Est 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (deu)", () => {
		expect(p.parse("Esther 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Ester 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esth 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Est 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (deu)", () => {
		const samples = [
			"Esther 1:1",
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (deu)", () => {
		expect(p.parse("Hiob 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Ijob 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Job 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Hi 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (deu)", () => {
		const samples = [
			"Hiob 1:1",
			"Ijob 1:1",
			"Job 1:1",
			"Hi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (deu)", () => {
		expect(p.parse("Psalmen 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pslm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ps 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (deu)", () => {
		const samples = [
			"Psalmen 1:1",
			"Psalm 1:1",
			"Pslm 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrAzar (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (deu)", () => {
		expect(p.parse("Das Gebet des Asarja 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Das Gebet Asarjas 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Gebet des Asarja 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Gebet Asarjas 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Geb As 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("PrAzar 1:1").osis()).toEqual("PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (deu)", () => {
		const samples = [
			"Das Gebet des Asarja 1:1",
			"Das Gebet Asarjas 1:1",
			"Gebet des Asarja 1:1",
			"Gebet Asarjas 1:1",
			"Geb As 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (deu)", () => {
		expect(p.parse("Sprichwoerter 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Sprichwörter 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Sprueche 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Sprüche 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prov 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Spr 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (deu)", () => {
		const samples = [
			"Sprichwoerter 1:1",
			"Sprichwörter 1:1",
			"Sprueche 1:1",
			"Sprüche 1:1",
			"Prov 1:1",
			"Spr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (deu)", () => {
		expect(p.parse("Ecclesiastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ekklesiastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Prediger 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Kohelet 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eccl 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Pred 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Koh 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (deu)", () => {
		const samples = [
			"Ecclesiastes 1:1",
			"Ekklesiastes 1:1",
			"Prediger 1:1",
			"Kohelet 1:1",
			"Eccl 1:1",
			"Pred 1:1",
			"Koh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book SgThree (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (deu)", () => {
		expect(p.parse("Gesang der drei Maenner im Feuerofen 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Gesang der drei Männer im Feuerofen 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Gesang der drei im Feuerofen 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Gesang der drei Maenner 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Gesang der drei Männer 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Gesang der drei 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Gesang der Drei 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("SgThree 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("L3J 1:1").osis()).toEqual("SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (deu)", () => {
		const samples = [
			"Gesang der drei Maenner im Feuerofen 1:1",
			"Gesang der drei Männer im Feuerofen 1:1",
			"Gesang der drei im Feuerofen 1:1",
			"Gesang der drei Maenner 1:1",
			"Gesang der drei Männer 1:1",
			"Gesang der drei 1:1",
			"Gesang der Drei 1:1",
			"SgThree 1:1",
			"L3J 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (deu)", () => {
		expect(p.parse("Hoheslied Salomonis 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Hohelied Salomonis 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Hoheslied Salomos 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Hohelied Salomos 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Hohes Lied 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Hoheslied 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Hohelied 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Hld 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (deu)", () => {
		const samples = [
			"Hoheslied Salomonis 1:1",
			"Hohelied Salomonis 1:1",
			"Hoheslied Salomos 1:1",
			"Hohelied Salomos 1:1",
			"Hohes Lied 1:1",
			"Hoheslied 1:1",
			"Hohelied 1:1",
			"Song 1:1",
			"Hld 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (deu)", () => {
		expect(p.parse("Jeremias 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeremia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jer 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (deu)", () => {
		const samples = [
			"Jeremias 1:1",
			"Jeremia 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (deu)", () => {
		expect(p.parse("Ezechiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hesekiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hesek 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezek 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hes 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ez 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (deu)", () => {
		const samples = [
			"Ezechiel 1:1",
			"Hesekiel 1:1",
			"Hesek 1:1",
			"Ezek 1:1",
			"Hes 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (deu)", () => {
		expect(p.parse("Daniel 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dan 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (deu)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (deu)", () => {
		expect(p.parse("Hosea 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hos 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (deu)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (deu)", () => {
		expect(p.parse("Joel 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (deu)", () => {
		const samples = [
			"Joel 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (deu)", () => {
		expect(p.parse("Amos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Am 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (deu)", () => {
		const samples = [
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (deu)", () => {
		expect(p.parse("Abdias 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadja 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obad 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obd 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (deu)", () => {
		const samples = [
			"Abdias 1:1",
			"Obadja 1:1",
			"Obad 1:1",
			"Obd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (deu)", () => {
		expect(p.parse("Jonah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonas 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jona 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (deu)", () => {
		const samples = [
			"Jonah 1:1",
			"Jonas 1:1",
			"Jona 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (deu)", () => {
		expect(p.parse("Michaeas 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Michäas 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Micha 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mich 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mic 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mi 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (deu)", () => {
		const samples = [
			"Michaeas 1:1",
			"Michäas 1:1",
			"Micha 1:1",
			"Mich 1:1",
			"Mic 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (deu)", () => {
		expect(p.parse("Nahum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (deu)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (deu)", () => {
		expect(p.parse("Habakuk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hab 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (deu)", () => {
		const samples = [
			"Habakuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (deu)", () => {
		expect(p.parse("Zephanja 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefanja 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zeph 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zef 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (deu)", () => {
		const samples = [
			"Zephanja 1:1",
			"Zefanja 1:1",
			"Zeph 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (deu)", () => {
		expect(p.parse("Haggai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hagg 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (deu)", () => {
		const samples = [
			"Haggai 1:1",
			"Hagg 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (deu)", () => {
		expect(p.parse("Zacharias 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Sacharja 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Sach 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zech 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (deu)", () => {
		const samples = [
			"Zacharias 1:1",
			"Sacharja 1:1",
			"Sach 1:1",
			"Zech 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (deu)", () => {
		expect(p.parse("Malachias 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Maleachi 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (deu)", () => {
		const samples = [
			"Malachias 1:1",
			"Maleachi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (deu)", () => {
		expect(p.parse("Das Evangelium nach Matthaeus 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Das Evangelium nach Matthäus 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Das Evangelium nach. Matthaeus 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Das Evangelium nach. Matthäus 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Evangelium nach Matthaeus 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Evangelium nach Matthäus 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Evangelium nach. Matthaeus 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Evangelium nach. Matthäus 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthaeus 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthäus 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthaeusevangelium 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthäusevangelium 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mt 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (deu)", () => {
		const samples = [
			"Das Evangelium nach Matthaeus 1:1",
			"Das Evangelium nach Matthäus 1:1",
			"Das Evangelium nach. Matthaeus 1:1",
			"Das Evangelium nach. Matthäus 1:1",
			"Evangelium nach Matthaeus 1:1",
			"Evangelium nach Matthäus 1:1",
			"Evangelium nach. Matthaeus 1:1",
			"Evangelium nach. Matthäus 1:1",
			"Matthaeus 1:1",
			"Matthäus 1:1",
			"Matthaeusevangelium 1:1",
			"Matthäusevangelium 1:1",
			"Matt 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (deu)", () => {
		expect(p.parse("Das Evangelium nach Markus 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Das Evangelium nach. Markus 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Evangelium nach Markus 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Evangelium nach. Markus 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markus 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markusevangelium 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mk 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (deu)", () => {
		const samples = [
			"Das Evangelium nach Markus 1:1",
			"Das Evangelium nach. Markus 1:1",
			"Evangelium nach Markus 1:1",
			"Evangelium nach. Markus 1:1",
			"Markus 1:1",
			"Markusevangelium 1:1",
			"Mark 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (deu)", () => {
		expect(p.parse("Das Evangelium nach Lukas 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Das Evangelium nach. Lukas 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Evangelium nach Lukas 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Evangelium nach. Lukas 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukas 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukasevangelium 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lk 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (deu)", () => {
		const samples = [
			"Das Evangelium nach Lukas 1:1",
			"Das Evangelium nach. Lukas 1:1",
			"Evangelium nach Lukas 1:1",
			"Evangelium nach. Lukas 1:1",
			"Lukas 1:1",
			"Lukasevangelium 1:1",
			"Luke 1:1",
			"Luk 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (deu)", () => {
		expect(p.parse("1. Johannes 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Johannes 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Joh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Joh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Erste Johannes 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Erste. Johannes 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Ersten Johannes 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Ersten. Johannes 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Erster Johannes 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Erster. Johannes 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Erstes Johannes 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Erstes. Johannes 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (deu)", () => {
		const samples = [
			"1. Johannes 1:1",
			"1 Johannes 1:1",
			"1. Joh 1:1",
			"1. Jo 1:1",
			"1 Joh 1:1",
			"1John 1:1",
			"1 Jo 1:1",
			"Erste Johannes 1:1",
			"Erste. Johannes 1:1",
			"Ersten Johannes 1:1",
			"Ersten. Johannes 1:1",
			"Erster Johannes 1:1",
			"Erster. Johannes 1:1",
			"Erstes Johannes 1:1",
			"Erstes. Johannes 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (deu)", () => {
		expect(p.parse("2. Johannes 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Johannes 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Joh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Joh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Zweite Johannes 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Zweite. Johannes 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Zweiten Johannes 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Zweiten. Johannes 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Zweiter Johannes 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Zweiter. Johannes 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Zweites Johannes 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Zweites. Johannes 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (deu)", () => {
		const samples = [
			"2. Johannes 1:1",
			"2 Johannes 1:1",
			"2. Joh 1:1",
			"2. Jo 1:1",
			"2 Joh 1:1",
			"2John 1:1",
			"2 Jo 1:1",
			"Zweite Johannes 1:1",
			"Zweite. Johannes 1:1",
			"Zweiten Johannes 1:1",
			"Zweiten. Johannes 1:1",
			"Zweiter Johannes 1:1",
			"Zweiter. Johannes 1:1",
			"Zweites Johannes 1:1",
			"Zweites. Johannes 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (deu)", () => {
		expect(p.parse("3. Johannes 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Johannes 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Joh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Jo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Joh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Dritte Johannes 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Dritte. Johannes 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Dritten Johannes 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Dritten. Johannes 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Dritter Johannes 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Dritter. Johannes 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Drittes Johannes 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Drittes. Johannes 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (deu)", () => {
		const samples = [
			"3. Johannes 1:1",
			"3 Johannes 1:1",
			"3. Joh 1:1",
			"3. Jo 1:1",
			"3 Joh 1:1",
			"3John 1:1",
			"3 Jo 1:1",
			"Dritte Johannes 1:1",
			"Dritte. Johannes 1:1",
			"Dritten Johannes 1:1",
			"Dritten. Johannes 1:1",
			"Dritter Johannes 1:1",
			"Dritter. Johannes 1:1",
			"Drittes Johannes 1:1",
			"Drittes. Johannes 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (deu)", () => {
		expect(p.parse("Das Evangelium nach Johannes 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Das Evangelium nach. Johannes 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Evangelium nach Johannes 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Evangelium nach. Johannes 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Johannes 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Johannesevangelium 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Joh 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (deu)", () => {
		const samples = [
			"Das Evangelium nach Johannes 1:1",
			"Das Evangelium nach. Johannes 1:1",
			"Evangelium nach Johannes 1:1",
			"Evangelium nach. Johannes 1:1",
			"Johannes 1:1",
			"Johannesevangelium 1:1",
			"John 1:1",
			"Joh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (deu)", () => {
		expect(p.parse("Apostelgeschichte 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Acts 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Apg 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (deu)", () => {
		const samples = [
			"Apostelgeschichte 1:1",
			"Acts 1:1",
			"Apg 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (deu)", () => {
		expect(p.parse("Roemer 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Römer 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Roem 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Röm 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rm 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (deu)", () => {
		const samples = [
			"Roemer 1:1",
			"Römer 1:1",
			"Roem 1:1",
			"Rom 1:1",
			"Röm 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (deu)", () => {
		expect(p.parse("Erste Korinther 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Erste. Korinther 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Ersten Korinther 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Ersten. Korinther 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Erster Korinther 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Erster. Korinther 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Erstes Korinther 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Erstes. Korinther 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korinther 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korinther 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Cor 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (deu)", () => {
		const samples = [
			"Erste Korinther 1:1",
			"Erste. Korinther 1:1",
			"Ersten Korinther 1:1",
			"Ersten. Korinther 1:1",
			"Erster Korinther 1:1",
			"Erster. Korinther 1:1",
			"Erstes Korinther 1:1",
			"Erstes. Korinther 1:1",
			"1 Korinther 1:1",
			"1. Korinther 1:1",
			"1. Kor 1:1",
			"1 Kor 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (deu)", () => {
		expect(p.parse("Zweite Korinther 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Zweite. Korinther 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Zweiten Korinther 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Zweiten. Korinther 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Zweiter Korinther 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Zweiter. Korinther 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Zweites Korinther 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Zweites. Korinther 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korinther 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korinther 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Cor 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (deu)", () => {
		const samples = [
			"Zweite Korinther 1:1",
			"Zweite. Korinther 1:1",
			"Zweiten Korinther 1:1",
			"Zweiten. Korinther 1:1",
			"Zweiter Korinther 1:1",
			"Zweiter. Korinther 1:1",
			"Zweites Korinther 1:1",
			"Zweites. Korinther 1:1",
			"2 Korinther 1:1",
			"2. Korinther 1:1",
			"2. Kor 1:1",
			"2 Kor 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (deu)", () => {
		expect(p.parse("Galater 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (deu)", () => {
		const samples = [
			"Galater 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (deu)", () => {
		expect(p.parse("Epheser 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eph 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (deu)", () => {
		const samples = [
			"Epheser 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (deu)", () => {
		expect(p.parse("Philipper 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phil 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (deu)", () => {
		const samples = [
			"Philipper 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (deu)", () => {
		expect(p.parse("Kolosser 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Col 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kol 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (deu)", () => {
		const samples = [
			"Kolosser 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (deu)", () => {
		expect(p.parse("Erste Thessalonicher 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Erste. Thessalonicher 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Ersten Thessalonicher 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Ersten. Thessalonicher 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Erster Thessalonicher 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Erster. Thessalonicher 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Erstes Thessalonicher 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Erstes. Thessalonicher 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonicher 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonicher 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Th 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Th 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (deu)", () => {
		const samples = [
			"Erste Thessalonicher 1:1",
			"Erste. Thessalonicher 1:1",
			"Ersten Thessalonicher 1:1",
			"Ersten. Thessalonicher 1:1",
			"Erster Thessalonicher 1:1",
			"Erster. Thessalonicher 1:1",
			"Erstes Thessalonicher 1:1",
			"Erstes. Thessalonicher 1:1",
			"1 Thessalonicher 1:1",
			"1. Thessalonicher 1:1",
			"1. Thess 1:1",
			"1 Thess 1:1",
			"1Thess 1:1",
			"1. Th 1:1",
			"1 Th 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (deu)", () => {
		expect(p.parse("Zweite Thessalonicher 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Zweite. Thessalonicher 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Zweiten Thessalonicher 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Zweiten. Thessalonicher 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Zweiter Thessalonicher 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Zweiter. Thessalonicher 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Zweites Thessalonicher 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Zweites. Thessalonicher 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonicher 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonicher 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Th 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Th 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (deu)", () => {
		const samples = [
			"Zweite Thessalonicher 1:1",
			"Zweite. Thessalonicher 1:1",
			"Zweiten Thessalonicher 1:1",
			"Zweiten. Thessalonicher 1:1",
			"Zweiter Thessalonicher 1:1",
			"Zweiter. Thessalonicher 1:1",
			"Zweites Thessalonicher 1:1",
			"Zweites. Thessalonicher 1:1",
			"2 Thessalonicher 1:1",
			"2. Thessalonicher 1:1",
			"2. Thess 1:1",
			"2 Thess 1:1",
			"2Thess 1:1",
			"2. Th 1:1",
			"2 Th 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (deu)", () => {
		expect(p.parse("Erste Timotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Erste. Timotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Ersten Timotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Ersten. Timotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Erster Timotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Erster. Timotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Erstes Timotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Erstes. Timotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Tim 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (deu)", () => {
		const samples = [
			"Erste Timotheus 1:1",
			"Erste. Timotheus 1:1",
			"Ersten Timotheus 1:1",
			"Ersten. Timotheus 1:1",
			"Erster Timotheus 1:1",
			"Erster. Timotheus 1:1",
			"Erstes Timotheus 1:1",
			"Erstes. Timotheus 1:1",
			"1 Timotheus 1:1",
			"1. Timotheus 1:1",
			"1. Tim 1:1",
			"1 Tim 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (deu)", () => {
		expect(p.parse("Zweite Timotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Zweite. Timotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Zweiten Timotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Zweiten. Timotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Zweiter Timotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Zweiter. Timotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Zweites Timotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Zweites. Timotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tim 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (deu)", () => {
		const samples = [
			"Zweite Timotheus 1:1",
			"Zweite. Timotheus 1:1",
			"Zweiten Timotheus 1:1",
			"Zweiten. Timotheus 1:1",
			"Zweiter Timotheus 1:1",
			"Zweiter. Timotheus 1:1",
			"Zweites Timotheus 1:1",
			"Zweites. Timotheus 1:1",
			"2 Timotheus 1:1",
			"2. Timotheus 1:1",
			"2. Tim 1:1",
			"2 Tim 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (deu)", () => {
		expect(p.parse("Titus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tit 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (deu)", () => {
		const samples = [
			"Titus 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (deu)", () => {
		expect(p.parse("Philemon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phlm 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (deu)", () => {
		const samples = [
			"Philemon 1:1",
			"Phlm 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (deu)", () => {
		expect(p.parse("Hebraeer 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebräer 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebr 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heb 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hb 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (deu)", () => {
		const samples = [
			"Hebraeer 1:1",
			"Hebräer 1:1",
			"Hebr 1:1",
			"Heb 1:1",
			"Hb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (deu)", () => {
		expect(p.parse("Jakobusbrief 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jakobus 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jas 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jak 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jk 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (deu)", () => {
		const samples = [
			"Jakobusbrief 1:1",
			"Jakobus 1:1",
			"Jas 1:1",
			"Jak 1:1",
			"Jk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (deu)", () => {
		expect(p.parse("Erste Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Erste. Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Ersten Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Ersten. Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Erster Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Erster. Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Erstes Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Erstes. Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Petr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Petr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pet 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (deu)", () => {
		const samples = [
			"Erste Petrus 1:1",
			"Erste. Petrus 1:1",
			"Ersten Petrus 1:1",
			"Ersten. Petrus 1:1",
			"Erster Petrus 1:1",
			"Erster. Petrus 1:1",
			"Erstes Petrus 1:1",
			"Erstes. Petrus 1:1",
			"1 Petrus 1:1",
			"1. Petrus 1:1",
			"1. Petr 1:1",
			"1. Pet 1:1",
			"1 Petr 1:1",
			"1 Pet 1:1",
			"1. Pt 1:1",
			"1 Pt 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (deu)", () => {
		expect(p.parse("Zweite Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Zweite. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Zweiten Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Zweiten. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Zweiter Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Zweiter. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Zweites Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Zweites. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Petr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Petr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pet 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (deu)", () => {
		const samples = [
			"Zweite Petrus 1:1",
			"Zweite. Petrus 1:1",
			"Zweiten Petrus 1:1",
			"Zweiten. Petrus 1:1",
			"Zweiter Petrus 1:1",
			"Zweiter. Petrus 1:1",
			"Zweites Petrus 1:1",
			"Zweites. Petrus 1:1",
			"2 Petrus 1:1",
			"2. Petrus 1:1",
			"2. Petr 1:1",
			"2. Pet 1:1",
			"2 Petr 1:1",
			"2 Pet 1:1",
			"2. Pt 1:1",
			"2 Pt 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (deu)", () => {
		expect(p.parse("Judas 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jude 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jud 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (deu)", () => {
		const samples = [
			"Judas 1:1",
			"Jude 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Tob (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (deu)", () => {
		expect(p.parse("Tobias 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tobit 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tob 1:1").osis()).toEqual("Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (deu)", () => {
		const samples = [
			"Tobias 1:1",
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jdt (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (deu)", () => {
		expect(p.parse("Judit 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Jdt 1:1").osis()).toEqual("Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (deu)", () => {
		const samples = [
			"Judit 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bar (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (deu)", () => {
		expect(p.parse("Baruch 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Bar 1:1").osis()).toEqual("Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (deu)", () => {
		const samples = [
			"Baruch 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sus (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (deu)", () => {
		expect(p.parse("Susanna 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Sus 1:1").osis()).toEqual("Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (deu)", () => {
		const samples = [
			"Susanna 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Macc (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (deu)", () => {
		expect(p.parse("Erste Makkabaeer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Erste Makkabäer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Erste. Makkabaeer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Erste. Makkabäer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Ersten Makkabaeer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Ersten Makkabäer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Ersten. Makkabaeer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Ersten. Makkabäer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Erster Makkabaeer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Erster Makkabäer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Erster. Makkabaeer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Erster. Makkabäer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Erstes Makkabaeer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Erstes Makkabäer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Erstes. Makkabaeer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Erstes. Makkabäer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Makkabaeer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Makkabäer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Makkabaeer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Makkabäer 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Makk 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Makk 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1Macc 1:1").osis()).toEqual("1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (deu)", () => {
		const samples = [
			"Erste Makkabaeer 1:1",
			"Erste Makkabäer 1:1",
			"Erste. Makkabaeer 1:1",
			"Erste. Makkabäer 1:1",
			"Ersten Makkabaeer 1:1",
			"Ersten Makkabäer 1:1",
			"Ersten. Makkabaeer 1:1",
			"Ersten. Makkabäer 1:1",
			"Erster Makkabaeer 1:1",
			"Erster Makkabäer 1:1",
			"Erster. Makkabaeer 1:1",
			"Erster. Makkabäer 1:1",
			"Erstes Makkabaeer 1:1",
			"Erstes Makkabäer 1:1",
			"Erstes. Makkabaeer 1:1",
			"Erstes. Makkabäer 1:1",
			"1 Makkabaeer 1:1",
			"1 Makkabäer 1:1",
			"1. Makkabaeer 1:1",
			"1. Makkabäer 1:1",
			"1. Makk 1:1",
			"1 Makk 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Macc (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (deu)", () => {
		expect(p.parse("Zweite Makkabaeer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweite Makkabäer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweite. Makkabaeer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweite. Makkabäer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweiten Makkabaeer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweiten Makkabäer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweiten. Makkabaeer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweiten. Makkabäer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweiter Makkabaeer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweiter Makkabäer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweiter. Makkabaeer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweiter. Makkabäer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweites Makkabaeer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweites Makkabäer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweites. Makkabaeer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Zweites. Makkabäer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Makkabaeer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Makkabäer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Makkabaeer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Makkabäer 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Makk 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Makk 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2Macc 1:1").osis()).toEqual("2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (deu)", () => {
		const samples = [
			"Zweite Makkabaeer 1:1",
			"Zweite Makkabäer 1:1",
			"Zweite. Makkabaeer 1:1",
			"Zweite. Makkabäer 1:1",
			"Zweiten Makkabaeer 1:1",
			"Zweiten Makkabäer 1:1",
			"Zweiten. Makkabaeer 1:1",
			"Zweiten. Makkabäer 1:1",
			"Zweiter Makkabaeer 1:1",
			"Zweiter Makkabäer 1:1",
			"Zweiter. Makkabaeer 1:1",
			"Zweiter. Makkabäer 1:1",
			"Zweites Makkabaeer 1:1",
			"Zweites Makkabäer 1:1",
			"Zweites. Makkabaeer 1:1",
			"Zweites. Makkabäer 1:1",
			"2 Makkabaeer 1:1",
			"2 Makkabäer 1:1",
			"2. Makkabaeer 1:1",
			"2. Makkabäer 1:1",
			"2. Makk 1:1",
			"2 Makk 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3Macc (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (deu)", () => {
		expect(p.parse("Dritte Makkabaeer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Dritte Makkabäer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Dritte. Makkabaeer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Dritte. Makkabäer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Dritten Makkabaeer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Dritten Makkabäer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Dritten. Makkabaeer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Dritten. Makkabäer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Dritter Makkabaeer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Dritter Makkabäer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Dritter. Makkabaeer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Dritter. Makkabäer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Drittes Makkabaeer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Drittes Makkabäer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Drittes. Makkabaeer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Drittes. Makkabäer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Makkabaeer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Makkabäer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Makkabaeer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Makkabäer 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Makk 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Makk 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3Macc 1:1").osis()).toEqual("3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (deu)", () => {
		const samples = [
			"Dritte Makkabaeer 1:1",
			"Dritte Makkabäer 1:1",
			"Dritte. Makkabaeer 1:1",
			"Dritte. Makkabäer 1:1",
			"Dritten Makkabaeer 1:1",
			"Dritten Makkabäer 1:1",
			"Dritten. Makkabaeer 1:1",
			"Dritten. Makkabäer 1:1",
			"Dritter Makkabaeer 1:1",
			"Dritter Makkabäer 1:1",
			"Dritter. Makkabaeer 1:1",
			"Dritter. Makkabäer 1:1",
			"Drittes Makkabaeer 1:1",
			"Drittes Makkabäer 1:1",
			"Drittes. Makkabaeer 1:1",
			"Drittes. Makkabäer 1:1",
			"3 Makkabaeer 1:1",
			"3 Makkabäer 1:1",
			"3. Makkabaeer 1:1",
			"3. Makkabäer 1:1",
			"3. Makk 1:1",
			"3 Makk 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 4Macc (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (deu)", () => {
		expect(p.parse("Vierte Makkabaeer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Vierte Makkabäer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Vierte. Makkabaeer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Vierte. Makkabäer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Vierten Makkabaeer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Vierten Makkabäer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Vierten. Makkabaeer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Vierten. Makkabäer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Viertes Makkabaeer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Viertes Makkabäer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Viertes. Makkabaeer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Viertes. Makkabäer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Makkabaeer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Makkabäer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Makkabaeer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Makkabäer 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Makk 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Makk 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4Macc 1:1").osis()).toEqual("4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (deu)", () => {
		const samples = [
			"Vierte Makkabaeer 1:1",
			"Vierte Makkabäer 1:1",
			"Vierte. Makkabaeer 1:1",
			"Vierte. Makkabäer 1:1",
			"Vierten Makkabaeer 1:1",
			"Vierten Makkabäer 1:1",
			"Vierten. Makkabaeer 1:1",
			"Vierten. Makkabäer 1:1",
			"Viertes Makkabaeer 1:1",
			"Viertes Makkabäer 1:1",
			"Viertes. Makkabaeer 1:1",
			"Viertes. Makkabäer 1:1",
			"4 Makkabaeer 1:1",
			"4 Makkabäer 1:1",
			"4. Makkabaeer 1:1",
			"4. Makkabäer 1:1",
			"4. Makk 1:1",
			"4 Makk 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle ranges (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (deu)", () => {
		expect(p.parse("Titus 1:1 bis 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Matt 1bis2").osis()).toEqual("Matt.1-Matt.2");
		expect(p.parse("Phlm 2 bis 3").osis()).toEqual("Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (deu)", () => {
		expect(p.parse("Titus 1:1, Kapiteln 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 Kapiteln 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, Kapitel 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 Kapitel 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, Kap. 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 Kap. 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, Kap 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 Kap 6").osis()).toEqual("Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (deu)", () => {
		expect(p.parse("Exod 1:1 Versen 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm Versen 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 Verses 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm Verses 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 Verse 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm Verse 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 Vers. 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm Vers. 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 Vers 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm Vers 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 Vs. 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm Vs. 6").osis()).toEqual("Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (deu)", () => {
		expect(p.parse("Exod 1:1 und siehe auch 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 und siehe auch 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 und siehe 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 und siehe 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 und auch 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 und auch 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 sowie auch 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 sowie auch 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 siehe auch 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 siehe auch 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 siehe 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 siehe 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (deu)", () => {
		expect(p.parse("Ps 3 Titel, 4:2, 5:Titel").osis()).toEqual("Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (deu)", () => {
		expect(p.parse("Rev 3ff, 4:2ff").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle 'next' (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'next' (deu)", () => {
		expect(p.parse("Rev 3:1f, 4:2f").osis()).toEqual("Rev.3.1-Rev.3.2,Rev.4.2-Rev.4.3");
		expect(p.parse("Jude 1f, 2f").osis()).toEqual("Jude.1.1-Jude.1.2,Jude.1.2-Jude.1.3");
		expect(p.parse("Gen 1:31f").osis()).toEqual("Gen.1.31-Gen.2.1");
	});
});
describe("Parser helper should handle translations (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (deu)", () => {
		expect(p.parse("Lev 1 (ELB)").osis_and_translations()).toEqual([["Lev.1","ELB"]]);
		expect(p.parse("Lev 1 (HFA)").osis_and_translations()).toEqual([["Lev.1","HFA"]]);
		expect(p.parse("Lev 1 (LUTHER)").osis_and_translations()).toEqual([["Lev.1","LUTHER"]]);
		expect(p.parse("Lev 1 (LUTH1545)").osis_and_translations()).toEqual([["Lev.1","LUTH1545"]]);
		expect(p.parse("Lev 1 (SCH1950)").osis_and_translations()).toEqual([["Lev.1","SCH1950"]]);
		expect(p.parse("Lev 1 (SCH2000)").osis_and_translations()).toEqual([["Lev.1","SCH2000"]]);
	});
});
describe("Parser helper should handle book ranges (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (deu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1. Johannes bis 3. Johannes").osis()).toEqual("1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (deu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (deu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("—Matt—").osis()).toEqual("Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("“Matt 1:1”").osis()).toEqual("Matt.1.1");
	});
});
