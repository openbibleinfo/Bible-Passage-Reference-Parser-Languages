"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ita.js";

describe("Localized book Gen (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ita)", () => {
		expect(p.parse("Genesi 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gen 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Ge 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ita)", () => {
		const samples = [
			"Genesi 1:1",
			"Gen 1:1",
			"Ge 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ita)", () => {
		expect(p.parse("Esodo 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exod 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Es 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ita)", () => {
		const samples = [
			"Esodo 1:1",
			"Exod 1:1",
			"Es 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bel (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (ita)", () => {
		expect(p.parse("Bel e il Drago 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel 1:1").osis()).toEqual("Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (ita)", () => {
		const samples = [
			"Bel e il Drago 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ita)", () => {
		expect(p.parse("Levitico 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lev 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Le 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lv 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ita)", () => {
		const samples = [
			"Levitico 1:1",
			"Lev 1:1",
			"Le 1:1",
			"Lv 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ita)", () => {
		expect(p.parse("Numeri 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Num 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Nm 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Nu 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (ita)", () => {
		const samples = [
			"Numeri 1:1",
			"Num 1:1",
			"Nm 1:1",
			"Nu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sir (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (ita)", () => {
		expect(p.parse("Sapienza di Siracide 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sapienza di Sirach 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Ecclesiastico 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Siracide 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Siràcide 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sir 1:1").osis()).toEqual("Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (ita)", () => {
		const samples = [
			"Sapienza di Siracide 1:1",
			"Sapienza di Sirach 1:1",
			"Ecclesiastico 1:1",
			"Siracide 1:1",
			"Siràcide 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Wis (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (ita)", () => {
		expect(p.parse("Sapienza di Salomone 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Sapienza 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Sap 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wis 1:1").osis()).toEqual("Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (ita)", () => {
		const samples = [
			"Sapienza di Salomone 1:1",
			"Sapienza 1:1",
			"Sap 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ita)", () => {
		expect(p.parse("Lamentazioni 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lam 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("La 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ita)", () => {
		const samples = [
			"Lamentazioni 1:1",
			"Lam 1:1",
			"La 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book EpJer (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (ita)", () => {
		expect(p.parse("Lettera di Geremia 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Let-ger 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("EpJer 1:1").osis()).toEqual("EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (ita)", () => {
		const samples = [
			"Lettera di Geremia 1:1",
			"Let-ger 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ita)", () => {
		expect(p.parse("Apocalisse di Giovanni 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Rivelazione 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Apocalisse 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Rev 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Riv 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Ap 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ita)", () => {
		const samples = [
			"Apocalisse di Giovanni 1:1",
			"Rivelazione 1:1",
			"Apocalisse 1:1",
			"Rev 1:1",
			"Riv 1:1",
			"Ap 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrMan (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (ita)", () => {
		expect(p.parse("Orazione di Manasse Re di Giuda 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Preghiera di Manasse 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Orazione di Manasse 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("PrMan 1:1").osis()).toEqual("PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (ita)", () => {
		const samples = [
			"Orazione di Manasse Re di Giuda 1:1",
			"Preghiera di Manasse 1:1",
			"Orazione di Manasse 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ita)", () => {
		expect(p.parse("Deuteronomio 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deut 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("De 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Dt 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ita)", () => {
		const samples = [
			"Deuteronomio 1:1",
			"Deut 1:1",
			"De 1:1",
			"Dt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ita)", () => {
		expect(p.parse("Giosuè 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Giosué 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Josh 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Gs 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ita)", () => {
		const samples = [
			"Giosuè 1:1",
			"Giosué 1:1",
			"Josh 1:1",
			"Gs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ita)", () => {
		expect(p.parse("Giudici 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Judg 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Gdc 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ita)", () => {
		const samples = [
			"Giudici 1:1",
			"Judg 1:1",
			"Gdc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ita)", () => {
		expect(p.parse("Ruth 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rut 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rt 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Ru 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ita)", () => {
		const samples = [
			"Ruth 1:1",
			"Rut 1:1",
			"Rt 1:1",
			"Ru 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Esd (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (ita)", () => {
		expect(p.parse("Primo Ésdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Primo. Ésdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Prima Ésdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Prima. Ésdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1° Ésdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1°. Ésdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Ésdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Ésdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I Ésdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I. Ésdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Esdra greco 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Primo Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Primo. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Prima Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Prima. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1° Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1°. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Terzo Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Terzo. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Terza Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Terza. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("3° Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("3°. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("3 Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("3. Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("III Esdra 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("III. Esdra 1:1").osis()).toEqual("1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (ita)", () => {
		const samples = [
			"Primo Ésdras 1:1",
			"Primo. Ésdras 1:1",
			"Prima Ésdras 1:1",
			"Prima. Ésdras 1:1",
			"1° Ésdras 1:1",
			"1°. Ésdras 1:1",
			"1 Ésdras 1:1",
			"1. Ésdras 1:1",
			"I Ésdras 1:1",
			"I. Ésdras 1:1",
			"Esdra greco 1:1",
			"1 Esdra 1:1",
			"1 Esd 1:1",
			"1Esd 1:1",
			"Primo Esdra 1:1",
			"Primo. Esdra 1:1",
			"Prima Esdra 1:1",
			"Prima. Esdra 1:1",
			"1° Esdra 1:1",
			"1°. Esdra 1:1",
			"1. Esdra 1:1",
			"I Esdra 1:1",
			"I. Esdra 1:1",
			"Terzo Esdra 1:1",
			"Terzo. Esdra 1:1",
			"Terza Esdra 1:1",
			"Terza. Esdra 1:1",
			"3° Esdra 1:1",
			"3°. Esdra 1:1",
			"3 Esdra 1:1",
			"3. Esdra 1:1",
			"III Esdra 1:1",
			"III. Esdra 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Esd (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (ita)", () => {
		expect(p.parse("Secondo Ésdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Secondo. Ésdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Seconda Ésdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Seconda. Ésdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2° Ésdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2°. Ésdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Ésdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Ésdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II Ésdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II. Ésdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Quarto Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Quarto. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Quarta Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Quarta. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("4° Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("4°. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("4 Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("4. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("IV Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("IV. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Secondo Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Secondo. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Seconda Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Seconda. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2° Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2°. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II Esdra 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II. Esdra 1:1").osis()).toEqual("2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (ita)", () => {
		const samples = [
			"Secondo Ésdras 1:1",
			"Secondo. Ésdras 1:1",
			"Seconda Ésdras 1:1",
			"Seconda. Ésdras 1:1",
			"2° Ésdras 1:1",
			"2°. Ésdras 1:1",
			"2 Ésdras 1:1",
			"2. Ésdras 1:1",
			"II Ésdras 1:1",
			"II. Ésdras 1:1",
			"2 Esdra 1:1",
			"2 Esd 1:1",
			"2Esd 1:1",
			"Quarto Esdra 1:1",
			"Quarto. Esdra 1:1",
			"Quarta Esdra 1:1",
			"Quarta. Esdra 1:1",
			"4° Esdra 1:1",
			"4°. Esdra 1:1",
			"4 Esdra 1:1",
			"4. Esdra 1:1",
			"IV Esdra 1:1",
			"IV. Esdra 1:1",
			"Secondo Esdra 1:1",
			"Secondo. Esdra 1:1",
			"Seconda Esdra 1:1",
			"Seconda. Esdra 1:1",
			"2° Esdra 1:1",
			"2°. Esdra 1:1",
			"2. Esdra 1:1",
			"II Esdra 1:1",
			"II. Esdra 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ita)", () => {
		expect(p.parse("Esdra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Esd 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ed 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ita)", () => {
		const samples = [
			"Esdra 1:1",
			"Ezra 1:1",
			"Esd 1:1",
			"Ed 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ita)", () => {
		expect(p.parse("Isaia 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Is 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ita)", () => {
		const samples = [
			"Isaia 1:1",
			"Isa 1:1",
			"Is 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ita)", () => {
		expect(p.parse("Primo Samuele 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Primo. Samuele 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Prima Samuele 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Prima. Samuele 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1° Samuele 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1°. Samuele 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuele 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samuele 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Samuele 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Samuele 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 S 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ita)", () => {
		const samples = [
			"Primo Samuele 1:1",
			"Primo. Samuele 1:1",
			"Prima Samuele 1:1",
			"Prima. Samuele 1:1",
			"1° Samuele 1:1",
			"1°. Samuele 1:1",
			"1 Samuele 1:1",
			"1. Samuele 1:1",
			"I Samuele 1:1",
			"I. Samuele 1:1",
			"1 Sam 1:1",
			"1Sam 1:1",
			"1 S 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ita)", () => {
		expect(p.parse("Secondo Samuele 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Secondo. Samuele 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Seconda Samuele 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Seconda. Samuele 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2° Samuele 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2°. Samuele 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuele 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samuele 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samuele 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samuele 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 S 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ita)", () => {
		const samples = [
			"Secondo Samuele 1:1",
			"Secondo. Samuele 1:1",
			"Seconda Samuele 1:1",
			"Seconda. Samuele 1:1",
			"2° Samuele 1:1",
			"2°. Samuele 1:1",
			"2 Samuele 1:1",
			"2. Samuele 1:1",
			"II Samuele 1:1",
			"II. Samuele 1:1",
			"2 Sam 1:1",
			"2Sam 1:1",
			"2 S 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ita)", () => {
		expect(p.parse("Primo Re 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Primo. Re 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Prima Re 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Prima. Re 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1° Re 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1°. Re 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Re 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Re 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Re 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Re 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Kgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 R 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ita)", () => {
		const samples = [
			"Primo Re 1:1",
			"Primo. Re 1:1",
			"Prima Re 1:1",
			"Prima. Re 1:1",
			"1° Re 1:1",
			"1°. Re 1:1",
			"1 Re 1:1",
			"1. Re 1:1",
			"I Re 1:1",
			"I. Re 1:1",
			"1Kgs 1:1",
			"1 R 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ita)", () => {
		expect(p.parse("Secondo Re 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Secondo. Re 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Seconda Re 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Seconda. Re 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2° Re 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2°. Re 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Re 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Re 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Re 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Re 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Kgs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 R 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ita)", () => {
		const samples = [
			"Secondo Re 1:1",
			"Secondo. Re 1:1",
			"Seconda Re 1:1",
			"Seconda. Re 1:1",
			"2° Re 1:1",
			"2°. Re 1:1",
			"2 Re 1:1",
			"2. Re 1:1",
			"II Re 1:1",
			"II. Re 1:1",
			"2Kgs 1:1",
			"2 R 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ita)", () => {
		expect(p.parse("Primo Cronache 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Primo. Cronache 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Prima Cronache 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Prima. Cronache 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1° Cronache 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1°. Cronache 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Cronache 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Cronache 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Cronache 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Cronache 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Cr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Chr 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ita)", () => {
		const samples = [
			"Primo Cronache 1:1",
			"Primo. Cronache 1:1",
			"Prima Cronache 1:1",
			"Prima. Cronache 1:1",
			"1° Cronache 1:1",
			"1°. Cronache 1:1",
			"1 Cronache 1:1",
			"1. Cronache 1:1",
			"I Cronache 1:1",
			"I. Cronache 1:1",
			"1 Cr 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ita)", () => {
		expect(p.parse("Secondo Cronache 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Secondo. Cronache 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Seconda Cronache 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Seconda. Cronache 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2° Cronache 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2°. Cronache 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Cronache 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Cronache 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Cronache 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Cronache 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Cr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Chr 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ita)", () => {
		const samples = [
			"Secondo Cronache 1:1",
			"Secondo. Cronache 1:1",
			"Seconda Cronache 1:1",
			"Seconda. Cronache 1:1",
			"2° Cronache 1:1",
			"2°. Cronache 1:1",
			"2 Cronache 1:1",
			"2. Cronache 1:1",
			"II Cronache 1:1",
			"II. Cronache 1:1",
			"2 Cr 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ita)", () => {
		expect(p.parse("Neemia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Neh 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Ne 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ita)", () => {
		const samples = [
			"Neemia 1:1",
			"Neh 1:1",
			"Ne 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book GkEsth (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (ita)", () => {
		expect(p.parse("Ester (versione greca) 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Ester (greco) 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Ester greco 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("GkEsth 1:1").osis()).toEqual("GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (ita)", () => {
		const samples = [
			"Ester (versione greca) 1:1",
			"Ester (greco) 1:1",
			"Ester greco 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ita)", () => {
		expect(p.parse("Ester 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esth 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Est 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Et 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ita)", () => {
		const samples = [
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
			"Et 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ita)", () => {
		expect(p.parse("Giobbe 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Job 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Gb 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (ita)", () => {
		const samples = [
			"Giobbe 1:1",
			"Job 1:1",
			"Gb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ita)", () => {
		expect(p.parse("Salmi 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Salmo 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Sal 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ps 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Sl 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ita)", () => {
		const samples = [
			"Salmi 1:1",
			"Salmo 1:1",
			"Sal 1:1",
			"Ps 1:1",
			"Sl 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrAzar (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (ita)", () => {
		expect(p.parse("Preghiera di Azaria 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("PrAzar 1:1").osis()).toEqual("PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (ita)", () => {
		const samples = [
			"Preghiera di Azaria 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ita)", () => {
		expect(p.parse("Proverbi 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prov 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Pr 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ita)", () => {
		const samples = [
			"Proverbi 1:1",
			"Prov 1:1",
			"Pr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ita)", () => {
		expect(p.parse("Ecclesiaste 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Qohèlet 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Qoelet 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Qoèlet 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eccl 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecc 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ec 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Qo 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ita)", () => {
		const samples = [
			"Ecclesiaste 1:1",
			"Qohèlet 1:1",
			"Qoelet 1:1",
			"Qoèlet 1:1",
			"Eccl 1:1",
			"Ecc 1:1",
			"Ec 1:1",
			"Qo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book SgThree (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (ita)", () => {
		expect(p.parse("Cantico dei tre giovani nella fornace 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Cantico dei tre fanciulli 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("SgThree 1:1").osis()).toEqual("SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (ita)", () => {
		const samples = [
			"Cantico dei tre giovani nella fornace 1:1",
			"Cantico dei tre fanciulli 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ita)", () => {
		expect(p.parse("Cantico dei Cantici 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Cantico di Salomone 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Cantico dei cantici 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Cantico 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ca 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ct 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (ita)", () => {
		const samples = [
			"Cantico dei Cantici 1:1",
			"Cantico di Salomone 1:1",
			"Cantico dei cantici 1:1",
			"Cantico 1:1",
			"Song 1:1",
			"Ca 1:1",
			"Ct 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ita)", () => {
		expect(p.parse("Jeremiah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Geremia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ger 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jer 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Gr 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ita)", () => {
		const samples = [
			"Jeremiah 1:1",
			"Geremia 1:1",
			"Ger 1:1",
			"Jer 1:1",
			"Gr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ita)", () => {
		expect(p.parse("Ezechiele 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezek 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ez 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ita)", () => {
		const samples = [
			"Ezechiele 1:1",
			"Ezek 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ita)", () => {
		expect(p.parse("Daniele 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dan 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Da 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dn 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ita)", () => {
		const samples = [
			"Daniele 1:1",
			"Dan 1:1",
			"Da 1:1",
			"Dn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ita)", () => {
		expect(p.parse("Osea 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hos 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Os 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ita)", () => {
		const samples = [
			"Osea 1:1",
			"Hos 1:1",
			"Os 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ita)", () => {
		expect(p.parse("Gioele 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Gioe 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Joel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Gl 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ita)", () => {
		const samples = [
			"Gioele 1:1",
			"Gioe 1:1",
			"Joel 1:1",
			"Gl 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ita)", () => {
		expect(p.parse("Amos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Am 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ita)", () => {
		const samples = [
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ita)", () => {
		expect(p.parse("Ovadia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Abdia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obad 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Abd 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ad 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ita)", () => {
		const samples = [
			"Ovadia 1:1",
			"Abdia 1:1",
			"Obad 1:1",
			"Abd 1:1",
			"Ad 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ita)", () => {
		expect(p.parse("Giona 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Gio 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Gn 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ita)", () => {
		const samples = [
			"Giona 1:1",
			"Jonah 1:1",
			"Gio 1:1",
			"Gn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ita)", () => {
		expect(p.parse("Michea 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mic 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mi 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ita)", () => {
		const samples = [
			"Michea 1:1",
			"Mic 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ita)", () => {
		expect(p.parse("Nahum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Naum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Na 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ita)", () => {
		const samples = [
			"Nahum 1:1",
			"Naum 1:1",
			"Nah 1:1",
			"Na 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ita)", () => {
		expect(p.parse("Abacuc 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hab 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Ab 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Ac 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ita)", () => {
		const samples = [
			"Abacuc 1:1",
			"Hab 1:1",
			"Ab 1:1",
			"Ac 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ita)", () => {
		expect(p.parse("Sofonia 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zeph 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Sof 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("So 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ita)", () => {
		const samples = [
			"Sofonia 1:1",
			"Zeph 1:1",
			"Sof 1:1",
			"So 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ita)", () => {
		expect(p.parse("Aggeo 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Ag 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ita)", () => {
		const samples = [
			"Aggeo 1:1",
			"Hag 1:1",
			"Ag 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ita)", () => {
		expect(p.parse("Zaccaria 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zech 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zac 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Za 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zc 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ita)", () => {
		const samples = [
			"Zaccaria 1:1",
			"Zech 1:1",
			"Zac 1:1",
			"Za 1:1",
			"Zc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ita)", () => {
		expect(p.parse("Malachia 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Ml 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ita)", () => {
		const samples = [
			"Malachia 1:1",
			"Mal 1:1",
			"Ml 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ita)", () => {
		expect(p.parse("Vangelo di San Matteo 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Vangelo di San. Matteo 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Vangelo di Matteo 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Vangelo di. Matteo 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matteo 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mt 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ita)", () => {
		const samples = [
			"Vangelo di San Matteo 1:1",
			"Vangelo di San. Matteo 1:1",
			"Vangelo di Matteo 1:1",
			"Vangelo di. Matteo 1:1",
			"Matteo 1:1",
			"Matt 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ita)", () => {
		expect(p.parse("Vangelo di San Marco 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Vangelo di San. Marco 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Vangelo di Marco 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Vangelo di. Marco 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marco 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mc 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mr 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ita)", () => {
		const samples = [
			"Vangelo di San Marco 1:1",
			"Vangelo di San. Marco 1:1",
			"Vangelo di Marco 1:1",
			"Vangelo di. Marco 1:1",
			"Marco 1:1",
			"Mark 1:1",
			"Mc 1:1",
			"Mr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ita)", () => {
		expect(p.parse("Vangelo di San Luca 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Vangelo di San. Luca 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Vangelo di Luca 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Vangelo di. Luca 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luca 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lc 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lu 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ita)", () => {
		const samples = [
			"Vangelo di San Luca 1:1",
			"Vangelo di San. Luca 1:1",
			"Vangelo di Luca 1:1",
			"Vangelo di. Luca 1:1",
			"Luca 1:1",
			"Luke 1:1",
			"Lc 1:1",
			"Lu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ita)", () => {
		expect(p.parse("Prima lettera di Giovanni 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Giovanni 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Gv 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Primo Giovanni 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Primo. Giovanni 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Prima Giovanni 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Prima. Giovanni 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1° Giovanni 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1°. Giovanni 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Giovanni 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Giovanni 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Giovanni 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ita)", () => {
		const samples = [
			"Prima lettera di Giovanni 1:1",
			"1 Giovanni 1:1",
			"1John 1:1",
			"1 Gv 1:1",
			"Primo Giovanni 1:1",
			"Primo. Giovanni 1:1",
			"Prima Giovanni 1:1",
			"Prima. Giovanni 1:1",
			"1° Giovanni 1:1",
			"1°. Giovanni 1:1",
			"1. Giovanni 1:1",
			"I Giovanni 1:1",
			"I. Giovanni 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ita)", () => {
		expect(p.parse("Seconda lettera di Giovanni 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Giovanni 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Gv 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Secondo Giovanni 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Secondo. Giovanni 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Seconda Giovanni 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Seconda. Giovanni 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2° Giovanni 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2°. Giovanni 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Giovanni 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Giovanni 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Giovanni 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ita)", () => {
		const samples = [
			"Seconda lettera di Giovanni 1:1",
			"2 Giovanni 1:1",
			"2John 1:1",
			"2 Gv 1:1",
			"Secondo Giovanni 1:1",
			"Secondo. Giovanni 1:1",
			"Seconda Giovanni 1:1",
			"Seconda. Giovanni 1:1",
			"2° Giovanni 1:1",
			"2°. Giovanni 1:1",
			"2. Giovanni 1:1",
			"II Giovanni 1:1",
			"II. Giovanni 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ita)", () => {
		expect(p.parse("Terza lettera di Giovanni 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Giovanni 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Gv 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Terzo Giovanni 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Terzo. Giovanni 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Terza Giovanni 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Terza. Giovanni 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3° Giovanni 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3°. Giovanni 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Giovanni 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Giovanni 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Giovanni 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ita)", () => {
		const samples = [
			"Terza lettera di Giovanni 1:1",
			"3 Giovanni 1:1",
			"3John 1:1",
			"3 Gv 1:1",
			"Terzo Giovanni 1:1",
			"Terzo. Giovanni 1:1",
			"Terza Giovanni 1:1",
			"Terza. Giovanni 1:1",
			"3° Giovanni 1:1",
			"3°. Giovanni 1:1",
			"3. Giovanni 1:1",
			"III Giovanni 1:1",
			"III. Giovanni 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ita)", () => {
		expect(p.parse("Vangelo di San Giovanni 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Vangelo di San. Giovanni 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Vangelo di Giovanni 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Vangelo di. Giovanni 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Giovanni 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gv 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (ita)", () => {
		const samples = [
			"Vangelo di San Giovanni 1:1",
			"Vangelo di San. Giovanni 1:1",
			"Vangelo di Giovanni 1:1",
			"Vangelo di. Giovanni 1:1",
			"Giovanni 1:1",
			"John 1:1",
			"Gv 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ita)", () => {
		expect(p.parse("Atti degli Apostoli 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Acts 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Atti 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("At 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ita)", () => {
		const samples = [
			"Atti degli Apostoli 1:1",
			"Acts 1:1",
			"Atti 1:1",
			"At 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ita)", () => {
		expect(p.parse("Lettera ai Romani 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Romani 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rm 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Ro 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ita)", () => {
		const samples = [
			"Lettera ai Romani 1:1",
			"Romani 1:1",
			"Rom 1:1",
			"Rm 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ita)", () => {
		expect(p.parse("Primo Corinzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Primo. Corinzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Prima Corinzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Prima. Corinzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1° Corinzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1°. Corinzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Prima lettera ai Corinzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Cor 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ita)", () => {
		const samples = [
			"Primo Corinzi 1:1",
			"Primo. Corinzi 1:1",
			"Prima Corinzi 1:1",
			"Prima. Corinzi 1:1",
			"1° Corinzi 1:1",
			"1°. Corinzi 1:1",
			"1 Corinzi 1:1",
			"1. Corinzi 1:1",
			"I Corinzi 1:1",
			"I. Corinzi 1:1",
			"Prima lettera ai Corinzi 1:1",
			"1 Cor 1:1",
			"1 Co 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ita)", () => {
		expect(p.parse("Secondo Corinzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Secondo. Corinzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Seconda Corinzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Seconda. Corinzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2° Corinzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2°. Corinzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Seconda lettera ai Corinzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Cor 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ita)", () => {
		const samples = [
			"Secondo Corinzi 1:1",
			"Secondo. Corinzi 1:1",
			"Seconda Corinzi 1:1",
			"Seconda. Corinzi 1:1",
			"2° Corinzi 1:1",
			"2°. Corinzi 1:1",
			"2 Corinzi 1:1",
			"2. Corinzi 1:1",
			"II Corinzi 1:1",
			"II. Corinzi 1:1",
			"Seconda lettera ai Corinzi 1:1",
			"2 Cor 1:1",
			"2 Co 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ita)", () => {
		expect(p.parse("Lettera ai Galati 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galati 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gàlati 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ga 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ita)", () => {
		const samples = [
			"Lettera ai Galati 1:1",
			"Galati 1:1",
			"Gàlati 1:1",
			"Gal 1:1",
			"Ga 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ita)", () => {
		expect(p.parse("Lettera agli Efesini 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efesini 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eph 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ef 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ita)", () => {
		const samples = [
			"Lettera agli Efesini 1:1",
			"Efesini 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ita)", () => {
		expect(p.parse("Lettera ai Filippesi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filippesi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phil 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fil 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fl 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ita)", () => {
		const samples = [
			"Lettera ai Filippesi 1:1",
			"Filippesi 1:1",
			"Phil 1:1",
			"Fil 1:1",
			"Fl 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ita)", () => {
		expect(p.parse("Lettera ai Colossesi 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colossesi 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Col 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Cl 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (ita)", () => {
		const samples = [
			"Lettera ai Colossesi 1:1",
			"Colossesi 1:1",
			"Col 1:1",
			"Cl 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ita)", () => {
		expect(p.parse("Primo Tessalonicesi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Primo. Tessalonicesi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Prima Tessalonicesi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Prima. Tessalonicesi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1° Tessalonicesi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1°. Tessalonicesi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tessalonicesi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tessalonicesi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Tessalonicesi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Tessalonicesi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Prima lettera ai Tessalonicesi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Te 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Ts 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ita)", () => {
		const samples = [
			"Primo Tessalonicesi 1:1",
			"Primo. Tessalonicesi 1:1",
			"Prima Tessalonicesi 1:1",
			"Prima. Tessalonicesi 1:1",
			"1° Tessalonicesi 1:1",
			"1°. Tessalonicesi 1:1",
			"1 Tessalonicesi 1:1",
			"1. Tessalonicesi 1:1",
			"I Tessalonicesi 1:1",
			"I. Tessalonicesi 1:1",
			"Prima lettera ai Tessalonicesi 1:1",
			"1Thess 1:1",
			"1 Te 1:1",
			"1 Ts 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ita)", () => {
		expect(p.parse("Secondo Tessalonicesi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Secondo. Tessalonicesi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Seconda Tessalonicesi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Seconda. Tessalonicesi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2° Tessalonicesi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2°. Tessalonicesi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tessalonicesi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tessalonicesi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Tessalonicesi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Tessalonicesi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Seconda lettera ai Tessalonicesi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Te 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Ts 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ita)", () => {
		const samples = [
			"Secondo Tessalonicesi 1:1",
			"Secondo. Tessalonicesi 1:1",
			"Seconda Tessalonicesi 1:1",
			"Seconda. Tessalonicesi 1:1",
			"2° Tessalonicesi 1:1",
			"2°. Tessalonicesi 1:1",
			"2 Tessalonicesi 1:1",
			"2. Tessalonicesi 1:1",
			"II Tessalonicesi 1:1",
			"II. Tessalonicesi 1:1",
			"Seconda lettera ai Tessalonicesi 1:1",
			"2Thess 1:1",
			"2 Te 1:1",
			"2 Ts 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ita)", () => {
		expect(p.parse("Primo Timoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Primo. Timoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Prima Timoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Prima. Timoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1° Timoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1°. Timoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Prima lettera a Timoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Tim 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ita)", () => {
		const samples = [
			"Primo Timoteo 1:1",
			"Primo. Timoteo 1:1",
			"Prima Timoteo 1:1",
			"Prima. Timoteo 1:1",
			"1° Timoteo 1:1",
			"1°. Timoteo 1:1",
			"1 Timoteo 1:1",
			"1. Timoteo 1:1",
			"I Timoteo 1:1",
			"I. Timoteo 1:1",
			"Prima lettera a Timoteo 1:1",
			"1 Tim 1:1",
			"1 Ti 1:1",
			"1 Tm 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ita)", () => {
		expect(p.parse("Secondo Timoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Secondo. Timoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Seconda Timoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Seconda. Timoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2° Timoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2°. Timoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Seconda lettera a Timoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tim 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ita)", () => {
		const samples = [
			"Secondo Timoteo 1:1",
			"Secondo. Timoteo 1:1",
			"Seconda Timoteo 1:1",
			"Seconda. Timoteo 1:1",
			"2° Timoteo 1:1",
			"2°. Timoteo 1:1",
			"2 Timoteo 1:1",
			"2. Timoteo 1:1",
			"II Timoteo 1:1",
			"II. Timoteo 1:1",
			"Seconda lettera a Timoteo 1:1",
			"2 Tim 1:1",
			"2 Ti 1:1",
			"2 Tm 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ita)", () => {
		expect(p.parse("Lettera a Tito 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tito 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tt 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ita)", () => {
		const samples = [
			"Lettera a Tito 1:1",
			"Titus 1:1",
			"Tito 1:1",
			"Tt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ita)", () => {
		expect(p.parse("Lettera a Filemone 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filemone 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filèmone 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phlm 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fi 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ita)", () => {
		const samples = [
			"Lettera a Filemone 1:1",
			"Filemone 1:1",
			"Filèmone 1:1",
			"Phlm 1:1",
			"Fi 1:1",
			"Fm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ita)", () => {
		expect(p.parse("Lettera agli Ebrei 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebrei 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heb 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Eb 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ita)", () => {
		const samples = [
			"Lettera agli Ebrei 1:1",
			"Ebrei 1:1",
			"Heb 1:1",
			"Eb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ita)", () => {
		expect(p.parse("Lettera di Giacomo 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Giacomo 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jas 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Gc 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Gm 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ita)", () => {
		const samples = [
			"Lettera di Giacomo 1:1",
			"Giacomo 1:1",
			"Jas 1:1",
			"Gc 1:1",
			"Gm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ita)", () => {
		expect(p.parse("Primo Pietro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Primo. Pietro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Prima Pietro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Prima. Pietro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1° Pietro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1°. Pietro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pietro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pietro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Pietro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Pietro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Prima lettera di Pietro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 P 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ita)", () => {
		const samples = [
			"Primo Pietro 1:1",
			"Primo. Pietro 1:1",
			"Prima Pietro 1:1",
			"Prima. Pietro 1:1",
			"1° Pietro 1:1",
			"1°. Pietro 1:1",
			"1 Pietro 1:1",
			"1. Pietro 1:1",
			"I Pietro 1:1",
			"I. Pietro 1:1",
			"Prima lettera di Pietro 1:1",
			"1 Pt 1:1",
			"1Pet 1:1",
			"1 P 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ita)", () => {
		expect(p.parse("Secondo Pietro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Secondo. Pietro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Seconda Pietro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Seconda. Pietro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2° Pietro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2°. Pietro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pietro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pietro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pietro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pietro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Seconda lettera di Pietro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 P 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ita)", () => {
		const samples = [
			"Secondo Pietro 1:1",
			"Secondo. Pietro 1:1",
			"Seconda Pietro 1:1",
			"Seconda. Pietro 1:1",
			"2° Pietro 1:1",
			"2°. Pietro 1:1",
			"2 Pietro 1:1",
			"2. Pietro 1:1",
			"II Pietro 1:1",
			"II. Pietro 1:1",
			"Seconda lettera di Pietro 1:1",
			"2 Pt 1:1",
			"2Pet 1:1",
			"2 P 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ita)", () => {
		expect(p.parse("Lettera di Giuda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Giuda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jude 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Gd 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ita)", () => {
		const samples = [
			"Lettera di Giuda 1:1",
			"Giuda 1:1",
			"Jude 1:1",
			"Gd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Tob (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (ita)", () => {
		expect(p.parse("Tobiolo 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tobia 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tobi 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tob 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tb 1:1").osis()).toEqual("Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (ita)", () => {
		const samples = [
			"Tobiolo 1:1",
			"Tobia 1:1",
			"Tobi 1:1",
			"Tob 1:1",
			"Tb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jdt (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (ita)", () => {
		expect(p.parse("Giuditta 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Gdt 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Jdt 1:1").osis()).toEqual("Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (ita)", () => {
		const samples = [
			"Giuditta 1:1",
			"Gdt 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bar (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (ita)", () => {
		expect(p.parse("Baruch 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Baruc 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Bar 1:1").osis()).toEqual("Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (ita)", () => {
		const samples = [
			"Baruch 1:1",
			"Baruc 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sus (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (ita)", () => {
		expect(p.parse("Storia di Susanna 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Susanna 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Sus 1:1").osis()).toEqual("Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (ita)", () => {
		const samples = [
			"Storia di Susanna 1:1",
			"Susanna 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Macc (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (ita)", () => {
		expect(p.parse("Primo Maccabei 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Primo. Maccabei 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Prima Maccabei 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Prima. Maccabei 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1° Maccabei 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1°. Maccabei 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabei 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabei 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabei 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabei 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Primo libro dei Maccabei 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Mac 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1Macc 1:1").osis()).toEqual("1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (ita)", () => {
		const samples = [
			"Primo Maccabei 1:1",
			"Primo. Maccabei 1:1",
			"Prima Maccabei 1:1",
			"Prima. Maccabei 1:1",
			"1° Maccabei 1:1",
			"1°. Maccabei 1:1",
			"1 Maccabei 1:1",
			"1. Maccabei 1:1",
			"I Maccabei 1:1",
			"I. Maccabei 1:1",
			"Primo libro dei Maccabei 1:1",
			"1 Mac 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Macc (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (ita)", () => {
		expect(p.parse("Secondo Maccabei 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Secondo. Maccabei 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Seconda Maccabei 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Seconda. Maccabei 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2° Maccabei 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2°. Maccabei 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabei 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabei 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabei 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabei 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Secondo libro dei Maccabei 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Mac 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2Macc 1:1").osis()).toEqual("2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (ita)", () => {
		const samples = [
			"Secondo Maccabei 1:1",
			"Secondo. Maccabei 1:1",
			"Seconda Maccabei 1:1",
			"Seconda. Maccabei 1:1",
			"2° Maccabei 1:1",
			"2°. Maccabei 1:1",
			"2 Maccabei 1:1",
			"2. Maccabei 1:1",
			"II Maccabei 1:1",
			"II. Maccabei 1:1",
			"Secondo libro dei Maccabei 1:1",
			"2 Mac 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3Macc (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (ita)", () => {
		expect(p.parse("Terzo Maccabei 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Terzo. Maccabei 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Terza Maccabei 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Terza. Maccabei 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3° Maccabei 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3°. Maccabei 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabei 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabei 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabei 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabei 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Terzo libro dei Maccabei 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Mac 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3Macc 1:1").osis()).toEqual("3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (ita)", () => {
		const samples = [
			"Terzo Maccabei 1:1",
			"Terzo. Maccabei 1:1",
			"Terza Maccabei 1:1",
			"Terza. Maccabei 1:1",
			"3° Maccabei 1:1",
			"3°. Maccabei 1:1",
			"3 Maccabei 1:1",
			"3. Maccabei 1:1",
			"III Maccabei 1:1",
			"III. Maccabei 1:1",
			"Terzo libro dei Maccabei 1:1",
			"3 Mac 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 4Macc (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (ita)", () => {
		expect(p.parse("Quarto Maccabei 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Quarto. Maccabei 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Quarta Maccabei 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Quarta. Maccabei 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4° Maccabei 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4°. Maccabei 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabei 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabei 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabei 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabei 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Quarto libro dei Maccabei 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Mac 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4Macc 1:1").osis()).toEqual("4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (ita)", () => {
		const samples = [
			"Quarto Maccabei 1:1",
			"Quarto. Maccabei 1:1",
			"Quarta Maccabei 1:1",
			"Quarta. Maccabei 1:1",
			"4° Maccabei 1:1",
			"4°. Maccabei 1:1",
			"4 Maccabei 1:1",
			"4. Maccabei 1:1",
			"IV Maccabei 1:1",
			"IV. Maccabei 1:1",
			"Quarto libro dei Maccabei 1:1",
			"4 Mac 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle ranges (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (ita)", () => {
		expect(p.parse("Titus 1:1 al 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Matt 1al2").osis()).toEqual("Matt.1-Matt.2");
		expect(p.parse("Phlm 2 al 3").osis()).toEqual("Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (ita)", () => {
		expect(p.parse("Titus 1:1, capitoli 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 capitoli 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, capitolo 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 capitolo 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, capp. 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 capp. 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, capp 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 capp 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, cap. 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 cap. 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, cap 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 cap 6").osis()).toEqual("Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (ita)", () => {
		expect(p.parse("Exod 1:1 versetto 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm versetto 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 versetti 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm versetti 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 versi 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm versi 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 vv. 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm vv. 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 vv 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm vv 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 v 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm v 6").osis()).toEqual("Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (ita)", () => {
		expect(p.parse("Exod 1:1 vedi anche 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 vedi anche 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 vedi 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 vedi 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 cfr 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 cfr 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 e 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 e 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (ita)", () => {
		expect(p.parse("Ps 3 titolo, 4:2, 5:titolo").osis()).toEqual("Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (ita)", () => {
		expect(p.parse("Rev 3ss, 4:2ss").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","case_sensitive":"books"});
		expect(p.parse("Rev 3, ecc, 4:2, ecc").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("Rev 3ecc, 4:2ecc").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ita)", () => {
		expect(p.parse("Lev 1 (CEI)").osis_and_translations()).toEqual([["Lev.1","CEI"]]);
		expect(p.parse("Lev 1 (NR2006)").osis_and_translations()).toEqual([["Lev.1","NR2006"]]);
		expect(p.parse("Lev 1 (NR1994)").osis_and_translations()).toEqual([["Lev.1","NR1994"]]);
		expect(p.parse("Lev 1 (LND)").osis_and_translations()).toEqual([["Lev.1","LND"]]);
		expect(p.parse("Lev 1 (NR)").osis_and_translations()).toEqual([["Lev.1","NR"]]);
		expect(p.parse("Lev 1 (ND)").osis_and_translations()).toEqual([["Lev.1","ND"]]);
	});
});
describe("Parser helper should handle book ranges (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ita)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Prima lettera di Giovanni al Terza lettera di Giovanni").osis()).toEqual("1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (ita)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("—Matt—").osis()).toEqual("Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("“Matt 1:1”").osis()).toEqual("Matt.1.1");
	});
});
