"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/urd.js";

describe("Localized book Gen (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (urd)", () => {
		expect(p.parse("pīdāyiš 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پَیدایش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پيدائش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدائش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدایش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gen 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (urd)", () => {
		const samples = [
			"pīdāyiš 1:1",
			"پَیدایش 1:1",
			"پيدائش 1:1",
			"پیدائش 1:1",
			"پیدایش 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (urd)", () => {
		expect(p.parse("خُرُوج 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("ḫurūj 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exod 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خروج 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (urd)", () => {
		const samples = [
			"خُرُوج 1:1",
			"ḫurūj 1:1",
			"Exod 1:1",
			"خروج 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bel (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (urd)", () => {
		expect(p.parse("Bel 1:1").osis()).toEqual("Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (urd)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (urd)", () => {
		expect(p.parse("iḥbār 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("احبار 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lev 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (urd)", () => {
		const samples = [
			"iḥbār 1:1",
			"احبار 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (urd)", () => {
		expect(p.parse("gintī 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("گِنتی 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("گنتی 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Num 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (urd)", () => {
		const samples = [
			"gintī 1:1",
			"گِنتی 1:1",
			"گنتی 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sir (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (urd)", () => {
		expect(p.parse("Sir 1:1").osis()).toEqual("Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (urd)", () => {
		const samples = [
			"Sir 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Wis (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (urd)", () => {
		expect(p.parse("Wis 1:1").osis()).toEqual("Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (urd)", () => {
		const samples = [
			"Wis 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (urd)", () => {
		expect(p.parse("نَوحہ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("nūḥâ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحہ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lam 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (urd)", () => {
		const samples = [
			"نَوحہ 1:1",
			"nūḥâ 1:1",
			"نوحہ 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book EpJer (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (urd)", () => {
		expect(p.parse("EpJer 1:1").osis()).toEqual("EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (urd)", () => {
		const samples = [
			"EpJer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (urd)", () => {
		expect(p.parse("yūḥannā ʿārif kā mukāšafâ 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("یُو حنّا عارِف کا مُکاشفہ 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("یو حنا عارف کا مکاشفہ 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("یُوحنا عارف کا مکاشفہ 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مُکاشفہ 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفہ 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Rev 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (urd)", () => {
		const samples = [
			"yūḥannā ʿārif kā mukāšafâ 1:1",
			"یُو حنّا عارِف کا مُکاشفہ 1:1",
			"یو حنا عارف کا مکاشفہ 1:1",
			"یُوحنا عارف کا مکاشفہ 1:1",
			"مُکاشفہ 1:1",
			"مکاشفہ 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrMan (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (urd)", () => {
		expect(p.parse("PrMan 1:1").osis()).toEqual("PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (urd)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (urd)", () => {
		expect(p.parse("istis̱nā 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("اِستِثنا 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("استثناء 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("استثنا 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deut 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (urd)", () => {
		const samples = [
			"istis̱nā 1:1",
			"اِستِثنا 1:1",
			"استثناء 1:1",
			"استثنا 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (urd)", () => {
		expect(p.parse("yašūʿ 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یشُوع 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Josh 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یشوع 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (urd)", () => {
		const samples = [
			"yašūʿ 1:1",
			"یشُوع 1:1",
			"Josh 1:1",
			"یشوع 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (urd)", () => {
		expect(p.parse("qużāh 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("قُضاۃ 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Judg 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("قضاة 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("قضاہ 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("قضاۃ 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (urd)", () => {
		const samples = [
			"qużāh 1:1",
			"قُضاۃ 1:1",
			"Judg 1:1",
			"قضاة 1:1",
			"قضاہ 1:1",
			"قضاۃ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (urd)", () => {
		expect(p.parse("Ruth 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("رُوت 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("rūt 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روت 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (urd)", () => {
		const samples = [
			"Ruth 1:1",
			"رُوت 1:1",
			"rūt 1:1",
			"روت 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Esd (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (urd)", () => {
		expect(p.parse("1Esd 1:1").osis()).toEqual("1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (urd)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Esd (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (urd)", () => {
		expect(p.parse("2Esd 1:1").osis()).toEqual("2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (urd)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (urd)", () => {
		expect(p.parse("yasaʿyāh 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("یسعیاہ 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("یعسیاہ 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isa 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (urd)", () => {
		const samples = [
			"yasaʿyāh 1:1",
			"یسعیاہ 1:1",
			"یعسیاہ 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (urd)", () => {
		expect(p.parse("اوّل سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اوّل. سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱. سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اوّل-سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اوّل۔سموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اوّل.-سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اوّل.۔سموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱-سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱۔سموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱.-سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱.۔سموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1-سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1۔سموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1.-سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1.۔سموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اوّل سموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اوّل. سموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱. سموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. سموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 samūʾīl 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Sam 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (urd)", () => {
		const samples = [
			"اوّل سموئیل 1:1",
			"اوّل. سموئیل 1:1",
			"۱ سموئیل 1:1",
			"۱. سموئیل 1:1",
			"1 سموئیل 1:1",
			"1. سموئیل 1:1",
			"اوّل-سموئیل 1:1",
			"اوّل۔سموایل 1:1",
			"اوّل.-سموئیل 1:1",
			"اوّل.۔سموایل 1:1",
			"۱-سموئیل 1:1",
			"۱۔سموایل 1:1",
			"۱.-سموئیل 1:1",
			"۱.۔سموایل 1:1",
			"1-سموئیل 1:1",
			"1۔سموایل 1:1",
			"1.-سموئیل 1:1",
			"1.۔سموایل 1:1",
			"اوّل سموئيل 1:1",
			"اوّل. سموئيل 1:1",
			"۱ سموئيل 1:1",
			"۱. سموئيل 1:1",
			"1 سموئيل 1:1",
			"1. سموئيل 1:1",
			"1 samūʾīl 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (urd)", () => {
		expect(p.parse("دوم سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم. سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲. سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم-سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم۔سموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم.-سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم.۔سموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲-سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲۔سموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲.-سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲.۔سموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2-سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2۔سموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2.-سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2.۔سموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 samūʾīl 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Sam 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (urd)", () => {
		const samples = [
			"دوم سموئیل 1:1",
			"دوم. سموئیل 1:1",
			"۲ سموئیل 1:1",
			"۲. سموئیل 1:1",
			"2 سموئیل 1:1",
			"2. سموئیل 1:1",
			"دوم-سموئیل 1:1",
			"دوم۔سموایل 1:1",
			"دوم.-سموئیل 1:1",
			"دوم.۔سموایل 1:1",
			"۲-سموئیل 1:1",
			"۲۔سموایل 1:1",
			"۲.-سموئیل 1:1",
			"۲.۔سموایل 1:1",
			"2-سموئیل 1:1",
			"2۔سموایل 1:1",
			"2.-سموئیل 1:1",
			"2.۔سموایل 1:1",
			"2 samūʾīl 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (urd)", () => {
		expect(p.parse("اوّل سلاطین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اوّل. سلاطین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱ سلاطین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱. سلاطین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 سلاطین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. سلاطین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اوّل-سلاطِین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اوّل۔سلاطین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اوّل.-سلاطِین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اوّل.۔سلاطین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱-سلاطِین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱۔سلاطین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱.-سلاطِین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱.۔سلاطین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1-سلاطِین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1۔سلاطین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1.-سلاطِین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1.۔سلاطین 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 salāṭīn 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Kgs 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (urd)", () => {
		const samples = [
			"اوّل سلاطین 1:1",
			"اوّل. سلاطین 1:1",
			"۱ سلاطین 1:1",
			"۱. سلاطین 1:1",
			"1 سلاطین 1:1",
			"1. سلاطین 1:1",
			"اوّل-سلاطِین 1:1",
			"اوّل۔سلاطین 1:1",
			"اوّل.-سلاطِین 1:1",
			"اوّل.۔سلاطین 1:1",
			"۱-سلاطِین 1:1",
			"۱۔سلاطین 1:1",
			"۱.-سلاطِین 1:1",
			"۱.۔سلاطین 1:1",
			"1-سلاطِین 1:1",
			"1۔سلاطین 1:1",
			"1.-سلاطِین 1:1",
			"1.۔سلاطین 1:1",
			"1 salāṭīn 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (urd)", () => {
		expect(p.parse("دوم سلاطین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوم. سلاطین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲ سلاطین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲. سلاطین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 سلاطین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. سلاطین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوم-سلاطِین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوم۔سلاطین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوم.-سلاطِین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوم.۔سلاطین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲-سلاطِین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲۔سلاطین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲.-سلاطِین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲.۔سلاطین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2-سلاطِین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2۔سلاطین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2.-سلاطِین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2.۔سلاطین 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 salāṭīn 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Kgs 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (urd)", () => {
		const samples = [
			"دوم سلاطین 1:1",
			"دوم. سلاطین 1:1",
			"۲ سلاطین 1:1",
			"۲. سلاطین 1:1",
			"2 سلاطین 1:1",
			"2. سلاطین 1:1",
			"دوم-سلاطِین 1:1",
			"دوم۔سلاطین 1:1",
			"دوم.-سلاطِین 1:1",
			"دوم.۔سلاطین 1:1",
			"۲-سلاطِین 1:1",
			"۲۔سلاطین 1:1",
			"۲.-سلاطِین 1:1",
			"۲.۔سلاطین 1:1",
			"2-سلاطِین 1:1",
			"2۔سلاطین 1:1",
			"2.-سلاطِین 1:1",
			"2.۔سلاطین 1:1",
			"2 salāṭīn 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (urd)", () => {
		expect(p.parse("اوّل۔تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اوّل.۔تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱۔تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱.۔تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1۔تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1.۔تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اوّل تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اوّل. تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱ تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱. تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اوّل-توارِیخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اوّل.-توارِیخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱-توارِیخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱.-توارِیخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1-توارِیخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1.-توارِیخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 tavārīḫ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Chr 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (urd)", () => {
		const samples = [
			"اوّل۔تواریخ 1:1",
			"اوّل.۔تواریخ 1:1",
			"۱۔تواریخ 1:1",
			"۱.۔تواریخ 1:1",
			"1۔تواریخ 1:1",
			"1.۔تواریخ 1:1",
			"اوّل تواریخ 1:1",
			"اوّل. تواریخ 1:1",
			"۱ تواریخ 1:1",
			"۱. تواریخ 1:1",
			"1 تواریخ 1:1",
			"1. تواریخ 1:1",
			"اوّل-توارِیخ 1:1",
			"اوّل.-توارِیخ 1:1",
			"۱-توارِیخ 1:1",
			"۱.-توارِیخ 1:1",
			"1-توارِیخ 1:1",
			"1.-توارِیخ 1:1",
			"1 tavārīḫ 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (urd)", () => {
		expect(p.parse("دوم۔تواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوم.۔تواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲۔تواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲.۔تواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2۔تواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2.۔تواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوم تو اریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوم. تو اریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲ تو اریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲. تو اریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 تو اریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. تو اریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوم- توارِیخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوم.- توارِیخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲- توارِیخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲.- توارِیخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2- توارِیخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2.- توارِیخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 tavārīḫ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Chr 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (urd)", () => {
		const samples = [
			"دوم۔تواریخ 1:1",
			"دوم.۔تواریخ 1:1",
			"۲۔تواریخ 1:1",
			"۲.۔تواریخ 1:1",
			"2۔تواریخ 1:1",
			"2.۔تواریخ 1:1",
			"دوم تو اریخ 1:1",
			"دوم. تو اریخ 1:1",
			"۲ تو اریخ 1:1",
			"۲. تو اریخ 1:1",
			"2 تو اریخ 1:1",
			"2. تو اریخ 1:1",
			"دوم- توارِیخ 1:1",
			"دوم.- توارِیخ 1:1",
			"۲- توارِیخ 1:1",
			"۲.- توارِیخ 1:1",
			"2- توارِیخ 1:1",
			"2.- توارِیخ 1:1",
			"2 tavārīḫ 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (urd)", () => {
		expect(p.parse("ʿizrā 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عز را 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عزرا 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (urd)", () => {
		const samples = [
			"ʿizrā 1:1",
			"عز را 1:1",
			"Ezra 1:1",
			"عزرا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (urd)", () => {
		expect(p.parse("niḥimyāh 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحمیاہ 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Neh 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (urd)", () => {
		const samples = [
			"niḥimyāh 1:1",
			"نحمیاہ 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book GkEsth (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (urd)", () => {
		expect(p.parse("GkEsth 1:1").osis()).toEqual("GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (urd)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (urd)", () => {
		expect(p.parse("āstar 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("ایستر 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esth 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("آستر 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (urd)", () => {
		const samples = [
			"āstar 1:1",
			"ایستر 1:1",
			"Esth 1:1",
			"آستر 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (urd)", () => {
		expect(p.parse("ایُّوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ayyūb 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایّوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Job 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (urd)", () => {
		const samples = [
			"ایُّوب 1:1",
			"ayyūb 1:1",
			"ایّوب 1:1",
			"ایوب 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (urd)", () => {
		expect(p.parse("zabūr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زبُور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زبور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زبُو 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ps 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (urd)", () => {
		const samples = [
			"zabūr 1:1",
			"زبُور 1:1",
			"زبور 1:1",
			"زبُو 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrAzar (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (urd)", () => {
		expect(p.parse("PrAzar 1:1").osis()).toEqual("PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (urd)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (urd)", () => {
		expect(p.parse("ams̱āl 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("اَمثال 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثال 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prov 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (urd)", () => {
		const samples = [
			"ams̱āl 1:1",
			"اَمثال 1:1",
			"امثال 1:1",
			"Prov 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (urd)", () => {
		expect(p.parse("واعِظ 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eccl 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("vāʿẓ 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("واعظ 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (urd)", () => {
		const samples = [
			"واعِظ 1:1",
			"Eccl 1:1",
			"vāʿẓ 1:1",
			"واعظ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book SgThree (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (urd)", () => {
		expect(p.parse("SgThree 1:1").osis()).toEqual("SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (urd)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (urd)", () => {
		expect(p.parse("ġazalu l-ġazalāt 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلُ الغزلات 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل الغزلات 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (urd)", () => {
		const samples = [
			"ġazalu l-ġazalāt 1:1",
			"غزلُ الغزلات 1:1",
			"غزل الغزلات 1:1",
			"Song 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (urd)", () => {
		expect(p.parse("yirmayāh 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("یرمِیاہ 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("یرمیاہ 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jer 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (urd)", () => {
		const samples = [
			"yirmayāh 1:1",
			"یرمِیاہ 1:1",
			"یرمیاہ 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (urd)", () => {
		expect(p.parse("حِزقی ایل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("ḥiziqīʾīl 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزقی ایل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزقیایل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezek 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (urd)", () => {
		const samples = [
			"حِزقی ایل 1:1",
			"ḥiziqīʾīl 1:1",
			"حزقی ایل 1:1",
			"حزقیایل 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (urd)", () => {
		expect(p.parse("دانی ایل 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("dānīʾīl 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیایل 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیال 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dan 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (urd)", () => {
		const samples = [
			"دانی ایل 1:1",
			"dānīʾīl 1:1",
			"دانیایل 1:1",
			"دانیال 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (urd)", () => {
		expect(p.parse("ہو سیعاہ 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("ہوسیعَِ 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("hūsīʿ 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("ہوسیع 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hos 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (urd)", () => {
		const samples = [
			"ہو سیعاہ 1:1",
			"ہوسیعَِ 1:1",
			"hūsīʿ 1:1",
			"ہوسیع 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (urd)", () => {
		expect(p.parse("یُوایل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("yōʾīl 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوایل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Joel 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (urd)", () => {
		const samples = [
			"یُوایل 1:1",
			"yōʾīl 1:1",
			"یوایل 1:1",
			"Joel 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (urd)", () => {
		expect(p.parse("عامُوس 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("ʿāmōs 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموس 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amos 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (urd)", () => {
		const samples = [
			"عامُوس 1:1",
			"ʿāmōs 1:1",
			"عاموس 1:1",
			"Amos 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (urd)", () => {
		expect(p.parse("ʿabadiyāh 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عبدیاہ 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obad 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (urd)", () => {
		const samples = [
			"ʿabadiyāh 1:1",
			"عبدیاہ 1:1",
			"Obad 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (urd)", () => {
		expect(p.parse("یُوناہ 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("yūnas 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (urd)", () => {
		const samples = [
			"یُوناہ 1:1",
			"Jonah 1:1",
			"yūnas 1:1",
			"یونس 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (urd)", () => {
		expect(p.parse("مِیکاہ 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("mīkāh 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاہ 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mic 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (urd)", () => {
		const samples = [
			"مِیکاہ 1:1",
			"mīkāh 1:1",
			"میکاہ 1:1",
			"Mic 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (urd)", () => {
		expect(p.parse("نا حُوم 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحُوم 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("nāḥūm 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحوم 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (urd)", () => {
		const samples = [
			"نا حُوم 1:1",
			"ناحُوم 1:1",
			"nāḥūm 1:1",
			"ناحوم 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (urd)", () => {
		expect(p.parse("ḥabaqqūq 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حبقُّوق 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حبقّوق 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حبقوق 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hab 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (urd)", () => {
		const samples = [
			"ḥabaqqūq 1:1",
			"حبقُّوق 1:1",
			"حبقّوق 1:1",
			"حبقوق 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (urd)", () => {
		expect(p.parse("ṣafaniyāh 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفنیاہ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zeph 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (urd)", () => {
		const samples = [
			"ṣafaniyāh 1:1",
			"صفنیاہ 1:1",
			"Zeph 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (urd)", () => {
		expect(p.parse("ḥajjai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجَّی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجيّ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجی 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (urd)", () => {
		const samples = [
			"ḥajjai 1:1",
			"حجَّی 1:1",
			"حجيّ 1:1",
			"Hag 1:1",
			"حجی 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (urd)", () => {
		expect(p.parse("zakariyāh 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاہ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zech 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (urd)", () => {
		const samples = [
			"zakariyāh 1:1",
			"زکریاہ 1:1",
			"زکریا 1:1",
			"Zech 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (urd)", () => {
		expect(p.parse("malākī 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("ملاکی 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (urd)", () => {
		const samples = [
			"malākī 1:1",
			"ملاکی 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (urd)", () => {
		expect(p.parse("mattī kī injīl 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("متّی کی انجیل 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("متی کی انجیل 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("متّی 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("متی 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (urd)", () => {
		const samples = [
			"mattī kī injīl 1:1",
			"متّی کی انجیل 1:1",
			"متی کی انجیل 1:1",
			"Matt 1:1",
			"متّی 1:1",
			"متی 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (urd)", () => {
		expect(p.parse("marqus kī injīl 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرقُس کی انجیل 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرقس کی انجیل 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرقس 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (urd)", () => {
		const samples = [
			"marqus kī injīl 1:1",
			"مرقُس کی انجیل 1:1",
			"مرقس کی انجیل 1:1",
			"Mark 1:1",
			"مرقس 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (urd)", () => {
		expect(p.parse("لُوقا کی انجیل 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("lūqā kī injīl 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقا کی انجیل 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لُوقا 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقا 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (urd)", () => {
		const samples = [
			"لُوقا کی انجیل 1:1",
			"lūqā kī injīl 1:1",
			"لوقا کی انجیل 1:1",
			"لُوقا 1:1",
			"Luke 1:1",
			"لوقا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (urd)", () => {
		expect(p.parse("اوّل یوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اوّل. یوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱. یوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. یوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اوّل-یُوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اوّل۔یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اوّل.-یُوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اوّل.۔یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱-یُوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱۔یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱.-یُوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱.۔یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1-یُوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1۔یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1.-یُوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1.۔یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("yūḥannā kā pahlā ʿām ḫaṭ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یُوحنّا کا پہلا عام خط 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یوحنّا کا پہلا عام خط 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یوحنا کا پہلا عام خط 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اوّل یُوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اوّل. یُوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یُوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱. یُوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یُوحنّا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. یُوحنّا 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (urd)", () => {
		const samples = [
			"اوّل یوحنّا 1:1",
			"اوّل. یوحنّا 1:1",
			"۱ یوحنّا 1:1",
			"۱. یوحنّا 1:1",
			"1 یوحنّا 1:1",
			"1. یوحنّا 1:1",
			"اوّل-یُوحنّا 1:1",
			"اوّل۔یوحنا 1:1",
			"اوّل.-یُوحنّا 1:1",
			"اوّل.۔یوحنا 1:1",
			"۱-یُوحنّا 1:1",
			"۱۔یوحنا 1:1",
			"۱.-یُوحنّا 1:1",
			"۱.۔یوحنا 1:1",
			"1-یُوحنّا 1:1",
			"1۔یوحنا 1:1",
			"1.-یُوحنّا 1:1",
			"1.۔یوحنا 1:1",
			"yūḥannā kā pahlā ʿām ḫaṭ 1:1",
			"یُوحنّا کا پہلا عام خط 1:1",
			"یوحنّا کا پہلا عام خط 1:1",
			"یوحنا کا پہلا عام خط 1:1",
			"1John 1:1",
			"اوّل یُوحنّا 1:1",
			"اوّل. یُوحنّا 1:1",
			"۱ یُوحنّا 1:1",
			"۱. یُوحنّا 1:1",
			"1 یُوحنّا 1:1",
			"1. یُوحنّا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (urd)", () => {
		expect(p.parse("دوم یوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم. یوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲. یوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. یوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم-یُوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم۔یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم.-یُوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم.۔یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲-یُوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲۔یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲.-یُوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲.۔یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2-یُوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2۔یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2.-یُوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2.۔یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("yūḥannā kā dūsrā ʿām ḫaṭ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("یُوحنّا کا دوسرا عام خط 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("یوحنا کا دوسرا عام خط 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("یوحنّا کا دوسرا خط 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یُوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم. یُوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یُوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲. یُوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یُوحنّا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. یُوحنّا 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (urd)", () => {
		const samples = [
			"دوم یوحنّا 1:1",
			"دوم. یوحنّا 1:1",
			"۲ یوحنّا 1:1",
			"۲. یوحنّا 1:1",
			"2 یوحنّا 1:1",
			"2. یوحنّا 1:1",
			"دوم-یُوحنّا 1:1",
			"دوم۔یوحنا 1:1",
			"دوم.-یُوحنّا 1:1",
			"دوم.۔یوحنا 1:1",
			"۲-یُوحنّا 1:1",
			"۲۔یوحنا 1:1",
			"۲.-یُوحنّا 1:1",
			"۲.۔یوحنا 1:1",
			"2-یُوحنّا 1:1",
			"2۔یوحنا 1:1",
			"2.-یُوحنّا 1:1",
			"2.۔یوحنا 1:1",
			"yūḥannā kā dūsrā ʿām ḫaṭ 1:1",
			"یُوحنّا کا دوسرا عام خط 1:1",
			"یوحنا کا دوسرا عام خط 1:1",
			"یوحنّا کا دوسرا خط 1:1",
			"2John 1:1",
			"دوم یُوحنّا 1:1",
			"دوم. یُوحنّا 1:1",
			"۲ یُوحنّا 1:1",
			"۲. یُوحنّا 1:1",
			"2 یُوحنّا 1:1",
			"2. یُوحنّا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (urd)", () => {
		expect(p.parse("تیسرا یوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("تیسرا. یوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳. یوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. یوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("تیسرا-یُوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("تیسرا۔یوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("تیسرا.-یُوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("تیسرا.۔یوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳-یُوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳۔یوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳.-یُوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳.۔یوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3-یُوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3۔یوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3.-یُوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3.۔یوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("yūḥannā kā tīsrā ʿām ḫaṭ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("یُوحنّا کا تیسرا عام خط 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("یوحنا کا تیسرا عام خط 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("یوحنّا کا تیسرا خط 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("تیسرا یُوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("تیسرا. یُوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یُوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳. یُوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یُوحنّا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. یُوحنّا 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (urd)", () => {
		const samples = [
			"تیسرا یوحنّا 1:1",
			"تیسرا. یوحنّا 1:1",
			"۳ یوحنّا 1:1",
			"۳. یوحنّا 1:1",
			"3 یوحنّا 1:1",
			"3. یوحنّا 1:1",
			"تیسرا-یُوحنّا 1:1",
			"تیسرا۔یوحنا 1:1",
			"تیسرا.-یُوحنّا 1:1",
			"تیسرا.۔یوحنا 1:1",
			"۳-یُوحنّا 1:1",
			"۳۔یوحنا 1:1",
			"۳.-یُوحنّا 1:1",
			"۳.۔یوحنا 1:1",
			"3-یُوحنّا 1:1",
			"3۔یوحنا 1:1",
			"3.-یُوحنّا 1:1",
			"3.۔یوحنا 1:1",
			"yūḥannā kā tīsrā ʿām ḫaṭ 1:1",
			"یُوحنّا کا تیسرا عام خط 1:1",
			"یوحنا کا تیسرا عام خط 1:1",
			"یوحنّا کا تیسرا خط 1:1",
			"3John 1:1",
			"تیسرا یُوحنّا 1:1",
			"تیسرا. یُوحنّا 1:1",
			"۳ یُوحنّا 1:1",
			"۳. یُوحنّا 1:1",
			"3 یُوحنّا 1:1",
			"3. یُوحنّا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (urd)", () => {
		expect(p.parse("yūḥannā kī injīl 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یُوحنّا کی انجیل 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحنا کی انجیل 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحنا 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یُوحنّا 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (urd)", () => {
		const samples = [
			"yūḥannā kī injīl 1:1",
			"یُوحنّا کی انجیل 1:1",
			"یوحنا کی انجیل 1:1",
			"یوحنا 1:1",
			"John 1:1",
			"یُوحنّا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (urd)", () => {
		expect(p.parse("rasūlōṅ ke aʿmāl 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("رسُولوں کے اعمال 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("رسولوں کے اعمال 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("یوحنا کے اعمال 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اَعمال 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("رسولوں 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Acts 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (urd)", () => {
		const samples = [
			"rasūlōṅ ke aʿmāl 1:1",
			"رسُولوں کے اعمال 1:1",
			"رسولوں کے اعمال 1:1",
			"یوحنا کے اعمال 1:1",
			"اَعمال 1:1",
			"رسولوں 1:1",
			"اعمال 1:1",
			"Acts 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (urd)", () => {
		expect(p.parse("رومیوں کے نام پولس رسول کا خط 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("rōmiyōṅ ke nām kā ḫaṭ 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیوں کے نام کا خط 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رُومِیوں 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیوں 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (urd)", () => {
		const samples = [
			"رومیوں کے نام پولس رسول کا خط 1:1",
			"rōmiyōṅ ke nām kā ḫaṭ 1:1",
			"رومیوں کے نام کا خط 1:1",
			"رُومِیوں 1:1",
			"رومیوں 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (urd)", () => {
		expect(p.parse("اوّل کرنتھِیُوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اوّل کُرنتھِیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اوّل. کرنتھِیُوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اوّل. کُرنتھِیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ کرنتھِیُوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ کُرنتھِیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱. کرنتھِیُوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱. کُرنتھِیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 کرنتھِیُوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 کُرنتھِیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. کرنتھِیُوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. کُرنتھِیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اوّل-کُرِنتھِیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اوّل۔کرنتھیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اوّل.-کُرِنتھِیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اوّل.۔کرنتھیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱-کُرِنتھِیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱۔کرنتھیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱.-کُرِنتھِیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱.۔کرنتھیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1-کُرِنتھِیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1۔کرنتھیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1.-کُرِنتھِیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1.۔کرنتھیوں 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("کرنتھِیُوں کے نام پولس رسول کا پہلا خط 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("kurintʰiyōṅ ke nām kā pahlā ḫaṭ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("کُرِنتھِیوں کے نام کا پہلا خط 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("کرنتھیوں کے نام کا پہلا خط 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Cor 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (urd)", () => {
		const samples = [
			"اوّل کرنتھِیُوں 1:1",
			"اوّل کُرنتھِیوں 1:1",
			"اوّل. کرنتھِیُوں 1:1",
			"اوّل. کُرنتھِیوں 1:1",
			"۱ کرنتھِیُوں 1:1",
			"۱ کُرنتھِیوں 1:1",
			"۱. کرنتھِیُوں 1:1",
			"۱. کُرنتھِیوں 1:1",
			"1 کرنتھِیُوں 1:1",
			"1 کُرنتھِیوں 1:1",
			"1. کرنتھِیُوں 1:1",
			"1. کُرنتھِیوں 1:1",
			"اوّل-کُرِنتھِیوں 1:1",
			"اوّل۔کرنتھیوں 1:1",
			"اوّل.-کُرِنتھِیوں 1:1",
			"اوّل.۔کرنتھیوں 1:1",
			"۱-کُرِنتھِیوں 1:1",
			"۱۔کرنتھیوں 1:1",
			"۱.-کُرِنتھِیوں 1:1",
			"۱.۔کرنتھیوں 1:1",
			"1-کُرِنتھِیوں 1:1",
			"1۔کرنتھیوں 1:1",
			"1.-کُرِنتھِیوں 1:1",
			"1.۔کرنتھیوں 1:1",
			"کرنتھِیُوں کے نام پولس رسول کا پہلا خط 1:1",
			"kurintʰiyōṅ ke nām kā pahlā ḫaṭ 1:1",
			"کُرِنتھِیوں کے نام کا پہلا خط 1:1",
			"کرنتھیوں کے نام کا پہلا خط 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (urd)", () => {
		expect(p.parse("دوم کرنتھِیُوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم کُرنتھِیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم. کرنتھِیُوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم. کُرنتھِیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ کرنتھِیُوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ کُرنتھِیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲. کرنتھِیُوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲. کُرنتھِیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 کرنتھِیُوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 کُرنتھِیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. کرنتھِیُوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. کُرنتھِیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم-کُرِنتھِیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم۔کرنتھیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم.-کُرِنتھِیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم.۔کرنتھیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲-کُرِنتھِیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲۔کرنتھیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲.-کُرِنتھِیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲.۔کرنتھیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2-کُرِنتھِیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2۔کرنتھیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2.-کُرِنتھِیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2.۔کرنتھیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم کرنتھیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم. کرنتھیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ کرنتھیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲. کرنتھیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 کرنتھیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. کرنتھیوں 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("کرنتھِیُوں کے نام پولس رسول کا دوسرا خط 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("kurintʰiyōṅ ke nām kā dūsrā ḫaṭ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("کُرِنتھِیوں کے نام کا دوسرا خط 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("کرنتھیوں کے نام کا دوسرا خط 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Cor 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (urd)", () => {
		const samples = [
			"دوم کرنتھِیُوں 1:1",
			"دوم کُرنتھِیوں 1:1",
			"دوم. کرنتھِیُوں 1:1",
			"دوم. کُرنتھِیوں 1:1",
			"۲ کرنتھِیُوں 1:1",
			"۲ کُرنتھِیوں 1:1",
			"۲. کرنتھِیُوں 1:1",
			"۲. کُرنتھِیوں 1:1",
			"2 کرنتھِیُوں 1:1",
			"2 کُرنتھِیوں 1:1",
			"2. کرنتھِیُوں 1:1",
			"2. کُرنتھِیوں 1:1",
			"دوم-کُرِنتھِیوں 1:1",
			"دوم۔کرنتھیوں 1:1",
			"دوم.-کُرِنتھِیوں 1:1",
			"دوم.۔کرنتھیوں 1:1",
			"۲-کُرِنتھِیوں 1:1",
			"۲۔کرنتھیوں 1:1",
			"۲.-کُرِنتھِیوں 1:1",
			"۲.۔کرنتھیوں 1:1",
			"2-کُرِنتھِیوں 1:1",
			"2۔کرنتھیوں 1:1",
			"2.-کُرِنتھِیوں 1:1",
			"2.۔کرنتھیوں 1:1",
			"دوم کرنتھیوں 1:1",
			"دوم. کرنتھیوں 1:1",
			"۲ کرنتھیوں 1:1",
			"۲. کرنتھیوں 1:1",
			"2 کرنتھیوں 1:1",
			"2. کرنتھیوں 1:1",
			"کرنتھِیُوں کے نام پولس رسول کا دوسرا خط 1:1",
			"kurintʰiyōṅ ke nām kā dūsrā ḫaṭ 1:1",
			"کُرِنتھِیوں کے نام کا دوسرا خط 1:1",
			"کرنتھیوں کے نام کا دوسرا خط 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (urd)", () => {
		expect(p.parse("گلتیوں کے نام پولُس رسول کا خط 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("galatiyōṅ ke nām kā ḫaṭ 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("گلتِیوں کے نام کا خط 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("گلتیوں کے نام کا خط 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("گلتِیوں 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("گلتیوں 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (urd)", () => {
		const samples = [
			"گلتیوں کے نام پولُس رسول کا خط 1:1",
			"galatiyōṅ ke nām kā ḫaṭ 1:1",
			"گلتِیوں کے نام کا خط 1:1",
			"گلتیوں کے نام کا خط 1:1",
			"گلتِیوں 1:1",
			"گلتیوں 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (urd)", () => {
		expect(p.parse("افسیوں کے نام پو لس رسول کا خط 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("ifisiyōṅ ke nām kā ḫaṭ 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اِفِسِیوں کے نام کا خط 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسیوں کے نام کا خط 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اِفسِیوں 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اِفسیوں 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسیوں 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eph 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (urd)", () => {
		const samples = [
			"افسیوں کے نام پو لس رسول کا خط 1:1",
			"ifisiyōṅ ke nām kā ḫaṭ 1:1",
			"اِفِسِیوں کے نام کا خط 1:1",
			"افسیوں کے نام کا خط 1:1",
			"اِفسِیوں 1:1",
			"اِفسیوں 1:1",
			"افسیوں 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (urd)", () => {
		expect(p.parse("فِلِپّیُوں کے نام پو لس رسُول کا خط 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("filippiyōṅ ke nām kā ḫaṭ 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فِلِپِّیوں کے نام کا خط 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فلپیوں کے نام کا خط 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فِلِپّیُوں 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فِلپّیوں 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فلپیوں 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phil 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (urd)", () => {
		const samples = [
			"فِلِپّیُوں کے نام پو لس رسُول کا خط 1:1",
			"filippiyōṅ ke nām kā ḫaṭ 1:1",
			"فِلِپِّیوں کے نام کا خط 1:1",
			"فلپیوں کے نام کا خط 1:1",
			"فِلِپّیُوں 1:1",
			"فِلپّیوں 1:1",
			"فلپیوں 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (urd)", () => {
		expect(p.parse("کُلِسّیوں کے نام پولُس رسُول کا خط 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("kulussiyōṅ ke nām kā ḫaṭ 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُلُسِّیوں کے نام کا خط 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلسیوں کے نام کا خط 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُلِسّیوں 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُلسِیوں 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُلسّیوں 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلسیوں 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Col 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (urd)", () => {
		const samples = [
			"کُلِسّیوں کے نام پولُس رسُول کا خط 1:1",
			"kulussiyōṅ ke nām kā ḫaṭ 1:1",
			"کُلُسِّیوں کے نام کا خط 1:1",
			"کلسیوں کے نام کا خط 1:1",
			"کُلِسّیوں 1:1",
			"کُلسِیوں 1:1",
			"کُلسّیوں 1:1",
			"کلسیوں 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (urd)", () => {
		expect(p.parse("اوّل تھِسلُنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اوّل تھسّلنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اوّل. تھِسلُنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اوّل. تھسّلنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱ تھِسلُنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱ تھسّلنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱. تھِسلُنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱. تھسّلنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 تھِسلُنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 تھسّلنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. تھِسلُنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. تھسّلنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اوّل-تھِسّلُنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اوّل۔تھسلنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اوّل.-تھِسّلُنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اوّل.۔تھسلنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱-تھِسّلُنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱۔تھسلنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱.-تھِسّلُنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱.۔تھسلنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1-تھِسّلُنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1۔تھسلنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1.-تھِسّلُنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1.۔تھسلنیکیوں 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("تھسّلنیکیوں کے نام پولس رسول کا پہلا خط 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("tʰissalunīkiyōṅ ke nām kā pahlā ḫaṭ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("تھِسّلُنیکیوں کے نام کا پہلا خط 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("تھسلنیکیوں کے نام کا پہلا خط 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thess 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (urd)", () => {
		const samples = [
			"اوّل تھِسلُنیکیوں 1:1",
			"اوّل تھسّلنیکیوں 1:1",
			"اوّل. تھِسلُنیکیوں 1:1",
			"اوّل. تھسّلنیکیوں 1:1",
			"۱ تھِسلُنیکیوں 1:1",
			"۱ تھسّلنیکیوں 1:1",
			"۱. تھِسلُنیکیوں 1:1",
			"۱. تھسّلنیکیوں 1:1",
			"1 تھِسلُنیکیوں 1:1",
			"1 تھسّلنیکیوں 1:1",
			"1. تھِسلُنیکیوں 1:1",
			"1. تھسّلنیکیوں 1:1",
			"اوّل-تھِسّلُنیکیوں 1:1",
			"اوّل۔تھسلنیکیوں 1:1",
			"اوّل.-تھِسّلُنیکیوں 1:1",
			"اوّل.۔تھسلنیکیوں 1:1",
			"۱-تھِسّلُنیکیوں 1:1",
			"۱۔تھسلنیکیوں 1:1",
			"۱.-تھِسّلُنیکیوں 1:1",
			"۱.۔تھسلنیکیوں 1:1",
			"1-تھِسّلُنیکیوں 1:1",
			"1۔تھسلنیکیوں 1:1",
			"1.-تھِسّلُنیکیوں 1:1",
			"1.۔تھسلنیکیوں 1:1",
			"تھسّلنیکیوں کے نام پولس رسول کا پہلا خط 1:1",
			"tʰissalunīkiyōṅ ke nām kā pahlā ḫaṭ 1:1",
			"تھِسّلُنیکیوں کے نام کا پہلا خط 1:1",
			"تھسلنیکیوں کے نام کا پہلا خط 1:1",
			"1Thess 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (urd)", () => {
		expect(p.parse("دوم تھِسلُنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم تھسّلنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم. تھِسلُنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم. تھسّلنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲ تھِسلُنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲ تھسّلنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲. تھِسلُنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲. تھسّلنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 تھِسلُنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 تھسّلنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. تھِسلُنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. تھسّلنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم-تھِسّلُنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم۔تھسلنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم.-تھِسّلُنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم.۔تھسلنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲-تھِسّلُنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲۔تھسلنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲.-تھِسّلُنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲.۔تھسلنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2-تھِسّلُنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2۔تھسلنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2.-تھِسّلُنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2.۔تھسلنیکیوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم تھسلنیکوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم. تھسلنیکوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲ تھسلنیکوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲. تھسلنیکوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 تھسلنیکوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. تھسلنیکوں 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("تھسلنیکوں کے نام پو لس رسول کادوسرا خط 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("tʰissalunīkiyōṅ ke nām kā dūsrā ḫaṭ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("تھِسّلُنیکیوں کے نام کا دوسرا خط 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("تھسلنیکیوں کے نام کا دوسرا خط 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thess 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (urd)", () => {
		const samples = [
			"دوم تھِسلُنیکیوں 1:1",
			"دوم تھسّلنیکیوں 1:1",
			"دوم. تھِسلُنیکیوں 1:1",
			"دوم. تھسّلنیکیوں 1:1",
			"۲ تھِسلُنیکیوں 1:1",
			"۲ تھسّلنیکیوں 1:1",
			"۲. تھِسلُنیکیوں 1:1",
			"۲. تھسّلنیکیوں 1:1",
			"2 تھِسلُنیکیوں 1:1",
			"2 تھسّلنیکیوں 1:1",
			"2. تھِسلُنیکیوں 1:1",
			"2. تھسّلنیکیوں 1:1",
			"دوم-تھِسّلُنیکیوں 1:1",
			"دوم۔تھسلنیکیوں 1:1",
			"دوم.-تھِسّلُنیکیوں 1:1",
			"دوم.۔تھسلنیکیوں 1:1",
			"۲-تھِسّلُنیکیوں 1:1",
			"۲۔تھسلنیکیوں 1:1",
			"۲.-تھِسّلُنیکیوں 1:1",
			"۲.۔تھسلنیکیوں 1:1",
			"2-تھِسّلُنیکیوں 1:1",
			"2۔تھسلنیکیوں 1:1",
			"2.-تھِسّلُنیکیوں 1:1",
			"2.۔تھسلنیکیوں 1:1",
			"دوم تھسلنیکوں 1:1",
			"دوم. تھسلنیکوں 1:1",
			"۲ تھسلنیکوں 1:1",
			"۲. تھسلنیکوں 1:1",
			"2 تھسلنیکوں 1:1",
			"2. تھسلنیکوں 1:1",
			"تھسلنیکوں کے نام پو لس رسول کادوسرا خط 1:1",
			"tʰissalunīkiyōṅ ke nām kā dūsrā ḫaṭ 1:1",
			"تھِسّلُنیکیوں کے نام کا دوسرا خط 1:1",
			"تھسلنیکیوں کے نام کا دوسرا خط 1:1",
			"2Thess 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (urd)", () => {
		expect(p.parse("اوّل تِیمُتھِیُس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوّل تیمِتھُیس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوّل. تِیمُتھِیُس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوّل. تیمِتھُیس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱ تِیمُتھِیُس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱ تیمِتھُیس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱. تِیمُتھِیُس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱. تیمِتھُیس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 تِیمُتھِیُس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 تیمِتھُیس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. تِیمُتھِیُس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. تیمِتھُیس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوّل-تِیمُتھِیُس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوّل۔تیمتھیس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوّل.-تِیمُتھِیُس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوّل.۔تیمتھیس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱-تِیمُتھِیُس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱۔تیمتھیس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱.-تِیمُتھِیُس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱.۔تیمتھیس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1-تِیمُتھِیُس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1۔تیمتھیس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1.-تِیمُتھِیُس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1.۔تیمتھیس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("تِیمُتھِیُس کے نام پولُس رسول کا پہلا خط 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("tīmutʰiyus ke nām kā pahlā ḫaṭ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("تِیمُتھِیُس کے نام کا پہلا خط 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("تیمتھیس کے نام کا پہلا خط 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Tim 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (urd)", () => {
		const samples = [
			"اوّل تِیمُتھِیُس 1:1",
			"اوّل تیمِتھُیس 1:1",
			"اوّل. تِیمُتھِیُس 1:1",
			"اوّل. تیمِتھُیس 1:1",
			"۱ تِیمُتھِیُس 1:1",
			"۱ تیمِتھُیس 1:1",
			"۱. تِیمُتھِیُس 1:1",
			"۱. تیمِتھُیس 1:1",
			"1 تِیمُتھِیُس 1:1",
			"1 تیمِتھُیس 1:1",
			"1. تِیمُتھِیُس 1:1",
			"1. تیمِتھُیس 1:1",
			"اوّل-تِیمُتھِیُس 1:1",
			"اوّل۔تیمتھیس 1:1",
			"اوّل.-تِیمُتھِیُس 1:1",
			"اوّل.۔تیمتھیس 1:1",
			"۱-تِیمُتھِیُس 1:1",
			"۱۔تیمتھیس 1:1",
			"۱.-تِیمُتھِیُس 1:1",
			"۱.۔تیمتھیس 1:1",
			"1-تِیمُتھِیُس 1:1",
			"1۔تیمتھیس 1:1",
			"1.-تِیمُتھِیُس 1:1",
			"1.۔تیمتھیس 1:1",
			"تِیمُتھِیُس کے نام پولُس رسول کا پہلا خط 1:1",
			"tīmutʰiyus ke nām kā pahlā ḫaṭ 1:1",
			"تِیمُتھِیُس کے نام کا پہلا خط 1:1",
			"تیمتھیس کے نام کا پہلا خط 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (urd)", () => {
		expect(p.parse("دوم تِیمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تیمِتھُیس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم. تِیمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم. تیمِتھُیس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲ تِیمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲ تیمِتھُیس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲. تِیمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲. تیمِتھُیس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 تِیمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 تیمِتھُیس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. تِیمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. تیمِتھُیس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم-تِیمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم۔تیمتھیس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم.-تِیمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم.۔تیمتھیس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲-تِیمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲۔تیمتھیس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲.-تِیمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲.۔تیمتھیس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2-تِیمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2۔تیمتھیس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2.-تِیمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2.۔تیمتھیس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تیِمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم. تیِمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲ تیِمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲. تیِمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 تیِمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. تیِمُتھِیُس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("تیِمُتھِیُس کے نام پولس رسول کا دوسرا خط 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("tīmutʰiyus ke nām kā dūsrā ḫaṭ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("تِیمُتھِیُس کے نام کا دوسرا خط 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("تیمتھیس کے نام کا دوسرا خط 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tim 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (urd)", () => {
		const samples = [
			"دوم تِیمُتھِیُس 1:1",
			"دوم تیمِتھُیس 1:1",
			"دوم. تِیمُتھِیُس 1:1",
			"دوم. تیمِتھُیس 1:1",
			"۲ تِیمُتھِیُس 1:1",
			"۲ تیمِتھُیس 1:1",
			"۲. تِیمُتھِیُس 1:1",
			"۲. تیمِتھُیس 1:1",
			"2 تِیمُتھِیُس 1:1",
			"2 تیمِتھُیس 1:1",
			"2. تِیمُتھِیُس 1:1",
			"2. تیمِتھُیس 1:1",
			"دوم-تِیمُتھِیُس 1:1",
			"دوم۔تیمتھیس 1:1",
			"دوم.-تِیمُتھِیُس 1:1",
			"دوم.۔تیمتھیس 1:1",
			"۲-تِیمُتھِیُس 1:1",
			"۲۔تیمتھیس 1:1",
			"۲.-تِیمُتھِیُس 1:1",
			"۲.۔تیمتھیس 1:1",
			"2-تِیمُتھِیُس 1:1",
			"2۔تیمتھیس 1:1",
			"2.-تِیمُتھِیُس 1:1",
			"2.۔تیمتھیس 1:1",
			"دوم تیِمُتھِیُس 1:1",
			"دوم. تیِمُتھِیُس 1:1",
			"۲ تیِمُتھِیُس 1:1",
			"۲. تیِمُتھِیُس 1:1",
			"2 تیِمُتھِیُس 1:1",
			"2. تیِمُتھِیُس 1:1",
			"تیِمُتھِیُس کے نام پولس رسول کا دوسرا خط 1:1",
			"tīmutʰiyus ke nām kā dūsrā ḫaṭ 1:1",
			"تِیمُتھِیُس کے نام کا دوسرا خط 1:1",
			"تیمتھیس کے نام کا دوسرا خط 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (urd)", () => {
		expect(p.parse("طِطُس کے نام پولس رسُول کا خط 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("ṭiṭus ke nām kā ḫaṭ 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("طِطُس کے نام کا خط 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("ططس کے نام کا خط 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("طِطُس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("ططس 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (urd)", () => {
		const samples = [
			"طِطُس کے نام پولس رسُول کا خط 1:1",
			"ṭiṭus ke nām kā ḫaṭ 1:1",
			"طِطُس کے نام کا خط 1:1",
			"ططس کے نام کا خط 1:1",
			"Titus 1:1",
			"طِطُس 1:1",
			"ططس 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (urd)", () => {
		expect(p.parse("فلیمون کے نام پولس رسُول کا خط 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("filēmōn ke nām kā ḫaṭ 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فِلیمون کے نام کا خط 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فلیمون کے نام کا خط 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فِلیمون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فلیمون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phlm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (urd)", () => {
		const samples = [
			"فلیمون کے نام پولس رسُول کا خط 1:1",
			"filēmōn ke nām kā ḫaṭ 1:1",
			"فِلیمون کے نام کا خط 1:1",
			"فلیمون کے نام کا خط 1:1",
			"فِلیمون 1:1",
			"فلیمون 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (urd)", () => {
		expect(p.parse("عبرانیوں کے نام پولس رسول کا خط 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ʿibrāniyōṅ ke nām kā ḫaṭ 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عِبرانیوں کے نام کا خط 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیوں کے نام کا خط 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عِبرانیوں 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیوں 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heb 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (urd)", () => {
		const samples = [
			"عبرانیوں کے نام پولس رسول کا خط 1:1",
			"ʿibrāniyōṅ ke nām kā ḫaṭ 1:1",
			"عِبرانیوں کے نام کا خط 1:1",
			"عبرانیوں کے نام کا خط 1:1",
			"عِبرانیوں 1:1",
			"عبرانیوں 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (urd)", () => {
		expect(p.parse("yaʿqūb kā ʿām ḫaṭ 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوب کا عا م خط 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقُوب کا عام خط 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوب کا عام خط 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقُوب 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("يعقوب 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوب 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jas 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (urd)", () => {
		const samples = [
			"yaʿqūb kā ʿām ḫaṭ 1:1",
			"یعقوب کا عا م خط 1:1",
			"یعقُوب کا عام خط 1:1",
			"یعقوب کا عام خط 1:1",
			"یعقُوب 1:1",
			"يعقوب 1:1",
			"یعقوب 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (urd)", () => {
		expect(p.parse("اوّل پطر س 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اوّل پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اوّل. پطر س 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اوّل. پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطر س 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱. پطر س 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱. پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطر س 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. پطر س 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اوّل-پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اوّل۔پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اوّل.-پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اوّل.۔پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱-پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱۔پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱.-پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱.۔پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1-پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1۔پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1.-پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1.۔پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("paṭras kā pahlā ʿām ḫaṭ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("پطر س کاپہلا عا م خط 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("پطرس کا پہلا عام خط 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pet 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (urd)", () => {
		const samples = [
			"اوّل پطر س 1:1",
			"اوّل پطرس 1:1",
			"اوّل. پطر س 1:1",
			"اوّل. پطرس 1:1",
			"۱ پطر س 1:1",
			"۱ پطرس 1:1",
			"۱. پطر س 1:1",
			"۱. پطرس 1:1",
			"1 پطر س 1:1",
			"1 پطرس 1:1",
			"1. پطر س 1:1",
			"1. پطرس 1:1",
			"اوّل-پطرس 1:1",
			"اوّل۔پطرس 1:1",
			"اوّل.-پطرس 1:1",
			"اوّل.۔پطرس 1:1",
			"۱-پطرس 1:1",
			"۱۔پطرس 1:1",
			"۱.-پطرس 1:1",
			"۱.۔پطرس 1:1",
			"1-پطرس 1:1",
			"1۔پطرس 1:1",
			"1.-پطرس 1:1",
			"1.۔پطرس 1:1",
			"paṭras kā pahlā ʿām ḫaṭ 1:1",
			"پطر س کاپہلا عا م خط 1:1",
			"پطرس کا پہلا عام خط 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (urd)", () => {
		expect(p.parse("دوم پطر س 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم. پطر س 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم. پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطر س 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲. پطر س 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲. پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطر س 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. پطر س 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم-پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم۔پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم.-پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم.۔پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲-پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲۔پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲.-پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲.۔پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2-پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2۔پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2.-پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2.۔پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("paṭras kā dūsrā ʿām ḫaṭ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("پطرس کا دوسرا عام خط 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pet 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (urd)", () => {
		const samples = [
			"دوم پطر س 1:1",
			"دوم پطرس 1:1",
			"دوم. پطر س 1:1",
			"دوم. پطرس 1:1",
			"۲ پطر س 1:1",
			"۲ پطرس 1:1",
			"۲. پطر س 1:1",
			"۲. پطرس 1:1",
			"2 پطر س 1:1",
			"2 پطرس 1:1",
			"2. پطر س 1:1",
			"2. پطرس 1:1",
			"دوم-پطرس 1:1",
			"دوم۔پطرس 1:1",
			"دوم.-پطرس 1:1",
			"دوم.۔پطرس 1:1",
			"۲-پطرس 1:1",
			"۲۔پطرس 1:1",
			"۲.-پطرس 1:1",
			"۲.۔پطرس 1:1",
			"2-پطرس 1:1",
			"2۔پطرس 1:1",
			"2.-پطرس 1:1",
			"2.۔پطرس 1:1",
			"paṭras kā dūsrā ʿām ḫaṭ 1:1",
			"پطرس کا دوسرا عام خط 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (urd)", () => {
		expect(p.parse("yahūdāh kā ʿām ḫaṭ 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہُوداہ کا عام خط 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہوداہ کا عام خط 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہُوداہ 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہوداہ 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jude 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (urd)", () => {
		const samples = [
			"yahūdāh kā ʿām ḫaṭ 1:1",
			"یہُوداہ کا عام خط 1:1",
			"یہوداہ کا عام خط 1:1",
			"یہُوداہ 1:1",
			"یہوداہ 1:1",
			"Jude 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Tob (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (urd)", () => {
		expect(p.parse("Tob 1:1").osis()).toEqual("Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (urd)", () => {
		const samples = [
			"Tob 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jdt (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (urd)", () => {
		expect(p.parse("Jdt 1:1").osis()).toEqual("Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (urd)", () => {
		const samples = [
			"Jdt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bar (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (urd)", () => {
		expect(p.parse("Bar 1:1").osis()).toEqual("Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (urd)", () => {
		const samples = [
			"Bar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sus (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (urd)", () => {
		expect(p.parse("Sus 1:1").osis()).toEqual("Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (urd)", () => {
		const samples = [
			"Sus 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Macc (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (urd)", () => {
		expect(p.parse("2Macc 1:1").osis()).toEqual("2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (urd)", () => {
		const samples = [
			"2Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3Macc (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (urd)", () => {
		expect(p.parse("3Macc 1:1").osis()).toEqual("3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (urd)", () => {
		const samples = [
			"3Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 4Macc (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (urd)", () => {
		expect(p.parse("4Macc 1:1").osis()).toEqual("4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (urd)", () => {
		const samples = [
			"4Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Macc (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (urd)", () => {
		expect(p.parse("1Macc 1:1").osis()).toEqual("1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (urd)", () => {
		const samples = [
			"1Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle ranges (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (urd)", () => {
		expect(p.parse("Titus 1:1 تا 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Matt 1تا2").osis()).toEqual("Matt.1-Matt.2");
		expect(p.parse("Phlm 2 تا 3").osis()).toEqual("Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (urd)", () => {
		expect(p.parse("Titus 1:1, باب 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 باب 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, ابواب 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 ابواب 6").osis()).toEqual("Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (urd)", () => {
		expect(p.parse("Exod 1:1 آیت 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm آیت 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 آیات 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm آیات 6").osis()).toEqual("Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (urd)", () => {
		expect(p.parse("Exod 1:1 ، 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 ، 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 ؛ 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 ؛ 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 ۔ 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 ۔ 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (urd)", () => {
		expect(p.parse("Ps 3 title, 4:2, 5:title").osis()).toEqual("Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (urd)", () => {
		expect(p.parse("Rev 3ff, 4:2ff").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (urd)", () => {
		expect(p.parse("Lev 1 (ERV)").osis_and_translations()).toEqual([["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (urd)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("اوّل یوحنّا تا تیسرا یوحنّا").osis()).toEqual("1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (urd)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("—Matt—").osis()).toEqual("Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("“Matt 1:1”").osis()).toEqual("Matt.1.1");
	});
});
