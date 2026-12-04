"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/slv.js";

describe("Localized book Gen (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (slv)", () => {
		expect(p.parse("I. Mosessove Bvqve. 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1 Mojzes 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("I Mojzes 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1 Mz 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gen. 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (slv)", () => {
		const samples = [
			"I. Mosessove Bvqve. 1:1",
			"1 Mojzes 1:1",
			"I Mojzes 1:1",
			"1 Mz 1:1",
			"Gen. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (slv)", () => {
		expect(p.parse("II. Mosessove Bvqve. 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("II Mojzes 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2 Mojzes 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exod. 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2 Mz 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (slv)", () => {
		const samples = [
			"II. Mosessove Bvqve. 1:1",
			"II Mojzes 1:1",
			"2 Mojzes 1:1",
			"Exod. 1:1",
			"2 Mz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bel (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (slv)", () => {
		expect(p.parse("Od Bela v'Babeli. 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel. 1:1").osis()).toEqual("Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (slv)", () => {
		const samples = [
			"Od Bela v'Babeli. 1:1",
			"Bel. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (slv)", () => {
		expect(p.parse("III. Mosessove Bvqve. 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("III Mojzes 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3 Mojzes 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levit. 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3 Mz 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (slv)", () => {
		const samples = [
			"III. Mosessove Bvqve. 1:1",
			"III Mojzes 1:1",
			"3 Mojzes 1:1",
			"Levit. 1:1",
			"3 Mz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (slv)", () => {
		expect(p.parse("Iiii. Mosessove Bvqve. 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("IV Mojzes 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4 Mojzes 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4 Mz 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Num. 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (slv)", () => {
		const samples = [
			"Iiii. Mosessove Bvqve. 1:1",
			"IV Mojzes 1:1",
			"4 Mojzes 1:1",
			"4 Mz 1:1",
			"Num. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sir (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (slv)", () => {
		expect(p.parse("Iesvs Syrah. 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Syrach. 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sirah 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sir 1:1").osis()).toEqual("Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (slv)", () => {
		const samples = [
			"Iesvs Syrah. 1:1",
			"Syrach. 1:1",
			"Sirah 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Wis (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (slv)", () => {
		expect(p.parse("Salomonova Modrvst. 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Modrost 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Sap. 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Mdr 1:1").osis()).toEqual("Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (slv)", () => {
		const samples = [
			"Salomonova Modrvst. 1:1",
			"Modrost 1:1",
			"Sap. 1:1",
			"Mdr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (slv)", () => {
		expect(p.parse("Ieremiavv Klagovanie. 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Žalostinke 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lam. 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Žal 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (slv)", () => {
		const samples = [
			"Ieremiavv Klagovanie. 1:1",
			"Žalostinke 1:1",
			"Lam. 1:1",
			"Žal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book EpJer (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (slv)", () => {
		expect(p.parse("Jeremijevo pismo 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("JerP 1:1").osis()).toEqual("EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (slv)", () => {
		const samples = [
			"Jeremijevo pismo 1:1",
			"JerP 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (slv)", () => {
		expect(p.parse("S. Ioannesa Resodivenie. 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Razodetje 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Oznanost 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Apoc. 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Ozn 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Raz 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (slv)", () => {
		const samples = [
			"S. Ioannesa Resodivenie. 1:1",
			"Razodetje 1:1",
			"Oznanost 1:1",
			"Apoc. 1:1",
			"Ozn 1:1",
			"Raz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrMan (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (slv)", () => {
		expect(p.parse("Manassova Molitov. 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Man. 1:1").osis()).toEqual("PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (slv)", () => {
		const samples = [
			"Manassova Molitov. 1:1",
			"Man. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (slv)", () => {
		expect(p.parse("V. Mosessove Bvqve. 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5 Mojzes 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("V Mojzes 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deut. 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5 Mz 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (slv)", () => {
		const samples = [
			"V. Mosessove Bvqve. 1:1",
			"5 Mojzes 1:1",
			"V Mojzes 1:1",
			"Deut. 1:1",
			"5 Mz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (slv)", () => {
		expect(p.parse("Iosvove Bvqve. 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Jozue 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Ioſ. 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Joz 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (slv)", () => {
		const samples = [
			"Iosvove Bvqve. 1:1",
			"Jozue 1:1",
			"Ioſ. 1:1",
			"Joz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (slv)", () => {
		expect(p.parse("Bvqve Teh Rihtariev. 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Sodniki 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Iudic. 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Sod 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (slv)", () => {
		const samples = [
			"Bvqve Teh Rihtariev. 1:1",
			"Sodniki 1:1",
			"Iudic. 1:1",
			"Sod 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (slv)", () => {
		expect(p.parse("Bvqve Te Rvthe. 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Ruta 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Ruth 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rut 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (slv)", () => {
		const samples = [
			"Bvqve Te Rvthe. 1:1",
			"Ruta 1:1",
			"Ruth 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (slv)", () => {
		expect(p.parse("Iesaias Prerok. 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Izaija 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Iesa. 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Iz 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (slv)", () => {
		const samples = [
			"Iesaias Prerok. 1:1",
			"Izaija 1:1",
			"Iesa. 1:1",
			"Iz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (slv)", () => {
		expect(p.parse("1 Samvelove Bvqve. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sam. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samvelove Bvqve. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sam. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Samvelove Bvqve. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Sam. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Samvelove Bvqve. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Sam. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Sam 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (slv)", () => {
		const samples = [
			"1 Samvelove Bvqve. 1:1",
			"1 Samuel 1:1",
			"1 Sam. 1:1",
			"1 Sam 1:1",
			"1. Samvelove Bvqve. 1:1",
			"1. Samuel 1:1",
			"1. Sam. 1:1",
			"1. Sam 1:1",
			"I Samvelove Bvqve. 1:1",
			"I Samuel 1:1",
			"I Sam. 1:1",
			"I Sam 1:1",
			"I. Samvelove Bvqve. 1:1",
			"I. Samuel 1:1",
			"I. Sam. 1:1",
			"I. Sam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (slv)", () => {
		expect(p.parse("2 Samvelove Bvqve. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sam. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samvelove Bvqve. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sam. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samvelove Bvqve. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Sam. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samvelove Bvqve. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Sam. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Sam 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (slv)", () => {
		const samples = [
			"2 Samvelove Bvqve. 1:1",
			"2 Samuel 1:1",
			"2 Sam. 1:1",
			"2 Sam 1:1",
			"2. Samvelove Bvqve. 1:1",
			"2. Samuel 1:1",
			"2. Sam. 1:1",
			"2. Sam 1:1",
			"II Samvelove Bvqve. 1:1",
			"II Samuel 1:1",
			"II Sam. 1:1",
			"II Sam 1:1",
			"II. Samvelove Bvqve. 1:1",
			"II. Samuel 1:1",
			"II. Sam. 1:1",
			"II. Sam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (slv)", () => {
		expect(p.parse("1 Bvqve Teh Krailev. 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kralji 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Reg. 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kr 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Bvqve Teh Krailev. 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kralji 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Reg. 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kr 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Bvqve Teh Krailev. 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kralji 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Reg. 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kr 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Bvqve Teh Krailev. 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kralji 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Reg. 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kr 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (slv)", () => {
		const samples = [
			"1 Bvqve Teh Krailev. 1:1",
			"1 Kralji 1:1",
			"1 Reg. 1:1",
			"1 Kr 1:1",
			"1. Bvqve Teh Krailev. 1:1",
			"1. Kralji 1:1",
			"1. Reg. 1:1",
			"1. Kr 1:1",
			"I Bvqve Teh Krailev. 1:1",
			"I Kralji 1:1",
			"I Reg. 1:1",
			"I Kr 1:1",
			"I. Bvqve Teh Krailev. 1:1",
			"I. Kralji 1:1",
			"I. Reg. 1:1",
			"I. Kr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (slv)", () => {
		expect(p.parse("2 Bvqve Teh Krailev. 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kralji 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Reg. 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kr 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Bvqve Teh Krailev. 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kralji 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Reg. 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kr 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Bvqve Teh Krailev. 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kralji 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Reg. 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kr 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Bvqve Teh Krailev. 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kralji 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Reg. 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kr 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (slv)", () => {
		const samples = [
			"2 Bvqve Teh Krailev. 1:1",
			"2 Kralji 1:1",
			"2 Reg. 1:1",
			"2 Kr 1:1",
			"2. Bvqve Teh Krailev. 1:1",
			"2. Kralji 1:1",
			"2. Reg. 1:1",
			"2. Kr 1:1",
			"II Bvqve Teh Krailev. 1:1",
			"II Kralji 1:1",
			"II Reg. 1:1",
			"II Kr 1:1",
			"II. Bvqve Teh Krailev. 1:1",
			"II. Kralji 1:1",
			"II. Reg. 1:1",
			"II. Kr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (slv)", () => {
		expect(p.parse("1 Bvqve Te Hronike. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Kroniška 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Letopisi 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Par. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Krn 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Let 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Bvqve Te Hronike. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Kroniška 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Letopisi 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Par. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Krn 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Let 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Bvqve Te Hronike. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Kroniška 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Letopisi 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Par. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Krn 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Let 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Bvqve Te Hronike. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Kroniška 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Letopisi 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Par. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Krn 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Let 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (slv)", () => {
		const samples = [
			"1 Bvqve Te Hronike. 1:1",
			"1 Kroniška 1:1",
			"1 Letopisi 1:1",
			"1 Par. 1:1",
			"1 Krn 1:1",
			"1 Let 1:1",
			"1. Bvqve Te Hronike. 1:1",
			"1. Kroniška 1:1",
			"1. Letopisi 1:1",
			"1. Par. 1:1",
			"1. Krn 1:1",
			"1. Let 1:1",
			"I Bvqve Te Hronike. 1:1",
			"I Kroniška 1:1",
			"I Letopisi 1:1",
			"I Par. 1:1",
			"I Krn 1:1",
			"I Let 1:1",
			"I. Bvqve Te Hronike. 1:1",
			"I. Kroniška 1:1",
			"I. Letopisi 1:1",
			"I. Par. 1:1",
			"I. Krn 1:1",
			"I. Let 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (slv)", () => {
		expect(p.parse("2 Bvqve Te Hronike. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Kroniška 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Letopisi 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Par. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Krn 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Let 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Bvqve Te Hronike. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Kroniška 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Letopisi 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Par. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Krn 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Let 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Bvqve Te Hronike. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Kroniška 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Letopisi 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Par. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Krn 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Let 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Bvqve Te Hronike. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Kroniška 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Letopisi 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Par. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Krn 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Let 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (slv)", () => {
		const samples = [
			"2 Bvqve Te Hronike. 1:1",
			"2 Kroniška 1:1",
			"2 Letopisi 1:1",
			"2 Par. 1:1",
			"2 Krn 1:1",
			"2 Let 1:1",
			"2. Bvqve Te Hronike. 1:1",
			"2. Kroniška 1:1",
			"2. Letopisi 1:1",
			"2. Par. 1:1",
			"2. Krn 1:1",
			"2. Let 1:1",
			"II Bvqve Te Hronike. 1:1",
			"II Kroniška 1:1",
			"II Letopisi 1:1",
			"II Par. 1:1",
			"II Krn 1:1",
			"II Let 1:1",
			"II. Bvqve Te Hronike. 1:1",
			"II. Kroniška 1:1",
			"II. Letopisi 1:1",
			"II. Par. 1:1",
			"II. Krn 1:1",
			"II. Let 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (slv)", () => {
		expect(p.parse("Esrave Bvqve. 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Esdr. 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezdra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezr 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (slv)", () => {
		const samples = [
			"Esrave Bvqve. 1:1",
			"Esdr. 1:1",
			"Ezdra 1:1",
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (slv)", () => {
		expect(p.parse("Nehemiave Bvqve. 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemija 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehem. 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Neh 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (slv)", () => {
		const samples = [
			"Nehemiave Bvqve. 1:1",
			"Nehemija 1:1",
			"Nehem. 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (slv)", () => {
		expect(p.parse("Iobove Bvqve. 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Iob. 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Job 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (slv)", () => {
		const samples = [
			"Iobove Bvqve. 1:1",
			"Iob. 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (slv)", () => {
		expect(p.parse("Knige žoltárske 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalter. 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalmi 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pſal. 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Žolt 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ps 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (slv)", () => {
		const samples = [
			"Knige žoltárske 1:1",
			"Psalter. 1:1",
			"Psalmi 1:1",
			"Pſal. 1:1",
			"Žolt 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrAzar (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (slv)", () => {
		expect(p.parse("Molitev Aſarja 1:1").osis()).toEqual("PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (slv)", () => {
		const samples = [
			"Molitev Aſarja 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (slv)", () => {
		expect(p.parse("Salomonove Pripvvisti. 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Pregovori 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prov. 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prg 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (slv)", () => {
		const samples = [
			"Salomonove Pripvvisti. 1:1",
			"Pregovori 1:1",
			"Prov. 1:1",
			"Prg 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (slv)", () => {
		expect(p.parse("Salomonov Predigar. 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Propovednik 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Pridigar 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eccl. 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Prd 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Prp 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (slv)", () => {
		const samples = [
			"Salomonov Predigar. 1:1",
			"Propovednik 1:1",
			"Pridigar 1:1",
			"Eccl. 1:1",
			"Prd 1:1",
			"Prp 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book SgThree (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (slv)", () => {
		expect(p.parse("Peissen Teh Treh Mosh 1:1").osis()).toEqual("SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (slv)", () => {
		const samples = [
			"Peissen Teh Treh Mosh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (slv)", () => {
		expect(p.parse("Salomonove Vissoke Peisni. 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Visoka pesem 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Cant. 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Vp 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (slv)", () => {
		const samples = [
			"Salomonove Vissoke Peisni. 1:1",
			"Visoka pesem 1:1",
			"Cant. 1:1",
			"Vp 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (slv)", () => {
		expect(p.parse("Ieremias Prerok. 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeremija 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ierem. 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jer 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (slv)", () => {
		const samples = [
			"Ieremias Prerok. 1:1",
			"Jeremija 1:1",
			"Ierem. 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (slv)", () => {
		expect(p.parse("Ezekiel Prerok. 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezekijel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezekiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezech. 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezk 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (slv)", () => {
		const samples = [
			"Ezekiel Prerok. 1:1",
			"Ezekijel 1:1",
			"Ezekiel 1:1",
			"Ezech. 1:1",
			"Ezk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (slv)", () => {
		expect(p.parse("Oseas Prerok. 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Oſee. 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Ozea 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Ozej 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Oz 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (slv)", () => {
		const samples = [
			"Oseas Prerok. 1:1",
			"Oſee. 1:1",
			"Ozea 1:1",
			"Ozej 1:1",
			"Oz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (slv)", () => {
		expect(p.parse("Ioel Prerok. 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Ioel. 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Joel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Jl 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (slv)", () => {
		const samples = [
			"Ioel Prerok. 1:1",
			"Ioel. 1:1",
			"Joel 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (slv)", () => {
		expect(p.parse("Amos Prerok. 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amos. 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Am 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (slv)", () => {
		const samples = [
			"Amos Prerok. 1:1",
			"Amos. 1:1",
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (slv)", () => {
		expect(p.parse("Obadia Prerok. 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadija 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Abdija 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Abd. 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Abd 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obd 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (slv)", () => {
		const samples = [
			"Obadia Prerok. 1:1",
			"Obadija 1:1",
			"Abdija 1:1",
			"Abd. 1:1",
			"Abd 1:1",
			"Obd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (slv)", () => {
		expect(p.parse("Ionas Prerok. 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Iona. 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jona 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jon 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (slv)", () => {
		const samples = [
			"Ionas Prerok. 1:1",
			"Iona. 1:1",
			"Jona 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (slv)", () => {
		expect(p.parse("Miha Prerok. 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mich. 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mihej 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Miha 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mih 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (slv)", () => {
		const samples = [
			"Miha Prerok. 1:1",
			"Mich. 1:1",
			"Mihej 1:1",
			"Miha 1:1",
			"Mih 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (slv)", () => {
		expect(p.parse("Nahvm Prerok. 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nach. 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nahum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (slv)", () => {
		const samples = [
			"Nahvm Prerok. 1:1",
			"Nach. 1:1",
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (slv)", () => {
		expect(p.parse("Habakvk Prerok. 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakuk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hab. 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hab 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (slv)", () => {
		const samples = [
			"Habakvk Prerok. 1:1",
			"Habakuk 1:1",
			"Hab. 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (slv)", () => {
		expect(p.parse("Zeffania Prerok. 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Sofonija 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefanija 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Soph. 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Sof 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zef 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (slv)", () => {
		const samples = [
			"Zeffania Prerok. 1:1",
			"Sofonija 1:1",
			"Zefanija 1:1",
			"Soph. 1:1",
			"Sof 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (slv)", () => {
		expect(p.parse("Haggai Prerok. 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hagaj 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Agej 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Agg. 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Ag 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (slv)", () => {
		const samples = [
			"Haggai Prerok. 1:1",
			"Hagaj 1:1",
			"Agej 1:1",
			"Agg. 1:1",
			"Hag 1:1",
			"Ag 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (slv)", () => {
		expect(p.parse("Saharia Prerok. 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zaharija 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zach. 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zah 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (slv)", () => {
		const samples = [
			"Saharia Prerok. 1:1",
			"Zaharija 1:1",
			"Zach. 1:1",
			"Zah 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (slv)", () => {
		expect(p.parse("Maleahi Prerok. 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malahija 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal. 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (slv)", () => {
		const samples = [
			"Maleahi Prerok. 1:1",
			"Malahija 1:1",
			"Mal. 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (slv)", () => {
		expect(p.parse("S. Mattevsha Evangeli. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Sv. Matevž 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matth. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mátaj 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matej 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mát 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mt 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (slv)", () => {
		const samples = [
			"S. Mattevsha Evangeli. 1:1",
			"Sv. Matevž 1:1",
			"Matth. 1:1",
			"Mátaj 1:1",
			"Matej 1:1",
			"Mát 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (slv)", () => {
		expect(p.parse("S. Marka Evangeli. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Sv. Marko 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marc. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marko 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mr 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (slv)", () => {
		const samples = [
			"S. Marka Evangeli. 1:1",
			"Sv. Marko 1:1",
			"Marc. 1:1",
			"Marko 1:1",
			"Mark 1:1",
			"Mr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (slv)", () => {
		expect(p.parse("S. Lvkesha Evangeli. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Sv. Lukež 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lükáč 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luc. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lük 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lk 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (slv)", () => {
		const samples = [
			"S. Lvkesha Evangeli. 1:1",
			"Sv. Lukež 1:1",
			"Lükáč 1:1",
			"Luc. 1:1",
			"Luka 1:1",
			"Lük 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (slv)", () => {
		expect(p.parse("S. Ioannesa I. Lyst. 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Ioan. 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Janez 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jánoš 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jan 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Ioan. 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Janez 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jánoš 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jan 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Ioan. 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Janez 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jánoš 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jan 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Ioan. 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Janez 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jánoš 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jan 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jn 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (slv)", () => {
		const samples = [
			"S. Ioannesa I. Lyst. 1:1",
			"1 Ioan. 1:1",
			"1 Janez 1:1",
			"1 Jánoš 1:1",
			"1 Jan 1:1",
			"1 Jn 1:1",
			"1. Ioan. 1:1",
			"1. Janez 1:1",
			"1. Jánoš 1:1",
			"1. Jan 1:1",
			"1. Jn 1:1",
			"I Ioan. 1:1",
			"I Janez 1:1",
			"I Jánoš 1:1",
			"I Jan 1:1",
			"I Jn 1:1",
			"I. Ioan. 1:1",
			"I. Janez 1:1",
			"I. Jánoš 1:1",
			"I. Jan 1:1",
			"I. Jn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (slv)", () => {
		expect(p.parse("S. Ioannesa II. Lyst. 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Ioan. 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Janez 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jánoš 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jan 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Ioan. 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Janez 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jánoš 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jan 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Ioan. 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Janez 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jánoš 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jan 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Ioan. 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Janez 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jánoš 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jan 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jn 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (slv)", () => {
		const samples = [
			"S. Ioannesa II. Lyst. 1:1",
			"2 Ioan. 1:1",
			"2 Janez 1:1",
			"2 Jánoš 1:1",
			"2 Jan 1:1",
			"2 Jn 1:1",
			"2. Ioan. 1:1",
			"2. Janez 1:1",
			"2. Jánoš 1:1",
			"2. Jan 1:1",
			"2. Jn 1:1",
			"II Ioan. 1:1",
			"II Janez 1:1",
			"II Jánoš 1:1",
			"II Jan 1:1",
			"II Jn 1:1",
			"II. Ioan. 1:1",
			"II. Janez 1:1",
			"II. Jánoš 1:1",
			"II. Jan 1:1",
			"II. Jn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (slv)", () => {
		expect(p.parse("S. Ioannesa III. Lyst. 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Janez 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Jánoš 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Ioan. 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Janez 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Janez 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jan 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jn 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (slv)", () => {
		const samples = [
			"S. Ioannesa III. Lyst. 1:1",
			"III Janez 1:1",
			"III Jánoš 1:1",
			"3. Ioan. 1:1",
			"3. Janez 1:1",
			"3 Janez 1:1",
			"3 Jan 1:1",
			"3 Jn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (slv)", () => {
		expect(p.parse("S. Ioannesa Evangeli. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Sv. Janez 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Ioan. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Janez 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jánoš 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Ján 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jn 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (slv)", () => {
		const samples = [
			"S. Ioannesa Evangeli. 1:1",
			"Sv. Janez 1:1",
			"Ioan. 1:1",
			"Janez 1:1",
			"Jánoš 1:1",
			"Ján 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (slv)", () => {
		expect(p.parse("Dianie Teh Apostolov. 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Apostolska dela 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Dejanja 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Djánje 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Act. 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Dján 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Apd 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (slv)", () => {
		const samples = [
			"Dianie Teh Apostolov. 1:1",
			"Apostolska dela 1:1",
			"Dejanja 1:1",
			"Djánje 1:1",
			"Act. 1:1",
			"Dján 1:1",
			"Apd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (slv)", () => {
		expect(p.parse("S. Pavla Lyst Na Rimlane. 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("K Rimláncom 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rimljanom 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom. 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rim 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Rimlane. 1:1",
			"K Rimláncom 1:1",
			"Rimljanom 1:1",
			"Rom. 1:1",
			"Rim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (slv)", () => {
		expect(p.parse("1 Korinčanom 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korinčanom 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Cor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korinčanom 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Cor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korinčanom 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Cor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("S. Pavla I. Lyst Na Korinterie. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("K Korintušáncom I 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (slv)", () => {
		const samples = [
			"1 Korinčanom 1:1",
			"1 Cor. 1:1",
			"1 Kor 1:1",
			"1. Korinčanom 1:1",
			"1. Cor. 1:1",
			"1. Kor 1:1",
			"I Korinčanom 1:1",
			"I Cor. 1:1",
			"I Kor 1:1",
			"I. Korinčanom 1:1",
			"I. Cor. 1:1",
			"I. Kor 1:1",
			"S. Pavla I. Lyst Na Korinterie. 1:1",
			"K Korintušáncom I 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (slv)", () => {
		expect(p.parse("2 Korinčanom 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korinčanom 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Cor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korinčanom 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Cor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korinčanom 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Cor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("S. Pavla II. Lyst Na Korinterie. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("K Korintušáncom II 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (slv)", () => {
		const samples = [
			"2 Korinčanom 1:1",
			"2 Cor. 1:1",
			"2 Kor 1:1",
			"2. Korinčanom 1:1",
			"2. Cor. 1:1",
			"2. Kor 1:1",
			"II Korinčanom 1:1",
			"II Cor. 1:1",
			"II Kor 1:1",
			"II. Korinčanom 1:1",
			"II. Cor. 1:1",
			"II. Kor 1:1",
			"S. Pavla II. Lyst Na Korinterie. 1:1",
			"K Korintušáncom II 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (slv)", () => {
		expect(p.parse("S. Pavla Lyst Na Kolosserie. 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("K Kološšáncom 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kološanom 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Coloß. 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kol 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Kolosserie. 1:1",
			"K Kološšáncom 1:1",
			"Kološanom 1:1",
			"Coloß. 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (slv)", () => {
		expect(p.parse("S. Pavla Lyst Na Galaterie. 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("K Galatáncom 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galačanom 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatom 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal. 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Galaterie. 1:1",
			"K Galatáncom 1:1",
			"Galačanom 1:1",
			"Galatom 1:1",
			"Gal. 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (slv)", () => {
		expect(p.parse("S. Pavla Lyst Na Epheserie. 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("K Efezáncom 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efežanom 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eph. 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ef 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Epheserie. 1:1",
			"K Efezáncom 1:1",
			"Efežanom 1:1",
			"Eph. 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (slv)", () => {
		expect(p.parse("S. Pavla Lyst Na Philipperie. 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("K Filippéncom 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipljanom 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipp. 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fil 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Flp 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Philipperie. 1:1",
			"K Filippéncom 1:1",
			"Filipljanom 1:1",
			"Philipp. 1:1",
			"Fil 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (slv)", () => {
		expect(p.parse("1 Tesaloničanom 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Theß. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tesaloničanom 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Theß. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Tesaloničanom 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Theß. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Tes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Tesaloničanom 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Theß. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Tes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("S. Pavla I. Lyst Na Tessaloniherie. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("K Tessaloničáncom I 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (slv)", () => {
		const samples = [
			"1 Tesaloničanom 1:1",
			"1 Theß. 1:1",
			"1 Tes 1:1",
			"1. Tesaloničanom 1:1",
			"1. Theß. 1:1",
			"1. Tes 1:1",
			"I Tesaloničanom 1:1",
			"I Theß. 1:1",
			"I Tes 1:1",
			"I. Tesaloničanom 1:1",
			"I. Theß. 1:1",
			"I. Tes 1:1",
			"S. Pavla I. Lyst Na Tessaloniherie. 1:1",
			"K Tessaloničáncom I 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (slv)", () => {
		expect(p.parse("2 Tesaloničanom 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Theß. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tesaloničanom 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Theß. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Tesaloničanom 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Theß. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Tesaloničanom 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Theß. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("S. Pavla II. Lyst Na Tessaloniherie. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("K Tessaloničáncom II 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (slv)", () => {
		const samples = [
			"2 Tesaloničanom 1:1",
			"2 Theß. 1:1",
			"2 Tes 1:1",
			"2. Tesaloničanom 1:1",
			"2. Theß. 1:1",
			"2. Tes 1:1",
			"II Tesaloničanom 1:1",
			"II Theß. 1:1",
			"II Tes 1:1",
			"II. Tesaloničanom 1:1",
			"II. Theß. 1:1",
			"II. Tes 1:1",
			"S. Pavla II. Lyst Na Tessaloniherie. 1:1",
			"K Tessaloničáncom II 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (slv)", () => {
		expect(p.parse("1 Timoteju 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timoth. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timoteju 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timoth. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timoteju 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timoth. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timoteju 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timoth. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("S. Pavla I. Lyst Na Timotea. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("K Timoteuši I 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (slv)", () => {
		const samples = [
			"1 Timoteju 1:1",
			"1 Timoth. 1:1",
			"1 Tim 1:1",
			"1. Timoteju 1:1",
			"1. Timoth. 1:1",
			"1. Tim 1:1",
			"I Timoteju 1:1",
			"I Timoth. 1:1",
			"I Tim 1:1",
			"I. Timoteju 1:1",
			"I. Timoth. 1:1",
			"I. Tim 1:1",
			"S. Pavla I. Lyst Na Timotea. 1:1",
			"K Timoteuši I 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (slv)", () => {
		expect(p.parse("2 Timoteju 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timoth. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timoteju 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timoth. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timoteju 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timoth. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timoteju 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timoth. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("S. Pavla II. Lyst Na Timotea. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("K Timoteuši II 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (slv)", () => {
		const samples = [
			"2 Timoteju 1:1",
			"2 Timoth. 1:1",
			"2 Tim 1:1",
			"2. Timoteju 1:1",
			"2. Timoth. 1:1",
			"2. Tim 1:1",
			"II Timoteju 1:1",
			"II Timoth. 1:1",
			"II Tim 1:1",
			"II. Timoteju 1:1",
			"II. Timoth. 1:1",
			"II. Tim 1:1",
			"S. Pavla II. Lyst Na Timotea. 1:1",
			"K Timoteuši II 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (slv)", () => {
		expect(p.parse("S. Pavla Lyst Na Tita. 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("K Tituši 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tit. 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titu 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tit 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Tita. 1:1",
			"K Tituši 1:1",
			"Tit. 1:1",
			"Titu 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (slv)", () => {
		expect(p.parse("S. Pavla Lyst Na Philemona. 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("K Filemoni 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filemonu 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philem. 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filem 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Flm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Philemona. 1:1",
			"K Filemoni 1:1",
			"Filemonu 1:1",
			"Philem. 1:1",
			"Filem 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (slv)", () => {
		expect(p.parse("Lyst Na Ebreerie. 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebrejcem 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("K Židovom 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heb. 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heb 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Žid 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (slv)", () => {
		const samples = [
			"Lyst Na Ebreerie. 1:1",
			"Hebrejcem 1:1",
			"K Židovom 1:1",
			"Heb. 1:1",
			"Heb 1:1",
			"Žid 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (slv)", () => {
		expect(p.parse("S. Iacoba Lyst. 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Iacob. 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jakob 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jakub 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jak 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (slv)", () => {
		const samples = [
			"S. Iacoba Lyst. 1:1",
			"Iacob. 1:1",
			"Jakob 1:1",
			"Jakub 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (slv)", () => {
		expect(p.parse("1 Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pet. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pet. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Pet. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Pet. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("S. Petra I. Lyst. 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (slv)", () => {
		const samples = [
			"1 Peter 1:1",
			"1 Pet. 1:1",
			"1 Pet 1:1",
			"1 Pt 1:1",
			"1. Peter 1:1",
			"1. Pet. 1:1",
			"1. Pet 1:1",
			"1. Pt 1:1",
			"I Peter 1:1",
			"I Pet. 1:1",
			"I Pet 1:1",
			"I Pt 1:1",
			"I. Peter 1:1",
			"I. Pet. 1:1",
			"I. Pet 1:1",
			"I. Pt 1:1",
			"S. Petra I. Lyst. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (slv)", () => {
		expect(p.parse("2 Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pet. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pet. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pet. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pet. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("S. Petra II. Lyst. 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (slv)", () => {
		const samples = [
			"2 Peter 1:1",
			"2 Pet. 1:1",
			"2 Pet 1:1",
			"2 Pt 1:1",
			"2. Peter 1:1",
			"2. Pet. 1:1",
			"2. Pet 1:1",
			"2. Pt 1:1",
			"II Peter 1:1",
			"II Pet. 1:1",
			"II Pet 1:1",
			"II Pt 1:1",
			"II. Peter 1:1",
			"II. Pet. 1:1",
			"II. Pet 1:1",
			"II. Pt 1:1",
			"S. Petra II. Lyst. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (slv)", () => {
		expect(p.parse("S. Ivdesha Lyst. 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Iudae. 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Júdaš 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Juda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jud 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Júd 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (slv)", () => {
		const samples = [
			"S. Ivdesha Lyst. 1:1",
			"Iudae. 1:1",
			"Júdaš 1:1",
			"Juda 1:1",
			"Jud 1:1",
			"Júd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Tob (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (slv)", () => {
		expect(p.parse("Tobieve Bvqve. 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tobija 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tobit 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tob. 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tob 1:1").osis()).toEqual("Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (slv)", () => {
		const samples = [
			"Tobieve Bvqve. 1:1",
			"Tobija 1:1",
			"Tobit 1:1",
			"Tob. 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jdt (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (slv)", () => {
		expect(p.parse("Ivditine Bvqve. 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Iudith. 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Judita 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Jdt 1:1").osis()).toEqual("Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (slv)", () => {
		const samples = [
			"Ivditine Bvqve. 1:1",
			"Iudith. 1:1",
			"Judita 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bar (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (slv)", () => {
		expect(p.parse("Barvh Prerok. 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Baruch. 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Baruh 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Bar 1:1").osis()).toEqual("Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (slv)", () => {
		const samples = [
			"Barvh Prerok. 1:1",
			"Baruch. 1:1",
			"Baruh 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sus (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (slv)", () => {
		expect(p.parse("Istoria Od Svsanne Inv Daniela. 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Sus. 1:1").osis()).toEqual("Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (slv)", () => {
		const samples = [
			"Istoria Od Svsanne Inv Daniela. 1:1",
			"Sus. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Macc (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (slv)", () => {
		expect(p.parse("1 Bvqve Teh Machabeeriev. 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Makabejci 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Mach. 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Mkb 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Bvqve Teh Machabeeriev. 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Makabejci 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Mach. 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Mkb 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Bvqve Teh Machabeeriev. 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Makabejci 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Mach. 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Mkb 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Bvqve Teh Machabeeriev. 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Makabejci 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Mach. 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Mkb 1:1").osis()).toEqual("1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (slv)", () => {
		const samples = [
			"1 Bvqve Teh Machabeeriev. 1:1",
			"1 Makabejci 1:1",
			"1 Mach. 1:1",
			"1 Mkb 1:1",
			"1. Bvqve Teh Machabeeriev. 1:1",
			"1. Makabejci 1:1",
			"1. Mach. 1:1",
			"1. Mkb 1:1",
			"I Bvqve Teh Machabeeriev. 1:1",
			"I Makabejci 1:1",
			"I Mach. 1:1",
			"I Mkb 1:1",
			"I. Bvqve Teh Machabeeriev. 1:1",
			"I. Makabejci 1:1",
			"I. Mach. 1:1",
			"I. Mkb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Macc (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (slv)", () => {
		expect(p.parse("2 Bvqve Teh Machabeeriev. 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Makabejci 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Mach. 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Mkb 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Bvqve Teh Machabeeriev. 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Makabejci 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Mach. 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Mkb 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Bvqve Teh Machabeeriev. 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Makabejci 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Mach. 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Mkb 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Bvqve Teh Machabeeriev. 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Makabejci 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Mach. 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Mkb 1:1").osis()).toEqual("2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (slv)", () => {
		const samples = [
			"2 Bvqve Teh Machabeeriev. 1:1",
			"2 Makabejci 1:1",
			"2 Mach. 1:1",
			"2 Mkb 1:1",
			"2. Bvqve Teh Machabeeriev. 1:1",
			"2. Makabejci 1:1",
			"2. Mach. 1:1",
			"2. Mkb 1:1",
			"II Bvqve Teh Machabeeriev. 1:1",
			"II Makabejci 1:1",
			"II Mach. 1:1",
			"II Mkb 1:1",
			"II. Bvqve Teh Machabeeriev. 1:1",
			"II. Makabejci 1:1",
			"II. Mach. 1:1",
			"II. Mkb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (slv)", () => {
		expect(p.parse("Daniel Prerok. 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Danijel 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Daniel 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dan. 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dan 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (slv)", () => {
		const samples = [
			"Daniel Prerok. 1:1",
			"Danijel 1:1",
			"Daniel 1:1",
			"Dan. 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (slv)", () => {
		expect(p.parse("Esterine Bvqve. 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Eſter. 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Estera 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Est 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (slv)", () => {
		const samples = [
			"Esterine Bvqve. 1:1",
			"Eſter. 1:1",
			"Estera 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle titles (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (slv)", () => {
		expect(p.parse("Ps 3 title, 4:2, 5:title").osis()).toEqual("Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle book ranges (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (slv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("S. Ioannesa I. Lyst. - S. Ioannesa III. Lyst.").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("S. Ioannesa I. Lyst. – S. Ioannesa III. Lyst.").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("S. Ioannesa I. Lyst. — S. Ioannesa III. Lyst.").osis()).toEqual("1John.1-3John.1");
	});
});
describe("Custom tests (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should not read a title as a book number", () => {
		expect(p.parse("S. Janez 1:1").osis()).toEqual("John.1.1");
	});
});
