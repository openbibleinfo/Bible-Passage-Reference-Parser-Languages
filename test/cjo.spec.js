"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/cjo.js";

describe("Localized book Rev (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (cjo)", () => {
		expect(p.parse("Roñaagayitakirini 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Roñ. 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (cjo)", () => {
		const samples = [
			"Roñaagayitakirini 1:1",
			"Roñ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (cjo)", () => {
		expect(p.parse("Mateeyo 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mt. 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (cjo)", () => {
		const samples = [
			"Mateeyo 1:1",
			"Mt. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (cjo)", () => {
		expect(p.parse("Marikoshi 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mr. 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (cjo)", () => {
		const samples = [
			"Marikoshi 1:1",
			"Mr. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (cjo)", () => {
		expect(p.parse("Rookashi 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Rk. 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (cjo)", () => {
		const samples = [
			"Rookashi 1:1",
			"Rk. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (cjo)", () => {
		expect(p.parse("1 Jowa 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 J. 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jowa 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. J. 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (cjo)", () => {
		const samples = [
			"1 Jowa 1:1",
			"1 J. 1:1",
			"1. Jowa 1:1",
			"1. J. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (cjo)", () => {
		expect(p.parse("2 Jowa 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 J. 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jowa 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. J. 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (cjo)", () => {
		const samples = [
			"2 Jowa 1:1",
			"2 J. 1:1",
			"2. Jowa 1:1",
			"2. J. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (cjo)", () => {
		expect(p.parse("3 Jowa 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 J. 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Jowa 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. J. 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (cjo)", () => {
		const samples = [
			"3 Jowa 1:1",
			"3 J. 1:1",
			"3. Jowa 1:1",
			"3. J. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (cjo)", () => {
		expect(p.parse("Jowa 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (cjo)", () => {
		const samples = [
			"Jowa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (cjo)", () => {
		expect(p.parse("Rantayitakirini 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Ran. 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (cjo)", () => {
		const samples = [
			"Rantayitakirini 1:1",
			"Ran. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (cjo)", () => {
		expect(p.parse("Oroomajatzi 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Or. 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (cjo)", () => {
		const samples = [
			"Oroomajatzi 1:1",
			"Or. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (cjo)", () => {
		expect(p.parse("1 Korintojatzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Ko. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korintojatzi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Ko. 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (cjo)", () => {
		const samples = [
			"1 Korintojatzi 1:1",
			"1 Ko. 1:1",
			"1. Korintojatzi 1:1",
			"1. Ko. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (cjo)", () => {
		expect(p.parse("2 Korintojatzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Ko. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korintojatzi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Ko. 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (cjo)", () => {
		const samples = [
			"2 Korintojatzi 1:1",
			"2 Ko. 1:1",
			"2. Korintojatzi 1:1",
			"2. Ko. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (cjo)", () => {
		expect(p.parse("Korojaashijatzi 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Koro. 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (cjo)", () => {
		const samples = [
			"Korojaashijatzi 1:1",
			"Koro. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (cjo)", () => {
		expect(p.parse("Karaashiyajatzi 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Kar. 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (cjo)", () => {
		const samples = [
			"Karaashiyajatzi 1:1",
			"Kar. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (cjo)", () => {
		expect(p.parse("Ejeesojatzi 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eje. 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (cjo)", () => {
		const samples = [
			"Ejeesojatzi 1:1",
			"Eje. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (cjo)", () => {
		expect(p.parse("Jiriposhijatzi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Jir. 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (cjo)", () => {
		const samples = [
			"Jiriposhijatzi 1:1",
			"Jir. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (cjo)", () => {
		expect(p.parse("1 Tejawoonikajatzi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tej. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tejawoonikajatzi 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tej. 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (cjo)", () => {
		const samples = [
			"1 Tejawoonikajatzi 1:1",
			"1 Tej. 1:1",
			"1. Tejawoonikajatzi 1:1",
			"1. Tej. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (cjo)", () => {
		expect(p.parse("2 Tejawoonikajatzi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tej. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tejawoonikajatzi 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tej. 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (cjo)", () => {
		const samples = [
			"2 Tejawoonikajatzi 1:1",
			"2 Tej. 1:1",
			"2. Tejawoonikajatzi 1:1",
			"2. Tej. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (cjo)", () => {
		expect(p.parse("1 Temoteeyo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tm. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Temoteeyo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tm. 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (cjo)", () => {
		const samples = [
			"1 Temoteeyo 1:1",
			"1 Tm. 1:1",
			"1. Temoteeyo 1:1",
			"1. Tm. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (cjo)", () => {
		expect(p.parse("2 Temoteeyo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tm. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Temoteeyo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tm. 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (cjo)", () => {
		const samples = [
			"2 Temoteeyo 1:1",
			"2 Tm. 1:1",
			"2. Temoteeyo 1:1",
			"2. Tm. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (cjo)", () => {
		expect(p.parse("Teeto 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Te. 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (cjo)", () => {
		const samples = [
			"Teeto 1:1",
			"Te. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (cjo)", () => {
		expect(p.parse("Jirimooni 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Jrm. 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (cjo)", () => {
		const samples = [
			"Jirimooni 1:1",
			"Jrm. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (cjo)", () => {
		expect(p.parse("Ijoriiyotzinkarite 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ijor. 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (cjo)", () => {
		const samples = [
			"Ijoriiyotzinkarite 1:1",
			"Ijor. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (cjo)", () => {
		expect(p.parse("Jantyaako 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jnty. 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (cjo)", () => {
		const samples = [
			"Jantyaako 1:1",
			"Jnty. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (cjo)", () => {
		expect(p.parse("1 Peetero 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 P. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Peetero 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. P. 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (cjo)", () => {
		const samples = [
			"1 Peetero 1:1",
			"1 P. 1:1",
			"1. Peetero 1:1",
			"1. P. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (cjo)", () => {
		expect(p.parse("2 Peetero 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 P. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Peetero 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. P. 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (cjo)", () => {
		const samples = [
			"2 Peetero 1:1",
			"2 P. 1:1",
			"2. Peetero 1:1",
			"2. P. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (cjo)", () => {
		expect(p.parse("Joorashi 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jor. 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (cjo)", () => {
		const samples = [
			"Joorashi 1:1",
			"Jor. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (cjo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (cjo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 Jowa - 3 Jowa").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 Jowa – 3 Jowa").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 Jowa — 3 Jowa").osis()).toEqual("1John.1-3John.1");
	});
});
