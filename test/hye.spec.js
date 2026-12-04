"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hye.js";

describe("Localized book Gen (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hye)", () => {
		expect(p.parse("Ծննդոց 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Ծնունդ 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Ծնն. 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hye)", () => {
		const samples = [
			"Ծննդոց 1:1",
			"Ծնունդ 1:1",
			"Ծնն. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hye)", () => {
		expect(p.parse("Ելք 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hye)", () => {
		const samples = [
			"Ելք 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hye)", () => {
		expect(p.parse("Ղեվտական 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Ղևտ. 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hye)", () => {
		const samples = [
			"Ղեվտական 1:1",
			"Ղևտ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hye)", () => {
		expect(p.parse("Թվեր 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Թվ. 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (hye)", () => {
		const samples = [
			"Թվեր 1:1",
			"Թվ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sir (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (hye)", () => {
		expect(p.parse("Իմաստություն Սիրաքի 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Սրք. 1:1").osis()).toEqual("Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (hye)", () => {
		const samples = [
			"Իմաստություն Սիրաքի 1:1",
			"Սրք. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Wis (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (hye)", () => {
		expect(p.parse("Իմաստություն Սողոմոնի 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Իմս. 1:1").osis()).toEqual("Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (hye)", () => {
		const samples = [
			"Իմաստություն Սողոմոնի 1:1",
			"Իմս. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hye)", () => {
		expect(p.parse("Երեմիայի Ողբերը 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Ողբ Երեմիայի 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Ողբ 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hye)", () => {
		const samples = [
			"Երեմիայի Ողբերը 1:1",
			"Ողբ Երեմիայի 1:1",
			"Ողբ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hye)", () => {
		expect(p.parse("Հայտնություն 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Հտն. 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hye)", () => {
		const samples = [
			"Հայտնություն 1:1",
			"Հտն. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hye)", () => {
		expect(p.parse("Բ Օրենք 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Բ Օր. 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hye)", () => {
		const samples = [
			"Բ Օրենք 1:1",
			"Բ Օր. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hye)", () => {
		expect(p.parse("Հեսու 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Հես. 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hye)", () => {
		const samples = [
			"Հեսու 1:1",
			"Հես. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hye)", () => {
		expect(p.parse("Դատավորներ 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Դատ. 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hye)", () => {
		const samples = [
			"Դատավորներ 1:1",
			"Դատ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hye)", () => {
		expect(p.parse("Հռութ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Հռթ. 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hye)", () => {
		const samples = [
			"Հռութ 1:1",
			"Հռթ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hye)", () => {
		expect(p.parse("Եսայի 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ես. 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hye)", () => {
		const samples = [
			"Եսայի 1:1",
			"Ես. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hye)", () => {
		expect(p.parse("Գ Թագավորների 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Գ Թագ. 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hye)", () => {
		const samples = [
			"Գ Թագավորների 1:1",
			"Գ Թագ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hye)", () => {
		expect(p.parse("Դ Թագավորների 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Դ Թագ. 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hye)", () => {
		const samples = [
			"Դ Թագավորների 1:1",
			"Դ Թագ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hye)", () => {
		expect(p.parse("Ա Թագավորների 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Ա Թագ. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Ա. Թագավորների 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Ա. Թագ. 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hye)", () => {
		const samples = [
			"Ա Թագավորների 1:1",
			"Ա Թագ. 1:1",
			"Ա. Թագավորների 1:1",
			"Ա. Թագ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hye)", () => {
		expect(p.parse("Բ Թագավորների 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Բ Թագ. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Բ. Թագավորների 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Բ. Թագ. 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hye)", () => {
		const samples = [
			"Բ Թագավորների 1:1",
			"Բ Թագ. 1:1",
			"Բ. Թագավորների 1:1",
			"Բ. Թագ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hye)", () => {
		expect(p.parse("Ա Մնացորդաց 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Ա Մն. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Ա. Մնացորդաց 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Ա. Մն. 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hye)", () => {
		const samples = [
			"Ա Մնացորդաց 1:1",
			"Ա Մն. 1:1",
			"Ա. Մնացորդաց 1:1",
			"Ա. Մն. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hye)", () => {
		expect(p.parse("Բ Մնացորդաց 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Բ Մն. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Բ. Մնացորդաց 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Բ. Մն. 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hye)", () => {
		const samples = [
			"Բ Մնացորդաց 1:1",
			"Բ Մն. 1:1",
			"Բ. Մնացորդաց 1:1",
			"Բ. Մն. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hye)", () => {
		expect(p.parse("Բ Եզրաս 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Բ Եզր. 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Եզրաս 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Եզր. 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hye)", () => {
		const samples = [
			"Բ Եզրաս 1:1",
			"Բ Եզր. 1:1",
			"Եզրաս 1:1",
			"Եզր. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Esd (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (hye)", () => {
		expect(p.parse("Ա Եզրաս 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Ա Եզր. 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Ա. Եզրաս 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Ա. Եզր. 1:1").osis()).toEqual("1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (hye)", () => {
		const samples = [
			"Ա Եզրաս 1:1",
			"Ա Եզր. 1:1",
			"Ա. Եզրաս 1:1",
			"Ա. Եզր. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hye)", () => {
		expect(p.parse("Նեեմիա 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Նեմ. 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hye)", () => {
		const samples = [
			"Նեեմիա 1:1",
			"Նեմ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hye)", () => {
		expect(p.parse("Հոբ 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (hye)", () => {
		const samples = [
			"Հոբ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hye)", () => {
		expect(p.parse("Սաղմոսներ 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Սաղ. 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hye)", () => {
		const samples = [
			"Սաղմոսներ 1:1",
			"Սաղ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hye)", () => {
		expect(p.parse("Առակներ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Առկ. 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hye)", () => {
		const samples = [
			"Առակներ 1:1",
			"Առկ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hye)", () => {
		expect(p.parse("Ժողովող 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ժող. 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hye)", () => {
		const samples = [
			"Ժողովող 1:1",
			"Ժող. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hye)", () => {
		expect(p.parse("Երգ Երգոց 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Երգ 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (hye)", () => {
		const samples = [
			"Երգ Երգոց 1:1",
			"Երգ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hye)", () => {
		expect(p.parse("Երեմիա 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Երմ. 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hye)", () => {
		const samples = [
			"Երեմիա 1:1",
			"Երմ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hye)", () => {
		expect(p.parse("Եզեկիել 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Եզկ. 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hye)", () => {
		const samples = [
			"Եզեկիել 1:1",
			"Եզկ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hye)", () => {
		expect(p.parse("Ովսեե 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Ովս. 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hye)", () => {
		const samples = [
			"Ովսեե 1:1",
			"Ովս. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hye)", () => {
		expect(p.parse("Հովել 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Հվլ. 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hye)", () => {
		const samples = [
			"Հովել 1:1",
			"Հվլ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hye)", () => {
		expect(p.parse("Ամովս 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Ամս. 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hye)", () => {
		const samples = [
			"Ամովս 1:1",
			"Ամս. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hye)", () => {
		expect(p.parse("Աբդիու 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Աբդիա 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Աբդ. 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hye)", () => {
		const samples = [
			"Աբդիու 1:1",
			"Աբդիա 1:1",
			"Աբդ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hye)", () => {
		expect(p.parse("Հովնան 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Հվն. 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hye)", () => {
		const samples = [
			"Հովնան 1:1",
			"Հվն. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hye)", () => {
		expect(p.parse("Միքիա 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Միք. 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hye)", () => {
		const samples = [
			"Միքիա 1:1",
			"Միք. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hye)", () => {
		expect(p.parse("Նավում 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Նաում 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Նվմ. 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Նմ. 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hye)", () => {
		const samples = [
			"Նավում 1:1",
			"Նաում 1:1",
			"Նվմ. 1:1",
			"Նմ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hye)", () => {
		expect(p.parse("Ամբակում 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Ամբ. 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hye)", () => {
		const samples = [
			"Ամբակում 1:1",
			"Ամբ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hye)", () => {
		expect(p.parse("Սոփոնիա 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Սոփ. 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hye)", () => {
		const samples = [
			"Սոփոնիա 1:1",
			"Սոփ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hye)", () => {
		expect(p.parse("Անգեոս 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Անգ. 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Անգե 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hye)", () => {
		const samples = [
			"Անգեոս 1:1",
			"Անգ. 1:1",
			"Անգե 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hye)", () => {
		expect(p.parse("Զաքարիա 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Զաք. 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hye)", () => {
		const samples = [
			"Զաքարիա 1:1",
			"Զաք. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hye)", () => {
		expect(p.parse("Մաղաքիա 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Մղք. 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hye)", () => {
		const samples = [
			"Մաղաքիա 1:1",
			"Մղք. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hye)", () => {
		expect(p.parse("Մատթեոս 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Մտթ. 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hye)", () => {
		const samples = [
			"Մատթեոս 1:1",
			"Մտթ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hye)", () => {
		expect(p.parse("Մարկոս 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Մրկ. 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hye)", () => {
		const samples = [
			"Մարկոս 1:1",
			"Մրկ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hye)", () => {
		expect(p.parse("Ղուկաս 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Ղուկ. 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hye)", () => {
		const samples = [
			"Ղուկաս 1:1",
			"Ղուկ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hye)", () => {
		expect(p.parse("Ա Հովհաննես 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Ա Հովհ. 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Ա. Հովհաննես 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Ա. Հովհ. 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hye)", () => {
		const samples = [
			"Ա Հովհաննես 1:1",
			"Ա Հովհ. 1:1",
			"Ա. Հովհաննես 1:1",
			"Ա. Հովհ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hye)", () => {
		expect(p.parse("Բ Հովհաննես 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Բ Հովհ. 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Բ. Հովհաննես 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Բ. Հովհ. 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hye)", () => {
		const samples = [
			"Բ Հովհաննես 1:1",
			"Բ Հովհ. 1:1",
			"Բ. Հովհաննես 1:1",
			"Բ. Հովհ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hye)", () => {
		expect(p.parse("Գ Հովհաննես 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Գ Հովհ. 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Գ. Հովհաննես 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Գ. Հովհ. 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hye)", () => {
		const samples = [
			"Գ Հովհաննես 1:1",
			"Գ Հովհ. 1:1",
			"Գ. Հովհաննես 1:1",
			"Գ. Հովհ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hye)", () => {
		expect(p.parse("Հովհաննես 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Հովհ. 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (hye)", () => {
		const samples = [
			"Հովհաննես 1:1",
			"Հովհ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hye)", () => {
		expect(p.parse("Գործք Առաքելոց 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Գրծ. 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hye)", () => {
		const samples = [
			"Գործք Առաքելոց 1:1",
			"Գրծ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hye)", () => {
		expect(p.parse("Հռոմեացիներին 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Հռմ. 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hye)", () => {
		const samples = [
			"Հռոմեացիներին 1:1",
			"Հռմ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hye)", () => {
		expect(p.parse("Ա Կորնթացիներին 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Ա Կրնթ. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Ա. Կորնթացիներին 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Ա. Կրնթ. 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hye)", () => {
		const samples = [
			"Ա Կորնթացիներին 1:1",
			"Ա Կրնթ. 1:1",
			"Ա. Կորնթացիներին 1:1",
			"Ա. Կրնթ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hye)", () => {
		expect(p.parse("Բ Կորնթացիներին 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Բ Կրնթ. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Բ. Կորնթացիներին 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Բ. Կրնթ. 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hye)", () => {
		const samples = [
			"Բ Կորնթացիներին 1:1",
			"Բ Կրնթ. 1:1",
			"Բ. Կորնթացիներին 1:1",
			"Բ. Կրնթ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hye)", () => {
		expect(p.parse("Կողոսացիներին 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Կղս. 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (hye)", () => {
		const samples = [
			"Կողոսացիներին 1:1",
			"Կղս. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hye)", () => {
		expect(p.parse("Գաղատացիներին 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Գղտ. 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hye)", () => {
		const samples = [
			"Գաղատացիներին 1:1",
			"Գղտ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hye)", () => {
		expect(p.parse("Եփեսացիներին 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Եփս. 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hye)", () => {
		const samples = [
			"Եփեսացիներին 1:1",
			"Եփս. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hye)", () => {
		expect(p.parse("Փիլիպպեցիներին 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Փլպ. 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hye)", () => {
		const samples = [
			"Փիլիպպեցիներին 1:1",
			"Փլպ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hye)", () => {
		expect(p.parse("Ա Թեսաղոնիկեցիներին 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Ա Թսղ. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Ա. Թեսաղոնիկեցիներին 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Ա. Թսղ. 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hye)", () => {
		const samples = [
			"Ա Թեսաղոնիկեցիներին 1:1",
			"Ա Թսղ. 1:1",
			"Ա. Թեսաղոնիկեցիներին 1:1",
			"Ա. Թսղ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hye)", () => {
		expect(p.parse("Բ Թեսաղոնիկեցիներին 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Բ Թսղ. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Բ. Թեսաղոնիկեցիներին 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Բ. Թսղ. 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hye)", () => {
		const samples = [
			"Բ Թեսաղոնիկեցիներին 1:1",
			"Բ Թսղ. 1:1",
			"Բ. Թեսաղոնիկեցիներին 1:1",
			"Բ. Թսղ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hye)", () => {
		expect(p.parse("Ա Տիմոթեոսին 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Ա Տմթ. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Ա. Տիմոթեոսին 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Ա. Տմթ. 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hye)", () => {
		const samples = [
			"Ա Տիմոթեոսին 1:1",
			"Ա Տմթ. 1:1",
			"Ա. Տիմոթեոսին 1:1",
			"Ա. Տմթ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hye)", () => {
		expect(p.parse("Բ Տիմոթեոսին 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Բ Տմթ. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Բ. Տիմոթեոսին 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Բ. Տմթ. 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hye)", () => {
		const samples = [
			"Բ Տիմոթեոսին 1:1",
			"Բ Տմթ. 1:1",
			"Բ. Տիմոթեոսին 1:1",
			"Բ. Տմթ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hye)", () => {
		expect(p.parse("Տիտոսին 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Տիտ. 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hye)", () => {
		const samples = [
			"Տիտոսին 1:1",
			"Տիտ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hye)", () => {
		expect(p.parse("Փիլիմոնին 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Փլմ. 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hye)", () => {
		const samples = [
			"Փիլիմոնին 1:1",
			"Փլմ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hye)", () => {
		expect(p.parse("Եբրայեցիներին 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Եբր. 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hye)", () => {
		const samples = [
			"Եբրայեցիներին 1:1",
			"Եբր. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hye)", () => {
		expect(p.parse("Հակոբոս 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Հկբ. 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hye)", () => {
		const samples = [
			"Հակոբոս 1:1",
			"Հկբ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hye)", () => {
		expect(p.parse("Ա Պետրոս 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Ա Պտ. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Ա. Պետրոս 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Ա. Պտ. 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hye)", () => {
		const samples = [
			"Ա Պետրոս 1:1",
			"Ա Պտ. 1:1",
			"Ա. Պետրոս 1:1",
			"Ա. Պտ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hye)", () => {
		expect(p.parse("Բ Պետրոս 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Բ Պտ. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Բ. Պետրոս 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Բ. Պտ. 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hye)", () => {
		const samples = [
			"Բ Պետրոս 1:1",
			"Բ Պտ. 1:1",
			"Բ. Պետրոս 1:1",
			"Բ. Պտ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hye)", () => {
		expect(p.parse("Հուդ. 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Հուդա 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hye)", () => {
		const samples = [
			"Հուդ. 1:1",
			"Հուդա 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Tob (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (hye)", () => {
		expect(p.parse("Տովբիթ 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Տոբ. 1:1").osis()).toEqual("Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (hye)", () => {
		const samples = [
			"Տովբիթ 1:1",
			"Տոբ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jdt (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (hye)", () => {
		expect(p.parse("Հուդիթ 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Հդթ. 1:1").osis()).toEqual("Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (hye)", () => {
		const samples = [
			"Հուդիթ 1:1",
			"Հդթ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bar (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (hye)", () => {
		expect(p.parse("Բարուք 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Բրք. 1:1").osis()).toEqual("Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (hye)", () => {
		const samples = [
			"Բարուք 1:1",
			"Բրք. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Macc (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (hye)", () => {
		expect(p.parse("Ա Մակաբայեցիներ 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Ա Մկբ. 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Ա. Մակաբայեցիներ 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Ա. Մկբ. 1:1").osis()).toEqual("1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (hye)", () => {
		const samples = [
			"Ա Մակաբայեցիներ 1:1",
			"Ա Մկբ. 1:1",
			"Ա. Մակաբայեցիներ 1:1",
			"Ա. Մկբ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Macc (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (hye)", () => {
		expect(p.parse("Բ Մակաբայեցիներ 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Բ Մկբ. 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Բ. Մակաբայեցիներ 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Բ. Մկբ. 1:1").osis()).toEqual("2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (hye)", () => {
		const samples = [
			"Բ Մակաբայեցիներ 1:1",
			"Բ Մկբ. 1:1",
			"Բ. Մակաբայեցիներ 1:1",
			"Բ. Մկբ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3Macc (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (hye)", () => {
		expect(p.parse("Գ Մակաբայեցիներ 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Գ Մկբ. 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Գ. Մակաբայեցիներ 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Գ. Մկբ. 1:1").osis()).toEqual("3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (hye)", () => {
		const samples = [
			"Գ Մակաբայեցիներ 1:1",
			"Գ Մկբ. 1:1",
			"Գ. Մակաբայեցիներ 1:1",
			"Գ. Մկբ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hye)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Ա Հովհաննես - Գ Հովհաննես").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Ա Հովհաննես – Գ Հովհաննես").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Ա Հովհաննես — Գ Հովհաննես").osis()).toEqual("1John.1-3John.1");
	});
});
