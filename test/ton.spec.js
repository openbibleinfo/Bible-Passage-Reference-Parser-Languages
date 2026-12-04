"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ton.js";

describe("Localized book Gen (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ton)", () => {
		expect(p.parse("Ko Sēnesi 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Jenesi 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Sēn 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ton)", () => {
		const samples = [
			"Ko Sēnesi 1:1",
			"Jenesi 1:1",
			"Sēn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ton)", () => {
		expect(p.parse("Ko ‘Ekisoto 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Ekesotosi 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("‘Eki 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ton)", () => {
		const samples = [
			"Ko ‘Ekisoto 1:1",
			"Ekesotosi 1:1",
			"‘Eki 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ton)", () => {
		expect(p.parse("Levitiko 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lev 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ton)", () => {
		const samples = [
			"Levitiko 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ton)", () => {
		expect(p.parse("Nomiba 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Nōmipa 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Nōm 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (ton)", () => {
		const samples = [
			"Nomiba 1:1",
			"Nōmipa 1:1",
			"Nōm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ton)", () => {
		expect(p.parse("Koe Tagilaulau A Jelemaia 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Koni Tangilāulau 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Tangi 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ton)", () => {
		const samples = [
			"Koe Tagilaulau A Jelemaia 1:1",
			"Koni Tangilāulau 1:1",
			"Tangi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ton)", () => {
		expect(p.parse("Ko E Me‘a Fakahā 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Fakaha 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Fakahā 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Fkhā 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ton)", () => {
		const samples = [
			"Ko E Me‘a Fakahā 1:1",
			"Fakaha 1:1",
			"Fakahā 1:1",
			"Fkhā 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ton)", () => {
		expect(p.parse("Ko Teutalōnome 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Teutalonome 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Teu 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ton)", () => {
		const samples = [
			"Ko Teutalōnome 1:1",
			"Teutalonome 1:1",
			"Teu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ton)", () => {
		expect(p.parse("Ko Siosiua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Josiua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Sios 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ton)", () => {
		const samples = [
			"Ko Siosiua 1:1",
			"Josiua 1:1",
			"Sios 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ton)", () => {
		expect(p.parse("Koe Kau Fakamau 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Kau Fakamaau 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Fkm 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ton)", () => {
		const samples = [
			"Koe Kau Fakamau 1:1",
			"Kau Fakamaau 1:1",
			"Fkm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ton)", () => {
		expect(p.parse("Ko Lute 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Lute 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Luté 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ton)", () => {
		const samples = [
			"Ko Lute 1:1",
			"Lute 1:1",
			"Luté 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ton)", () => {
		expect(p.parse("Koe Tohi A Isaia 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ko ‘Aisea 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("‘Ais 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ton)", () => {
		const samples = [
			"Koe Tohi A Isaia 1:1",
			"Ko ‘Aisea 1:1",
			"‘Ais 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ton)", () => {
		expect(p.parse("1 Samuela 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sām 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samuela 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sām 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Ko 1 Sāmiuela 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ton)", () => {
		const samples = [
			"1 Samuela 1:1",
			"1 Sām 1:1",
			"1. Samuela 1:1",
			"1. Sām 1:1",
			"Ko 1 Sāmiuela 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ton)", () => {
		expect(p.parse("2 Samuela 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sām 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samuela 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sām 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samuela 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Sām 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samuela 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Sām 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Ko 2 Sāmiuela 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ton)", () => {
		const samples = [
			"2 Samuela 1:1",
			"2 Sām 1:1",
			"2. Samuela 1:1",
			"2. Sām 1:1",
			"II Samuela 1:1",
			"II Sām 1:1",
			"II. Samuela 1:1",
			"II. Sām 1:1",
			"Ko 2 Sāmiuela 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ton)", () => {
		expect(p.parse("Ko 1 Tu‘i 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Koe Gaahi Tu‘i 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Tu‘i 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Koe Gaahi Tu‘i 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Tu‘i 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ton)", () => {
		const samples = [
			"Ko 1 Tu‘i 1:1",
			"1 Koe Gaahi Tu‘i 1:1",
			"1 Tu‘i 1:1",
			"1. Koe Gaahi Tu‘i 1:1",
			"1. Tu‘i 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ton)", () => {
		expect(p.parse("Ko 2 Tu‘i 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Koe Gaahi Tu‘i 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Tu‘i 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Koe Gaahi Tu‘i 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Tu‘i 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Koe Gaahi Tu‘i 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Tu‘i 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Koe Gaahi Tu‘i 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Tu‘i 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ton)", () => {
		const samples = [
			"Ko 2 Tu‘i 1:1",
			"2 Koe Gaahi Tu‘i 1:1",
			"2 Tu‘i 1:1",
			"2. Koe Gaahi Tu‘i 1:1",
			"2. Tu‘i 1:1",
			"II Koe Gaahi Tu‘i 1:1",
			"II Tu‘i 1:1",
			"II. Koe Gaahi Tu‘i 1:1",
			"II. Tu‘i 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ton)", () => {
		expect(p.parse("1 Koe Tohi Fakamatala Mea Hokohoko 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Kal 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Koe Tohi Fakamatala Mea Hokohoko 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Kal 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ton)", () => {
		const samples = [
			"1 Koe Tohi Fakamatala Mea Hokohoko 1:1",
			"1 Kal 1:1",
			"1. Koe Tohi Fakamatala Mea Hokohoko 1:1",
			"1. Kal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ton)", () => {
		expect(p.parse("2 Koe Tohi Fakamatala Mea Hokohoko 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Kal 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Koe Tohi Fakamatala Mea Hokohoko 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Kal 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Koe Tohi Fakamatala Mea Hokohoko 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Kal 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Koe Tohi Fakamatala Mea Hokohoko 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Kal 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ton)", () => {
		const samples = [
			"2 Koe Tohi Fakamatala Mea Hokohoko 1:1",
			"2 Kal 1:1",
			"2. Koe Tohi Fakamatala Mea Hokohoko 1:1",
			"2. Kal 1:1",
			"II Koe Tohi Fakamatala Mea Hokohoko 1:1",
			"II Kal 1:1",
			"II. Koe Tohi Fakamatala Mea Hokohoko 1:1",
			"II. Kal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ton)", () => {
		expect(p.parse("Koe Tohi A Esela 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ko ‘Ēsela 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("‘Ēsela 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ton)", () => {
		const samples = [
			"Koe Tohi A Esela 1:1",
			"Ko ‘Ēsela 1:1",
			"‘Ēsela 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ton)", () => {
		expect(p.parse("Koe Tohi A Nehemaia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Ko Nehemaia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehe 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ton)", () => {
		const samples = [
			"Koe Tohi A Nehemaia 1:1",
			"Ko Nehemaia 1:1",
			"Nehe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ton)", () => {
		expect(p.parse("Koe Tohi A Eseta 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Ko ‘Ēseta 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("‘Ēseta 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ton)", () => {
		const samples = [
			"Koe Tohi A Eseta 1:1",
			"Ko ‘Ēseta 1:1",
			"‘Ēseta 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ton)", () => {
		expect(p.parse("Koe Tohi A Jobe 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Ko Siope 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Siope 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (ton)", () => {
		const samples = [
			"Koe Tohi A Jobe 1:1",
			"Ko Siope 1:1",
			"Siope 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ton)", () => {
		expect(p.parse("Koe Gaahi Same 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ko E Saame 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Saame 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ton)", () => {
		const samples = [
			"Koe Gaahi Same 1:1",
			"Ko E Saame 1:1",
			"Saame 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ton)", () => {
		expect(p.parse("Koe Gaahi Lea Fakatātā 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Palōvepi 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Pal 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ton)", () => {
		const samples = [
			"Koe Gaahi Lea Fakatātā 1:1",
			"Palōvepi 1:1",
			"Pal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ton)", () => {
		expect(p.parse("Koe Tohi Ae Tagata Malaga 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Koheleti 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Koh 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ton)", () => {
		const samples = [
			"Koe Tohi Ae Tagata Malaga 1:1",
			"Koheleti 1:1",
			"Koh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ton)", () => {
		expect(p.parse("Koe Hiva A Solomone 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Hiva ‘O E Hiva 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Hiva 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (ton)", () => {
		const samples = [
			"Koe Hiva A Solomone 1:1",
			"Hiva ‘O E Hiva 1:1",
			"Hiva 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ton)", () => {
		expect(p.parse("Koe Tohi A Jelemaia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ko Selemaia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Sel 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ton)", () => {
		const samples = [
			"Koe Tohi A Jelemaia 1:1",
			"Ko Selemaia 1:1",
			"Sel 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ton)", () => {
		expect(p.parse("Koe Tohi A Isikieli 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ko ‘Isikeli 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("‘Isi 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ton)", () => {
		const samples = [
			"Koe Tohi A Isikieli 1:1",
			"Ko ‘Isikeli 1:1",
			"‘Isi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ton)", () => {
		expect(p.parse("Koe Tohi A Taniela 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Ko Tāniela 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Tān 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ton)", () => {
		const samples = [
			"Koe Tohi A Taniela 1:1",
			"Ko Tāniela 1:1",
			"Tān 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ton)", () => {
		expect(p.parse("Koe Tohi A Hosea 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Ko Hosea 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hōs 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ton)", () => {
		const samples = [
			"Koe Tohi A Hosea 1:1",
			"Ko Hosea 1:1",
			"Hōs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ton)", () => {
		expect(p.parse("Koe Tohi A Joeli 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Ko Sioeli 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Sioelí 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ton)", () => {
		const samples = [
			"Koe Tohi A Joeli 1:1",
			"Ko Sioeli 1:1",
			"Sioelí 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ton)", () => {
		expect(p.parse("Koe Tohi A Amosi 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Ko ‘Ēmosi 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("‘Ēmosi 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ton)", () => {
		const samples = [
			"Koe Tohi A Amosi 1:1",
			"Ko ‘Ēmosi 1:1",
			"‘Ēmosi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ton)", () => {
		expect(p.parse("Koe Tohi A Obataia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ko ‘Opataia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("‘Opa 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ton)", () => {
		const samples = [
			"Koe Tohi A Obataia 1:1",
			"Ko ‘Opataia 1:1",
			"‘Opa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ton)", () => {
		expect(p.parse("Koe Tohi A Jona 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Ko Siona 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Sioná 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ton)", () => {
		const samples = [
			"Koe Tohi A Jona 1:1",
			"Ko Siona 1:1",
			"Sioná 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ton)", () => {
		expect(p.parse("Koe Tohi A Maika 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Ko Maika 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Maiká 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ton)", () => {
		const samples = [
			"Koe Tohi A Maika 1:1",
			"Ko Maika 1:1",
			"Maiká 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ton)", () => {
		expect(p.parse("Koe Tohi A Nehumi 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Ko Nēhumi 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nēhu 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ton)", () => {
		const samples = [
			"Koe Tohi A Nehumi 1:1",
			"Ko Nēhumi 1:1",
			"Nēhu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ton)", () => {
		expect(p.parse("Koe Tohi A Habakuki 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Ko Hapakuki 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hap 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ton)", () => {
		const samples = [
			"Koe Tohi A Habakuki 1:1",
			"Ko Hapakuki 1:1",
			"Hap 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ton)", () => {
		expect(p.parse("Koe Tohi A Sefanaia 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Ko Sefanaia 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Sef 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ton)", () => {
		const samples = [
			"Koe Tohi A Sefanaia 1:1",
			"Ko Sefanaia 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ton)", () => {
		expect(p.parse("Koe Tohi A Hakeai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Ko Hākeai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hāk 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ton)", () => {
		const samples = [
			"Koe Tohi A Hakeai 1:1",
			"Ko Hākeai 1:1",
			"Hāk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ton)", () => {
		expect(p.parse("Koe Tohi A Sakalaia 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Ko Sākalaia 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Sāk 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ton)", () => {
		const samples = [
			"Koe Tohi A Sakalaia 1:1",
			"Ko Sākalaia 1:1",
			"Sāk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ton)", () => {
		expect(p.parse("Koe Tohi A Malakai 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Ko Malakai 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ton)", () => {
		const samples = [
			"Koe Tohi A Malakai 1:1",
			"Ko Malakai 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ton)", () => {
		expect(p.parse("E Matiu 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mātiu 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mātiú 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Māt 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ton)", () => {
		const samples = [
			"E Matiu 1:1",
			"Mātiu 1:1",
			"Mātiú 1:1",
			"Māt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ton)", () => {
		expect(p.parse("Ma‘ake 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Ma‘aké 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Maake 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ton)", () => {
		const samples = [
			"Ma‘ake 1:1",
			"Ma‘aké 1:1",
			"Maake 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ton)", () => {
		expect(p.parse("Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luké 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luk 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ton)", () => {
		const samples = [
			"Luke 1:1",
			"Luké 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ton)", () => {
		expect(p.parse("Sioné 1 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("A Jone 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Sione 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Sione 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ton)", () => {
		const samples = [
			"Sioné 1 1:1",
			"A Jone 1:1",
			"1 Sione 1:1",
			"1. Sione 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ton)", () => {
		expect(p.parse("Sioné 2 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Sione 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jone 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Sione 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jone 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Sione 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jone 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Sione 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jone 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ton)", () => {
		const samples = [
			"Sioné 2 1:1",
			"2 Sione 1:1",
			"2 Jone 1:1",
			"2. Sione 1:1",
			"2. Jone 1:1",
			"II Sione 1:1",
			"II Jone 1:1",
			"II. Sione 1:1",
			"II. Jone 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ton)", () => {
		expect(p.parse("3 Sione 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Sioné 3 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jone 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ton)", () => {
		const samples = [
			"3 Sione 1:1",
			"Sioné 3 1:1",
			"3 Jone 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ton)", () => {
		expect(p.parse("Sione 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Sioné 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jone 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (ton)", () => {
		const samples = [
			"Sione 1:1",
			"Sioné 1:1",
			"Jone 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ton)", () => {
		expect(p.parse("‘Apositoló 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Koe Gaue 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Ngāue 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Ngā 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ton)", () => {
		const samples = [
			"‘Apositoló 1:1",
			"Koe Gaue 1:1",
			"Ngāue 1:1",
			"Ngā 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ton)", () => {
		expect(p.parse("Loma 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Lom 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ton)", () => {
		const samples = [
			"Loma 1:1",
			"Lom 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ton)", () => {
		expect(p.parse("Kolinitō 1 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Kolinito 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Kolinitō 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Kol 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Kolinito 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Kolinitō 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Kol 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ton)", () => {
		const samples = [
			"Kolinitō 1 1:1",
			"1 Kolinito 1:1",
			"1 Kolinitō 1:1",
			"1 Kol 1:1",
			"1. Kolinito 1:1",
			"1. Kolinitō 1:1",
			"1. Kol 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ton)", () => {
		expect(p.parse("Kolinitō 2 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Kolinito 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Kolinitō 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Kol 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Kolinito 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Kolinitō 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Kol 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Kolinito 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Kolinitō 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Kol 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Kolinito 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Kolinitō 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Kol 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ton)", () => {
		const samples = [
			"Kolinitō 2 1:1",
			"2 Kolinito 1:1",
			"2 Kolinitō 1:1",
			"2 Kol 1:1",
			"2. Kolinito 1:1",
			"2. Kolinitō 1:1",
			"2. Kol 1:1",
			"II Kolinito 1:1",
			"II Kolinitō 1:1",
			"II Kol 1:1",
			"II. Kolinito 1:1",
			"II. Kolinitō 1:1",
			"II. Kol 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ton)", () => {
		expect(p.parse("Kolose 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolosé 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kol 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (ton)", () => {
		const samples = [
			"Kolose 1:1",
			"Kolosé 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ton)", () => {
		expect(p.parse("Kakai Kaletia 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Kalētia 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Kalētiá 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Kal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ton)", () => {
		const samples = [
			"Kakai Kaletia 1:1",
			"Kalētia 1:1",
			"Kalētiá 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ton)", () => {
		expect(p.parse("Kakai Efeso 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("‘Efesō 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("ʻEfesō 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("‘Efe 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ton)", () => {
		const samples = [
			"Kakai Efeso 1:1",
			"‘Efesō 1:1",
			"ʻEfesō 1:1",
			"‘Efe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ton)", () => {
		expect(p.parse("Filibai 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipai 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipaí 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filip 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ton)", () => {
		const samples = [
			"Filibai 1:1",
			"Filipai 1:1",
			"Filipaí 1:1",
			"Filip 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ton)", () => {
		expect(p.parse("1 Tesalonaika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tesalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tesalonaika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tesalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Tesalonaiká 1 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tesalonaika 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ton)", () => {
		const samples = [
			"1 Tesalonaika 1:1",
			"1 Tesalonika 1:1",
			"1 Tes 1:1",
			"1. Tesalonaika 1:1",
			"1. Tesalonika 1:1",
			"1. Tes 1:1",
			"Tesalonaiká 1 1:1",
			"1Tesalonaika 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ton)", () => {
		expect(p.parse("Tesalonaiká 2 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tesalonaiká 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tesalonaiká 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tesalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tesalonaiká 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tesalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Tesalonaiká 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Tesalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Tesalonaiká 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Tesalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Tes 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ton)", () => {
		const samples = [
			"Tesalonaiká 2 1:1",
			"2Tesalonaiká 1:1",
			"2 Tesalonaiká 1:1",
			"2 Tesalonika 1:1",
			"2 Tes 1:1",
			"2. Tesalonaiká 1:1",
			"2. Tesalonika 1:1",
			"2. Tes 1:1",
			"II Tesalonaiká 1:1",
			"II Tesalonika 1:1",
			"II Tes 1:1",
			"II. Tesalonaiká 1:1",
			"II. Tesalonika 1:1",
			"II. Tes 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ton)", () => {
		expect(p.parse("1 Timote 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tīmote 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tīm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timote 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tīmote 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tīm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Tīmoté 1 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Tīmote 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ton)", () => {
		const samples = [
			"1 Timote 1:1",
			"1 Tīmote 1:1",
			"1 Tīm 1:1",
			"1. Timote 1:1",
			"1. Tīmote 1:1",
			"1. Tīm 1:1",
			"Tīmoté 1 1:1",
			"1Tīmote 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ton)", () => {
		expect(p.parse("2 Timote 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tīmote 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tīm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timote 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tīmote 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tīm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timote 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tīmote 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tīm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timote 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tīmote 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tīm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Tīmoté 2 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tīmote 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ton)", () => {
		const samples = [
			"2 Timote 1:1",
			"2 Tīmote 1:1",
			"2 Tīm 1:1",
			"2. Timote 1:1",
			"2. Tīmote 1:1",
			"2. Tīm 1:1",
			"II Timote 1:1",
			"II Tīmote 1:1",
			"II Tīm 1:1",
			"II. Timote 1:1",
			"II. Tīmote 1:1",
			"II. Tīm 1:1",
			"Tīmoté 2 1:1",
			"2Tīmote 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ton)", () => {
		expect(p.parse("Taitusi 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Taitusí 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tait 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ton)", () => {
		const samples = [
			"Taitusi 1:1",
			"Taitusí 1:1",
			"Tait 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ton)", () => {
		expect(p.parse("Filimone 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimoné 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filim 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ton)", () => {
		const samples = [
			"Filimone 1:1",
			"Filimoné 1:1",
			"Filim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ton)", () => {
		expect(p.parse("Hebelu 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hepelū 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hep 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ton)", () => {
		const samples = [
			"Hebelu 1:1",
			"Hepelū 1:1",
			"Hep 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ton)", () => {
		expect(p.parse("Jemesi 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Sēmisi 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Sēmisí 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Sēm 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ton)", () => {
		const samples = [
			"Jemesi 1:1",
			"Sēmisi 1:1",
			"Sēmisí 1:1",
			"Sēm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ton)", () => {
		expect(p.parse("Pitá 1 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Bita 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pita 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pit 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Bita 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pita 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pit 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ton)", () => {
		const samples = [
			"Pitá 1 1:1",
			"1 Bita 1:1",
			"1 Pita 1:1",
			"1 Pit 1:1",
			"1. Bita 1:1",
			"1. Pita 1:1",
			"1. Pit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ton)", () => {
		expect(p.parse("2 Pita 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pit 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pita 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pit 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pita 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pit 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pita 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pit 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("A Bita 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Pitá 2 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ton)", () => {
		const samples = [
			"2 Pita 1:1",
			"2 Pit 1:1",
			"2. Pita 1:1",
			"2. Pit 1:1",
			"II Pita 1:1",
			"II Pit 1:1",
			"II. Pita 1:1",
			"II. Pit 1:1",
			"A Bita 1:1",
			"Pitá 2 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ton)", () => {
		expect(p.parse("Siuta 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jute 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ton)", () => {
		const samples = [
			"Siuta 1:1",
			"Jute 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle translations (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ton)", () => {
		expect(p.parse("Lev 1 (TCNT)").osis_and_translations()).toEqual([["Lev.1","TCNT"]]);
		expect(p.parse("Lev 1 (TMB)").osis_and_translations()).toEqual([["Lev.1","TMB"]]);
		expect(p.parse("Lev 1 (TWB)").osis_and_translations()).toEqual([["Lev.1","TWB"]]);
	});
});
describe("Parser helper should handle book ranges (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ton)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Sioné 1 - 3 Sione").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Sioné 1 – 3 Sione").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Sioné 1 — 3 Sione").osis()).toEqual("1John.1-3John.1");
	});
});
