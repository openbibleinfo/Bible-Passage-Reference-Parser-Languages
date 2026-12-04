"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ldb.js";

describe("Localized book Rev (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ldb)", () => {
		expect(p.parse("Irhi Uyohana 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Irhi 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ldb)", () => {
		const samples = [
			"Irhi Uyohana 1:1",
			"Irhi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ldb)", () => {
		expect(p.parse("Umatta 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Umat 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ldb)", () => {
		const samples = [
			"Umatta 1:1",
			"Umat 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ldb)", () => {
		expect(p.parse("Umarku 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Umar 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ldb)", () => {
		const samples = [
			"Umarku 1:1",
			"Umar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ldb)", () => {
		expect(p.parse("Irhuka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Irh 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ldb)", () => {
		const samples = [
			"Irhuka 1:1",
			"Irh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ldb)", () => {
		expect(p.parse("1Uyo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Uyohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Uyohana 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ldb)", () => {
		const samples = [
			"1Uyo 1:1",
			"1 Uyohana 1:1",
			"1. Uyohana 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ldb)", () => {
		expect(p.parse("2Uyo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Uyohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Uyohana 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ldb)", () => {
		const samples = [
			"2Uyo 1:1",
			"2 Uyohana 1:1",
			"2. Uyohana 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ldb)", () => {
		expect(p.parse("3 Uyohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Uyo 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ldb)", () => {
		const samples = [
			"3 Uyohana 1:1",
			"3Uyo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ldb)", () => {
		expect(p.parse("Uyohana 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Uyoh 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (ldb)", () => {
		const samples = [
			"Uyohana 1:1",
			"Uyoh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ldb)", () => {
		expect(p.parse("Abi Itser-Yesu 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Aiy 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ldb)", () => {
		const samples = [
			"Abi Itser-Yesu 1:1",
			"Aiy 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ldb)", () => {
		expect(p.parse("Uroma 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Urom 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ldb)", () => {
		const samples = [
			"Uroma 1:1",
			"Urom 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ldb)", () => {
		expect(p.parse("1 Ukorinti 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Ukorinti 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Uko 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ldb)", () => {
		const samples = [
			"1 Ukorinti 1:1",
			"1. Ukorinti 1:1",
			"1Uko 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ldb)", () => {
		expect(p.parse("2 Ukorinti 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Ukorinti 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Uko 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ldb)", () => {
		const samples = [
			"2 Ukorinti 1:1",
			"2. Ukorinti 1:1",
			"2Uko 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ldb)", () => {
		expect(p.parse("Ukorhosi 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Ukor 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (ldb)", () => {
		const samples = [
			"Ukorhosi 1:1",
			"Ukor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ldb)", () => {
		expect(p.parse("Ugarhati 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ugar 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ldb)", () => {
		const samples = [
			"Ugarhati 1:1",
			"Ugar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ldb)", () => {
		expect(p.parse("Uafisa 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Uafi 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ldb)", () => {
		const samples = [
			"Uafisa 1:1",
			"Uafi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ldb)", () => {
		expect(p.parse("Ufirhibi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Ufrb 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ldb)", () => {
		const samples = [
			"Ufirhibi 1:1",
			"Ufrb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ldb)", () => {
		expect(p.parse("1 Utasorhonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Utasorhonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Uta 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ldb)", () => {
		const samples = [
			"1 Utasorhonika 1:1",
			"1. Utasorhonika 1:1",
			"1Uta 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ldb)", () => {
		expect(p.parse("2 Utasorhonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Utasorhonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Uta 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ldb)", () => {
		const samples = [
			"2 Utasorhonika 1:1",
			"2. Utasorhonika 1:1",
			"2Uta 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ldb)", () => {
		expect(p.parse("1 Utimoti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Utimoti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Uti 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ldb)", () => {
		const samples = [
			"1 Utimoti 1:1",
			"1. Utimoti 1:1",
			"1Uti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ldb)", () => {
		expect(p.parse("2 Utimoti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Utimoti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Uti 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ldb)", () => {
		const samples = [
			"2 Utimoti 1:1",
			"2. Utimoti 1:1",
			"2Uti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ldb)", () => {
		expect(p.parse("Utitu 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Utit 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ldb)", () => {
		const samples = [
			"Utitu 1:1",
			"Utit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ldb)", () => {
		expect(p.parse("Ufirhimon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Ufrm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ldb)", () => {
		const samples = [
			"Ufirhimon 1:1",
			"Ufrm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ldb)", () => {
		expect(p.parse("Uibrani 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Uibr 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ldb)", () => {
		const samples = [
			"Uibrani 1:1",
			"Uibr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ldb)", () => {
		expect(p.parse("Uyaku 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Uyak 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ldb)", () => {
		const samples = [
			"Uyaku 1:1",
			"Uyak 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ldb)", () => {
		expect(p.parse("1 Ubitru 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Ubitru 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Ubi 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ldb)", () => {
		const samples = [
			"1 Ubitru 1:1",
			"1. Ubitru 1:1",
			"1Ubi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ldb)", () => {
		expect(p.parse("2 Ubitru 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Ubitru 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Ubi 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ldb)", () => {
		const samples = [
			"2 Ubitru 1:1",
			"2. Ubitru 1:1",
			"2Ubi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ldb)", () => {
		expect(p.parse("Uyahuda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Uyah 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ldb)", () => {
		const samples = [
			"Uyahuda 1:1",
			"Uyah 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (ldb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ldb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Uyo - 3 Uyohana").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Uyo – 3 Uyohana").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Uyo — 3 Uyohana").osis()).toEqual("1John.1-3John.1");
	});
});
