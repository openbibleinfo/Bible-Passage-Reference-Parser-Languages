"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mgg.js";

describe("Localized book Rev (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mgg)", () => {
		expect(p.parse("Apokalîs 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Apo 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mgg)", () => {
		const samples = [
			"Apokalîs 1:1",
			"Apo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mgg)", () => {
		expect(p.parse("Matyôos 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mgg)", () => {
		const samples = [
			"Matyôos 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mgg)", () => {
		expect(p.parse("Máákus 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mák 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mgg)", () => {
		const samples = [
			"Máákus 1:1",
			"Mák 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mgg)", () => {
		expect(p.parse("Lókas 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lók 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mgg)", () => {
		const samples = [
			"Lókas 1:1",
			"Lók 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mgg)", () => {
		expect(p.parse("1Zw 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Zwâŋ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Zwâŋ 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mgg)", () => {
		const samples = [
			"1Zw 1:1",
			"1 Zwâŋ 1:1",
			"1. Zwâŋ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mgg)", () => {
		expect(p.parse("2Zw 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Zwâŋ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Zwâŋ 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mgg)", () => {
		const samples = [
			"2Zw 1:1",
			"2 Zwâŋ 1:1",
			"2. Zwâŋ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mgg)", () => {
		expect(p.parse("3 Zwâŋ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Zw 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mgg)", () => {
		const samples = [
			"3 Zwâŋ 1:1",
			"3Zw 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mgg)", () => {
		expect(p.parse("Zwâŋ 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Zwâ 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (mgg)", () => {
		const samples = [
			"Zwâŋ 1:1",
			"Zwâ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mgg)", () => {
		expect(p.parse("Misāwā 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Mis 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mgg)", () => {
		const samples = [
			"Misāwā 1:1",
			"Mis 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mgg)", () => {
		expect(p.parse("Lomɛ̂ 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Lom 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mgg)", () => {
		const samples = [
			"Lomɛ̂ 1:1",
			"Lom 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mgg)", () => {
		expect(p.parse("1 Kolɛ̂ŋt 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Kolɛ̂ŋt 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Ko 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mgg)", () => {
		const samples = [
			"1 Kolɛ̂ŋt 1:1",
			"1. Kolɛ̂ŋt 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mgg)", () => {
		expect(p.parse("2 Kolɛ̂ŋt 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Kolɛ̂ŋt 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Ko 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mgg)", () => {
		const samples = [
			"2 Kolɛ̂ŋt 1:1",
			"2. Kolɛ̂ŋt 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mgg)", () => {
		expect(p.parse("Kolosyɛ̂ŋ 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kol 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (mgg)", () => {
		const samples = [
			"Kolosyɛ̂ŋ 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mgg)", () => {
		expect(p.parse("Galât 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mgg)", () => {
		const samples = [
			"Galât 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mgg)", () => {
		expect(p.parse("Efezyɛ̂ŋ 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efe 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mgg)", () => {
		const samples = [
			"Efezyɛ̂ŋ 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mgg)", () => {
		expect(p.parse("Filipyɛ̂ŋ 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fil 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mgg)", () => {
		const samples = [
			"Filipyɛ̂ŋ 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mgg)", () => {
		expect(p.parse("1 Tesalonisyɛ̂ŋ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tesalonisyɛ̂ŋ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Te 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mgg)", () => {
		const samples = [
			"1 Tesalonisyɛ̂ŋ 1:1",
			"1. Tesalonisyɛ̂ŋ 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mgg)", () => {
		expect(p.parse("2 Tesalonisyɛ̂ŋ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tesalonisyɛ̂ŋ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Te 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mgg)", () => {
		const samples = [
			"2 Tesalonisyɛ̂ŋ 1:1",
			"2. Tesalonisyɛ̂ŋ 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mgg)", () => {
		expect(p.parse("1 Tímotê 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tímotê 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Tm 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mgg)", () => {
		const samples = [
			"1 Tímotê 1:1",
			"1. Tímotê 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mgg)", () => {
		expect(p.parse("2 Timotê 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timotê 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tm 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mgg)", () => {
		const samples = [
			"2 Timotê 1:1",
			"2. Timotê 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mgg)", () => {
		expect(p.parse("Tît 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mgg)", () => {
		const samples = [
			"Tît 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mgg)", () => {
		expect(p.parse("Filemɔ̂ŋ 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Flm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mgg)", () => {
		const samples = [
			"Filemɔ̂ŋ 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mgg)", () => {
		expect(p.parse("Eɓelê 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Eɓe 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mgg)", () => {
		const samples = [
			"Eɓelê 1:1",
			"Eɓe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mgg)", () => {
		expect(p.parse("Zwâk 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Zwk 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mgg)", () => {
		const samples = [
			"Zwâk 1:1",
			"Zwk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mgg)", () => {
		expect(p.parse("1 Pyɛ̂ɛ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pyɛ̂ɛ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Py 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mgg)", () => {
		const samples = [
			"1 Pyɛ̂ɛ 1:1",
			"1. Pyɛ̂ɛ 1:1",
			"1Py 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mgg)", () => {
		expect(p.parse("2 Pyɛ̂ɛ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pyɛ̂ɛ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Py 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mgg)", () => {
		const samples = [
			"2 Pyɛ̂ɛ 1:1",
			"2. Pyɛ̂ɛ 1:1",
			"2Py 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mgg)", () => {
		expect(p.parse("Yûuɗ 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yûɗ 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mgg)", () => {
		const samples = [
			"Yûuɗ 1:1",
			"Yûɗ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (mgg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mgg)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Zw - 3 Zwâŋ").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Zw – 3 Zwâŋ").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Zw — 3 Zwâŋ").osis()).toEqual("1John.1-3John.1");
	});
});
