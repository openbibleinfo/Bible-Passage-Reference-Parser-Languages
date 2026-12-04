"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sxb.js";

describe("Localized book Rev (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sxb)", () => {
		expect(p.parse("Owusasuko 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Owus 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sxb)", () => {
		const samples = [
			"Owusasuko 1:1",
			"Owus 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sxb)", () => {
		expect(p.parse("Mathaayo 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Math 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sxb)", () => {
		const samples = [
			"Mathaayo 1:1",
			"Math 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sxb)", () => {
		expect(p.parse("Mariiko 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mari 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sxb)", () => {
		const samples = [
			"Mariiko 1:1",
			"Mari 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sxb)", () => {
		expect(p.parse("Luuka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luuk 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sxb)", () => {
		const samples = [
			"Luuka 1:1",
			"Luuk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sxb)", () => {
		expect(p.parse("1Yow 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yowaana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yowaana 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sxb)", () => {
		const samples = [
			"1Yow 1:1",
			"1 Yowaana 1:1",
			"1. Yowaana 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sxb)", () => {
		expect(p.parse("2Yow 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yowaana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yowaana 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sxb)", () => {
		const samples = [
			"2Yow 1:1",
			"2 Yowaana 1:1",
			"2. Yowaana 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sxb)", () => {
		expect(p.parse("3 Yowaana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yow 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sxb)", () => {
		const samples = [
			"3 Yowaana 1:1",
			"3Yow 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sxb)", () => {
		expect(p.parse("Yowaana 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yowa 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (sxb)", () => {
		const samples = [
			"Yowaana 1:1",
			"Yowa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sxb)", () => {
		expect(p.parse("Awatumwa 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Awat 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sxb)", () => {
		const samples = [
			"Awatumwa 1:1",
			"Awat 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sxb)", () => {
		expect(p.parse("Awaruumi 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Awaru 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sxb)", () => {
		const samples = [
			"Awaruumi 1:1",
			"Awaru 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sxb)", () => {
		expect(p.parse("1 Awakorintho 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Awakorintho 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Kori 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sxb)", () => {
		const samples = [
			"1 Awakorintho 1:1",
			"1. Awakorintho 1:1",
			"1Kori 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sxb)", () => {
		expect(p.parse("2 Awakorintho 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Awakorintho 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Kori 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sxb)", () => {
		const samples = [
			"2 Awakorintho 1:1",
			"2. Awakorintho 1:1",
			"2Kori 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sxb)", () => {
		expect(p.parse("Awacolosaai 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolo 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (sxb)", () => {
		const samples = [
			"Awacolosaai 1:1",
			"Kolo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sxb)", () => {
		expect(p.parse("Awagalatia 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gala 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sxb)", () => {
		const samples = [
			"Awagalatia 1:1",
			"Gala 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sxb)", () => {
		expect(p.parse("Awaefeeso 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efee 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sxb)", () => {
		const samples = [
			"Awaefeeso 1:1",
			"Efee 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sxb)", () => {
		expect(p.parse("Awafilipi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filiip 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sxb)", () => {
		const samples = [
			"Awafilipi 1:1",
			"Filiip 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sxb)", () => {
		expect(p.parse("1 Awathesaloniika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Awathesaloniika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thes 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sxb)", () => {
		const samples = [
			"1 Awathesaloniika 1:1",
			"1. Awathesaloniika 1:1",
			"1Thes 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sxb)", () => {
		expect(p.parse("2 Awathesoloniika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Awathesoloniika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thes 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sxb)", () => {
		const samples = [
			"2 Awathesoloniika 1:1",
			"2. Awathesoloniika 1:1",
			"2Thes 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sxb)", () => {
		expect(p.parse("1 Awatimtheeo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Awatimtheeo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Timo 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sxb)", () => {
		const samples = [
			"1 Awatimtheeo 1:1",
			"1. Awatimtheeo 1:1",
			"1Timo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sxb)", () => {
		expect(p.parse("2 Awatimotheeo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Awatimotheeo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Timo 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sxb)", () => {
		const samples = [
			"2 Awatimotheeo 1:1",
			"2. Awatimotheeo 1:1",
			"2Timo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sxb)", () => {
		expect(p.parse("Awatiito 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tiit 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sxb)", () => {
		const samples = [
			"Awatiito 1:1",
			"Tiit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sxb)", () => {
		expect(p.parse("Awafilemooni 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filem 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sxb)", () => {
		const samples = [
			"Awafilemooni 1:1",
			"Filem 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sxb)", () => {
		expect(p.parse("Awaibrania 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Awaib 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sxb)", () => {
		const samples = [
			"Awaibrania 1:1",
			"Awaib 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sxb)", () => {
		expect(p.parse("Awayakoobo 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yako 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sxb)", () => {
		const samples = [
			"Awayakoobo 1:1",
			"Yako 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sxb)", () => {
		expect(p.parse("1 Petro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Petro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pet 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sxb)", () => {
		const samples = [
			"1 Petro 1:1",
			"1. Petro 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sxb)", () => {
		expect(p.parse("2 Petro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Petro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pet 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sxb)", () => {
		const samples = [
			"2 Petro 1:1",
			"2. Petro 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sxb)", () => {
		expect(p.parse("Yuuda 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sxb)", () => {
		const samples = [
			"Yuuda 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (sxb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sxb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Yow - 3 Yowaana").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Yow – 3 Yowaana").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Yow — 3 Yowaana").osis()).toEqual("1John.1-3John.1");
	});
});
