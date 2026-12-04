"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/igb.js";

describe("Localized book Gen (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (igb)", () => {
		expect(p.parse("Oyinyima 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Oyn 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (igb)", () => {
		const samples = [
			"Oyinyima 1:1",
			"Oyn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (igb)", () => {
		expect(p.parse("Ọyịkụra 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Kụra 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (igb)", () => {
		const samples = [
			"Ọyịkụra 1:1",
			"Kụra 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (igb)", () => {
		expect(p.parse("Ireevi 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Ire 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (igb)", () => {
		const samples = [
			"Ireevi 1:1",
			"Ire 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (igb)", () => {
		expect(p.parse("Ịrịka 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Ịrị 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (igb)", () => {
		const samples = [
			"Ịrịka 1:1",
			"Ịrị 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (igb)", () => {
		expect(p.parse("Arụwẹ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Arụ 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (igb)", () => {
		const samples = [
			"Arụwẹ 1:1",
			"Arụ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (igb)", () => {
		expect(p.parse("Ẹtore 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Ẹtẹ 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (igb)", () => {
		const samples = [
			"Ẹtore 1:1",
			"Ẹtẹ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (igb)", () => {
		expect(p.parse("Ọda 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (igb)", () => {
		const samples = [
			"Ọda 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (igb)", () => {
		expect(p.parse("Ijosuwa 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Ijos 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (igb)", () => {
		const samples = [
			"Ijosuwa 1:1",
			"Ijos 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (igb)", () => {
		expect(p.parse("Ọdọvịdị 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Ọdọ 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (igb)", () => {
		const samples = [
			"Ọdọvịdị 1:1",
			"Ọdọ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (igb)", () => {
		expect(p.parse("Iruutu 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Iru 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (igb)", () => {
		const samples = [
			"Iruutu 1:1",
			"Iru 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (igb)", () => {
		expect(p.parse("Ayịsaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ayị 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (igb)", () => {
		const samples = [
			"Ayịsaya 1:1",
			"Ayị 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (igb)", () => {
		expect(p.parse("1 Ịsamụwẹrị 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Ịsa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Ịsamụwẹrị 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Ịsa 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (igb)", () => {
		const samples = [
			"1 Ịsamụwẹrị 1:1",
			"1 Ịsa 1:1",
			"1. Ịsamụwẹrị 1:1",
			"1. Ịsa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (igb)", () => {
		expect(p.parse("2 Ịsamụwẹrị 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Ịsa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Ịsamụwẹrị 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Ịsa 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (igb)", () => {
		const samples = [
			"2 Ịsamụwẹrị 1:1",
			"2 Ịsa 1:1",
			"2. Ịsamụwẹrị 1:1",
			"2. Ịsa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (igb)", () => {
		expect(p.parse("1 Ohinọyị 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Ohi 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Ohinọyị 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Ohi 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (igb)", () => {
		const samples = [
			"1 Ohinọyị 1:1",
			"1 Ohi 1:1",
			"1. Ohinọyị 1:1",
			"1. Ohi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (igb)", () => {
		expect(p.parse("2 Ohinọyị 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Ohi 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Ohinọyị 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Ohi 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (igb)", () => {
		const samples = [
			"2 Ohinọyị 1:1",
			"2 Ohi 1:1",
			"2. Ohinọyị 1:1",
			"2. Ohi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (igb)", () => {
		expect(p.parse("1 Ịtọpa 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Ịtọ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Ịtọpa 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Ịtọ 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (igb)", () => {
		const samples = [
			"1 Ịtọpa 1:1",
			"1 Ịtọ 1:1",
			"1. Ịtọpa 1:1",
			"1. Ịtọ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (igb)", () => {
		expect(p.parse("2 Ịtọpa 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Ịtọ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Ịtọpa 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Ịtọ 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (igb)", () => {
		const samples = [
			"2 Ịtọpa 1:1",
			"2 Ịtọ 1:1",
			"2. Ịtọpa 1:1",
			"2. Ịtọ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (igb)", () => {
		expect(p.parse("Ẹzịra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ẹzị 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (igb)", () => {
		const samples = [
			"Ẹzịra 1:1",
			"Ẹzị 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (igb)", () => {
		expect(p.parse("Inehemaya 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Ine 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (igb)", () => {
		const samples = [
			"Inehemaya 1:1",
			"Ine 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (igb)", () => {
		expect(p.parse("Ẹsịta 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Ẹsị 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (igb)", () => {
		const samples = [
			"Ẹsịta 1:1",
			"Ẹsị 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (igb)", () => {
		expect(p.parse("Ijoovu 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Ijov 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (igb)", () => {
		const samples = [
			"Ijoovu 1:1",
			"Ijov 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (igb)", () => {
		expect(p.parse("Ụhịrẹyị 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Ụhị 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (igb)", () => {
		const samples = [
			"Ụhịrẹyị 1:1",
			"Ụhị 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (igb)", () => {
		expect(p.parse("Ịrẹyị Ọzwọzịsa 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ọzw 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (igb)", () => {
		const samples = [
			"Ịrẹyị Ọzwọzịsa 1:1",
			"Ọzw 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (igb)", () => {
		expect(p.parse("Ahẹ Isoromọnị 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Iso 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (igb)", () => {
		const samples = [
			"Ahẹ Isoromọnị 1:1",
			"Iso 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (igb)", () => {
		expect(p.parse("Ahẹ Ụgama 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ahẹ 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (igb)", () => {
		const samples = [
			"Ahẹ Ụgama 1:1",
			"Ahẹ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (igb)", () => {
		expect(p.parse("Ijeremaya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ijer 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (igb)", () => {
		const samples = [
			"Ijeremaya 1:1",
			"Ijer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (igb)", () => {
		expect(p.parse("Ezikẹẹrị 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezk 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (igb)", () => {
		const samples = [
			"Ezikẹẹrị 1:1",
			"Ezk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (igb)", () => {
		expect(p.parse("Ịdanịyẹrị 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Ịda 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (igb)", () => {
		const samples = [
			"Ịdanịyẹrị 1:1",
			"Ịda 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (igb)", () => {
		expect(p.parse("Ihoseya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Iho 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (igb)", () => {
		const samples = [
			"Ihoseya 1:1",
			"Iho 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (igb)", () => {
		expect(p.parse("Ijowẹrị 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Ijow 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (igb)", () => {
		const samples = [
			"Ijowẹrị 1:1",
			"Ijow 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (igb)", () => {
		expect(p.parse("Emọsị 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Emọ 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (igb)", () => {
		const samples = [
			"Emọsị 1:1",
			"Emọ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (igb)", () => {
		expect(p.parse("Ọbadaya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ọba 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (igb)", () => {
		const samples = [
			"Ọbadaya 1:1",
			"Ọba 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (igb)", () => {
		expect(p.parse("Ijona 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Ijon 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (igb)", () => {
		const samples = [
			"Ijona 1:1",
			"Ijon 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (igb)", () => {
		expect(p.parse("Imika 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Imi 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (igb)", () => {
		const samples = [
			"Imika 1:1",
			"Imi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (igb)", () => {
		expect(p.parse("Ịnahụmị 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Ịna 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (igb)", () => {
		const samples = [
			"Ịnahụmị 1:1",
			"Ịna 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (igb)", () => {
		expect(p.parse("Ihabaku 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Iha 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (igb)", () => {
		const samples = [
			"Ihabaku 1:1",
			"Iha 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (igb)", () => {
		expect(p.parse("Ịzẹhwanaya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Ịzhw 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (igb)", () => {
		const samples = [
			"Ịzẹhwanaya 1:1",
			"Ịzhw 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (igb)", () => {
		expect(p.parse("Ịhagayị 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Ihg 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (igb)", () => {
		const samples = [
			"Ịhagayị 1:1",
			"Ihg 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (igb)", () => {
		expect(p.parse("Ịzakaraya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Iza 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (igb)", () => {
		const samples = [
			"Ịzakaraya 1:1",
			"Iza 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (igb)", () => {
		expect(p.parse("Ịmarakayị 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Ịma 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (igb)", () => {
		const samples = [
			"Ịmarakayị 1:1",
			"Ịma 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (igb)", () => {
		expect(p.parse("Imatiwu 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Imt 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (igb)", () => {
		const samples = [
			"Imatiwu 1:1",
			"Imt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (igb)", () => {
		expect(p.parse("Ịmaakị 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Ịmk 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (igb)", () => {
		const samples = [
			"Ịmaakị 1:1",
			"Ịmk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (igb)", () => {
		expect(p.parse("Iruuku 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Irk 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (igb)", () => {
		const samples = [
			"Iruuku 1:1",
			"Irk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (igb)", () => {
		expect(p.parse("1 Ịjọọnụ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Ịjọ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Ịjọọnụ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Ịjọ 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (igb)", () => {
		const samples = [
			"1 Ịjọọnụ 1:1",
			"1 Ịjọ 1:1",
			"1. Ịjọọnụ 1:1",
			"1. Ịjọ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (igb)", () => {
		expect(p.parse("2 Ịjọọnụ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Ịjọ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Ịjọọnụ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Ịjọ 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (igb)", () => {
		const samples = [
			"2 Ịjọọnụ 1:1",
			"2 Ịjọ 1:1",
			"2. Ịjọọnụ 1:1",
			"2. Ịjọ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (igb)", () => {
		expect(p.parse("3 Ịjọọnụ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Ịjọ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Ịjọọnụ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Ịjọ 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (igb)", () => {
		const samples = [
			"3 Ịjọọnụ 1:1",
			"3 Ịjọ 1:1",
			"3. Ịjọọnụ 1:1",
			"3. Ịjọ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (igb)", () => {
		expect(p.parse("Ịjọọnụ 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Ịjọ 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (igb)", () => {
		const samples = [
			"Ịjọọnụ 1:1",
			"Ịjọ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (igb)", () => {
		expect(p.parse("Odeyi 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Ụkọ 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (igb)", () => {
		const samples = [
			"Odeyi 1:1",
			"Ụkọ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (igb)", () => {
		expect(p.parse("Aniroomi 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Iro 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (igb)", () => {
		const samples = [
			"Aniroomi 1:1",
			"Iro 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (igb)", () => {
		expect(p.parse("1 Anịkọrịntị 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Ịkọ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Anịkọrịntị 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Ịkọ 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (igb)", () => {
		const samples = [
			"1 Anịkọrịntị 1:1",
			"1 Ịkọ 1:1",
			"1. Anịkọrịntị 1:1",
			"1. Ịkọ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (igb)", () => {
		expect(p.parse("2 Anịkọrịntị 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Ịkọ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Anịkọrịntị 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Ịkọ 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (igb)", () => {
		const samples = [
			"2 Anịkọrịntị 1:1",
			"2 Ịkọ 1:1",
			"2. Anịkọrịntị 1:1",
			"2. Ịkọ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (igb)", () => {
		expect(p.parse("Anikorasi 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Ikor 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (igb)", () => {
		const samples = [
			"Anikorasi 1:1",
			"Ikor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (igb)", () => {
		expect(p.parse("Anigaratiya 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Iga 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (igb)", () => {
		const samples = [
			"Anigaratiya 1:1",
			"Iga 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (igb)", () => {
		expect(p.parse("Anẹhwẹsọsị 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ẹhw 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (igb)", () => {
		const samples = [
			"Anẹhwẹsọsị 1:1",
			"Ẹhw 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (igb)", () => {
		expect(p.parse("Anihwiripi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Ihwi 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (igb)", () => {
		const samples = [
			"Anihwiripi 1:1",
			"Ihwi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (igb)", () => {
		expect(p.parse("1 Anịtẹsaronika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Ịtẹ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Anịtẹsaronika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Ịtẹ 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (igb)", () => {
		const samples = [
			"1 Anịtẹsaronika 1:1",
			"1 Ịtẹ 1:1",
			"1. Anịtẹsaronika 1:1",
			"1. Ịtẹ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (igb)", () => {
		expect(p.parse("2 Anịtẹsaronika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Ịtẹ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Anịtẹsaronika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Ịtẹ 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (igb)", () => {
		const samples = [
			"2 Anịtẹsaronika 1:1",
			"2 Ịtẹ 1:1",
			"2. Anịtẹsaronika 1:1",
			"2. Ịtẹ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (igb)", () => {
		expect(p.parse("1 Itimoti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Itim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Itimoti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Itim 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (igb)", () => {
		const samples = [
			"1 Itimoti 1:1",
			"1 Itim 1:1",
			"1. Itimoti 1:1",
			"1. Itim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (igb)", () => {
		expect(p.parse("2 Itimoti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Itim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Itimoti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Itim 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (igb)", () => {
		const samples = [
			"2 Itimoti 1:1",
			"2 Itim 1:1",
			"2. Itimoti 1:1",
			"2. Itim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (igb)", () => {
		expect(p.parse("Ịtayịtọsị 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Ịta 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (igb)", () => {
		const samples = [
			"Ịtayịtọsị 1:1",
			"Ịta 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (igb)", () => {
		expect(p.parse("Ihwirimọnị 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Ihwm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (igb)", () => {
		const samples = [
			"Ihwirimọnị 1:1",
			"Ihwm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (igb)", () => {
		expect(p.parse("Anihiburu 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ihib 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (igb)", () => {
		const samples = [
			"Anihiburu 1:1",
			"Ihib 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (igb)", () => {
		expect(p.parse("Ijemiisi 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Ije 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (igb)", () => {
		const samples = [
			"Ijemiisi 1:1",
			"Ije 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (igb)", () => {
		expect(p.parse("1 Ipi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Ipi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Ipita 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (igb)", () => {
		const samples = [
			"1 Ipi 1:1",
			"1. Ipi 1:1",
			"1Ipita 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (igb)", () => {
		expect(p.parse("2 Ipi 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Ipi 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Ipita 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (igb)", () => {
		const samples = [
			"2 Ipi 1:1",
			"2. Ipi 1:1",
			"2Ipita 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (igb)", () => {
		expect(p.parse("Ijudi 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (igb)", () => {
		const samples = [
			"Ijudi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (igb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 Ịjọọnụ - 3 Ịjọọnụ").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 Ịjọọnụ – 3 Ịjọọnụ").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 Ịjọọnụ — 3 Ịjọọnụ").osis()).toEqual("1John.1-3John.1");
	});
});
