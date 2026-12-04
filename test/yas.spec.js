"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/yas.js";

describe("Localized book Rev (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (yas)", () => {
		expect(p.parse("Tóogio 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Tóo 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (yas)", () => {
		const samples = [
			"Tóogio 1:1",
			"Tóo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (yas)", () => {
		expect(p.parse("Motíosi 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mot 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (yas)", () => {
		const samples = [
			"Motíosi 1:1",
			"Mot 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (yas)", () => {
		expect(p.parse("Mélékusu 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mél 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (yas)", () => {
		const samples = [
			"Mélékusu 1:1",
			"Mél 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (yas)", () => {
		expect(p.parse("Lókasɛ 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lók 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (yas)", () => {
		const samples = [
			"Lókasɛ 1:1",
			"Lók 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (yas)", () => {
		expect(p.parse("1Sá 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Sáŋa 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Sáŋa 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (yas)", () => {
		const samples = [
			"1Sá 1:1",
			"1 Sáŋa 1:1",
			"1. Sáŋa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (yas)", () => {
		expect(p.parse("2Sá 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Sáŋa 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Sáŋa 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (yas)", () => {
		const samples = [
			"2Sá 1:1",
			"2 Sáŋa 1:1",
			"2. Sáŋa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (yas)", () => {
		expect(p.parse("3 Sáŋa 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Sá 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (yas)", () => {
		const samples = [
			"3 Sáŋa 1:1",
			"3Sá 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (yas)", () => {
		expect(p.parse("Sáŋa 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Sáŋ 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (yas)", () => {
		const samples = [
			"Sáŋa 1:1",
			"Sáŋ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (yas)", () => {
		expect(p.parse("Meŋiigíe 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Meŋ 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (yas)", () => {
		const samples = [
			"Meŋiigíe 1:1",
			"Meŋ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (yas)", () => {
		expect(p.parse("Olóma 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Oló 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (yas)", () => {
		const samples = [
			"Olóma 1:1",
			"Oló 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (yas)", () => {
		expect(p.parse("1 Kɔlɛ́ntɛ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Kɔlɛ́ntɛ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Kɔ 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (yas)", () => {
		const samples = [
			"1 Kɔlɛ́ntɛ 1:1",
			"1. Kɔlɛ́ntɛ 1:1",
			"1Kɔ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (yas)", () => {
		expect(p.parse("2 Kɔlɛ́ntɛ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Kɔlɛ́ntɛ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Kɔ 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (yas)", () => {
		const samples = [
			"2 Kɔlɛ́ntɛ 1:1",
			"2. Kɔlɛ́ntɛ 1:1",
			"2Kɔ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (yas)", () => {
		expect(p.parse("Kolóose 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kol 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (yas)", () => {
		const samples = [
			"Kolóose 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (yas)", () => {
		expect(p.parse("Galáatɛ 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (yas)", () => {
		const samples = [
			"Galáatɛ 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (yas)", () => {
		expect(p.parse("Ɛ́fɛsɛ 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ɛ́fɛ 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (yas)", () => {
		const samples = [
			"Ɛ́fɛsɛ 1:1",
			"Ɛ́fɛ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (yas)", () => {
		expect(p.parse("Filípe 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fil 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (yas)", () => {
		const samples = [
			"Filípe 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (yas)", () => {
		expect(p.parse("1 Tɛsalonɛ́ka 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tɛsalonɛ́ka 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Te 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (yas)", () => {
		const samples = [
			"1 Tɛsalonɛ́ka 1:1",
			"1. Tɛsalonɛ́ka 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (yas)", () => {
		expect(p.parse("2 Tɛsalonɛ́ka 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tɛsalonɛ́ka 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Te 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (yas)", () => {
		const samples = [
			"2 Tɛsalonɛ́ka 1:1",
			"2. Tɛsalonɛ́ka 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (yas)", () => {
		expect(p.parse("1 Timotée 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timotée 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Ti 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (yas)", () => {
		const samples = [
			"1 Timotée 1:1",
			"1. Timotée 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (yas)", () => {
		expect(p.parse("2 Timotée 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timotée 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Ti 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (yas)", () => {
		const samples = [
			"2 Timotée 1:1",
			"2. Timotée 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (yas)", () => {
		expect(p.parse("Tíite 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tíi 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (yas)", () => {
		const samples = [
			"Tíite 1:1",
			"Tíi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (yas)", () => {
		expect(p.parse("Fɛlɛmɔ́ŋɔ 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fɛl 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (yas)", () => {
		const samples = [
			"Fɛlɛmɔ́ŋɔ 1:1",
			"Fɛl 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (yas)", () => {
		expect(p.parse("Behébelée 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Beh 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (yas)", () => {
		const samples = [
			"Behébelée 1:1",
			"Beh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (yas)", () => {
		expect(p.parse("Sáakɛ 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Sáa 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (yas)", () => {
		const samples = [
			"Sáakɛ 1:1",
			"Sáa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (yas)", () => {
		expect(p.parse("1 Píele 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Píele 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pí 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (yas)", () => {
		const samples = [
			"1 Píele 1:1",
			"1. Píele 1:1",
			"1Pí 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (yas)", () => {
		expect(p.parse("2 Píele 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Píele 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pí 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (yas)", () => {
		const samples = [
			"2 Píele 1:1",
			"2. Píele 1:1",
			"2Pí 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (yas)", () => {
		expect(p.parse("Yúude 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yúu 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (yas)", () => {
		const samples = [
			"Yúude 1:1",
			"Yúu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (yas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (yas)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Sá - 3 Sáŋa").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Sá – 3 Sáŋa").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Sá — 3 Sáŋa").osis()).toEqual("1John.1-3John.1");
	});
});
