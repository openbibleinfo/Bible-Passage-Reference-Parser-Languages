"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sqi.js";

describe("Localized book Gen (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (sqi)", () => {
		expect(p.parse("Zanafilla 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gen 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Zan 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (sqi)", () => {
		const samples = [
			"Zanafilla 1:1",
			"Gen 1:1",
			"Zan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (sqi)", () => {
		expect(p.parse("Eksodi 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Dalja 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exod 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Dal 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Eks 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (sqi)", () => {
		const samples = [
			"Eksodi 1:1",
			"Dalja 1:1",
			"Exod 1:1",
			"Dal 1:1",
			"Eks 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bel (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (sqi)", () => {
		expect(p.parse("Bel 1:1").osis()).toEqual("Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (sqi)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (sqi)", () => {
		expect(p.parse("Levitikët 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levitiku 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lev 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (sqi)", () => {
		const samples = [
			"Levitikët 1:1",
			"Levitiku 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (sqi)", () => {
		expect(p.parse("Numrat 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Num 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (sqi)", () => {
		const samples = [
			"Numrat 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sir (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (sqi)", () => {
		expect(p.parse("Sir 1:1").osis()).toEqual("Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (sqi)", () => {
		const samples = [
			"Sir 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Wis (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (sqi)", () => {
		expect(p.parse("Wis 1:1").osis()).toEqual("Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (sqi)", () => {
		const samples = [
			"Wis 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (sqi)", () => {
		expect(p.parse("Vajtimet 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lam 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Vaj 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (sqi)", () => {
		const samples = [
			"Vajtimet 1:1",
			"Lam 1:1",
			"Vaj 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book EpJer (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (sqi)", () => {
		expect(p.parse("EpJer 1:1").osis()).toEqual("EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (sqi)", () => {
		const samples = [
			"EpJer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sqi)", () => {
		expect(p.parse("Zbulesa 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Rev 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Zbu 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Zb 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sqi)", () => {
		const samples = [
			"Zbulesa 1:1",
			"Rev 1:1",
			"Zbu 1:1",
			"Zb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrMan (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (sqi)", () => {
		expect(p.parse("PrMan 1:1").osis()).toEqual("PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (sqi)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (sqi)", () => {
		expect(p.parse("Ligji i Përtërirë 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Ligji i përtërirë 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deut 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("LiP 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (sqi)", () => {
		const samples = [
			"Ligji i Përtërirë 1:1",
			"Ligji i përtërirë 1:1",
			"Deut 1:1",
			"LiP 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (sqi)", () => {
		expect(p.parse("Jozueu 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Josh 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Joz 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (sqi)", () => {
		const samples = [
			"Jozueu 1:1",
			"Josh 1:1",
			"Joz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (sqi)", () => {
		expect(p.parse("Gjyqtarët 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Judg 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Gjy 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (sqi)", () => {
		const samples = [
			"Gjyqtarët 1:1",
			"Judg 1:1",
			"Gjy 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (sqi)", () => {
		expect(p.parse("Ruthi 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Ruth 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (sqi)", () => {
		const samples = [
			"Ruthi 1:1",
			"Ruth 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Esd (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (sqi)", () => {
		expect(p.parse("1Esd 1:1").osis()).toEqual("1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (sqi)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Esd (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (sqi)", () => {
		expect(p.parse("2Esd 1:1").osis()).toEqual("2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (sqi)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (sqi)", () => {
		expect(p.parse("Jesaja 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaia 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isa 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (sqi)", () => {
		const samples = [
			"Jesaja 1:1",
			"Isaia 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (sqi)", () => {
		expect(p.parse("1 i Samuelit 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 i. Samuelit 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 e Samuelit 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 e. Samuelit 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuelit 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samuelit 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Sam 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (sqi)", () => {
		const samples = [
			"1 i Samuelit 1:1",
			"1 i. Samuelit 1:1",
			"1 e Samuelit 1:1",
			"1 e. Samuelit 1:1",
			"1 Samuelit 1:1",
			"1. Samuelit 1:1",
			"1 Sam 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (sqi)", () => {
		expect(p.parse("2 i Samuelit 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 i. Samuelit 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 e Samuelit 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 e. Samuelit 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuelit 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samuelit 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Sam 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (sqi)", () => {
		const samples = [
			"2 i Samuelit 1:1",
			"2 i. Samuelit 1:1",
			"2 e Samuelit 1:1",
			"2 e. Samuelit 1:1",
			"2 Samuelit 1:1",
			"2. Samuelit 1:1",
			"2 Sam 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (sqi)", () => {
		expect(p.parse("1 i Mbretërve 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 i. Mbretërve 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 e Mbretërve 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 e. Mbretërve 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Mbretërve 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Mbretërve 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("3 i Mbretërve 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("3 i. Mbretërve 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("3 e Mbretërve 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("3 e. Mbretërve 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("3 Mbretërve 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("3. Mbretërve 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Mb 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Kgs 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (sqi)", () => {
		const samples = [
			"1 i Mbretërve 1:1",
			"1 i. Mbretërve 1:1",
			"1 e Mbretërve 1:1",
			"1 e. Mbretërve 1:1",
			"1 Mbretërve 1:1",
			"1. Mbretërve 1:1",
			"3 i Mbretërve 1:1",
			"3 i. Mbretërve 1:1",
			"3 e Mbretërve 1:1",
			"3 e. Mbretërve 1:1",
			"3 Mbretërve 1:1",
			"3. Mbretërve 1:1",
			"1 Mb 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (sqi)", () => {
		expect(p.parse("4 i Mbretërve 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("4 i. Mbretërve 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("4 e Mbretërve 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("4 e. Mbretërve 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("4 Mbretërve 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("4. Mbretërve 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 i Mbretërve 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 i. Mbretërve 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 e Mbretërve 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 e. Mbretërve 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Mbretërve 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Mbretërve 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Mb 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Kgs 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (sqi)", () => {
		const samples = [
			"4 i Mbretërve 1:1",
			"4 i. Mbretërve 1:1",
			"4 e Mbretërve 1:1",
			"4 e. Mbretërve 1:1",
			"4 Mbretërve 1:1",
			"4. Mbretërve 1:1",
			"2 i Mbretërve 1:1",
			"2 i. Mbretërve 1:1",
			"2 e Mbretërve 1:1",
			"2 e. Mbretërve 1:1",
			"2 Mbretërve 1:1",
			"2. Mbretërve 1:1",
			"2 Mb 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (sqi)", () => {
		expect(p.parse("1 i Kronikave 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 i Kronika 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 i. Kronikave 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 i. Kronika 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 e Kronikave 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 e Kronika 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 e. Kronikave 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 e. Kronika 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Kronikave 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Kronika 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Kronikave 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Kronika 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Kr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Chr 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (sqi)", () => {
		const samples = [
			"1 i Kronikave 1:1",
			"1 i Kronika 1:1",
			"1 i. Kronikave 1:1",
			"1 i. Kronika 1:1",
			"1 e Kronikave 1:1",
			"1 e Kronika 1:1",
			"1 e. Kronikave 1:1",
			"1 e. Kronika 1:1",
			"1 Kronikave 1:1",
			"1 Kronika 1:1",
			"1. Kronikave 1:1",
			"1. Kronika 1:1",
			"1 Kr 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (sqi)", () => {
		expect(p.parse("2 i Kronikave 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 i Kronika 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 i. Kronikave 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 i. Kronika 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 e Kronikave 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 e Kronika 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 e. Kronikave 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 e. Kronika 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Kronikave 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Kronika 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Kronikave 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Kronika 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Kr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Chr 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (sqi)", () => {
		const samples = [
			"2 i Kronikave 1:1",
			"2 i Kronika 1:1",
			"2 i. Kronikave 1:1",
			"2 i. Kronika 1:1",
			"2 e Kronikave 1:1",
			"2 e Kronika 1:1",
			"2 e. Kronikave 1:1",
			"2 e. Kronika 1:1",
			"2 Kronikave 1:1",
			"2 Kronika 1:1",
			"2. Kronikave 1:1",
			"2. Kronika 1:1",
			"2 Kr 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (sqi)", () => {
		expect(p.parse("Esdra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Esd 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (sqi)", () => {
		const samples = [
			"Esdra 1:1",
			"Ezra 1:1",
			"Esd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (sqi)", () => {
		expect(p.parse("Nehemia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Neh 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (sqi)", () => {
		const samples = [
			"Nehemia 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book GkEsth (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (sqi)", () => {
		expect(p.parse("GkEsth 1:1").osis()).toEqual("GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (sqi)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (sqi)", () => {
		expect(p.parse("Ester 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esth 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Est 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (sqi)", () => {
		const samples = [
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (sqi)", () => {
		expect(p.parse("Hiobi 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Jobi 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Job 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (sqi)", () => {
		const samples = [
			"Hiobi 1:1",
			"Jobi 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (sqi)", () => {
		expect(p.parse("Libri i Psalmeve 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalmet 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalmi 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ps 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (sqi)", () => {
		const samples = [
			"Libri i Psalmeve 1:1",
			"Psalmet 1:1",
			"Psalmi 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrAzar (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (sqi)", () => {
		expect(p.parse("PrAzar 1:1").osis()).toEqual("PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (sqi)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (sqi)", () => {
		expect(p.parse("Fjalët e urta 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prov 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (sqi)", () => {
		const samples = [
			"Fjalët e urta 1:1",
			"Prov 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (sqi)", () => {
		expect(p.parse("Predikuesi 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eccl 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Pred 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (sqi)", () => {
		const samples = [
			"Predikuesi 1:1",
			"Eccl 1:1",
			"Pred 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book SgThree (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (sqi)", () => {
		expect(p.parse("SgThree 1:1").osis()).toEqual("SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (sqi)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (sqi)", () => {
		expect(p.parse("Kantiku i Kantikëve 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Kant 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (sqi)", () => {
		const samples = [
			"Kantiku i Kantikëve 1:1",
			"Kant 1:1",
			"Song 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (sqi)", () => {
		expect(p.parse("Jeremia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jer 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (sqi)", () => {
		const samples = [
			"Jeremia 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (sqi)", () => {
		expect(p.parse("Ezekieli 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezek 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Eze 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (sqi)", () => {
		const samples = [
			"Ezekieli 1:1",
			"Ezek 1:1",
			"Eze 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (sqi)", () => {
		expect(p.parse("Danieli 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dan 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (sqi)", () => {
		const samples = [
			"Danieli 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (sqi)", () => {
		expect(p.parse("Osea 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hos 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Os 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (sqi)", () => {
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
describe("Localized book Joel (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (sqi)", () => {
		expect(p.parse("Joeli 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Joel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Jl 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (sqi)", () => {
		const samples = [
			"Joeli 1:1",
			"Joel 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (sqi)", () => {
		expect(p.parse("Amosi 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Am 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (sqi)", () => {
		const samples = [
			"Amosi 1:1",
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (sqi)", () => {
		expect(p.parse("Abdia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obad 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Abd 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (sqi)", () => {
		const samples = [
			"Abdia 1:1",
			"Obad 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (sqi)", () => {
		expect(p.parse("Jonah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jona 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jon 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (sqi)", () => {
		const samples = [
			"Jonah 1:1",
			"Jona 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (sqi)", () => {
		expect(p.parse("Mikea 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mic 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mik 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (sqi)", () => {
		const samples = [
			"Mikea 1:1",
			"Mic 1:1",
			"Mik 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (sqi)", () => {
		expect(p.parse("Nahumi 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (sqi)", () => {
		const samples = [
			"Nahumi 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (sqi)", () => {
		expect(p.parse("Habakuku 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hab 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (sqi)", () => {
		const samples = [
			"Habakuku 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (sqi)", () => {
		expect(p.parse("Sofonia 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zeph 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Sof 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (sqi)", () => {
		const samples = [
			"Sofonia 1:1",
			"Zeph 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (sqi)", () => {
		expect(p.parse("Hagai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (sqi)", () => {
		const samples = [
			"Hagai 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (sqi)", () => {
		expect(p.parse("Zakaria 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zech 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zak 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (sqi)", () => {
		const samples = [
			"Zakaria 1:1",
			"Zech 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (sqi)", () => {
		expect(p.parse("Malakia 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (sqi)", () => {
		const samples = [
			"Malakia 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sqi)", () => {
		expect(p.parse("Ungjilli i Mateut 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mateu 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mt 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sqi)", () => {
		const samples = [
			"Ungjilli i Mateut 1:1",
			"Mateu 1:1",
			"Matt 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sqi)", () => {
		expect(p.parse("Ungjilli i Markut 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marku 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mark 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sqi)", () => {
		const samples = [
			"Ungjilli i Markut 1:1",
			"Marku 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sqi)", () => {
		expect(p.parse("Ungjilli i Lukës 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lluka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Llu 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sqi)", () => {
		const samples = [
			"Ungjilli i Lukës 1:1",
			"Lluka 1:1",
			"Luka 1:1",
			"Luke 1:1",
			"Llu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sqi)", () => {
		expect(p.parse("1 i Gjonit 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 i. Gjonit 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 e Gjonit 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 e. Gjonit 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Gjonit 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Gjonit 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Gj 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sqi)", () => {
		const samples = [
			"1 i Gjonit 1:1",
			"1 i. Gjonit 1:1",
			"1 e Gjonit 1:1",
			"1 e. Gjonit 1:1",
			"1 Gjonit 1:1",
			"1. Gjonit 1:1",
			"1John 1:1",
			"1 Gj 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sqi)", () => {
		expect(p.parse("2 i Gjonit 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 i. Gjonit 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 e Gjonit 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 e. Gjonit 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Gjonit 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Gjonit 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Gj 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sqi)", () => {
		const samples = [
			"2 i Gjonit 1:1",
			"2 i. Gjonit 1:1",
			"2 e Gjonit 1:1",
			"2 e. Gjonit 1:1",
			"2 Gjonit 1:1",
			"2. Gjonit 1:1",
			"2John 1:1",
			"2 Gj 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sqi)", () => {
		expect(p.parse("3 i Gjonit 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 i. Gjonit 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 e Gjonit 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 e. Gjonit 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Gjonit 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Gjonit 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Gj 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sqi)", () => {
		const samples = [
			"3 i Gjonit 1:1",
			"3 i. Gjonit 1:1",
			"3 e Gjonit 1:1",
			"3 e. Gjonit 1:1",
			"3 Gjonit 1:1",
			"3. Gjonit 1:1",
			"3John 1:1",
			"3 Gj 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sqi)", () => {
		expect(p.parse("Ungjilli i Gjonit 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gjoni 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gjo 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (sqi)", () => {
		const samples = [
			"Ungjilli i Gjonit 1:1",
			"Gjoni 1:1",
			"John 1:1",
			"Gjo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sqi)", () => {
		expect(p.parse("Veprat e Apostujve 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Veprat e apostujve 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Veprat 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Acts 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Vep 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sqi)", () => {
		const samples = [
			"Veprat e Apostujve 1:1",
			"Veprat e apostujve 1:1",
			"Veprat 1:1",
			"Acts 1:1",
			"Vep 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sqi)", () => {
		expect(p.parse("Romakëve 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sqi)", () => {
		const samples = [
			"Romakëve 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sqi)", () => {
		expect(p.parse("1 i Korintasve 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 i Koritasve 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 i. Korintasve 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 i. Koritasve 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 e Korintasve 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 e Koritasve 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 e. Korintasve 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 e. Koritasve 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korintasve 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Koritasve 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korintasve 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Koritasve 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Cor 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sqi)", () => {
		const samples = [
			"1 i Korintasve 1:1",
			"1 i Koritasve 1:1",
			"1 i. Korintasve 1:1",
			"1 i. Koritasve 1:1",
			"1 e Korintasve 1:1",
			"1 e Koritasve 1:1",
			"1 e. Korintasve 1:1",
			"1 e. Koritasve 1:1",
			"1 Korintasve 1:1",
			"1 Koritasve 1:1",
			"1. Korintasve 1:1",
			"1. Koritasve 1:1",
			"1 Kor 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sqi)", () => {
		expect(p.parse("2 i Korintasve 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 i Koritasve 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 i. Korintasve 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 i. Koritasve 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 e Korintasve 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 e Koritasve 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 e. Korintasve 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 e. Koritasve 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korintasve 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Koritasve 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korintasve 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Koritasve 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Cor 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sqi)", () => {
		const samples = [
			"2 i Korintasve 1:1",
			"2 i Koritasve 1:1",
			"2 i. Korintasve 1:1",
			"2 i. Koritasve 1:1",
			"2 e Korintasve 1:1",
			"2 e Koritasve 1:1",
			"2 e. Korintasve 1:1",
			"2 e. Koritasve 1:1",
			"2 Korintasve 1:1",
			"2 Koritasve 1:1",
			"2. Korintasve 1:1",
			"2. Koritasve 1:1",
			"2 Kor 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sqi)", () => {
		expect(p.parse("Galatasve 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sqi)", () => {
		const samples = [
			"Galatasve 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sqi)", () => {
		expect(p.parse("Efesianëve 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eph 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ef 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sqi)", () => {
		const samples = [
			"Efesianëve 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sqi)", () => {
		expect(p.parse("Filipianëve 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phil 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fil 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sqi)", () => {
		const samples = [
			"Filipianëve 1:1",
			"Phil 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sqi)", () => {
		expect(p.parse("Kolosianëve 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Col 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kol 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (sqi)", () => {
		const samples = [
			"Kolosianëve 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sqi)", () => {
		expect(p.parse("1 i Thesalonikasve 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 i Selanikasve 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 i. Thesalonikasve 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 i. Selanikasve 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 e Thesalonikasve 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 e Selanikasve 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 e. Thesalonikasve 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 e. Selanikasve 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesalonikasve 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Selanikasve 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesalonikasve 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Selanikasve 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Th 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sqi)", () => {
		const samples = [
			"1 i Thesalonikasve 1:1",
			"1 i Selanikasve 1:1",
			"1 i. Thesalonikasve 1:1",
			"1 i. Selanikasve 1:1",
			"1 e Thesalonikasve 1:1",
			"1 e Selanikasve 1:1",
			"1 e. Thesalonikasve 1:1",
			"1 e. Selanikasve 1:1",
			"1 Thesalonikasve 1:1",
			"1 Selanikasve 1:1",
			"1. Thesalonikasve 1:1",
			"1. Selanikasve 1:1",
			"1Thess 1:1",
			"1 Th 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sqi)", () => {
		expect(p.parse("2 i Thesalonikasve 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 i Selanikasve 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 i. Thesalonikasve 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 i. Selanikasve 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 e Thesalonikasve 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 e Selanikasve 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 e. Thesalonikasve 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 e. Selanikasve 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesalonikasve 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Selanikasve 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesalonikasve 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Selanikasve 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Th 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sqi)", () => {
		const samples = [
			"2 i Thesalonikasve 1:1",
			"2 i Selanikasve 1:1",
			"2 i. Thesalonikasve 1:1",
			"2 i. Selanikasve 1:1",
			"2 e Thesalonikasve 1:1",
			"2 e Selanikasve 1:1",
			"2 e. Thesalonikasve 1:1",
			"2 e. Selanikasve 1:1",
			"2 Thesalonikasve 1:1",
			"2 Selanikasve 1:1",
			"2. Thesalonikasve 1:1",
			"2. Selanikasve 1:1",
			"2Thess 1:1",
			"2 Th 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sqi)", () => {
		expect(p.parse("1 i Timoteut 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 i. Timoteut 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 e Timoteut 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 e. Timoteut 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timoteut 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timoteut 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Tim 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sqi)", () => {
		const samples = [
			"1 i Timoteut 1:1",
			"1 i. Timoteut 1:1",
			"1 e Timoteut 1:1",
			"1 e. Timoteut 1:1",
			"1 Timoteut 1:1",
			"1. Timoteut 1:1",
			"1 Tim 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sqi)", () => {
		expect(p.parse("2 i Timoteut 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 i. Timoteut 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 e Timoteut 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 e. Timoteut 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timoteut 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timoteut 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tim 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sqi)", () => {
		const samples = [
			"2 i Timoteut 1:1",
			"2 i. Timoteut 1:1",
			"2 e Timoteut 1:1",
			"2 e. Timoteut 1:1",
			"2 Timoteut 1:1",
			"2. Timoteut 1:1",
			"2 Tim 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sqi)", () => {
		expect(p.parse("Titit 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titi 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tit 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sqi)", () => {
		const samples = [
			"Titit 1:1",
			"Titus 1:1",
			"Titi 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sqi)", () => {
		expect(p.parse("Filemonit 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filem 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phlm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sqi)", () => {
		const samples = [
			"Filemonit 1:1",
			"Filem 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sqi)", () => {
		expect(p.parse("Hebrenjve 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heb 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sqi)", () => {
		const samples = [
			"Hebrenjve 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sqi)", () => {
		expect(p.parse("Jakobit 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jakobi 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jak 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jas 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sqi)", () => {
		const samples = [
			"Jakobit 1:1",
			"Jakobi 1:1",
			"Jak 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sqi)", () => {
		expect(p.parse("1 i Pjetrit 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 i. Pjetrit 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 e Pjetrit 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 e. Pjetrit 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pjetrit 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pjetrit 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pje 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pj 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pet 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sqi)", () => {
		const samples = [
			"1 i Pjetrit 1:1",
			"1 i. Pjetrit 1:1",
			"1 e Pjetrit 1:1",
			"1 e. Pjetrit 1:1",
			"1 Pjetrit 1:1",
			"1. Pjetrit 1:1",
			"1 Pje 1:1",
			"1 Pj 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sqi)", () => {
		expect(p.parse("2 i Pjetrit 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 i. Pjetrit 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 e Pjetrit 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 e. Pjetrit 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pjetrit 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pjetrit 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pje 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pj 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pet 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sqi)", () => {
		const samples = [
			"2 i Pjetrit 1:1",
			"2 i. Pjetrit 1:1",
			"2 e Pjetrit 1:1",
			"2 e. Pjetrit 1:1",
			"2 Pjetrit 1:1",
			"2. Pjetrit 1:1",
			"2 Pje 1:1",
			"2 Pj 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sqi)", () => {
		expect(p.parse("Juda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jude 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jud 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sqi)", () => {
		const samples = [
			"Juda 1:1",
			"Jude 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Tob (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (sqi)", () => {
		expect(p.parse("Tob 1:1").osis()).toEqual("Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (sqi)", () => {
		const samples = [
			"Tob 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jdt (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (sqi)", () => {
		expect(p.parse("Jdt 1:1").osis()).toEqual("Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (sqi)", () => {
		const samples = [
			"Jdt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bar (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (sqi)", () => {
		expect(p.parse("Bar 1:1").osis()).toEqual("Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (sqi)", () => {
		const samples = [
			"Bar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sus (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (sqi)", () => {
		expect(p.parse("Sus 1:1").osis()).toEqual("Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (sqi)", () => {
		const samples = [
			"Sus 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Macc (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (sqi)", () => {
		expect(p.parse("2Macc 1:1").osis()).toEqual("2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (sqi)", () => {
		const samples = [
			"2Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3Macc (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (sqi)", () => {
		expect(p.parse("3Macc 1:1").osis()).toEqual("3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (sqi)", () => {
		const samples = [
			"3Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 4Macc (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (sqi)", () => {
		expect(p.parse("4Macc 1:1").osis()).toEqual("4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (sqi)", () => {
		const samples = [
			"4Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Macc (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (sqi)", () => {
		expect(p.parse("1Macc 1:1").osis()).toEqual("1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (sqi)", () => {
		const samples = [
			"1Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle ranges (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (sqi)", () => {
		expect(p.parse("Titus 1:1 - 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Matt 1-2").osis()).toEqual("Matt.1-Matt.2");
		expect(p.parse("Phlm 2 - 3").osis()).toEqual("Phlm.1.2-Phlm.1.3");
		expect(p.parse("Titus 1:1 – 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Matt 1–2").osis()).toEqual("Matt.1-Matt.2");
		expect(p.parse("Phlm 2 – 3").osis()).toEqual("Phlm.1.2-Phlm.1.3");
		expect(p.parse("Titus 1:1 — 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Matt 1—2").osis()).toEqual("Matt.1-Matt.2");
		expect(p.parse("Phlm 2 — 3").osis()).toEqual("Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (sqi)", () => {
		expect(p.parse("Titus 1:1, chapter 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 chapter 6").osis()).toEqual("Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (sqi)", () => {
		expect(p.parse("Exod 1:1 verse 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm verse 6").osis()).toEqual("Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (sqi)", () => {
		expect(p.parse("Exod 1:1 and 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 and 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (sqi)", () => {
		expect(p.parse("Ps 3 title, 4:2, 5:title").osis()).toEqual("Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (sqi)", () => {
		expect(p.parse("Rev 3ff, 4:2ff").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (sqi)", () => {
		expect(p.parse("Lev 1 (ALB)").osis_and_translations()).toEqual([["Lev.1","ALB"]]);
	});
});
describe("Parser helper should handle book ranges (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sqi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 i Gjonit - 3 i Gjonit").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 i Gjonit – 3 i Gjonit").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 i Gjonit — 3 i Gjonit").osis()).toEqual("1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (sqi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("—Matt—").osis()).toEqual("Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("“Matt 1:1”").osis()).toEqual("Matt.1.1");
	});
});
