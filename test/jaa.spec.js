"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/jaa.js";

describe("Localized book Gen (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (jaa)", () => {
		expect(p.parse("Senisi 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Sen 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (jaa)", () => {
		const samples = [
			"Senisi 1:1",
			"Sen 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (jaa)", () => {
		expect(p.parse("Yeso Kirisito ene‑bona 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Teoso ka Yama Namo 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Yk 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Yn 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (jaa)", () => {
		const samples = [
			"Yeso Kirisito ene‑bona 1:1",
			"Teoso ka Yama Namo 1:1",
			"Yk 1:1",
			"Yn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (jaa)", () => {
		expect(p.parse("Tanieo 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Tan 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (jaa)", () => {
		const samples = [
			"Tanieo 1:1",
			"Tan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (jaa)", () => {
		expect(p.parse("Mateo 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mt 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (jaa)", () => {
		const samples = [
			"Mateo 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (jaa)", () => {
		expect(p.parse("Maroko 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mako 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mak 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mk 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (jaa)", () => {
		const samples = [
			"Maroko 1:1",
			"Mako 1:1",
			"Mak 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (jaa)", () => {
		expect(p.parse("Roka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Rok 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Rk 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (jaa)", () => {
		const samples = [
			"Roka 1:1",
			"Rok 1:1",
			"Rk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (jaa)", () => {
		expect(p.parse("Yowaho daidi 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yw 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yowao 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yowao 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yo 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (jaa)", () => {
		const samples = [
			"Yowaho daidi 1:1",
			"1Yw 1:1",
			"1 Yowao 1:1",
			"1 Yo 1:1",
			"1. Yowao 1:1",
			"1. Yo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (jaa)", () => {
		expect(p.parse("Yowaho yoto‑ke 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yw 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yowao 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yowao 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yo 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (jaa)", () => {
		const samples = [
			"Yowaho yoto‑ke 1:1",
			"2Yw 1:1",
			"2 Yowao 1:1",
			"2 Yo 1:1",
			"2. Yowao 1:1",
			"2. Yo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (jaa)", () => {
		expect(p.parse("Yowaho faina 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yowao 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yw 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (jaa)", () => {
		const samples = [
			"Yowaho faina 1:1",
			"3 Yowao 1:1",
			"3 Yo 1:1",
			"3Yw 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (jaa)", () => {
		expect(p.parse("Yowaho 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yowao 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yow 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yw 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (jaa)", () => {
		const samples = [
			"Yowaho 1:1",
			"Yowao 1:1",
			"Yow 1:1",
			"Yw 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (jaa)", () => {
		expect(p.parse("Yeso‑ka yo‑yose mai tamine 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Ato 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Yes 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (jaa)", () => {
		const samples = [
			"Yeso‑ka yo‑yose mai tamine 1:1",
			"Ato 1:1",
			"Yes 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (jaa)", () => {
		expect(p.parse("Homa 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Hom 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Hm 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (jaa)", () => {
		const samples = [
			"Homa 1:1",
			"Hom 1:1",
			"Hm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (jaa)", () => {
		expect(p.parse("Korito daidi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Ko 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korito 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Ko 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korito 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Ko 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (jaa)", () => {
		const samples = [
			"Korito daidi 1:1",
			"1Ko 1:1",
			"1 Korito 1:1",
			"1 Ko 1:1",
			"1. Korito 1:1",
			"1. Ko 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (jaa)", () => {
		expect(p.parse("Korito yoto‑ke 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Ko 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korito 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Ko 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korito 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Ko 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (jaa)", () => {
		const samples = [
			"Korito yoto‑ke 1:1",
			"2Ko 1:1",
			"2 Korito 1:1",
			"2 Ko 1:1",
			"2. Korito 1:1",
			"2. Ko 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (jaa)", () => {
		expect(p.parse("Koroso 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kor 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (jaa)", () => {
		const samples = [
			"Koroso 1:1",
			"Kor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (jaa)", () => {
		expect(p.parse("Karatiya 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Karasia 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Kar 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (jaa)", () => {
		const samples = [
			"Karatiya 1:1",
			"Karasia 1:1",
			"Kar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (jaa)", () => {
		expect(p.parse("Efesiyo 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efeso 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ef 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (jaa)", () => {
		const samples = [
			"Efesiyo 1:1",
			"Efeso 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (jaa)", () => {
		expect(p.parse("Firibo 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Frb 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (jaa)", () => {
		const samples = [
			"Firibo 1:1",
			"Frb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (jaa)", () => {
		expect(p.parse("Tesaronika daidi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Te 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tesaronika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Te 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tesaronika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Te 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (jaa)", () => {
		const samples = [
			"Tesaronika daidi 1:1",
			"1Te 1:1",
			"1 Tesaronika 1:1",
			"1 Te 1:1",
			"1. Tesaronika 1:1",
			"1. Te 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (jaa)", () => {
		expect(p.parse("Tesaronika yoto‑ke 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Te 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tesaronika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Te 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tesaronika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Te 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (jaa)", () => {
		const samples = [
			"Tesaronika yoto‑ke 1:1",
			"2Te 1:1",
			"2 Tesaronika 1:1",
			"2 Te 1:1",
			"2. Tesaronika 1:1",
			"2. Te 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (jaa)", () => {
		expect(p.parse("1 Timotio 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timotio 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Timoti daidi 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Ti 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (jaa)", () => {
		const samples = [
			"1 Timotio 1:1",
			"1 Ti 1:1",
			"1. Timotio 1:1",
			"1. Ti 1:1",
			"Timoti daidi 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (jaa)", () => {
		expect(p.parse("2 Timotio 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timotio 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Timoti yoto‑ke 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Ti 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (jaa)", () => {
		const samples = [
			"2 Timotio 1:1",
			"2 Ti 1:1",
			"2. Timotio 1:1",
			"2. Ti 1:1",
			"Timoti yoto‑ke 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (jaa)", () => {
		expect(p.parse("Tito 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tit 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (jaa)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (jaa)", () => {
		expect(p.parse("Firemo 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Firimo 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Frm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (jaa)", () => {
		const samples = [
			"Firemo 1:1",
			"Firimo 1:1",
			"Frm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (jaa)", () => {
		expect(p.parse("Ihayeo Mati 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebereo 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Iha 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Eb 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (jaa)", () => {
		const samples = [
			"Ihayeo Mati 1:1",
			"Ebereo 1:1",
			"Iha 1:1",
			"Eb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (jaa)", () => {
		expect(p.parse("Tiyako 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Tiako 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Tia 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Tiy 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (jaa)", () => {
		const samples = [
			"Tiyako 1:1",
			"Tiako 1:1",
			"Tia 1:1",
			"Tiy 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (jaa)", () => {
		expect(p.parse("1 Betiro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Be 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Betiro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Be 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Bedoro daidi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Be 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (jaa)", () => {
		const samples = [
			"1 Betiro 1:1",
			"1 Be 1:1",
			"1. Betiro 1:1",
			"1. Be 1:1",
			"Bedoro daidi 1:1",
			"1Be 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (jaa)", () => {
		expect(p.parse("2 Betiro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Be 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Betiro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Be 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Bedoro yoto‑ke 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Be 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (jaa)", () => {
		const samples = [
			"2 Betiro 1:1",
			"2 Be 1:1",
			"2. Betiro 1:1",
			"2. Be 1:1",
			"Bedoro yoto‑ke 1:1",
			"2Be 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (jaa)", () => {
		expect(p.parse("Yoda‑ka yama hani 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yota 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yod 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yot 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (jaa)", () => {
		const samples = [
			"Yoda‑ka yama hani 1:1",
			"Yota 1:1",
			"Yod 1:1",
			"Yot 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (jaa)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Yowaho daidi - Yowaho faina").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Yowaho daidi – Yowaho faina").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Yowaho daidi — Yowaho faina").osis()).toEqual("1John.1-3John.1");
	});
});
