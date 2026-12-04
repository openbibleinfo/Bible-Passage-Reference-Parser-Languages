"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ttc.js";

describe("Localized book Rev (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ttc)", () => {
		expect(p.parse("Te Tmankbꞌil 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Tmnk 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ttc)", () => {
		const samples = [
			"Te Tmankbꞌil 1:1",
			"Tmnk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ttc)", () => {
		expect(p.parse("Stzꞌibꞌen Matey 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ttc)", () => {
		const samples = [
			"Stzꞌibꞌen Matey 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ttc)", () => {
		expect(p.parse("Stzꞌibꞌen Mak 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mak 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ttc)", () => {
		const samples = [
			"Stzꞌibꞌen Mak 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ttc)", () => {
		expect(p.parse("Stzꞌibꞌen Luks 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luks 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ttc)", () => {
		const samples = [
			"Stzꞌibꞌen Luks 1:1",
			"Luks 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ttc)", () => {
		expect(p.parse("1Wnch 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Tbꞌay Uꞌj Stzꞌibꞌen Waꞌnch 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Tbꞌay. Uꞌj Stzꞌibꞌen Waꞌnch 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ttc)", () => {
		const samples = [
			"1Wnch 1:1",
			"Tbꞌay Uꞌj Stzꞌibꞌen Waꞌnch 1:1",
			"Tbꞌay. Uꞌj Stzꞌibꞌen Waꞌnch 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ttc)", () => {
		expect(p.parse("2Wnch 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Tkabꞌiꞌ Uꞌj Stzꞌibꞌen Waꞌnch 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Tkabꞌiꞌ. Uꞌj Stzꞌibꞌen Waꞌnch 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ttc)", () => {
		const samples = [
			"2Wnch 1:1",
			"Tkabꞌiꞌ Uꞌj Stzꞌibꞌen Waꞌnch 1:1",
			"Tkabꞌiꞌ. Uꞌj Stzꞌibꞌen Waꞌnch 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ttc)", () => {
		expect(p.parse("Toxiꞌ Uꞌj Stzꞌibꞌen Waꞌnch 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Wnch 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ttc)", () => {
		const samples = [
			"Toxiꞌ Uꞌj Stzꞌibꞌen Waꞌnch 1:1",
			"3Wnch 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ttc)", () => {
		expect(p.parse("Stzꞌibꞌen Waꞌnch 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Wnch 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (ttc)", () => {
		const samples = [
			"Stzꞌibꞌen Waꞌnch 1:1",
			"Wnch 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ttc)", () => {
		expect(p.parse("Kyaqꞌumbꞌen Kye Tkyꞌixel Jesus 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Kya 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ttc)", () => {
		const samples = [
			"Kyaqꞌumbꞌen Kye Tkyꞌixel Jesus 1:1",
			"Kya 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ttc)", () => {
		expect(p.parse("Kye Aj Rom 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ttc)", () => {
		const samples = [
			"Kye Aj Rom 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ttc)", () => {
		expect(p.parse("Tbꞌay Uꞌj Kye Aj Korint 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Tbꞌay. Uꞌj Kye Aj Korint 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Kor 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ttc)", () => {
		const samples = [
			"Tbꞌay Uꞌj Kye Aj Korint 1:1",
			"Tbꞌay. Uꞌj Kye Aj Korint 1:1",
			"1Kor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ttc)", () => {
		expect(p.parse("Tkabꞌiꞌ Uꞌj Kye Aj Korint 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Tkabꞌiꞌ. Uꞌj Kye Aj Korint 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Kor 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ttc)", () => {
		const samples = [
			"Tkabꞌiꞌ Uꞌj Kye Aj Korint 1:1",
			"Tkabꞌiꞌ. Uꞌj Kye Aj Korint 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ttc)", () => {
		expect(p.parse("Kye Aj Kolosas 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kol 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (ttc)", () => {
		const samples = [
			"Kye Aj Kolosas 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ttc)", () => {
		expect(p.parse("Kye Aj Galasy 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ttc)", () => {
		const samples = [
			"Kye Aj Galasy 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ttc)", () => {
		expect(p.parse("Kye Aj Efeso 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efe 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ttc)", () => {
		const samples = [
			"Kye Aj Efeso 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ttc)", () => {
		expect(p.parse("Kye Aj Filipos 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fil 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ttc)", () => {
		const samples = [
			"Kye Aj Filipos 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ttc)", () => {
		expect(p.parse("Tbꞌay Uꞌj Kye Aj Tesalonk 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Tbꞌay. Uꞌj Kye Aj Tesalonk 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tes 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ttc)", () => {
		const samples = [
			"Tbꞌay Uꞌj Kye Aj Tesalonk 1:1",
			"Tbꞌay. Uꞌj Kye Aj Tesalonk 1:1",
			"1Tes 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ttc)", () => {
		expect(p.parse("Tkabꞌiꞌ Uꞌj Kye Aj Tesalonk 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Tkabꞌiꞌ. Uꞌj Kye Aj Tesalonk 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tes 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ttc)", () => {
		const samples = [
			"Tkabꞌiꞌ Uꞌj Kye Aj Tesalonk 1:1",
			"Tkabꞌiꞌ. Uꞌj Kye Aj Tesalonk 1:1",
			"2Tes 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ttc)", () => {
		expect(p.parse("Tbꞌay Uꞌj Te Timotey 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Tbꞌay. Uꞌj Te Timotey 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Tim 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ttc)", () => {
		const samples = [
			"Tbꞌay Uꞌj Te Timotey 1:1",
			"Tbꞌay. Uꞌj Te Timotey 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ttc)", () => {
		expect(p.parse("Tkabꞌiꞌ Uꞌj Te Timotey 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Tkabꞌiꞌ. Uꞌj Te Timotey 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tim 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ttc)", () => {
		const samples = [
			"Tkabꞌiꞌ Uꞌj Te Timotey 1:1",
			"Tkabꞌiꞌ. Uꞌj Te Timotey 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ttc)", () => {
		expect(p.parse("Te Tit 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tit 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ttc)", () => {
		const samples = [
			"Te Tit 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ttc)", () => {
		expect(p.parse("Te Moꞌnch 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Mnch 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ttc)", () => {
		const samples = [
			"Te Moꞌnch 1:1",
			"Mnch 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ttc)", () => {
		expect(p.parse("Kye Ebrey 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebr 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ttc)", () => {
		const samples = [
			"Kye Ebrey 1:1",
			"Ebr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ttc)", () => {
		expect(p.parse("Stzꞌibꞌen Chaw 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Chaw 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ttc)", () => {
		const samples = [
			"Stzꞌibꞌen Chaw 1:1",
			"Chaw 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ttc)", () => {
		expect(p.parse("Tbꞌay Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Tbꞌay. Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Xhp 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ttc)", () => {
		const samples = [
			"Tbꞌay Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1",
			"Tbꞌay. Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1",
			"1Xhp 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ttc)", () => {
		expect(p.parse("Tkabꞌiꞌ Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Tkabꞌiꞌ. Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Xhp 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ttc)", () => {
		const samples = [
			"Tkabꞌiꞌ Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1",
			"Tkabꞌiꞌ. Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1",
			"2Xhp 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ttc)", () => {
		expect(p.parse("Stzꞌibꞌen Juds 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Juds 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ttc)", () => {
		const samples = [
			"Stzꞌibꞌen Juds 1:1",
			"Juds 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ttc)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Wnch - Toxiꞌ Uꞌj Stzꞌibꞌen Waꞌnch").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Wnch – Toxiꞌ Uꞌj Stzꞌibꞌen Waꞌnch").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Wnch — Toxiꞌ Uꞌj Stzꞌibꞌen Waꞌnch").osis()).toEqual("1John.1-3John.1");
	});
});
