"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lif.js";

describe("Localized book Gen (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lif)", () => {
		expect(p.parse("तोलिङ्‌सोमु 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("ᤋᤥᤗᤡᤱᤛᤥᤔᤢ 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("तोलिङ् 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("ᤋᤥᤗᤡᤱ 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lif)", () => {
		const samples = [
			"तोलिङ्‌सोमु 1:1",
			"ᤋᤥᤗᤡᤱᤛᤥᤔᤢ 1:1",
			"तोलिङ् 1:1",
			"ᤋᤥᤗᤡᤱ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lif)", () => {
		expect(p.parse("लाम्‍दिक् 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("ᤗᤠᤶᤍᤡᤰ 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("ला 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("ᤗᤠ 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lif)", () => {
		const samples = [
			"लाम्‍दिक् 1:1",
			"ᤗᤠᤶᤍᤡᤰ 1:1",
			"ला 1:1",
			"ᤗᤠ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (lif)", () => {
		expect(p.parse("ले़बि 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("ᤗᤧᤒᤡ 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (lif)", () => {
		const samples = [
			"ले़बि 1:1",
			"ᤗᤧᤒᤡ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (lif)", () => {
		expect(p.parse("खानिःत् 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("ᤂᤠᤏᤡ᤺ᤳ 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (lif)", () => {
		const samples = [
			"खानिःत् 1:1",
			"ᤂᤠᤏᤡ᤺ᤳ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (lif)", () => {
		expect(p.parse("मे़रिङ् साप्‍पन् 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("ᤔᤧᤖᤡᤱ ᤛᤠᤵᤐᤴ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("मे़ सा 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("ᤔᤧ ᤛᤠ 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (lif)", () => {
		const samples = [
			"मे़रिङ् साप्‍पन् 1:1",
			"ᤔᤧᤖᤡᤱ ᤛᤠᤵᤐᤴ 1:1",
			"मे़ सा 1:1",
			"ᤔᤧ ᤛᤠ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lif)", () => {
		expect(p.parse("सुफो 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("ᤛᤢᤑᤥ 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lif)", () => {
		const samples = [
			"सुफो 1:1",
			"ᤛᤢᤑᤥ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lif)", () => {
		expect(p.parse("साम्‌योथिम् इङ् 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("ᤛᤠᤶᤕᤥᤌᤡᤶ ᤀᤡᤱ 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("साम्‌यो इङ् 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("ᤛᤠᤶᤕᤥ ᤀᤡᤱ 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lif)", () => {
		const samples = [
			"साम्‌योथिम् इङ् 1:1",
			"ᤛᤠᤶᤕᤥᤌᤡᤶ ᤀᤡᤱ 1:1",
			"साम्‌यो इङ् 1:1",
			"ᤛᤠᤶᤕᤥ ᤀᤡᤱ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (lif)", () => {
		expect(p.parse("यहोसु 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("ᤕᤜᤥᤛᤢ 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("यहो 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("ᤕᤜᤥ 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (lif)", () => {
		const samples = [
			"यहोसु 1:1",
			"ᤕᤜᤥᤛᤢ 1:1",
			"यहो 1:1",
			"ᤕᤜᤥ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (lif)", () => {
		expect(p.parse("खासे़न्‍लोःम्‍बा 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("ᤂᤠᤛᤧᤴᤗᤥ᤺ᤶᤒᤠ 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("खालो 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("ᤂᤠᤗᤥ 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (lif)", () => {
		const samples = [
			"खासे़न्‍लोःम्‍बा 1:1",
			"ᤂᤠᤛᤧᤴᤗᤥ᤺ᤶᤒᤠ 1:1",
			"खालो 1:1",
			"ᤂᤠᤗᤥ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lif)", () => {
		expect(p.parse("रुथ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("ᤖᤢᤌ 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lif)", () => {
		const samples = [
			"रुथ 1:1",
			"ᤖᤢᤌ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (lif)", () => {
		expect(p.parse("यसैया 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("ᤕᤛᤤᤕᤠ 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("यसै 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("ᤕᤛᤤ 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (lif)", () => {
		const samples = [
			"यसैया 1:1",
			"ᤕᤛᤤᤕᤠ 1:1",
			"यसै 1:1",
			"ᤕᤛᤤ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (lif)", () => {
		expect(p.parse("१ सामुए़ल 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("१ ᤛᤠᤔᤢᤀᤧᤗ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("१ सामु 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("१ ᤛᤠᤔᤢ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("१. सामुए़ल 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("१. ᤛᤠᤔᤢᤀᤧᤗ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("१. सामु 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("१. ᤛᤠᤔᤢ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("᥇ सामुए़ल 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("᥇ ᤛᤠᤔᤢᤀᤧᤗ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("᥇ सामु 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("᥇ ᤛᤠᤔᤢ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("᥇. सामुए़ल 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("᥇. ᤛᤠᤔᤢᤀᤧᤗ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("᥇. सामु 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("᥇. ᤛᤠᤔᤢ 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (lif)", () => {
		const samples = [
			"१ सामुए़ल 1:1",
			"१ ᤛᤠᤔᤢᤀᤧᤗ 1:1",
			"१ सामु 1:1",
			"१ ᤛᤠᤔᤢ 1:1",
			"१. सामुए़ल 1:1",
			"१. ᤛᤠᤔᤢᤀᤧᤗ 1:1",
			"१. सामु 1:1",
			"१. ᤛᤠᤔᤢ 1:1",
			"᥇ सामुए़ल 1:1",
			"᥇ ᤛᤠᤔᤢᤀᤧᤗ 1:1",
			"᥇ सामु 1:1",
			"᥇ ᤛᤠᤔᤢ 1:1",
			"᥇. सामुए़ल 1:1",
			"᥇. ᤛᤠᤔᤢᤀᤧᤗ 1:1",
			"᥇. सामु 1:1",
			"᥇. ᤛᤠᤔᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (lif)", () => {
		expect(p.parse("२ सामुए़ल 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("२ ᤛᤠᤔᤢᤀᤧᤗ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("२ सामु 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("२ ᤛᤠᤔᤢ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("२. सामुए़ल 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("२. ᤛᤠᤔᤢᤀᤧᤗ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("२. सामु 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("२. ᤛᤠᤔᤢ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("᥈ सामुए़ल 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("᥈ ᤛᤠᤔᤢᤀᤧᤗ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("᥈ सामु 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("᥈ ᤛᤠᤔᤢ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("᥈. सामुए़ल 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("᥈. ᤛᤠᤔᤢᤀᤧᤗ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("᥈. सामु 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("᥈. ᤛᤠᤔᤢ 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (lif)", () => {
		const samples = [
			"२ सामुए़ल 1:1",
			"२ ᤛᤠᤔᤢᤀᤧᤗ 1:1",
			"२ सामु 1:1",
			"२ ᤛᤠᤔᤢ 1:1",
			"२. सामुए़ल 1:1",
			"२. ᤛᤠᤔᤢᤀᤧᤗ 1:1",
			"२. सामु 1:1",
			"२. ᤛᤠᤔᤢ 1:1",
			"᥈ सामुए़ल 1:1",
			"᥈ ᤛᤠᤔᤢᤀᤧᤗ 1:1",
			"᥈ सामु 1:1",
			"᥈ ᤛᤠᤔᤢ 1:1",
			"᥈. सामुए़ल 1:1",
			"᥈. ᤛᤠᤔᤢᤀᤧᤗ 1:1",
			"᥈. सामु 1:1",
			"᥈. ᤛᤠᤔᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (lif)", () => {
		expect(p.parse("१ हाङ् 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("१ ᤜᤠᤱ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("१. हाङ् 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("१. ᤜᤠᤱ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("᥇ हाङ् 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("᥇ ᤜᤠᤱ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("᥇. हाङ् 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("᥇. ᤜᤠᤱ 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (lif)", () => {
		const samples = [
			"१ हाङ् 1:1",
			"१ ᤜᤠᤱ 1:1",
			"१. हाङ् 1:1",
			"१. ᤜᤠᤱ 1:1",
			"᥇ हाङ् 1:1",
			"᥇ ᤜᤠᤱ 1:1",
			"᥇. हाङ् 1:1",
			"᥇. ᤜᤠᤱ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (lif)", () => {
		expect(p.parse("२ हाङ् 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("२ ᤜᤠᤱ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("२. हाङ् 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("२. ᤜᤠᤱ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("᥈ हाङ् 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("᥈ ᤜᤠᤱ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("᥈. हाङ् 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("᥈. ᤜᤠᤱ 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (lif)", () => {
		const samples = [
			"२ हाङ् 1:1",
			"२ ᤜᤠᤱ 1:1",
			"२. हाङ् 1:1",
			"२. ᤜᤠᤱ 1:1",
			"᥈ हाङ् 1:1",
			"᥈ ᤜᤠᤱ 1:1",
			"᥈. हाङ् 1:1",
			"᥈. ᤜᤠᤱ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (lif)", () => {
		expect(p.parse("१ साप्‍मुःन्‍धुम् 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("१ ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("१ साप्‍मु 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("१ ᤛᤠᤵᤔᤢ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("१. साप्‍मुःन्‍धुम् 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("१. ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("१. साप्‍मु 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("१. ᤛᤠᤵᤔᤢ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("᥇ साप्‍मुःन्‍धुम् 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("᥇ ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("᥇ साप्‍मु 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("᥇ ᤛᤠᤵᤔᤢ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("᥇. साप्‍मुःन्‍धुम् 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("᥇. ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("᥇. साप्‍मु 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("᥇. ᤛᤠᤵᤔᤢ 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (lif)", () => {
		const samples = [
			"१ साप्‍मुःन्‍धुम् 1:1",
			"१ ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1",
			"१ साप्‍मु 1:1",
			"१ ᤛᤠᤵᤔᤢ 1:1",
			"१. साप्‍मुःन्‍धुम् 1:1",
			"१. ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1",
			"१. साप्‍मु 1:1",
			"१. ᤛᤠᤵᤔᤢ 1:1",
			"᥇ साप्‍मुःन्‍धुम् 1:1",
			"᥇ ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1",
			"᥇ साप्‍मु 1:1",
			"᥇ ᤛᤠᤵᤔᤢ 1:1",
			"᥇. साप्‍मुःन्‍धुम् 1:1",
			"᥇. ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1",
			"᥇. साप्‍मु 1:1",
			"᥇. ᤛᤠᤵᤔᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (lif)", () => {
		expect(p.parse("२ साप्‍मुःन्‍धुम् 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("२ ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("२ साप्‍मु 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("२ ᤛᤠᤵᤔᤢ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("२. साप्‍मुःन्‍धुम् 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("२. ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("२. साप्‍मु 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("२. ᤛᤠᤵᤔᤢ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("᥈ साप्‍मुःन्‍धुम् 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("᥈ ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("᥈ साप्‍मु 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("᥈ ᤛᤠᤵᤔᤢ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("᥈. साप्‍मुःन्‍धुम् 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("᥈. ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("᥈. साप्‍मु 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("᥈. ᤛᤠᤵᤔᤢ 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (lif)", () => {
		const samples = [
			"२ साप्‍मुःन्‍धुम् 1:1",
			"२ ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1",
			"२ साप्‍मु 1:1",
			"२ ᤛᤠᤵᤔᤢ 1:1",
			"२. साप्‍मुःन्‍धुम् 1:1",
			"२. ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1",
			"२. साप्‍मु 1:1",
			"२. ᤛᤠᤵᤔᤢ 1:1",
			"᥈ साप्‍मुःन्‍धुम् 1:1",
			"᥈ ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1",
			"᥈ साप्‍मु 1:1",
			"᥈ ᤛᤠᤵᤔᤢ 1:1",
			"᥈. साप्‍मुःन्‍धुम् 1:1",
			"᥈. ᤛᤠᤵᤔᤢ᤺ᤴᤎᤢᤶ 1:1",
			"᥈. साप्‍मु 1:1",
			"᥈. ᤛᤠᤵᤔᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (lif)", () => {
		expect(p.parse("ए़ज्रा 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("ᤀᤧᤈᤪᤠ 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (lif)", () => {
		const samples = [
			"ए़ज्रा 1:1",
			"ᤀᤧᤈᤪᤠ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (lif)", () => {
		expect(p.parse("नहेम्‍याह 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("ᤏᤜᤣᤔᤩᤠᤜ 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("नहे 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("ᤏᤜᤣ 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (lif)", () => {
		const samples = [
			"नहेम्‍याह 1:1",
			"ᤏᤜᤣᤔᤩᤠᤜ 1:1",
			"नहे 1:1",
			"ᤏᤜᤣ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (lif)", () => {
		expect(p.parse("ए़स्‍तर 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("ᤀᤧᤛ᤻ᤋᤖ 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (lif)", () => {
		const samples = [
			"ए़स्‍तर 1:1",
			"ᤀᤧᤛ᤻ᤋᤖ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (lif)", () => {
		expect(p.parse("अयुब 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ᤀᤕᤢᤒ 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (lif)", () => {
		const samples = [
			"अयुब 1:1",
			"ᤀᤕᤢᤒ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (lif)", () => {
		expect(p.parse("निङ्‌वाॽफु साम्‍लोसुम् 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("ᤏᤡᤱᤘᤠ᤹ᤑᤢ ᤛᤠᤶᤗᤥᤛᤢᤶ 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("निङ् सुम् 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("ᤏᤡᤱ ᤛᤢᤶ 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (lif)", () => {
		const samples = [
			"निङ्‌वाॽफु साम्‍लोसुम् 1:1",
			"ᤏᤡᤱᤘᤠ᤹ᤑᤢ ᤛᤠᤶᤗᤥᤛᤢᤶ 1:1",
			"निङ् सुम् 1:1",
			"ᤏᤡᤱ ᤛᤢᤶ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (lif)", () => {
		expect(p.parse("खाहुन् 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("ᤂᤠᤜᤢᤴ 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (lif)", () => {
		const samples = [
			"खाहुन् 1:1",
			"ᤂᤠᤜᤢᤴ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (lif)", () => {
		expect(p.parse("खाहुन्‍साबा 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("ᤂᤠᤜᤢᤴᤛᤠᤒᤠ 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("खा साबा 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("ᤂᤠ ᤛᤠᤒᤠ 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (lif)", () => {
		const samples = [
			"खाहुन्‍साबा 1:1",
			"ᤂᤠᤜᤢᤴᤛᤠᤒᤠ 1:1",
			"खा साबा 1:1",
			"ᤂᤠ ᤛᤠᤒᤠ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (lif)", () => {
		expect(p.parse("सोलोमनरे़ कुसाम्‍लो 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("ᤛᤥᤗᤥᤔᤏᤖᤧ ᤁᤢᤛᤠᤶᤗᤥ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("सोलो साम्‍लो 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("ᤛᤥᤗᤥ ᤛᤠᤶᤗᤥ 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (lif)", () => {
		const samples = [
			"सोलोमनरे़ कुसाम्‍लो 1:1",
			"ᤛᤥᤗᤥᤔᤏᤖᤧ ᤁᤢᤛᤠᤶᤗᤥ 1:1",
			"सोलो साम्‍लो 1:1",
			"ᤛᤥᤗᤥ ᤛᤠᤶᤗᤥ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (lif)", () => {
		expect(p.parse("यर्मिया 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ᤕᤷᤔᤡᤕᤠ 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("यर्मि 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ᤕᤷᤔᤡ 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (lif)", () => {
		const samples = [
			"यर्मिया 1:1",
			"ᤕᤷᤔᤡᤕᤠ 1:1",
			"यर्मि 1:1",
			"ᤕᤷᤔᤡ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (lif)", () => {
		expect(p.parse("ᤀᤡᤈᤁᤡᤀᤣᤗ 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("इजकिएल 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("ᤀᤡᤈ 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("इज 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (lif)", () => {
		const samples = [
			"ᤀᤡᤈᤁᤡᤀᤣᤗ 1:1",
			"इजकिएल 1:1",
			"ᤀᤡᤈ 1:1",
			"इज 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (lif)", () => {
		expect(p.parse("दानिए़ल 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("ᤍᤠᤏᤡᤀᤧᤗ 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("दानि 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("ᤍᤠᤏᤡ 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (lif)", () => {
		const samples = [
			"दानिए़ल 1:1",
			"ᤍᤠᤏᤡᤀᤧᤗ 1:1",
			"दानि 1:1",
			"ᤍᤠᤏᤡ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (lif)", () => {
		expect(p.parse("होसे 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("ᤜᤥᤛᤣ 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (lif)", () => {
		const samples = [
			"होसे 1:1",
			"ᤜᤥᤛᤣ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (lif)", () => {
		expect(p.parse("ᤕᤥᤀᤣᤗ 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("योएल 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("ᤕᤥᤀᤣ 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("योए 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (lif)", () => {
		const samples = [
			"ᤕᤥᤀᤣᤗ 1:1",
			"योएल 1:1",
			"ᤕᤥᤀᤣ 1:1",
			"योए 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (lif)", () => {
		expect(p.parse("ᤀᤠᤔᤥᤛ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("आमोस 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("ᤀᤠᤔᤥ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("आमो 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (lif)", () => {
		const samples = [
			"ᤀᤠᤔᤥᤛ 1:1",
			"आमोस 1:1",
			"ᤀᤠᤔᤥ 1:1",
			"आमो 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (lif)", () => {
		expect(p.parse("ᤀᤥᤒᤍᤡᤕᤠ 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("ओबदिया 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("ᤀᤥᤒ 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("ओब 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (lif)", () => {
		const samples = [
			"ᤀᤥᤒᤍᤡᤕᤠ 1:1",
			"ओबदिया 1:1",
			"ᤀᤥᤒ 1:1",
			"ओब 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (lif)", () => {
		expect(p.parse("योना 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("ᤕᤥᤏᤠ 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (lif)", () => {
		const samples = [
			"योना 1:1",
			"ᤕᤥᤏᤠ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (lif)", () => {
		expect(p.parse("मिका 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("ᤔᤡᤁᤠ 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (lif)", () => {
		const samples = [
			"मिका 1:1",
			"ᤔᤡᤁᤠ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (lif)", () => {
		expect(p.parse("नहुम 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ᤏᤜᤢᤔ 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (lif)", () => {
		const samples = [
			"नहुम 1:1",
			"ᤏᤜᤢᤔ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (lif)", () => {
		expect(p.parse("हबकुक 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("ᤜᤒᤁᤢᤁ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("हब 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("ᤜᤒ 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (lif)", () => {
		const samples = [
			"हबकुक 1:1",
			"ᤜᤒᤁᤢᤁ 1:1",
			"हब 1:1",
			"ᤜᤒ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (lif)", () => {
		expect(p.parse("सपन्‍याह 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ᤛᤐᤏᤩᤠᤜ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("सप 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ᤛᤐ 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (lif)", () => {
		const samples = [
			"सपन्‍याह 1:1",
			"ᤛᤐᤏᤩᤠᤜ 1:1",
			"सप 1:1",
			"ᤛᤐ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (lif)", () => {
		expect(p.parse("हाग्‍गै 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("ᤜᤠᤃ᤻ᤃᤤ 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (lif)", () => {
		const samples = [
			"हाग्‍गै 1:1",
			"ᤜᤠᤃ᤻ᤃᤤ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (lif)", () => {
		expect(p.parse("जकरिया 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("ᤈᤁᤖᤡᤕᤠ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("जक 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("ᤈᤁ 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (lif)", () => {
		const samples = [
			"जकरिया 1:1",
			"ᤈᤁᤖᤡᤕᤠ 1:1",
			"जक 1:1",
			"ᤈᤁ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (lif)", () => {
		expect(p.parse("मलाकि 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("ᤔᤗᤠᤁᤡ 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("मला 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("ᤔᤗᤠ 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (lif)", () => {
		const samples = [
			"मलाकि 1:1",
			"ᤔᤗᤠᤁᤡ 1:1",
			"मला 1:1",
			"ᤔᤗᤠ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lif)", () => {
		expect(p.parse("मत्ति 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("ᤔᤳᤋᤡ 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lif)", () => {
		const samples = [
			"मत्ति 1:1",
			"ᤔᤳᤋᤡ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lif)", () => {
		expect(p.parse("मर्कुस 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("मर्कु 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("ᤔᤷᤁᤢᤛ 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("ᤔᤷᤁᤢ 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lif)", () => {
		const samples = [
			"मर्कुस 1:1",
			"मर्कु 1:1",
			"ᤔᤷᤁᤢᤛ 1:1",
			"ᤔᤷᤁᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lif)", () => {
		expect(p.parse("लुका 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("ᤗᤢᤁᤠ 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lif)", () => {
		const samples = [
			"लुका 1:1",
			"ᤗᤢᤁᤠ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lif)", () => {
		expect(p.parse("३ युहुन्‍ना 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("᥉ ᤕᤢᤜᤢᤴᤏᤠ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("३ युहु 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("᥉ ᤕᤢᤜᤢ 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lif)", () => {
		const samples = [
			"३ युहुन्‍ना 1:1",
			"᥉ ᤕᤢᤜᤢᤴᤏᤠ 1:1",
			"३ युहु 1:1",
			"᥉ ᤕᤢᤜᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lif)", () => {
		expect(p.parse("१ युहुन्‍ना 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("१ ᤕᤢᤜᤢᤴᤏᤠ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("१ युहु 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("१ ᤕᤢᤜᤢ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("१. युहुन्‍ना 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("१. ᤕᤢᤜᤢᤴᤏᤠ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("१. युहु 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("१. ᤕᤢᤜᤢ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("᥇ युहुन्‍ना 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("᥇ ᤕᤢᤜᤢᤴᤏᤠ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("᥇ युहु 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("᥇ ᤕᤢᤜᤢ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("᥇. युहुन्‍ना 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("᥇. ᤕᤢᤜᤢᤴᤏᤠ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("᥇. युहु 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("᥇. ᤕᤢᤜᤢ 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lif)", () => {
		const samples = [
			"१ युहुन्‍ना 1:1",
			"१ ᤕᤢᤜᤢᤴᤏᤠ 1:1",
			"१ युहु 1:1",
			"१ ᤕᤢᤜᤢ 1:1",
			"१. युहुन्‍ना 1:1",
			"१. ᤕᤢᤜᤢᤴᤏᤠ 1:1",
			"१. युहु 1:1",
			"१. ᤕᤢᤜᤢ 1:1",
			"᥇ युहुन्‍ना 1:1",
			"᥇ ᤕᤢᤜᤢᤴᤏᤠ 1:1",
			"᥇ युहु 1:1",
			"᥇ ᤕᤢᤜᤢ 1:1",
			"᥇. युहुन्‍ना 1:1",
			"᥇. ᤕᤢᤜᤢᤴᤏᤠ 1:1",
			"᥇. युहु 1:1",
			"᥇. ᤕᤢᤜᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lif)", () => {
		expect(p.parse("२ युहुन्‍ना 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("२ ᤕᤢᤜᤢᤴᤏᤠ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("२ युहु 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("२ ᤕᤢᤜᤢ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("२. युहुन्‍ना 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("२. ᤕᤢᤜᤢᤴᤏᤠ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("२. युहु 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("२. ᤕᤢᤜᤢ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("᥈ युहुन्‍ना 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("᥈ ᤕᤢᤜᤢᤴᤏᤠ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("᥈ युहु 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("᥈ ᤕᤢᤜᤢ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("᥈. युहुन्‍ना 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("᥈. ᤕᤢᤜᤢᤴᤏᤠ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("᥈. युहु 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("᥈. ᤕᤢᤜᤢ 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lif)", () => {
		const samples = [
			"२ युहुन्‍ना 1:1",
			"२ ᤕᤢᤜᤢᤴᤏᤠ 1:1",
			"२ युहु 1:1",
			"२ ᤕᤢᤜᤢ 1:1",
			"२. युहुन्‍ना 1:1",
			"२. ᤕᤢᤜᤢᤴᤏᤠ 1:1",
			"२. युहु 1:1",
			"२. ᤕᤢᤜᤢ 1:1",
			"᥈ युहुन्‍ना 1:1",
			"᥈ ᤕᤢᤜᤢᤴᤏᤠ 1:1",
			"᥈ युहु 1:1",
			"᥈ ᤕᤢᤜᤢ 1:1",
			"᥈. युहुन्‍ना 1:1",
			"᥈. ᤕᤢᤜᤢᤴᤏᤠ 1:1",
			"᥈. युहु 1:1",
			"᥈. ᤕᤢᤜᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lif)", () => {
		expect(p.parse("युहुन्‍ना 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("ᤕᤢᤜᤢᤴᤏᤠ 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("युहु 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("ᤕᤢᤜᤢ 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (lif)", () => {
		const samples = [
			"युहुन्‍ना 1:1",
			"ᤕᤢᤜᤢᤴᤏᤠ 1:1",
			"युहु 1:1",
			"ᤕᤢᤜᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lif)", () => {
		expect(p.parse("सेःक्‌युक्‍मिबाहाॽ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("ᤛᤣ᤺ᤰᤕᤢᤰᤔᤡᤒᤠᤜᤠ᤹ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("सेःक्‌युक् 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("ᤛᤣ᤺ᤰᤕᤢᤰ 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lif)", () => {
		const samples = [
			"सेःक्‌युक्‍मिबाहाॽ 1:1",
			"ᤛᤣ᤺ᤰᤕᤢᤰᤔᤡᤒᤠᤜᤠ᤹ 1:1",
			"सेःक्‌युक् 1:1",
			"ᤛᤣ᤺ᤰᤕᤢᤰ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lif)", () => {
		expect(p.parse("रोमि 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("ᤖᤥᤔᤡ 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lif)", () => {
		const samples = [
			"रोमि 1:1",
			"ᤖᤥᤔᤡ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lif)", () => {
		expect(p.parse("१ कोरन्‍थि 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("१ ᤁᤥᤖᤴᤌᤡ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("१ कोर 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("१ ᤁᤥᤖ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("१. कोरन्‍थि 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("१. ᤁᤥᤖᤴᤌᤡ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("१. कोर 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("१. ᤁᤥᤖ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("᥇ कोरन्‍थि 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("᥇ ᤁᤥᤖᤴᤌᤡ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("᥇ कोर 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("᥇ ᤁᤥᤖ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("᥇. कोरन्‍थि 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("᥇. ᤁᤥᤖᤴᤌᤡ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("᥇. कोर 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("᥇. ᤁᤥᤖ 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lif)", () => {
		const samples = [
			"१ कोरन्‍थि 1:1",
			"१ ᤁᤥᤖᤴᤌᤡ 1:1",
			"१ कोर 1:1",
			"१ ᤁᤥᤖ 1:1",
			"१. कोरन्‍थि 1:1",
			"१. ᤁᤥᤖᤴᤌᤡ 1:1",
			"१. कोर 1:1",
			"१. ᤁᤥᤖ 1:1",
			"᥇ कोरन्‍थि 1:1",
			"᥇ ᤁᤥᤖᤴᤌᤡ 1:1",
			"᥇ कोर 1:1",
			"᥇ ᤁᤥᤖ 1:1",
			"᥇. कोरन्‍थि 1:1",
			"᥇. ᤁᤥᤖᤴᤌᤡ 1:1",
			"᥇. कोर 1:1",
			"᥇. ᤁᤥᤖ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lif)", () => {
		expect(p.parse("२ कोरन्‍थि 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("२ ᤁᤥᤖᤴᤌᤡ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("२ कोर 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("२ ᤁᤥᤖ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("२. कोरन्‍थि 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("२. ᤁᤥᤖᤴᤌᤡ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("२. कोर 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("२. ᤁᤥᤖ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("᥈ कोरन्‍थि 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("᥈ ᤁᤥᤖᤴᤌᤡ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("᥈ कोर 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("᥈ ᤁᤥᤖ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("᥈. कोरन्‍थि 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("᥈. ᤁᤥᤖᤴᤌᤡ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("᥈. कोर 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("᥈. ᤁᤥᤖ 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lif)", () => {
		const samples = [
			"२ कोरन्‍थि 1:1",
			"२ ᤁᤥᤖᤴᤌᤡ 1:1",
			"२ कोर 1:1",
			"२ ᤁᤥᤖ 1:1",
			"२. कोरन्‍थि 1:1",
			"२. ᤁᤥᤖᤴᤌᤡ 1:1",
			"२. कोर 1:1",
			"२. ᤁᤥᤖ 1:1",
			"᥈ कोरन्‍थि 1:1",
			"᥈ ᤁᤥᤖᤴᤌᤡ 1:1",
			"᥈ कोर 1:1",
			"᥈ ᤁᤥᤖ 1:1",
			"᥈. कोरन्‍थि 1:1",
			"᥈. ᤁᤥᤖᤴᤌᤡ 1:1",
			"᥈. कोर 1:1",
			"᥈. ᤁᤥᤖ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lif)", () => {
		expect(p.parse("कलस्‍सि 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("ᤁᤗᤛ᤻ᤛᤡ 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("कलस्‌ 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("ᤁᤗᤛ᤻ 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (lif)", () => {
		const samples = [
			"कलस्‍सि 1:1",
			"ᤁᤗᤛ᤻ᤛᤡ 1:1",
			"कलस्‌ 1:1",
			"ᤁᤗᤛ᤻ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lif)", () => {
		expect(p.parse("गलाति 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("ᤃᤗᤠᤋᤡ 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("गला 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("ᤃᤗᤠ 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lif)", () => {
		const samples = [
			"गलाति 1:1",
			"ᤃᤗᤠᤋᤡ 1:1",
			"गला 1:1",
			"ᤃᤗᤠ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lif)", () => {
		expect(p.parse("ᤀᤣᤑᤡᤛᤡ 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("एफिसि 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("ᤀᤣᤑᤡ 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("एफि 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lif)", () => {
		const samples = [
			"ᤀᤣᤑᤡᤛᤡ 1:1",
			"एफिसि 1:1",
			"ᤀᤣᤑᤡ 1:1",
			"एफि 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lif)", () => {
		expect(p.parse("फिलिप्‍पि 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("ᤑᤡᤗᤡᤵᤐᤡ 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("फिलिप 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("ᤑᤡᤗᤡᤐ 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lif)", () => {
		const samples = [
			"फिलिप्‍पि 1:1",
			"ᤑᤡᤗᤡᤵᤐᤡ 1:1",
			"फिलिप 1:1",
			"ᤑᤡᤗᤡᤐ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lif)", () => {
		expect(p.parse("१ थिस्‍सलोनिकि 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("१ ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("१ थिस्‍स 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("१ ᤌᤡᤛ᤻ᤛ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("१. थिस्‍सलोनिकि 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("१. ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("१. थिस्‍स 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("१. ᤌᤡᤛ᤻ᤛ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("᥇ थिस्‍सलोनिकि 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("᥇ ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("᥇ थिस्‍स 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("᥇ ᤌᤡᤛ᤻ᤛ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("᥇. थिस्‍सलोनिकि 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("᥇. ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("᥇. थिस्‍स 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("᥇. ᤌᤡᤛ᤻ᤛ 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lif)", () => {
		const samples = [
			"१ थिस्‍सलोनिकि 1:1",
			"१ ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1",
			"१ थिस्‍स 1:1",
			"१ ᤌᤡᤛ᤻ᤛ 1:1",
			"१. थिस्‍सलोनिकि 1:1",
			"१. ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1",
			"१. थिस्‍स 1:1",
			"१. ᤌᤡᤛ᤻ᤛ 1:1",
			"᥇ थिस्‍सलोनिकि 1:1",
			"᥇ ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1",
			"᥇ थिस्‍स 1:1",
			"᥇ ᤌᤡᤛ᤻ᤛ 1:1",
			"᥇. थिस्‍सलोनिकि 1:1",
			"᥇. ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1",
			"᥇. थिस्‍स 1:1",
			"᥇. ᤌᤡᤛ᤻ᤛ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lif)", () => {
		expect(p.parse("२ थिस्‍सलोनिकि 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("२ ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("२ थिस्‍स 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("२ ᤌᤡᤛ᤻ᤛ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("२. थिस्‍सलोनिकि 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("२. ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("२. थिस्‍स 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("२. ᤌᤡᤛ᤻ᤛ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("᥈ थिस्‍सलोनिकि 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("᥈ ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("᥈ थिस्‍स 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("᥈ ᤌᤡᤛ᤻ᤛ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("᥈. थिस्‍सलोनिकि 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("᥈. ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("᥈. थिस्‍स 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("᥈. ᤌᤡᤛ᤻ᤛ 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lif)", () => {
		const samples = [
			"२ थिस्‍सलोनिकि 1:1",
			"२ ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1",
			"२ थिस्‍स 1:1",
			"२ ᤌᤡᤛ᤻ᤛ 1:1",
			"२. थिस्‍सलोनिकि 1:1",
			"२. ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1",
			"२. थिस्‍स 1:1",
			"२. ᤌᤡᤛ᤻ᤛ 1:1",
			"᥈ थिस्‍सलोनिकि 1:1",
			"᥈ ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1",
			"᥈ थिस्‍स 1:1",
			"᥈ ᤌᤡᤛ᤻ᤛ 1:1",
			"᥈. थिस्‍सलोनिकि 1:1",
			"᥈. ᤌᤡᤛ᤻ᤛᤗᤥᤏᤡᤁᤡ 1:1",
			"᥈. थिस्‍स 1:1",
			"᥈. ᤌᤡᤛ᤻ᤛ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lif)", () => {
		expect(p.parse("१ तिमोथि 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("१ ᤋᤡᤔᤥᤌᤡ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("१ तिमो 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("१ ᤋᤡᤔᤥ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("१. तिमोथि 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("१. ᤋᤡᤔᤥᤌᤡ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("१. तिमो 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("१. ᤋᤡᤔᤥ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("᥇ तिमोथि 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("᥇ ᤋᤡᤔᤥᤌᤡ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("᥇ तिमो 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("᥇ ᤋᤡᤔᤥ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("᥇. तिमोथि 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("᥇. ᤋᤡᤔᤥᤌᤡ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("᥇. तिमो 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("᥇. ᤋᤡᤔᤥ 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lif)", () => {
		const samples = [
			"१ तिमोथि 1:1",
			"१ ᤋᤡᤔᤥᤌᤡ 1:1",
			"१ तिमो 1:1",
			"१ ᤋᤡᤔᤥ 1:1",
			"१. तिमोथि 1:1",
			"१. ᤋᤡᤔᤥᤌᤡ 1:1",
			"१. तिमो 1:1",
			"१. ᤋᤡᤔᤥ 1:1",
			"᥇ तिमोथि 1:1",
			"᥇ ᤋᤡᤔᤥᤌᤡ 1:1",
			"᥇ तिमो 1:1",
			"᥇ ᤋᤡᤔᤥ 1:1",
			"᥇. तिमोथि 1:1",
			"᥇. ᤋᤡᤔᤥᤌᤡ 1:1",
			"᥇. तिमो 1:1",
			"᥇. ᤋᤡᤔᤥ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lif)", () => {
		expect(p.parse("२ तिमोथि 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("२ ᤋᤡᤔᤥᤌᤡ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("२ तिमो 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("२ ᤋᤡᤔᤥ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("२. तिमोथि 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("२. ᤋᤡᤔᤥᤌᤡ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("२. तिमो 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("२. ᤋᤡᤔᤥ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("᥈ तिमोथि 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("᥈ ᤋᤡᤔᤥᤌᤡ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("᥈ तिमो 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("᥈ ᤋᤡᤔᤥ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("᥈. तिमोथि 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("᥈. ᤋᤡᤔᤥᤌᤡ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("᥈. तिमो 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("᥈. ᤋᤡᤔᤥ 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lif)", () => {
		const samples = [
			"२ तिमोथि 1:1",
			"२ ᤋᤡᤔᤥᤌᤡ 1:1",
			"२ तिमो 1:1",
			"२ ᤋᤡᤔᤥ 1:1",
			"२. तिमोथि 1:1",
			"२. ᤋᤡᤔᤥᤌᤡ 1:1",
			"२. तिमो 1:1",
			"२. ᤋᤡᤔᤥ 1:1",
			"᥈ तिमोथि 1:1",
			"᥈ ᤋᤡᤔᤥᤌᤡ 1:1",
			"᥈ तिमो 1:1",
			"᥈ ᤋᤡᤔᤥ 1:1",
			"᥈. तिमोथि 1:1",
			"᥈. ᤋᤡᤔᤥᤌᤡ 1:1",
			"᥈. तिमो 1:1",
			"᥈. ᤋᤡᤔᤥ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lif)", () => {
		expect(p.parse("तितस 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("ᤋᤡᤋᤛ 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("तित 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("ᤋᤡᤋ 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lif)", () => {
		const samples = [
			"तितस 1:1",
			"ᤋᤡᤋᤛ 1:1",
			"तित 1:1",
			"ᤋᤡᤋ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lif)", () => {
		expect(p.parse("फिलेमोन 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("ᤑᤡᤗᤣᤔᤥᤏ 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("फिले 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("ᤑᤡᤗᤣ 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lif)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"ᤑᤡᤗᤣᤔᤥᤏ 1:1",
			"फिले 1:1",
			"ᤑᤡᤗᤣ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lif)", () => {
		expect(p.parse("हिब्रु 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ᤜᤡᤒᤪᤢ 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lif)", () => {
		const samples = [
			"हिब्रु 1:1",
			"ᤜᤡᤒᤪᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lif)", () => {
		expect(p.parse("याकुब 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ᤕᤠᤁᤢᤒ 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("याकु 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ᤕᤠᤁᤢ 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lif)", () => {
		const samples = [
			"याकुब 1:1",
			"ᤕᤠᤁᤢᤒ 1:1",
			"याकु 1:1",
			"ᤕᤠᤁᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lif)", () => {
		expect(p.parse("१ पत्रुस 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("१ पत्रु 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("१ ᤐᤋᤪᤢᤛ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("१ ᤐᤋᤪᤢ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("१. पत्रुस 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("१. पत्रु 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("१. ᤐᤋᤪᤢᤛ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("१. ᤐᤋᤪᤢ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("᥇ पत्रुस 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("᥇ पत्रु 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("᥇ ᤐᤋᤪᤢᤛ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("᥇ ᤐᤋᤪᤢ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("᥇. पत्रुस 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("᥇. पत्रु 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("᥇. ᤐᤋᤪᤢᤛ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("᥇. ᤐᤋᤪᤢ 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lif)", () => {
		const samples = [
			"१ पत्रुस 1:1",
			"१ पत्रु 1:1",
			"१ ᤐᤋᤪᤢᤛ 1:1",
			"१ ᤐᤋᤪᤢ 1:1",
			"१. पत्रुस 1:1",
			"१. पत्रु 1:1",
			"१. ᤐᤋᤪᤢᤛ 1:1",
			"१. ᤐᤋᤪᤢ 1:1",
			"᥇ पत्रुस 1:1",
			"᥇ पत्रु 1:1",
			"᥇ ᤐᤋᤪᤢᤛ 1:1",
			"᥇ ᤐᤋᤪᤢ 1:1",
			"᥇. पत्रुस 1:1",
			"᥇. पत्रु 1:1",
			"᥇. ᤐᤋᤪᤢᤛ 1:1",
			"᥇. ᤐᤋᤪᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lif)", () => {
		expect(p.parse("२ पत्रुस 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("२ पत्रु 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("२ ᤐᤋᤪᤢᤛ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("२ ᤐᤋᤪᤢ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("२. पत्रुस 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("२. पत्रु 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("२. ᤐᤋᤪᤢᤛ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("२. ᤐᤋᤪᤢ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("᥈ पत्रुस 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("᥈ पत्रु 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("᥈ ᤐᤋᤪᤢᤛ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("᥈ ᤐᤋᤪᤢ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("᥈. पत्रुस 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("᥈. पत्रु 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("᥈. ᤐᤋᤪᤢᤛ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("᥈. ᤐᤋᤪᤢ 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lif)", () => {
		const samples = [
			"२ पत्रुस 1:1",
			"२ पत्रु 1:1",
			"२ ᤐᤋᤪᤢᤛ 1:1",
			"२ ᤐᤋᤪᤢ 1:1",
			"२. पत्रुस 1:1",
			"२. पत्रु 1:1",
			"२. ᤐᤋᤪᤢᤛ 1:1",
			"२. ᤐᤋᤪᤢ 1:1",
			"᥈ पत्रुस 1:1",
			"᥈ पत्रु 1:1",
			"᥈ ᤐᤋᤪᤢᤛ 1:1",
			"᥈ ᤐᤋᤪᤢ 1:1",
			"᥈. पत्रुस 1:1",
			"᥈. पत्रु 1:1",
			"᥈. ᤐᤋᤪᤢᤛ 1:1",
			"᥈. ᤐᤋᤪᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lif)", () => {
		expect(p.parse("यहुदा 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("ᤕᤜᤢᤍᤠ 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("यहु 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("ᤕᤜᤢ 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lif)", () => {
		const samples = [
			"यहुदा 1:1",
			"ᤕᤜᤢᤍᤠ 1:1",
			"यहु 1:1",
			"ᤕᤜᤢ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (lif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lif)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("१ युहुन्‍ना - ३ युहुन्‍ना").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("१ युहुन्‍ना – ३ युहुन्‍ना").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("१ युहुन्‍ना — ३ युहुन्‍ना").osis()).toEqual("1John.1-3John.1");
	});
});
