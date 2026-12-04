"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gle.js";

describe("Localized book Gen (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gle)", () => {
		expect(p.parse("Geineasas 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genesis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gei 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gen 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gle)", () => {
		const samples = [
			"Geineasas 1:1",
			"Genesis 1:1",
			"Gei 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (gle)", () => {
		expect(p.parse("Eaxodus 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exodus 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Eax 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (gle)", () => {
		const samples = [
			"Eaxodus 1:1",
			"Exodus 1:1",
			"Eax 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (gle)", () => {
		expect(p.parse("Lebhiticus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Leḃiticus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Léivític 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Leḃ. 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Léi 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (gle)", () => {
		const samples = [
			"Lebhiticus 1:1",
			"Leḃiticus 1:1",
			"Léivític 1:1",
			"Leḃ. 1:1",
			"Léi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (gle)", () => {
		expect(p.parse("Uibhreacha 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Uimhreacha 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Uiḃreaċa 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Uiḃr. 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Uim 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (gle)", () => {
		const samples = [
			"Uibhreacha 1:1",
			"Uimhreacha 1:1",
			"Uiḃreaċa 1:1",
			"Uiḃr. 1:1",
			"Uim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sir (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (gle)", () => {
		expect(p.parse("Síorach 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sío 1:1").osis()).toEqual("Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (gle)", () => {
		const samples = [
			"Síorach 1:1",
			"Sío 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Wis (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (gle)", () => {
		expect(p.parse("Eagna 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Eag 1:1").osis()).toEqual("Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (gle)", () => {
		const samples = [
			"Eagna 1:1",
			"Eag 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (gle)", () => {
		expect(p.parse("Leabhar na n-Olagón 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Triabhuin 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Triaḃuin 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Ola 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (gle)", () => {
		const samples = [
			"Leabhar na n-Olagón 1:1",
			"Triabhuin 1:1",
			"Triaḃuin 1:1",
			"Ola 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gle)", () => {
		expect(p.parse("Apacailipsis 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Taispeántadh 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Taisbeanadh 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Taisbeanádh 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Taisbeunaḋ 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Taispeáint 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Taisb. 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Apac. 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Tais 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Apa 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gle)", () => {
		const samples = [
			"Apacailipsis 1:1",
			"Taispeántadh 1:1",
			"Taisbeanadh 1:1",
			"Taisbeanádh 1:1",
			"Taisbeunaḋ 1:1",
			"Taispeáint 1:1",
			"Taisb. 1:1",
			"Apac. 1:1",
			"Tais 1:1",
			"Apa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (gle)", () => {
		expect(p.parse("Deotranaimí 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deuteronomi 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deut 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deo 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (gle)", () => {
		const samples = [
			"Deotranaimí 1:1",
			"Deuteronomi 1:1",
			"Deut 1:1",
			"Deo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (gle)", () => {
		expect(p.parse("Iosua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Iósua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Iós 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (gle)", () => {
		const samples = [
			"Iosua 1:1",
			"Iósua 1:1",
			"Iós 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (gle)", () => {
		expect(p.parse("Breitheamhuin 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Breiṫeaṁuin 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Breithiúna 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Breiṫ. 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Breit 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Bre 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (gle)", () => {
		const samples = [
			"Breitheamhuin 1:1",
			"Breiṫeaṁuin 1:1",
			"Breithiúna 1:1",
			"Breiṫ. 1:1",
			"Breit 1:1",
			"Bre 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gle)", () => {
		expect(p.parse("Rut 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rút 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gle)", () => {
		const samples = [
			"Rut 1:1",
			"Rút 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (gle)", () => {
		expect(p.parse("Isaiah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Íseáia 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Íse 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (gle)", () => {
		const samples = [
			"Isaiah 1:1",
			"Íseáia 1:1",
			"Íse 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (gle)", () => {
		expect(p.parse("1 Samúéil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sam. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samúéil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sam. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Samúéil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Sam. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Samúéil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Sam. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Sa 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (gle)", () => {
		const samples = [
			"1 Samúéil 1:1",
			"1 Samuel 1:1",
			"1 Sam. 1:1",
			"1 Sam 1:1",
			"1. Samúéil 1:1",
			"1. Samuel 1:1",
			"1. Sam. 1:1",
			"1. Sam 1:1",
			"I Samúéil 1:1",
			"I Samuel 1:1",
			"I Sam. 1:1",
			"I Sam 1:1",
			"I. Samúéil 1:1",
			"I. Samuel 1:1",
			"I. Sam. 1:1",
			"I. Sam 1:1",
			"1Sa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (gle)", () => {
		expect(p.parse("2 Samúéil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sam. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samúéil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sam. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samúéil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Sam. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samúéil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Sam. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Sa 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (gle)", () => {
		const samples = [
			"2 Samúéil 1:1",
			"2 Samuel 1:1",
			"2 Sam. 1:1",
			"2 Sam 1:1",
			"2. Samúéil 1:1",
			"2. Samuel 1:1",
			"2. Sam. 1:1",
			"2. Sam 1:1",
			"II Samúéil 1:1",
			"II Samuel 1:1",
			"II Sam. 1:1",
			"II Sam 1:1",
			"II. Samúéil 1:1",
			"II. Samuel 1:1",
			"II. Sam. 1:1",
			"II. Sam 1:1",
			"2Sa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (gle)", () => {
		expect(p.parse("1 Riogh 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Ríthe 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Rioġ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Riogh 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Ríthe 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Rioġ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Riogh 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Ríthe 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Rioġ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Riogh 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Ríthe 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Rioġ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Rí 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (gle)", () => {
		const samples = [
			"1 Riogh 1:1",
			"1 Ríthe 1:1",
			"1 Rioġ 1:1",
			"1. Riogh 1:1",
			"1. Ríthe 1:1",
			"1. Rioġ 1:1",
			"I Riogh 1:1",
			"I Ríthe 1:1",
			"I Rioġ 1:1",
			"I. Riogh 1:1",
			"I. Ríthe 1:1",
			"I. Rioġ 1:1",
			"1Rí 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (gle)", () => {
		expect(p.parse("2 Riogh 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Ríthe 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Rioġ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Riogh 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Ríthe 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Rioġ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Riogh 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Ríthe 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Rioġ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Riogh 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Ríthe 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Rioġ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Rít 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (gle)", () => {
		const samples = [
			"2 Riogh 1:1",
			"2 Ríthe 1:1",
			"2 Rioġ 1:1",
			"2. Riogh 1:1",
			"2. Ríthe 1:1",
			"2. Rioġ 1:1",
			"II Riogh 1:1",
			"II Ríthe 1:1",
			"II Rioġ 1:1",
			"II. Riogh 1:1",
			"II. Ríthe 1:1",
			"II. Rioġ 1:1",
			"2Rít 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (gle)", () => {
		expect(p.parse("1 Croinicoibh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Croinicoiḃ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Croinic. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Croinicí 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Croinic 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Croinicoibh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Croinicoiḃ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Croinic. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Croinicí 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Croinic 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Croinicoibh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Croinicoiḃ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Croinic. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Croinicí 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Croinic 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Croinicoibh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Croinicoiḃ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Croinic. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Croinicí 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Croinic 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Cr 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (gle)", () => {
		const samples = [
			"1 Croinicoibh 1:1",
			"1 Croinicoiḃ 1:1",
			"1 Croinic. 1:1",
			"1 Croinicí 1:1",
			"1 Croinic 1:1",
			"1. Croinicoibh 1:1",
			"1. Croinicoiḃ 1:1",
			"1. Croinic. 1:1",
			"1. Croinicí 1:1",
			"1. Croinic 1:1",
			"I Croinicoibh 1:1",
			"I Croinicoiḃ 1:1",
			"I Croinic. 1:1",
			"I Croinicí 1:1",
			"I Croinic 1:1",
			"I. Croinicoibh 1:1",
			"I. Croinicoiḃ 1:1",
			"I. Croinic. 1:1",
			"I. Croinicí 1:1",
			"I. Croinic 1:1",
			"1Cr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (gle)", () => {
		expect(p.parse("2 Croiniclibh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Croinicliḃ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Croinic. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Croinicí 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Croinic 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Croiniclibh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Croinicliḃ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Croinic. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Croinicí 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Croinic 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Croiniclibh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Croinicliḃ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Croinic. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Croinicí 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Croinic 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Croiniclibh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Croinicliḃ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Croinic. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Croinicí 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Croinic 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Cr 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (gle)", () => {
		const samples = [
			"2 Croiniclibh 1:1",
			"2 Croinicliḃ 1:1",
			"2 Croinic. 1:1",
			"2 Croinicí 1:1",
			"2 Croinic 1:1",
			"2. Croiniclibh 1:1",
			"2. Croinicliḃ 1:1",
			"2. Croinic. 1:1",
			"2. Croinicí 1:1",
			"2. Croinic 1:1",
			"II Croiniclibh 1:1",
			"II Croinicliḃ 1:1",
			"II Croinic. 1:1",
			"II Croinicí 1:1",
			"II Croinic 1:1",
			"II. Croiniclibh 1:1",
			"II. Croinicliḃ 1:1",
			"II. Croinic. 1:1",
			"II. Croinicí 1:1",
			"II. Croinic 1:1",
			"2Cr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (gle)", () => {
		expect(p.parse("Eazrá 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Esra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Eaz 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (gle)", () => {
		const samples = [
			"Eazrá 1:1",
			"Esra 1:1",
			"Eaz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (gle)", () => {
		expect(p.parse("Nehemia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nihimiá 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nih 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (gle)", () => {
		const samples = [
			"Nehemia 1:1",
			"Nihimiá 1:1",
			"Nih 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (gle)", () => {
		expect(p.parse("Ester 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (gle)", () => {
		const samples = [
			"Ester 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (gle)", () => {
		expect(p.parse("Iób 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Job 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (gle)", () => {
		const samples = [
			"Iób 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (gle)", () => {
		expect(p.parse("Na Sailm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psailm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Sailm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Salm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Sal 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ps 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (gle)", () => {
		const samples = [
			"Na Sailm 1:1",
			"Psailm 1:1",
			"Psalm 1:1",
			"Sailm 1:1",
			"Salm 1:1",
			"Sal 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (gle)", () => {
		expect(p.parse("Seanfhocal 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Seanraite 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Sea 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (gle)", () => {
		const samples = [
			"Seanfhocal 1:1",
			"Seanraite 1:1",
			"Sea 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (gle)", () => {
		expect(p.parse("Ecclesiastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Cóheilit 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eccl. 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Cóh 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (gle)", () => {
		const samples = [
			"Ecclesiastes 1:1",
			"Cóheilit 1:1",
			"Eccl. 1:1",
			"Cóh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (gle)", () => {
		expect(p.parse("Caintic Sholaimh 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Laoi na Laoithe 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Caintic Ṡolaiṁ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Caintic 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Lao 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (gle)", () => {
		const samples = [
			"Caintic Sholaimh 1:1",
			"Laoi na Laoithe 1:1",
			"Caintic Ṡolaiṁ 1:1",
			"Caintic 1:1",
			"Lao 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (gle)", () => {
		expect(p.parse("Ieremiah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irimia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Iri 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (gle)", () => {
		const samples = [
			"Ieremiah 1:1",
			"Irimia 1:1",
			"Iri 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (gle)", () => {
		expect(p.parse("Eizicéil 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Esechiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Eseċiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Eiz 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (gle)", () => {
		const samples = [
			"Eizicéil 1:1",
			"Esechiel 1:1",
			"Eseċiel 1:1",
			"Eiz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (gle)", () => {
		expect(p.parse("Daniel 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (gle)", () => {
		const samples = [
			"Daniel 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (gle)", () => {
		expect(p.parse("Hóisé 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosea 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hói 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (gle)", () => {
		const samples = [
			"Hóisé 1:1",
			"Hosea 1:1",
			"Hói 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (gle)", () => {
		expect(p.parse("Ióéil 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Ioel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Ióé 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (gle)", () => {
		const samples = [
			"Ióéil 1:1",
			"Ioel 1:1",
			"Ióé 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (gle)", () => {
		expect(p.parse("Amos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amós 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amó 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (gle)", () => {
		const samples = [
			"Amos 1:1",
			"Amós 1:1",
			"Amó 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (gle)", () => {
		expect(p.parse("Obadiah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obaidiá 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oba 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (gle)", () => {
		const samples = [
			"Obadiah 1:1",
			"Obaidiá 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (gle)", () => {
		expect(p.parse("Jonah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Ióna 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Ión 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (gle)", () => {
		const samples = [
			"Jonah 1:1",
			"Ióna 1:1",
			"Ión 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (gle)", () => {
		expect(p.parse("Micah 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Míocá 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mío 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (gle)", () => {
		const samples = [
			"Micah 1:1",
			"Míocá 1:1",
			"Mío 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (gle)", () => {
		expect(p.parse("Nahum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nahúm 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (gle)", () => {
		const samples = [
			"Nahum 1:1",
			"Nahúm 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (gle)", () => {
		expect(p.parse("Habaccuc 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habacúc 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habac. 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habac 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hab 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (gle)", () => {
		const samples = [
			"Habaccuc 1:1",
			"Habacúc 1:1",
			"Habac. 1:1",
			"Habac 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (gle)", () => {
		expect(p.parse("Sephaniah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Seṗaniah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zafainiá 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Seph. 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Seṗ. 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zaf 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (gle)", () => {
		const samples = [
			"Sephaniah 1:1",
			"Seṗaniah 1:1",
			"Zafainiá 1:1",
			"Seph. 1:1",
			"Seṗ. 1:1",
			"Zaf 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (gle)", () => {
		expect(p.parse("Haggai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (gle)", () => {
		const samples = [
			"Haggai 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (gle)", () => {
		expect(p.parse("Sechariah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Seċariah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zacairia 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Sech. 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Seċ. 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zac 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (gle)", () => {
		const samples = [
			"Sechariah 1:1",
			"Seċariah 1:1",
			"Zacairia 1:1",
			"Sech. 1:1",
			"Seċ. 1:1",
			"Zac 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (gle)", () => {
		expect(p.parse("Malachi 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malaicí 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malaċi 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (gle)", () => {
		const samples = [
			"Malachi 1:1",
			"Malaicí 1:1",
			"Malaċi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gle)", () => {
		expect(p.parse("Maitiú 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mait. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matha 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Ṁaṫa 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mth. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mth 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gle)", () => {
		const samples = [
			"Maitiú 1:1",
			"Mait. 1:1",
			"Matha 1:1",
			"Ṁaṫa 1:1",
			"Mth. 1:1",
			"Mat 1:1",
			"Mth 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gle)", () => {
		expect(p.parse("Marcas 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marcus 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marc. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marc 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mc. 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gle)", () => {
		const samples = [
			"Marcas 1:1",
			"Marcus 1:1",
			"Marc. 1:1",
			"Marc 1:1",
			"Mar 1:1",
			"Mc. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gle)", () => {
		expect(p.parse("Lúcas 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lúcás 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lúc. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luc 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lúc 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gle)", () => {
		const samples = [
			"Lúcas 1:1",
			"Lúcás 1:1",
			"Lúc. 1:1",
			"Luc 1:1",
			"Lúc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gle)", () => {
		expect(p.parse("1Eóin 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Eo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Eoin 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Eóin 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Eoin 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Eóin 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Eoin 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Eóin 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Eoin 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Eóin 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gle)", () => {
		const samples = [
			"1Eóin 1:1",
			"1Eo 1:1",
			"1 Eoin 1:1",
			"1 Eóin 1:1",
			"1. Eoin 1:1",
			"1. Eóin 1:1",
			"I Eoin 1:1",
			"I Eóin 1:1",
			"I. Eoin 1:1",
			"I. Eóin 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gle)", () => {
		expect(p.parse("2Eo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Eoin 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Eóin 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Eoin 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Eóin 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Eoin 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Eóin 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Eoin 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Eóin 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gle)", () => {
		const samples = [
			"2Eo 1:1",
			"2 Eoin 1:1",
			"2 Eóin 1:1",
			"2. Eoin 1:1",
			"2. Eóin 1:1",
			"II Eoin 1:1",
			"II Eóin 1:1",
			"II. Eoin 1:1",
			"II. Eóin 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gle)", () => {
		expect(p.parse("III Eóin 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Eoin 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Eóin 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Eóin 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Eo 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gle)", () => {
		const samples = [
			"III Eóin 1:1",
			"3 Eoin 1:1",
			"3 Eóin 1:1",
			"3Eóin 1:1",
			"3Eo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gle)", () => {
		expect(p.parse("Eoin 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Eóin 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Eoi 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (gle)", () => {
		const samples = [
			"Eoin 1:1",
			"Eóin 1:1",
			"Eoi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gle)", () => {
		expect(p.parse("Gníomhartha 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Gníoṁarṫa 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Gníomh. 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Gníoṁ. 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Gníomh 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Gní 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gle)", () => {
		const samples = [
			"Gníomhartha 1:1",
			"Gníoṁarṫa 1:1",
			"Gníomh. 1:1",
			"Gníoṁ. 1:1",
			"Gníomh 1:1",
			"Gní 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gle)", () => {
		expect(p.parse("Rómhánaigh 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Romhánach 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rómhánach 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Roṁánaċ 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rómh. 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom. 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Róm 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gle)", () => {
		const samples = [
			"Rómhánaigh 1:1",
			"Romhánach 1:1",
			"Rómhánach 1:1",
			"Roṁánaċ 1:1",
			"Rómh. 1:1",
			"Rom. 1:1",
			"Rom 1:1",
			"Róm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gle)", () => {
		expect(p.parse("1 Chum na gCoirinnteach 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Ccorintiánach 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Ccorintiánaċ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Coraintigh 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corantaigh 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Ccor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Chum na gCoirinnteach 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Ccorintiánach 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Ccorintiánaċ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Coraintigh 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corantaigh 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Ccor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Cor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Chum na gCoirinnteach 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Ccorintiánach 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Ccorintiánaċ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Coraintigh 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corantaigh 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Ccor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Cor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Chum na gCoirinnteach 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Ccorintiánach 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Ccorintiánaċ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Coraintigh 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corantaigh 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Ccor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Cor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Ccor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Co 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gle)", () => {
		const samples = [
			"1 Chum na gCoirinnteach 1:1",
			"1 Ccorintiánach 1:1",
			"1 Ccorintiánaċ 1:1",
			"1 Coraintigh 1:1",
			"1 Corantaigh 1:1",
			"1 Ccor. 1:1",
			"1 Cor. 1:1",
			"1 Co 1:1",
			"1. Chum na gCoirinnteach 1:1",
			"1. Ccorintiánach 1:1",
			"1. Ccorintiánaċ 1:1",
			"1. Coraintigh 1:1",
			"1. Corantaigh 1:1",
			"1. Ccor. 1:1",
			"1. Cor. 1:1",
			"1. Co 1:1",
			"I Chum na gCoirinnteach 1:1",
			"I Ccorintiánach 1:1",
			"I Ccorintiánaċ 1:1",
			"I Coraintigh 1:1",
			"I Corantaigh 1:1",
			"I Ccor. 1:1",
			"I Cor. 1:1",
			"I Co 1:1",
			"I. Chum na gCoirinnteach 1:1",
			"I. Ccorintiánach 1:1",
			"I. Ccorintiánaċ 1:1",
			"I. Coraintigh 1:1",
			"I. Corantaigh 1:1",
			"I. Ccor. 1:1",
			"I. Cor. 1:1",
			"I. Co 1:1",
			"1Ccor 1:1",
			"1Co 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gle)", () => {
		expect(p.parse("2 Chum na gCoirinnteach 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Ccorintiánach 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Ccorintiánaċ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Coraintigh 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corantaigh 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Ccor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Chum na gCoirinnteach 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Ccorintiánach 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Ccorintiánaċ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Coraintigh 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corantaigh 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Ccor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Cor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Chum na gCoirinnteach 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Ccorintiánach 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Ccorintiánaċ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Coraintigh 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corantaigh 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Ccor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Cor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Chum na gCoirinnteach 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Ccorintiánach 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Ccorintiánaċ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Coraintigh 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corantaigh 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Ccor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Cor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Ccor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Co 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gle)", () => {
		const samples = [
			"2 Chum na gCoirinnteach 1:1",
			"2 Ccorintiánach 1:1",
			"2 Ccorintiánaċ 1:1",
			"2 Coraintigh 1:1",
			"2 Corantaigh 1:1",
			"2 Ccor. 1:1",
			"2 Cor. 1:1",
			"2 Co 1:1",
			"2. Chum na gCoirinnteach 1:1",
			"2. Ccorintiánach 1:1",
			"2. Ccorintiánaċ 1:1",
			"2. Coraintigh 1:1",
			"2. Corantaigh 1:1",
			"2. Ccor. 1:1",
			"2. Cor. 1:1",
			"2. Co 1:1",
			"II Chum na gCoirinnteach 1:1",
			"II Ccorintiánach 1:1",
			"II Ccorintiánaċ 1:1",
			"II Coraintigh 1:1",
			"II Corantaigh 1:1",
			"II Ccor. 1:1",
			"II Cor. 1:1",
			"II Co 1:1",
			"II. Chum na gCoirinnteach 1:1",
			"II. Ccorintiánach 1:1",
			"II. Ccorintiánaċ 1:1",
			"II. Coraintigh 1:1",
			"II. Corantaigh 1:1",
			"II. Ccor. 1:1",
			"II. Cor. 1:1",
			"II. Co 1:1",
			"2Ccor 1:1",
			"2Co 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gle)", () => {
		expect(p.parse("Chum na gColossaeach 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Ccolossianach 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Ccolossianaċ 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colosséigh 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colosaigh 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Ccol. 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Ccol 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Col. 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Col 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (gle)", () => {
		const samples = [
			"Chum na gColossaeach 1:1",
			"Ccolossianach 1:1",
			"Ccolossianaċ 1:1",
			"Colosséigh 1:1",
			"Colosaigh 1:1",
			"Ccol. 1:1",
			"Ccol 1:1",
			"Col. 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gle)", () => {
		expect(p.parse("Chum na nGalátach 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiánach 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiánaċ 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galataigh 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galátaigh 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galat. 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal. 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gle)", () => {
		const samples = [
			"Chum na nGalátach 1:1",
			"Galatiánach 1:1",
			"Galatiánaċ 1:1",
			"Galataigh 1:1",
			"Galátaigh 1:1",
			"Galat. 1:1",
			"Gal. 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gle)", () => {
		expect(p.parse("Chum na nEiféiseach 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Hephesiánach 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Heṗesiánaċ 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eiféisigh 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eifisigh 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eif. 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Heṗ. 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Heph 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eif 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gle)", () => {
		const samples = [
			"Chum na nEiféiseach 1:1",
			"Hephesiánach 1:1",
			"Heṗesiánaċ 1:1",
			"Eiféisigh 1:1",
			"Eifisigh 1:1",
			"Eif. 1:1",
			"Heṗ. 1:1",
			"Heph 1:1",
			"Eif 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gle)", () => {
		expect(p.parse("Chum na bhFilipíneach 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Bhphilippiánach 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Ḃfilippiánaċ 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipéigh 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipigh 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Bhphil 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Ḃfil. 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filip 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fil. 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gle)", () => {
		const samples = [
			"Chum na bhFilipíneach 1:1",
			"Bhphilippiánach 1:1",
			"Ḃfilippiánaċ 1:1",
			"Filipéigh 1:1",
			"Filipigh 1:1",
			"Bhphil 1:1",
			"Ḃfil. 1:1",
			"Filip 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gle)", () => {
		expect(p.parse("1 Chum na dTesaloníceach 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Ttessalonicanach 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Ttessalonicanaċ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Teasalónaigh 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tesalóinigh 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Ttess. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Teas. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Chum na dTesaloníceach 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Ttessalonicanach 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Ttessalonicanaċ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Teasalónaigh 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tesalóinigh 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Ttess. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Teas. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Chum na dTesaloníceach 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Ttessalonicanach 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Ttessalonicanaċ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Teasalónaigh 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Tesalóinigh 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Ttess. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Teas. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Chum na dTesaloníceach 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Ttessalonicanach 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Ttessalonicanaċ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Teasalónaigh 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Tesalóinigh 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Ttess. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Teas. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Ttess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Te 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gle)", () => {
		const samples = [
			"1 Chum na dTesaloníceach 1:1",
			"1 Ttessalonicanach 1:1",
			"1 Ttessalonicanaċ 1:1",
			"1 Teasalónaigh 1:1",
			"1 Tesalóinigh 1:1",
			"1 Ttess. 1:1",
			"1 Teas. 1:1",
			"1. Chum na dTesaloníceach 1:1",
			"1. Ttessalonicanach 1:1",
			"1. Ttessalonicanaċ 1:1",
			"1. Teasalónaigh 1:1",
			"1. Tesalóinigh 1:1",
			"1. Ttess. 1:1",
			"1. Teas. 1:1",
			"I Chum na dTesaloníceach 1:1",
			"I Ttessalonicanach 1:1",
			"I Ttessalonicanaċ 1:1",
			"I Teasalónaigh 1:1",
			"I Tesalóinigh 1:1",
			"I Ttess. 1:1",
			"I Teas. 1:1",
			"I. Chum na dTesaloníceach 1:1",
			"I. Ttessalonicanach 1:1",
			"I. Ttessalonicanaċ 1:1",
			"I. Teasalónaigh 1:1",
			"I. Tesalóinigh 1:1",
			"I. Ttess. 1:1",
			"I. Teas. 1:1",
			"1Ttess 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gle)", () => {
		expect(p.parse("2 Chum na dTesaloníceach 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Ttessalonicanach 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Ttessalonicanaċ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Teasalónaigh 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tesalóinigh 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Ttess. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Teas. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Chum na dTesaloníceach 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Ttessalonicanach 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Ttessalonicanaċ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Teasalónaigh 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tesalóinigh 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Ttess. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Teas. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Chum na dTesaloníceach 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Ttessalonicanach 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Ttessalonicanaċ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Teasalónaigh 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Tesalóinigh 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Ttess. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Teas. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Chum na dTesaloníceach 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Ttessalonicanach 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Ttessalonicanaċ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Teasalónaigh 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Tesalóinigh 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Ttess. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Teas. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Ttess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Te 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gle)", () => {
		const samples = [
			"2 Chum na dTesaloníceach 1:1",
			"2 Ttessalonicanach 1:1",
			"2 Ttessalonicanaċ 1:1",
			"2 Teasalónaigh 1:1",
			"2 Tesalóinigh 1:1",
			"2 Ttess. 1:1",
			"2 Teas. 1:1",
			"2 Tes 1:1",
			"2. Chum na dTesaloníceach 1:1",
			"2. Ttessalonicanach 1:1",
			"2. Ttessalonicanaċ 1:1",
			"2. Teasalónaigh 1:1",
			"2. Tesalóinigh 1:1",
			"2. Ttess. 1:1",
			"2. Teas. 1:1",
			"2. Tes 1:1",
			"II Chum na dTesaloníceach 1:1",
			"II Ttessalonicanach 1:1",
			"II Ttessalonicanaċ 1:1",
			"II Teasalónaigh 1:1",
			"II Tesalóinigh 1:1",
			"II Ttess. 1:1",
			"II Teas. 1:1",
			"II Tes 1:1",
			"II. Chum na dTesaloníceach 1:1",
			"II. Ttessalonicanach 1:1",
			"II. Ttessalonicanaċ 1:1",
			"II. Teasalónaigh 1:1",
			"II. Tesalóinigh 1:1",
			"II. Ttess. 1:1",
			"II. Teas. 1:1",
			"II. Tes 1:1",
			"2Ttess 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gle)", () => {
		expect(p.parse("1 Chum Timóteuis 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timóteuis 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timótéus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tiomóid 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tiom. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tim. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Chum Timóteuis 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timóteuis 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timótéus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tiomóid 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tiom. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tim. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Chum Timóteuis 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timóteuis 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timótéus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Tiomóid 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Tiom. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Tim. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Chum Timóteuis 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timóteuis 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timótéus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Tiomóid 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Tiom. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Tim. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Ti 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gle)", () => {
		const samples = [
			"1 Chum Timóteuis 1:1",
			"1 Timóteuis 1:1",
			"1 Timótéus 1:1",
			"1 Tiomóid 1:1",
			"1 Tiom. 1:1",
			"1 Tim. 1:1",
			"1 Tim 1:1",
			"1. Chum Timóteuis 1:1",
			"1. Timóteuis 1:1",
			"1. Timótéus 1:1",
			"1. Tiomóid 1:1",
			"1. Tiom. 1:1",
			"1. Tim. 1:1",
			"1. Tim 1:1",
			"I Chum Timóteuis 1:1",
			"I Timóteuis 1:1",
			"I Timótéus 1:1",
			"I Tiomóid 1:1",
			"I Tiom. 1:1",
			"I Tim. 1:1",
			"I Tim 1:1",
			"I. Chum Timóteuis 1:1",
			"I. Timóteuis 1:1",
			"I. Timótéus 1:1",
			"I. Tiomóid 1:1",
			"I. Tiom. 1:1",
			"I. Tim. 1:1",
			"I. Tim 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gle)", () => {
		expect(p.parse("2 Chum Timóteuis 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timóteuis 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timótéus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tiomóid 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tiom. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tim. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Chum Timóteuis 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timóteuis 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timótéus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tiomóid 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tiom. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tim. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Chum Timóteuis 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timóteuis 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timótéus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tiomóid 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tiom. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tim. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Chum Timóteuis 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timóteuis 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timótéus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tiomóid 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tiom. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tim. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Ti 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gle)", () => {
		const samples = [
			"2 Chum Timóteuis 1:1",
			"2 Timóteuis 1:1",
			"2 Timótéus 1:1",
			"2 Tiomóid 1:1",
			"2 Tiom. 1:1",
			"2 Tim. 1:1",
			"2 Tim 1:1",
			"2. Chum Timóteuis 1:1",
			"2. Timóteuis 1:1",
			"2. Timótéus 1:1",
			"2. Tiomóid 1:1",
			"2. Tiom. 1:1",
			"2. Tim. 1:1",
			"2. Tim 1:1",
			"II Chum Timóteuis 1:1",
			"II Timóteuis 1:1",
			"II Timótéus 1:1",
			"II Tiomóid 1:1",
			"II Tiom. 1:1",
			"II Tim. 1:1",
			"II Tim 1:1",
			"II. Chum Timóteuis 1:1",
			"II. Timóteuis 1:1",
			"II. Timótéus 1:1",
			"II. Tiomóid 1:1",
			"II. Tiom. 1:1",
			"II. Tim. 1:1",
			"II. Tim 1:1",
			"2Tim 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gle)", () => {
		expect(p.parse("Chum Tituis 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Títeas 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tituis 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Títus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tit 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tít 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gle)", () => {
		const samples = [
			"Chum Tituis 1:1",
			"Títeas 1:1",
			"Tituis 1:1",
			"Títus 1:1",
			"Tit 1:1",
			"Tít 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gle)", () => {
		expect(p.parse("Chum Filéamóin 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philémoin 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filéamón 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philémón 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Ṗilémoin 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filéam 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Ṗilém. 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phil 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Flm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gle)", () => {
		const samples = [
			"Chum Filéamóin 1:1",
			"Philémoin 1:1",
			"Filéamón 1:1",
			"Philémón 1:1",
			"Ṗilémoin 1:1",
			"Filéam 1:1",
			"Ṗilém. 1:1",
			"Phil 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gle)", () => {
		expect(p.parse("Chum na nEabhraidheach 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Neabhruidheach 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Neaḃruiḋeaċ 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Eabhraigh 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Eabh. 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Neaḃ. 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Eabh 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Eab 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Nea 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gle)", () => {
		const samples = [
			"Chum na nEabhraidheach 1:1",
			"Neabhruidheach 1:1",
			"Neaḃruiḋeaċ 1:1",
			"Eabhraigh 1:1",
			"Eabh. 1:1",
			"Neaḃ. 1:1",
			"Eabh 1:1",
			"Eab 1:1",
			"Nea 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gle)", () => {
		expect(p.parse("Sheamuis 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Ṡeamuis 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Séamas 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Séam. 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Shea 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Séa 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gle)", () => {
		const samples = [
			"Sheamuis 1:1",
			"Ṡeamuis 1:1",
			"Séamas 1:1",
			"Séam. 1:1",
			"Shea 1:1",
			"Séa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gle)", () => {
		expect(p.parse("1 Pheadair 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Ṗeadair 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Peadar 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pead. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Ṗead. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Phe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pheadair 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Ṗeadair 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Peadar 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pead. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Ṗead. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Phe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Pheadair 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Ṗeadair 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Peadar 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Pead. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Ṗead. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Phe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Pheadair 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Ṗeadair 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Peadar 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Pead. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Ṗead. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Phe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pe 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gle)", () => {
		const samples = [
			"1 Pheadair 1:1",
			"1 Ṗeadair 1:1",
			"1 Peadar 1:1",
			"1 Pead. 1:1",
			"1 Ṗead. 1:1",
			"1 Phe 1:1",
			"1 Pe 1:1",
			"1. Pheadair 1:1",
			"1. Ṗeadair 1:1",
			"1. Peadar 1:1",
			"1. Pead. 1:1",
			"1. Ṗead. 1:1",
			"1. Phe 1:1",
			"1. Pe 1:1",
			"I Pheadair 1:1",
			"I Ṗeadair 1:1",
			"I Peadar 1:1",
			"I Pead. 1:1",
			"I Ṗead. 1:1",
			"I Phe 1:1",
			"I Pe 1:1",
			"I. Pheadair 1:1",
			"I. Ṗeadair 1:1",
			"I. Peadar 1:1",
			"I. Pead. 1:1",
			"I. Ṗead. 1:1",
			"I. Phe 1:1",
			"I. Pe 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gle)", () => {
		expect(p.parse("2 Pheadair 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Ṗeadair 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Peadar 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pead. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Ṗead. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Phe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pheadair 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Ṗeadair 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Peadar 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pead. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Ṗead. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Phe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pheadair 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Ṗeadair 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Peadar 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pead. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Ṗead. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Phe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pheadair 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Ṗeadair 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Peadar 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pead. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Ṗead. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Phe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pe 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gle)", () => {
		const samples = [
			"2 Pheadair 1:1",
			"2 Ṗeadair 1:1",
			"2 Peadar 1:1",
			"2 Pead. 1:1",
			"2 Ṗead. 1:1",
			"2 Phe 1:1",
			"2 Pe 1:1",
			"2. Pheadair 1:1",
			"2. Ṗeadair 1:1",
			"2. Peadar 1:1",
			"2. Pead. 1:1",
			"2. Ṗead. 1:1",
			"2. Phe 1:1",
			"2. Pe 1:1",
			"II Pheadair 1:1",
			"II Ṗeadair 1:1",
			"II Peadar 1:1",
			"II Pead. 1:1",
			"II Ṗead. 1:1",
			"II Phe 1:1",
			"II Pe 1:1",
			"II. Pheadair 1:1",
			"II. Ṗeadair 1:1",
			"II. Peadar 1:1",
			"II. Pead. 1:1",
			"II. Ṗead. 1:1",
			"II. Phe 1:1",
			"II. Pe 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gle)", () => {
		expect(p.parse("Iudais 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Iúdás 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Iud 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Iúd 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gle)", () => {
		const samples = [
			"Iudais 1:1",
			"Iúdás 1:1",
			"Iud 1:1",
			"Iúd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Tob (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (gle)", () => {
		expect(p.parse("Tóibít 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tói 1:1").osis()).toEqual("Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (gle)", () => {
		const samples = [
			"Tóibít 1:1",
			"Tói 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jdt (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (gle)", () => {
		expect(p.parse("Iúidit 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Iúi 1:1").osis()).toEqual("Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (gle)", () => {
		const samples = [
			"Iúidit 1:1",
			"Iúi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bar (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (gle)", () => {
		expect(p.parse("Barúch 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Bar 1:1").osis()).toEqual("Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (gle)", () => {
		const samples = [
			"Barúch 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Macc (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (gle)", () => {
		expect(p.parse("1 Macabaech 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabaech 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabaech 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabaech 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1Ma 1:1").osis()).toEqual("1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (gle)", () => {
		const samples = [
			"1 Macabaech 1:1",
			"1. Macabaech 1:1",
			"I Macabaech 1:1",
			"I. Macabaech 1:1",
			"1Ma 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Macc (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (gle)", () => {
		expect(p.parse("2 Macabaech 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabaech 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabaech 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabaech 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2Ma 1:1").osis()).toEqual("2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (gle)", () => {
		const samples = [
			"2 Macabaech 1:1",
			"2. Macabaech 1:1",
			"II Macabaech 1:1",
			"II. Macabaech 1:1",
			"2Ma 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil,Phlm (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil,Phlm (gle)", () => {
		expect(p.parse("Fil 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil,Phlm (gle)", () => {
		const samples = [
			"Fil 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle ranges (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (gle)", () => {
		expect(p.parse("Titus 1:1 - 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Titus 1:1 – 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Titus 1:1 — 2").osis()).toEqual("Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (gle)", () => {
		expect(p.parse("Titus 1:1, chapter 2").osis()).toEqual("Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle titles (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (gle)", () => {
		expect(p.parse("Ps 3 title, 4:2, 5:title").osis()).toEqual("Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle book ranges (gle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gle)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Eóin - III Eóin").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Eóin – III Eóin").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Eóin — III Eóin").osis()).toEqual("1John.1-3John.1");
	});
});
