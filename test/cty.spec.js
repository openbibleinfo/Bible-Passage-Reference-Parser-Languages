"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/cty.js";

describe("Localized book Rev (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (cty)", () => {
		expect(p.parse("தரிசன. 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("தரிசன 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (cty)", () => {
		const samples = [
			"தரிசன. 1:1",
			"தரிசன 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (cty)", () => {
		expect(p.parse("மத்தாயி 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (cty)", () => {
		const samples = [
			"மத்தாயி 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (cty)", () => {
		expect(p.parse("மாற்கு. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("மாற்கு 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (cty)", () => {
		const samples = [
			"மாற்கு. 1:1",
			"மாற்கு 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (cty)", () => {
		expect(p.parse("லூக்கா 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("லூக். 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (cty)", () => {
		const samples = [
			"லூக்கா 1:1",
			"லூக். 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (cty)", () => {
		expect(p.parse("1 யோவானு. 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 யோவானு 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. யோவானு. 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. யோவானு 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (cty)", () => {
		const samples = [
			"1 யோவானு. 1:1",
			"1 யோவானு 1:1",
			"1. யோவானு. 1:1",
			"1. யோவானு 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (cty)", () => {
		expect(p.parse("2 யோவானு. 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 யோவானு 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. யோவானு. 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. யோவானு 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (cty)", () => {
		const samples = [
			"2 யோவானு. 1:1",
			"2 யோவானு 1:1",
			"2. யோவானு. 1:1",
			"2. யோவானு 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (cty)", () => {
		expect(p.parse("3 யோவானு. 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 யோவானு 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. யோவானு. 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. யோவானு 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (cty)", () => {
		const samples = [
			"3 யோவானு. 1:1",
			"3 யோவானு 1:1",
			"3. யோவானு. 1:1",
			"3. யோவானு 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (cty)", () => {
		expect(p.parse("யோவானு. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("யோவானு 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (cty)", () => {
		const samples = [
			"யோவானு. 1:1",
			"யோவானு 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (cty)", () => {
		expect(p.parse("அப்போஸ்தலம்மாரு 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("அப். 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (cty)", () => {
		const samples = [
			"அப்போஸ்தலம்மாரு 1:1",
			"அப். 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (cty)", () => {
		expect(p.parse("ரோமாக்காரு 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("ரோமா. 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (cty)", () => {
		const samples = [
			"ரோமாக்காரு 1:1",
			"ரோமா. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (cty)", () => {
		expect(p.parse("1 கொரிந்தி 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 கொரி. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. கொரிந்தி 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. கொரி. 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (cty)", () => {
		const samples = [
			"1 கொரிந்தி 1:1",
			"1 கொரி. 1:1",
			"1. கொரிந்தி 1:1",
			"1. கொரி. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (cty)", () => {
		expect(p.parse("2 கொரிந்தி 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 கொரி. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. கொரிந்தி 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. கொரி. 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (cty)", () => {
		const samples = [
			"2 கொரிந்தி 1:1",
			"2 கொரி. 1:1",
			"2. கொரிந்தி 1:1",
			"2. கொரி. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (cty)", () => {
		expect(p.parse("கொலோசிக்காரு 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("கொலோசி. 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (cty)", () => {
		const samples = [
			"கொலோசிக்காரு 1:1",
			"கொலோசி. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (cty)", () => {
		expect(p.parse("கலாத்தி 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("கலா. 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (cty)", () => {
		const samples = [
			"கலாத்தி 1:1",
			"கலா. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (cty)", () => {
		expect(p.parse("எபேசியம்மாரு 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("எபேசி. 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (cty)", () => {
		const samples = [
			"எபேசியம்மாரு 1:1",
			"எபேசி. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (cty)", () => {
		expect(p.parse("பிலிப்பி 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("பிலி. 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (cty)", () => {
		const samples = [
			"பிலிப்பி 1:1",
			"பிலி. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (cty)", () => {
		expect(p.parse("1 தெசலோனி 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 தெச. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. தெசலோனி 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. தெச. 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (cty)", () => {
		const samples = [
			"1 தெசலோனி 1:1",
			"1 தெச. 1:1",
			"1. தெசலோனி 1:1",
			"1. தெச. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (cty)", () => {
		expect(p.parse("2 தெசலோனி 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 தெச. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. தெசலோனி 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. தெச. 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (cty)", () => {
		const samples = [
			"2 தெசலோனி 1:1",
			"2 தெச. 1:1",
			"2. தெசலோனி 1:1",
			"2. தெச. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (cty)", () => {
		expect(p.parse("1 திமோத்தி 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 திமோ. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. திமோத்தி 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. திமோ. 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (cty)", () => {
		const samples = [
			"1 திமோத்தி 1:1",
			"1 திமோ. 1:1",
			"1. திமோத்தி 1:1",
			"1. திமோ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (cty)", () => {
		expect(p.parse("2 திமோத்தி 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 திமோ. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. திமோத்தி 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. திமோ. 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (cty)", () => {
		const samples = [
			"2 திமோத்தி 1:1",
			"2 திமோ. 1:1",
			"2. திமோத்தி 1:1",
			"2. திமோ. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (cty)", () => {
		expect(p.parse("தீத்து. 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("தீத்து 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (cty)", () => {
		const samples = [
			"தீத்து. 1:1",
			"தீத்து 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (cty)", () => {
		expect(p.parse("பிலேமோனு 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("பிலே. 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (cty)", () => {
		const samples = [
			"பிலேமோனு 1:1",
			"பிலே. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (cty)", () => {
		expect(p.parse("எபிரெயம்மாரு 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("எபி. 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (cty)", () => {
		const samples = [
			"எபிரெயம்மாரு 1:1",
			"எபி. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (cty)", () => {
		expect(p.parse("யாக்கோபு 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("யாக். 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (cty)", () => {
		const samples = [
			"யாக்கோபு 1:1",
			"யாக். 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (cty)", () => {
		expect(p.parse("1 பேதுரு. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 பேதுரு 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. பேதுரு. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. பேதுரு 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (cty)", () => {
		const samples = [
			"1 பேதுரு. 1:1",
			"1 பேதுரு 1:1",
			"1. பேதுரு. 1:1",
			"1. பேதுரு 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (cty)", () => {
		expect(p.parse("2 பேதுரு. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 பேதுரு 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. பேதுரு. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. பேதுரு 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (cty)", () => {
		const samples = [
			"2 பேதுரு. 1:1",
			"2 பேதுரு 1:1",
			"2. பேதுரு. 1:1",
			"2. பேதுரு 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (cty)", () => {
		expect(p.parse("யூதா. 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("யூதா 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (cty)", () => {
		const samples = [
			"யூதா. 1:1",
			"யூதா 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (cty)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (cty)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 யோவானு. - 3 யோவானு.").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 யோவானு. – 3 யோவானு.").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 யோவானு. — 3 யோவானு.").osis()).toEqual("1John.1-3John.1");
	});
});
