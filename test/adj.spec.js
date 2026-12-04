"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/adj.js";

describe("Localized book Rev (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (adj)", () => {
		expect(p.parse("Ów eke Jan ɛkn es ɛkn ɛm 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Es Ɛkn 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (adj)", () => {
		const samples = [
			"Ów eke Jan ɛkn es ɛkn ɛm 1:1",
			"Es Ɛkn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (adj)", () => {
		expect(p.parse("Matie e lɛl 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matie 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (adj)", () => {
		const samples = [
			"Matie e lɛl 1:1",
			"Matie 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (adj)", () => {
		expect(p.parse("Mark e lɛl 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mark 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (adj)", () => {
		const samples = [
			"Mark e lɛl 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (adj)", () => {
		expect(p.parse("Luk e lɛl 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luk 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (adj)", () => {
		const samples = [
			"Luk e lɛl 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (adj)", () => {
		expect(p.parse("Jan e lɛl krɛkrɛ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jan 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jan 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (adj)", () => {
		const samples = [
			"Jan e lɛl krɛkrɛ 1:1",
			"1 Jan 1:1",
			"1. Jan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (adj)", () => {
		expect(p.parse("Jan e lɛl yony ɛm 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jan 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jan 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (adj)", () => {
		const samples = [
			"Jan e lɛl yony ɛm 1:1",
			"2 Jan 1:1",
			"2. Jan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (adj)", () => {
		expect(p.parse("Jan e lɛl nyahan ɛm 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jan 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (adj)", () => {
		const samples = [
			"Jan e lɛl nyahan ɛm 1:1",
			"3 Jan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (adj)", () => {
		expect(p.parse("Jan e lɛl 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jan 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (adj)", () => {
		const samples = [
			"Jan e lɛl 1:1",
			"Jan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (adj)", () => {
		expect(p.parse("Ɛrm ɛsɛl ecʼob kok e lɛl 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Ob Kok 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (adj)", () => {
		const samples = [
			"Ɛrm ɛsɛl ecʼob kok e lɛl 1:1",
			"Ob Kok 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (adj)", () => {
		expect(p.parse("Rom eyŋ e lɛl 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (adj)", () => {
		const samples = [
			"Rom eyŋ e lɛl 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (adj)", () => {
		expect(p.parse("Korɛnt eyŋ e lɛl krɛkrɛ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korɛnt 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korɛnt 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (adj)", () => {
		const samples = [
			"Korɛnt eyŋ e lɛl krɛkrɛ 1:1",
			"1 Korɛnt 1:1",
			"1. Korɛnt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (adj)", () => {
		expect(p.parse("Korɛnt eyŋ e lɛl yony ɛm 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korɛnt 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korɛnt 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (adj)", () => {
		const samples = [
			"Korɛnt eyŋ e lɛl yony ɛm 1:1",
			"2 Korɛnt 1:1",
			"2. Korɛnt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (adj)", () => {
		expect(p.parse("Kolↄs eyŋ e lɛl 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolↄs 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (adj)", () => {
		const samples = [
			"Kolↄs eyŋ e lɛl 1:1",
			"Kolↄs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (adj)", () => {
		expect(p.parse("Galat eyŋ e lɛl 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galat 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (adj)", () => {
		const samples = [
			"Galat eyŋ e lɛl 1:1",
			"Galat 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (adj)", () => {
		expect(p.parse("Efɛs eyŋ e lɛl 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efɛs 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (adj)", () => {
		const samples = [
			"Efɛs eyŋ e lɛl 1:1",
			"Efɛs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (adj)", () => {
		expect(p.parse("Filip eyŋ e lɛl 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filip 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (adj)", () => {
		const samples = [
			"Filip eyŋ e lɛl 1:1",
			"Filip 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (adj)", () => {
		expect(p.parse("Tesaloni eyŋ e lɛl krɛkrɛ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tesaloni 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tesaloni 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (adj)", () => {
		const samples = [
			"Tesaloni eyŋ e lɛl krɛkrɛ 1:1",
			"1 Tesaloni 1:1",
			"1. Tesaloni 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (adj)", () => {
		expect(p.parse("Tesaloni eyŋ e lɛl yony ɛm 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tesaloni 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tesaloni 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (adj)", () => {
		const samples = [
			"Tesaloni eyŋ e lɛl yony ɛm 1:1",
			"2 Tesaloni 1:1",
			"2. Tesaloni 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (adj)", () => {
		expect(p.parse("Timote e lɛl krɛkrɛ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timote 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timote 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (adj)", () => {
		const samples = [
			"Timote e lɛl krɛkrɛ 1:1",
			"1 Timote 1:1",
			"1. Timote 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (adj)", () => {
		expect(p.parse("Timote e lɛl yony ɛm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timote 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timote 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (adj)", () => {
		const samples = [
			"Timote e lɛl yony ɛm 1:1",
			"2 Timote 1:1",
			"2. Timote 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (adj)", () => {
		expect(p.parse("Tit e lɛl 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tit 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (adj)", () => {
		const samples = [
			"Tit e lɛl 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (adj)", () => {
		expect(p.parse("Filemↄ e lɛl 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filemↄ 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (adj)", () => {
		const samples = [
			"Filemↄ e lɛl 1:1",
			"Filemↄ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (adj)", () => {
		expect(p.parse("Ebre eyŋ e lɛl 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebre 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (adj)", () => {
		const samples = [
			"Ebre eyŋ e lɛl 1:1",
			"Ebre 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (adj)", () => {
		expect(p.parse("Jak e lɛl 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jak 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (adj)", () => {
		const samples = [
			"Jak e lɛl 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (adj)", () => {
		expect(p.parse("Piɛr e lɛl krɛkrɛ yony ɛm 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Piɛr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Piɛr 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (adj)", () => {
		const samples = [
			"Piɛr e lɛl krɛkrɛ yony ɛm 1:1",
			"2 Piɛr 1:1",
			"2. Piɛr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (adj)", () => {
		expect(p.parse("Piɛr e lɛl krɛkrɛ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Piɛr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Piɛr 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (adj)", () => {
		const samples = [
			"Piɛr e lɛl krɛkrɛ 1:1",
			"1 Piɛr 1:1",
			"1. Piɛr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (adj)", () => {
		expect(p.parse("Jud e lɛl ekʼawŋ 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jud 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (adj)", () => {
		const samples = [
			"Jud e lɛl ekʼawŋ 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (adj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Jan e lɛl krɛkrɛ - Jan e lɛl nyahan ɛm").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Jan e lɛl krɛkrɛ – Jan e lɛl nyahan ɛm").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Jan e lɛl krɛkrɛ — Jan e lɛl nyahan ɛm").osis()).toEqual("1John.1-3John.1");
	});
});
