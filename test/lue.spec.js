"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lue.js";

describe("Localized book Gen (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lue)", () => {
		expect(p.parse("Kuputuka 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Kupu. 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lue)", () => {
		const samples = [
			"Kuputuka 1:1",
			"Kupu. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lue)", () => {
		expect(p.parse("Kulovoka 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Kulo. 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lue)", () => {
		const samples = [
			"Kulovoka 1:1",
			"Kulo. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (lue)", () => {
		expect(p.parse("Vyavalevi 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levi 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (lue)", () => {
		const samples = [
			"Vyavalevi 1:1",
			"Levi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (lue)", () => {
		expect(p.parse("Kulava 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Kula. 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (lue)", () => {
		const samples = [
			"Kulava 1:1",
			"Kula. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (lue)", () => {
		expect(p.parse("Lungungu 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lungu. 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (lue)", () => {
		const samples = [
			"Lungungu 1:1",
			"Lungu. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lue)", () => {
		expect(p.parse("Kusoloka 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Kusolola 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Kuso. 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Kuso 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lue)", () => {
		const samples = [
			"Kusoloka 1:1",
			"Kusolola 1:1",
			"Kuso. 1:1",
			"Kuso 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lue)", () => {
		expect(p.parse("Luximbi Lwamucivali 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Luxi. 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lue)", () => {
		const samples = [
			"Luximbi Lwamucivali 1:1",
			"Luxi. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (lue)", () => {
		expect(p.parse("Yoxuwa 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yoxu. 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (lue)", () => {
		const samples = [
			"Yoxuwa 1:1",
			"Yoxu. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (lue)", () => {
		expect(p.parse("Vaka-kuyula 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Kuyu. 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (lue)", () => {
		const samples = [
			"Vaka-kuyula 1:1",
			"Kuyu. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lue)", () => {
		expect(p.parse("Lute 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lue)", () => {
		const samples = [
			"Lute 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (lue)", () => {
		expect(p.parse("Isaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isa. 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (lue)", () => {
		const samples = [
			"Isaya 1:1",
			"Isa. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (lue)", () => {
		expect(p.parse("Samwe. 1, 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Samwele 1 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (lue)", () => {
		const samples = [
			"Samwe. 1, 1:1",
			"Samwele 1 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (lue)", () => {
		expect(p.parse("Samwe. 2, 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Samwele 2 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (lue)", () => {
		const samples = [
			"Samwe. 2, 1:1",
			"Samwele 2 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (lue)", () => {
		expect(p.parse("Vamyangana 1 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Vamya. 1, 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (lue)", () => {
		const samples = [
			"Vamyangana 1 1:1",
			"Vamya. 1, 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (lue)", () => {
		expect(p.parse("Vamyangana 2 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Vamya. 2, 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (lue)", () => {
		const samples = [
			"Vamyangana 2 1:1",
			"Vamya. 2, 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (lue)", () => {
		expect(p.parse("Mukanda Wamijimbu 1 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Miji. 1, 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (lue)", () => {
		const samples = [
			"Mukanda Wamijimbu 1 1:1",
			"Miji. 1, 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (lue)", () => {
		expect(p.parse("Mukanda Wamijimbu 2 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Miji. 2, 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (lue)", () => {
		const samples = [
			"Mukanda Wamijimbu 2 1:1",
			"Miji. 2, 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (lue)", () => {
		expect(p.parse("Ezela 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (lue)", () => {
		const samples = [
			"Ezela 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (lue)", () => {
		expect(p.parse("Nehemiah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehe. 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (lue)", () => {
		const samples = [
			"Nehemiah 1:1",
			"Nehe. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (lue)", () => {
		expect(p.parse("Eseta 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Ese. 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (lue)", () => {
		const samples = [
			"Eseta 1:1",
			"Ese. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (lue)", () => {
		expect(p.parse("Yopa 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (lue)", () => {
		const samples = [
			"Yopa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (lue)", () => {
		expect(p.parse("Jisamu 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Samu 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (lue)", () => {
		const samples = [
			"Jisamu 1:1",
			"Samu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (lue)", () => {
		expect(p.parse("Viximo 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Vixi. 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (lue)", () => {
		const samples = [
			"Viximo 1:1",
			"Vixi. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (lue)", () => {
		expect(p.parse("Muka-kwambulula 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Kwambu. 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (lue)", () => {
		const samples = [
			"Muka-kwambulula 1:1",
			"Kwambu. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (lue)", () => {
		expect(p.parse("Mwaso Wasolomone 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Mwaso. 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (lue)", () => {
		const samples = [
			"Mwaso Wasolomone 1:1",
			"Mwaso. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (lue)", () => {
		expect(p.parse("Yelemiya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yele. 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (lue)", () => {
		const samples = [
			"Yelemiya 1:1",
			"Yele. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (lue)", () => {
		expect(p.parse("Ezekele 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezeke. 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (lue)", () => {
		const samples = [
			"Ezekele 1:1",
			"Ezeke. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (lue)", () => {
		expect(p.parse("Ndanyele 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Ndanye. 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (lue)", () => {
		const samples = [
			"Ndanyele 1:1",
			"Ndanye. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (lue)", () => {
		expect(p.parse("Hozeya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoze. 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (lue)", () => {
		const samples = [
			"Hozeya 1:1",
			"Hoze. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (lue)", () => {
		expect(p.parse("Yowele 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yowe. 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (lue)", () => {
		const samples = [
			"Yowele 1:1",
			"Yowe. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (lue)", () => {
		expect(p.parse("Amose 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amo. 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (lue)", () => {
		const samples = [
			"Amose 1:1",
			"Amo. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (lue)", () => {
		expect(p.parse("Ovaciya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ova. 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (lue)", () => {
		const samples = [
			"Ovaciya 1:1",
			"Ova. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (lue)", () => {
		expect(p.parse("Yona 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (lue)", () => {
		const samples = [
			"Yona 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (lue)", () => {
		expect(p.parse("Mika 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (lue)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (lue)", () => {
		expect(p.parse("Nahume 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nahu. 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (lue)", () => {
		const samples = [
			"Nahume 1:1",
			"Nahu. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (lue)", () => {
		expect(p.parse("Hambakuke 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hamba. 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (lue)", () => {
		const samples = [
			"Hambakuke 1:1",
			"Hamba. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (lue)", () => {
		expect(p.parse("Zefwanyiya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefwa. 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (lue)", () => {
		const samples = [
			"Zefwanyiya 1:1",
			"Zefwa. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (lue)", () => {
		expect(p.parse("Hangai 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (lue)", () => {
		const samples = [
			"Hangai 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (lue)", () => {
		expect(p.parse("Zekaliya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zeka. 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (lue)", () => {
		const samples = [
			"Zekaliya 1:1",
			"Zeka. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (lue)", () => {
		expect(p.parse("Malaki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mala. 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (lue)", () => {
		const samples = [
			"Malaki 1:1",
			"Mala. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lue)", () => {
		expect(p.parse("Mateu 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lue)", () => {
		const samples = [
			"Mateu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lue)", () => {
		expect(p.parse("Mako 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lue)", () => {
		const samples = [
			"Mako 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lue)", () => {
		expect(p.parse("Luka 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lue)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lue)", () => {
		expect(p.parse("Wayowano 1 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Yowa. 1, 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yowano 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yowa 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yowano 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yowa 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lue)", () => {
		const samples = [
			"Wayowano 1 1:1",
			"Yowa. 1, 1:1",
			"1 Yowano 1:1",
			"1 Yowa 1:1",
			"1. Yowano 1:1",
			"1. Yowa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lue)", () => {
		expect(p.parse("Wayowano 2 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Yowa. 2, 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yowano 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yowa 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yowano 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yowa 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lue)", () => {
		const samples = [
			"Wayowano 2 1:1",
			"Yowa. 2, 1:1",
			"2 Yowano 1:1",
			"2 Yowa 1:1",
			"2. Yowano 1:1",
			"2. Yowa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lue)", () => {
		expect(p.parse("Wayowano 3 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yowano 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Yowa. 3, 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yowa 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lue)", () => {
		const samples = [
			"Wayowano 3 1:1",
			"3 Yowano 1:1",
			"Yowa. 3, 1:1",
			"3 Yowa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lue)", () => {
		expect(p.parse("Yowano 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yowa. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yowa 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (lue)", () => {
		const samples = [
			"Yowano 1:1",
			"Yowa. 1:1",
			"Yowa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lue)", () => {
		expect(p.parse("Vilinga 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Vili. 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Vili 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lue)", () => {
		const samples = [
			"Vilinga 1:1",
			"Vili. 1:1",
			"Vili 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lue)", () => {
		expect(p.parse("Wavaka-loma 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Loma 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lue)", () => {
		const samples = [
			"Wavaka-loma 1:1",
			"Loma 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lue)", () => {
		expect(p.parse("1 Kolinde 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Koli 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Kolinde 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Koli 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Wavaka-kolinde 1 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Koli. 1, 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lue)", () => {
		const samples = [
			"1 Kolinde 1:1",
			"1 Koli 1:1",
			"1. Kolinde 1:1",
			"1. Koli 1:1",
			"Wavaka-kolinde 1 1:1",
			"Koli. 1, 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lue)", () => {
		expect(p.parse("2 Kolinde 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Koli 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Kolinde 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Koli 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Wavaka-kolinde 2 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Koli. 2, 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lue)", () => {
		const samples = [
			"2 Kolinde 1:1",
			"2 Koli 1:1",
			"2. Kolinde 1:1",
			"2. Koli 1:1",
			"Wavaka-kolinde 2 1:1",
			"Koli. 2, 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lue)", () => {
		expect(p.parse("Wavaka-kolose 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolose 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolo. 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolo 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (lue)", () => {
		const samples = [
			"Wavaka-kolose 1:1",
			"Kolose 1:1",
			"Kolo. 1:1",
			"Kolo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lue)", () => {
		expect(p.parse("Wavaka-ngalexa 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ngalesha 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ngale. 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ngal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lue)", () => {
		const samples = [
			"Wavaka-ngalexa 1:1",
			"Ngalesha 1:1",
			"Ngale. 1:1",
			"Ngal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lue)", () => {
		expect(p.parse("Wavaka-efwesu 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efwesu 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efwe. 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efwe 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lue)", () => {
		const samples = [
			"Wavaka-efwesu 1:1",
			"Efwesu 1:1",
			"Efwe. 1:1",
			"Efwe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lue)", () => {
		expect(p.parse("Wavaka-fwilipi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fwilipi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fwili. 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fwili 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lue)", () => {
		const samples = [
			"Wavaka-fwilipi 1:1",
			"Fwilipi 1:1",
			"Fwili. 1:1",
			"Fwili 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lue)", () => {
		expect(p.parse("1 Tesolonyika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Teso 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tesolonyika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Teso 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Wavaka-tesolonyika 1 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Teso. 1, 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lue)", () => {
		const samples = [
			"1 Tesolonyika 1:1",
			"1 Teso 1:1",
			"1. Tesolonyika 1:1",
			"1. Teso 1:1",
			"Wavaka-tesolonyika 1 1:1",
			"Teso. 1, 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lue)", () => {
		expect(p.parse("2 Tesolonyika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Teso 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tesolonyika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Teso 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Wavaka-tesolonyika 2 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Teso. 2, 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lue)", () => {
		const samples = [
			"2 Tesolonyika 1:1",
			"2 Teso 1:1",
			"2. Tesolonyika 1:1",
			"2. Teso 1:1",
			"Wavaka-tesolonyika 2 1:1",
			"Teso. 2, 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lue)", () => {
		expect(p.parse("1 Chimoteu 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Chim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Chimoteu 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Chim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Wacimoteu 1 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Cimo. 1, 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lue)", () => {
		const samples = [
			"1 Chimoteu 1:1",
			"1 Chim 1:1",
			"1. Chimoteu 1:1",
			"1. Chim 1:1",
			"Wacimoteu 1 1:1",
			"Cimo. 1, 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lue)", () => {
		expect(p.parse("2 Chimoteu 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Chim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Chimoteu 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Chim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Wacimoteu 2 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Cimo. 2, 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lue)", () => {
		const samples = [
			"2 Chimoteu 1:1",
			"2 Chim 1:1",
			"2. Chimoteu 1:1",
			"2. Chim 1:1",
			"Wacimoteu 2 1:1",
			"Cimo. 2, 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lue)", () => {
		expect(p.parse("1 Wacituse 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Chituse 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Chitu 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Citu. 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lue)", () => {
		const samples = [
			"1 Wacituse 1:1",
			"Chituse 1:1",
			"Chitu 1:1",
			"Citu. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lue)", () => {
		expect(p.parse("1 Wafwilemone 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fwilemone 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fwile. 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fwile 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lue)", () => {
		const samples = [
			"1 Wafwilemone 1:1",
			"Fwilemone 1:1",
			"Fwile. 1:1",
			"Fwile 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lue)", () => {
		expect(p.parse("Hepeleu 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Mukanda 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hepe. 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hepe 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lue)", () => {
		const samples = [
			"Hepeleu 1:1",
			"Mukanda 1:1",
			"Hepe. 1:1",
			"Hepe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lue)", () => {
		expect(p.parse("Wayakova 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yakova 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yako. 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yako 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lue)", () => {
		const samples = [
			"Wayakova 1:1",
			"Yakova 1:1",
			"Yako. 1:1",
			"Yako 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lue)", () => {
		expect(p.parse("1 Petulu 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Petulu 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Wapetulu 1 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Petu. 1, 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lue)", () => {
		const samples = [
			"1 Petulu 1:1",
			"1 Pet 1:1",
			"1. Petulu 1:1",
			"1. Pet 1:1",
			"Wapetulu 1 1:1",
			"Petu. 1, 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lue)", () => {
		expect(p.parse("2 Petulu 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Petulu 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Wapetulu 2 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Petu. 2, 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lue)", () => {
		const samples = [
			"2 Petulu 1:1",
			"2 Pet 1:1",
			"2. Petulu 1:1",
			"2. Pet 1:1",
			"Wapetulu 2 1:1",
			"Petu. 2, 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lue)", () => {
		expect(p.parse("Wayuta 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yuta 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lue)", () => {
		const samples = [
			"Wayuta 1:1",
			"Yuta 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (lue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lue)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Wayowano 1 - Wayowano 3").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Wayowano 1 – Wayowano 3").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Wayowano 1 — Wayowano 3").osis()).toEqual("1John.1-3John.1");
	});
});
