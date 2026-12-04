"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/fas.js";

describe("Localized book Gen (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (fas)", () => {
		expect(p.parse("Pedaiyeshh 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Pedaiyishe 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Pidaayishe 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Pedaayesh 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Pedaiyesh 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Pidaayesh 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Pidaiyesh 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Pidaiyish 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Pidayesh 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("pedāyesh 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Pedaish 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Pedyesh 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Pidaish 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پيدايشه 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پيدايیش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیداىیش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدايشه 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدايیش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدایىش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پيدايش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پيدایش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیداىش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدايش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدایث 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدایس 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدایش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدایچ 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدایژ 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("pedāy 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیداش 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدای 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("pedā 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پیدا 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gen 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پید 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("پی 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (fas)", () => {
		const samples = [
			"Pedaiyeshh 1:1",
			"Pedaiyishe 1:1",
			"Pidaayishe 1:1",
			"Pedaayesh 1:1",
			"Pedaiyesh 1:1",
			"Pidaayesh 1:1",
			"Pidaiyesh 1:1",
			"Pidaiyish 1:1",
			"Pidayesh 1:1",
			"pedāyesh 1:1",
			"Pedaish 1:1",
			"Pedyesh 1:1",
			"Pidaish 1:1",
			"پيدايشه 1:1",
			"پيدايیش 1:1",
			"پیداىیش 1:1",
			"پیدايشه 1:1",
			"پیدايیش 1:1",
			"پیدایىش 1:1",
			"پيدايش 1:1",
			"پيدایش 1:1",
			"پیداىش 1:1",
			"پیدايش 1:1",
			"پیدایث 1:1",
			"پیدایس 1:1",
			"پیدایش 1:1",
			"پیدایچ 1:1",
			"پیدایژ 1:1",
			"pedāy 1:1",
			"پیداش 1:1",
			"پیدای 1:1",
			"pedā 1:1",
			"پیدا 1:1",
			"Gen 1:1",
			"پید 1:1",
			"پی 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (fas)", () => {
		expect(p.parse("Khorojeh 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Khoroouj 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Kharooj 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Khoroje 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Khorojy 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Khorooj 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("khorojī 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Khoroj 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Khoruj 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Khrawj 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Khrooj 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Khrouj 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("khoroj 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("khorro 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("khorj 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("khorr 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خراوج 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خراوچ 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خراوژ 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خروجه 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خروجی 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خرووج 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خرووچ 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خرووژ 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خروُج 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exod 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خراج 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خروج 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خرود 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خروچ 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خروژ 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خرُج 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خرج 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خرو 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("خر 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (fas)", () => {
		const samples = [
			"Khorojeh 1:1",
			"Khoroouj 1:1",
			"Kharooj 1:1",
			"Khoroje 1:1",
			"Khorojy 1:1",
			"Khorooj 1:1",
			"khorojī 1:1",
			"Khoroj 1:1",
			"Khoruj 1:1",
			"Khrawj 1:1",
			"Khrooj 1:1",
			"Khrouj 1:1",
			"khoroj 1:1",
			"khorro 1:1",
			"khorj 1:1",
			"khorr 1:1",
			"خراوج 1:1",
			"خراوچ 1:1",
			"خراوژ 1:1",
			"خروجه 1:1",
			"خروجی 1:1",
			"خرووج 1:1",
			"خرووچ 1:1",
			"خرووژ 1:1",
			"خروُج 1:1",
			"Exod 1:1",
			"خراج 1:1",
			"خروج 1:1",
			"خرود 1:1",
			"خروچ 1:1",
			"خروژ 1:1",
			"خرُج 1:1",
			"خرج 1:1",
			"خرو 1:1",
			"خر 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bel (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (fas)", () => {
		expect(p.parse("Bel and the Dragon 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel 1:1").osis()).toEqual("Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (fas)", () => {
		const samples = [
			"Bel and the Dragon 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (fas)", () => {
		expect(p.parse("لاویان‌ها‌ها 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Laviyan-haa 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lawiyan-haa 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاءویان-ها 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاءویان‌ها 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لائویان-ها 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاوویان‌ها 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاءوی-یان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاؤیان-ها 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاویان‌ها 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Laawiyan 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lavvyian 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاؤی-یان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاو-ویان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاوي-یان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاوی-یان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لويان‌ها 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لویان-ها 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Laawian 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lavayan 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lavvian 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lavyyan 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lawayan 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Laweyan 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lawiyan 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lawiyān 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lawyaan 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("laviyan 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("lawiyān 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("lōviyān 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لا-ویان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاءویان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لائویان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاوئیان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاوویان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاویاان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاویانن 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاویانه 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاویانی 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاوییان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لوي-یان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لوی-یان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لَوييان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لَوَیان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لَوِیان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لَوْیان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لَویَان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lavian 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lavyan 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lavyān 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lawian 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("lawiān 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لآویان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاؤیان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاويان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاوی-ن 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاویان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاویین 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لوویان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لَویان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لُویان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("lawiy 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("leviy 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاویت 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاوین 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لوئین 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لويان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لویان 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lavi 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lavy 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("lawi 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاوی 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lev 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("law 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لاو 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لوي 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لوی 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("لا 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (fas)", () => {
		const samples = [
			"لاویان‌ها‌ها 1:1",
			"Laviyan-haa 1:1",
			"Lawiyan-haa 1:1",
			"لاءویان-ها 1:1",
			"لاءویان‌ها 1:1",
			"لائویان-ها 1:1",
			"لاوویان‌ها 1:1",
			"لاءوی-یان 1:1",
			"لاؤیان-ها 1:1",
			"لاویان‌ها 1:1",
			"Laawiyan 1:1",
			"Lavvyian 1:1",
			"لاؤی-یان 1:1",
			"لاو-ویان 1:1",
			"لاوي-یان 1:1",
			"لاوی-یان 1:1",
			"لويان‌ها 1:1",
			"لویان-ها 1:1",
			"Laawian 1:1",
			"Lavayan 1:1",
			"Lavvian 1:1",
			"Lavyyan 1:1",
			"Lawayan 1:1",
			"Laweyan 1:1",
			"Lawiyan 1:1",
			"Lawiyān 1:1",
			"Lawyaan 1:1",
			"laviyan 1:1",
			"lawiyān 1:1",
			"lōviyān 1:1",
			"لا-ویان 1:1",
			"لاءویان 1:1",
			"لائویان 1:1",
			"لاوئیان 1:1",
			"لاوویان 1:1",
			"لاویاان 1:1",
			"لاویانن 1:1",
			"لاویانه 1:1",
			"لاویانی 1:1",
			"لاوییان 1:1",
			"لوي-یان 1:1",
			"لوی-یان 1:1",
			"لَوييان 1:1",
			"لَوَیان 1:1",
			"لَوِیان 1:1",
			"لَوْیان 1:1",
			"لَویَان 1:1",
			"Lavian 1:1",
			"Lavyan 1:1",
			"Lavyān 1:1",
			"Lawian 1:1",
			"lawiān 1:1",
			"لآویان 1:1",
			"لاؤیان 1:1",
			"لاويان 1:1",
			"لاوی-ن 1:1",
			"لاویان 1:1",
			"لاویین 1:1",
			"لوویان 1:1",
			"لَویان 1:1",
			"لُویان 1:1",
			"lawiy 1:1",
			"leviy 1:1",
			"لاویت 1:1",
			"لاوین 1:1",
			"لوئین 1:1",
			"لويان 1:1",
			"لویان 1:1",
			"Lavi 1:1",
			"Lavy 1:1",
			"lawi 1:1",
			"لاوی 1:1",
			"Lev 1:1",
			"law 1:1",
			"لاو 1:1",
			"لوي 1:1",
			"لوی 1:1",
			"لا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (fas)", () => {
		expect(p.parse("A'edaad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("A’edaad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("E'edaad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("E’edaad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("adadiān 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("A'daad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Aedaad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Aedada 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Aedadd 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("A’daad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("E'daad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("E’daad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعدااد 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعدادد 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعداده 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعدادی 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعداود 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعدداد 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("A'dad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("A’dad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Eadad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("adadi 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("adadī 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعتاد 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعدات 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعداد 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعداذ 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعداز 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Adad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("adad 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعاد 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعدا 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعدد 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("عداد 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Num 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("اعد 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (fas)", () => {
		const samples = [
			"A'edaad 1:1",
			"A’edaad 1:1",
			"E'edaad 1:1",
			"E’edaad 1:1",
			"adadiān 1:1",
			"A'daad 1:1",
			"Aedaad 1:1",
			"Aedada 1:1",
			"Aedadd 1:1",
			"A’daad 1:1",
			"E'daad 1:1",
			"E’daad 1:1",
			"اعدااد 1:1",
			"اعدادد 1:1",
			"اعداده 1:1",
			"اعدادی 1:1",
			"اعداود 1:1",
			"اعدداد 1:1",
			"A'dad 1:1",
			"A’dad 1:1",
			"Eadad 1:1",
			"adadi 1:1",
			"adadī 1:1",
			"اعتاد 1:1",
			"اعدات 1:1",
			"اعداد 1:1",
			"اعداذ 1:1",
			"اعداز 1:1",
			"Adad 1:1",
			"adad 1:1",
			"اعاد 1:1",
			"اعدا 1:1",
			"اعدد 1:1",
			"عداد 1:1",
			"Num 1:1",
			"اعد 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sir (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (fas)", () => {
		expect(p.parse("Sirach 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sir 1:1").osis()).toEqual("Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (fas)", () => {
		const samples = [
			"Sirach 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Wis (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (fas)", () => {
		expect(p.parse("Wisdom 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wis 1:1").osis()).toEqual("Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (fas)", () => {
		const samples = [
			"Wisdom 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (fas)", () => {
		expect(p.parse("Marathi Erm'yaah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Erm’yaah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Eryaiyah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Irm'yaah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Irm’yaah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Ermeyah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Ermiyah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Eryaiya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Eryiaah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Eryiaha 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Irmeyah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Irmiyah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌نامه-ها-ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌نامه‌ها‌ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Erm'ya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Ermeia 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Ermeya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Ermiaa 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Ermiya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Erm’ya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Eryaah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Eryaha 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Eryeia 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Eryiaa 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Irm'ya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Irmeia 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Irmeya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Irmiaa 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Irmiya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Irm’ya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-nameh-haa 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-nameha-ha 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ‌نامه‌سرایی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمی یا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمی یه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمیاءه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمیاءى 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمیائه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمیائی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Ermia 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Eryaa 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Eryah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Irmia 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-nameh-ha 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Sougnaameh-ha 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه-ها-ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌سرایی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌نگاری 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌ها‌ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ‌نامه‌نگار 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ارمي یا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ارمی یا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ارمیاءی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ارمیائه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرم یا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمياا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمیاء 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمیاا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمیاه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمیاى 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمییا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمییه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه-نامه‌های 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌سرایی‌ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi Erya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-naameha 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-name-ee 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-name-ha 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-nameh-y 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Sougnaame-ee 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Sougnaameh-y 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌خوان 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌نویس 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌نگار 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ‌نامه‌های 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ارم یا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ارمیاه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ارمییا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ارمییه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرميا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرميه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمیا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمیه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی اِرمیى 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه-نامه‌ای 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه-نامه‌ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌نامه-ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌نامه‌ای 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌نامه‌ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathieyah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiyaah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiyyah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Sogh-naameh 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-name-y 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-nameha 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Sougnaameha 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ نامه-ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ نامه‌ای 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ نامه‌ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌های 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌گری 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ‌نامه-ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ‌نامه‌ای 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ‌نامه‌ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ‌نامه‌گو 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ارميا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ارمیا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ارمیه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ارمیى 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه-گری‌ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌نامه‌ی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌گو‌یان 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marath'iya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi'ya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathieya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiy'a 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiyah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiyeh 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiyya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiy’a 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi’ya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marath’iya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-naame 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-namee 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-nameh 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Sougnaameh 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه-ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌ات 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌ای 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌گو 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ‌نامه‌ی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثییئ یی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه-ها-ای 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه-ها-ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌ای-ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌خوانی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌سرایی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌نویسی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌ها‌ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌گرایی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marath'iy 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi'i 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiah 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathieh 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiey 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiya 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiye 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiyy 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi’i 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marath’iy 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Sogh-name 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soug-name 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه‌ی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ‌سرایی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ‌نویسی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ییئ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ییا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی ییه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیئ یا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیئ یه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیئ یی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیى یه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیى یی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیی یا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیی یه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه نامه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه-نامه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌خوان 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌سرای 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌نامه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌نویس 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathia 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathie 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathiy 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Nooha-ha 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Soghnama 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("marzīyeh 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ نامه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ‌نامه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی یا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی یه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی یى 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی یی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیاءه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیائه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیائی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثییئه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌های 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌گری 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Marathi 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگنامه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("سوگ‌گری 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثئیه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیئه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیاء 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیاه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیهه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیىه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثییئ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثییا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثییه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه-ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌ات 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌ای 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌ها 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌گر 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه‌گو 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراتهی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثئی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثيه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثيى 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیئ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثیى 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Nooha 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Nouhe 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("āheng 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراتی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثئ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثى 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثي 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراثی 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مراث 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوحه 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lam 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("مرا 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نوح 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("āh 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("نو 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (fas)", () => {
		const samples = [
			"Marathi Erm'yaah 1:1",
			"Marathi Erm’yaah 1:1",
			"Marathi Eryaiyah 1:1",
			"Marathi Irm'yaah 1:1",
			"Marathi Irm’yaah 1:1",
			"Marathi Ermeyah 1:1",
			"Marathi Ermiyah 1:1",
			"Marathi Eryaiya 1:1",
			"Marathi Eryiaah 1:1",
			"Marathi Eryiaha 1:1",
			"Marathi Irmeyah 1:1",
			"Marathi Irmiyah 1:1",
			"نوحه‌نامه-ها-ها 1:1",
			"نوحه‌نامه‌ها‌ها 1:1",
			"Marathi Erm'ya 1:1",
			"Marathi Ermeia 1:1",
			"Marathi Ermeya 1:1",
			"Marathi Ermiaa 1:1",
			"Marathi Ermiya 1:1",
			"Marathi Erm’ya 1:1",
			"Marathi Eryaah 1:1",
			"Marathi Eryaha 1:1",
			"Marathi Eryeia 1:1",
			"Marathi Eryiaa 1:1",
			"Marathi Irm'ya 1:1",
			"Marathi Irmeia 1:1",
			"Marathi Irmeya 1:1",
			"Marathi Irmiaa 1:1",
			"Marathi Irmiya 1:1",
			"Marathi Irm’ya 1:1",
			"Soug-nameh-haa 1:1",
			"Soug-nameha-ha 1:1",
			"سوگ‌نامه‌سرایی 1:1",
			"مراثی اِرمی یا 1:1",
			"مراثی اِرمی یه 1:1",
			"مراثی اِرمیاءه 1:1",
			"مراثی اِرمیاءى 1:1",
			"مراثی اِرمیائه 1:1",
			"مراثی اِرمیائی 1:1",
			"Marathi Ermia 1:1",
			"Marathi Eryaa 1:1",
			"Marathi Eryah 1:1",
			"Marathi Irmia 1:1",
			"Soug-nameh-ha 1:1",
			"Sougnaameh-ha 1:1",
			"سوگنامه-ها-ها 1:1",
			"سوگنامه‌سرایی 1:1",
			"سوگنامه‌نگاری 1:1",
			"سوگنامه‌ها‌ها 1:1",
			"سوگ‌نامه‌نگار 1:1",
			"مراثی ارمي یا 1:1",
			"مراثی ارمی یا 1:1",
			"مراثی ارمیاءی 1:1",
			"مراثی ارمیائه 1:1",
			"مراثی اِرم یا 1:1",
			"مراثی اِرمياا 1:1",
			"مراثی اِرمیاء 1:1",
			"مراثی اِرمیاا 1:1",
			"مراثی اِرمیاه 1:1",
			"مراثی اِرمیاى 1:1",
			"مراثی اِرمییا 1:1",
			"مراثی اِرمییه 1:1",
			"نوحه-نامه‌های 1:1",
			"نوحه‌سرایی‌ها 1:1",
			"Marathi Erya 1:1",
			"Soug-naameha 1:1",
			"Soug-name-ee 1:1",
			"Soug-name-ha 1:1",
			"Soug-nameh-y 1:1",
			"Sougnaame-ee 1:1",
			"Sougnaameh-y 1:1",
			"سوگنامه‌خوان 1:1",
			"سوگنامه‌نویس 1:1",
			"سوگنامه‌نگار 1:1",
			"سوگ‌نامه‌های 1:1",
			"مراثی ارم یا 1:1",
			"مراثی ارمیاه 1:1",
			"مراثی ارمییا 1:1",
			"مراثی ارمییه 1:1",
			"مراثی اِرميا 1:1",
			"مراثی اِرميه 1:1",
			"مراثی اِرمیا 1:1",
			"مراثی اِرمیه 1:1",
			"مراثی اِرمیى 1:1",
			"نوحه-نامه‌ای 1:1",
			"نوحه-نامه‌ها 1:1",
			"نوحه‌نامه-ها 1:1",
			"نوحه‌نامه‌ای 1:1",
			"نوحه‌نامه‌ها 1:1",
			"Marathieyah 1:1",
			"Marathiyaah 1:1",
			"Marathiyyah 1:1",
			"Sogh-naameh 1:1",
			"Soug-name-y 1:1",
			"Soug-nameha 1:1",
			"Sougnaameha 1:1",
			"سوگ نامه-ها 1:1",
			"سوگ نامه‌ای 1:1",
			"سوگ نامه‌ها 1:1",
			"سوگنامه‌های 1:1",
			"سوگنامه‌گری 1:1",
			"سوگ‌نامه-ها 1:1",
			"سوگ‌نامه‌ای 1:1",
			"سوگ‌نامه‌ها 1:1",
			"سوگ‌نامه‌گو 1:1",
			"مراثی ارميا 1:1",
			"مراثی ارمیا 1:1",
			"مراثی ارمیه 1:1",
			"مراثی ارمیى 1:1",
			"نوحه-گری‌ها 1:1",
			"نوحه‌نامه‌ی 1:1",
			"نوحه‌گو‌یان 1:1",
			"Marath'iya 1:1",
			"Marathi'ya 1:1",
			"Marathieya 1:1",
			"Marathiy'a 1:1",
			"Marathiyah 1:1",
			"Marathiyeh 1:1",
			"Marathiyya 1:1",
			"Marathiy’a 1:1",
			"Marathi’ya 1:1",
			"Marath’iya 1:1",
			"Soug-naame 1:1",
			"Soug-namee 1:1",
			"Soug-nameh 1:1",
			"Sougnaameh 1:1",
			"سوگنامه-ها 1:1",
			"سوگنامه‌ات 1:1",
			"سوگنامه‌ای 1:1",
			"سوگنامه‌ها 1:1",
			"سوگنامه‌گو 1:1",
			"سوگ‌نامه‌ی 1:1",
			"مراثییئ یی 1:1",
			"نوحه-ها-ای 1:1",
			"نوحه-ها-ها 1:1",
			"نوحه‌ای-ها 1:1",
			"نوحه‌خوانی 1:1",
			"نوحه‌سرایی 1:1",
			"نوحه‌نویسی 1:1",
			"نوحه‌ها‌ها 1:1",
			"نوحه‌گرایی 1:1",
			"Marath'iy 1:1",
			"Marathi'i 1:1",
			"Marathiah 1:1",
			"Marathieh 1:1",
			"Marathiey 1:1",
			"Marathiya 1:1",
			"Marathiye 1:1",
			"Marathiyy 1:1",
			"Marathi’i 1:1",
			"Marath’iy 1:1",
			"Sogh-name 1:1",
			"Soug-name 1:1",
			"سوگنامه‌ی 1:1",
			"سوگ‌سرایی 1:1",
			"سوگ‌نویسی 1:1",
			"مراثی ییئ 1:1",
			"مراثی ییا 1:1",
			"مراثی ییه 1:1",
			"مراثیئ یا 1:1",
			"مراثیئ یه 1:1",
			"مراثیئ یی 1:1",
			"مراثیى یه 1:1",
			"مراثیى یی 1:1",
			"مراثیی یا 1:1",
			"مراثیی یه 1:1",
			"نوحه نامه 1:1",
			"نوحه-نامه 1:1",
			"نوحه‌خوان 1:1",
			"نوحه‌سرای 1:1",
			"نوحه‌نامه 1:1",
			"نوحه‌نویس 1:1",
			"Marathia 1:1",
			"Marathie 1:1",
			"Marathiy 1:1",
			"Nooha-ha 1:1",
			"Soghnama 1:1",
			"marzīyeh 1:1",
			"سوگ نامه 1:1",
			"سوگ‌نامه 1:1",
			"مراثی یا 1:1",
			"مراثی یه 1:1",
			"مراثی یى 1:1",
			"مراثی یی 1:1",
			"مراثیاءه 1:1",
			"مراثیائه 1:1",
			"مراثیائی 1:1",
			"مراثییئه 1:1",
			"نوحه‌های 1:1",
			"نوحه‌گری 1:1",
			"Marathi 1:1",
			"سوگنامه 1:1",
			"سوگ‌گری 1:1",
			"مراثئیه 1:1",
			"مراثیئه 1:1",
			"مراثیاء 1:1",
			"مراثیاه 1:1",
			"مراثیها 1:1",
			"مراثیهه 1:1",
			"مراثیىه 1:1",
			"مراثییئ 1:1",
			"مراثییا 1:1",
			"مراثییه 1:1",
			"نوحه-ها 1:1",
			"نوحه‌ات 1:1",
			"نوحه‌ای 1:1",
			"نوحه‌ها 1:1",
			"نوحه‌گر 1:1",
			"نوحه‌گو 1:1",
			"مراتهی 1:1",
			"مراثئی 1:1",
			"مراثيه 1:1",
			"مراثيى 1:1",
			"مراثیئ 1:1",
			"مراثیا 1:1",
			"مراثیه 1:1",
			"مراثیى 1:1",
			"Nooha 1:1",
			"Nouhe 1:1",
			"āheng 1:1",
			"مراتی 1:1",
			"مراثئ 1:1",
			"مراثى 1:1",
			"مراثي 1:1",
			"مراثی 1:1",
			"مراث 1:1",
			"نوحه 1:1",
			"Lam 1:1",
			"مرا 1:1",
			"نوح 1:1",
			"āh 1:1",
			"نو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book EpJer (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (fas)", () => {
		expect(p.parse("Epistle of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Ep Jer 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("EpJer 1:1").osis()).toEqual("EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (fas)", () => {
		const samples = [
			"Epistle of Jeremiah 1:1",
			"Ep Jer 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (fas)", () => {
		expect(p.parse("makaashfehi 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makaashfevo 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashefiah 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukaashfehi 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukaashfevo 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashefiah 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makaashfaa 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makaashfah 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makaashfey 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makaashfiy 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makashefaa 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makashefah 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makashefeh 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makashefei 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makashefey 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makashefiy 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makashephi 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makaaashfe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makaashefa 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makaashfea 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makaashfeh 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashaafi 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashafeh 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashefah 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashefia 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashefie 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashefii 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashfeha 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukaashefa 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukaashfea 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukaashfeh 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashaafi 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashafeh 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashefah 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashefia 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashefie 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashefii 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashfeha 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makaashfa 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makaashfe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makaashfi 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makashefa 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makashefe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makashefi 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makashefy 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Mekaashfe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Mikashefe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makaashfa 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makahshfe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashafi 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashafo 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makasheef 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashefa 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashefe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashefi 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashefo 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashfea 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashfei 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashhfe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makshaafe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makshafah 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukaashfa 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashafo 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashefa 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashefe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashefi 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashfea 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukshafah 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makaashf 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Makashef 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makashfe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makhsafe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("makshafe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukashfe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("mukshafe 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("vāhyūnn 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("yūhannā 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفات 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفةٔ 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفها 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفهه 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفهو 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفهٔ 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفهی 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفيه 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفیه 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("vāhyūn 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مكاشفه 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفا 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفة 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفه 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفى 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفہ 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشفی 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکشفاه 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("vāhyū 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاشف 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکشفه 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("vāhy 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکاش 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Rev 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("vāh 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکا 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مکش 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("مک 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (fas)", () => {
		const samples = [
			"makaashfehi 1:1",
			"makaashfevo 1:1",
			"makashefiah 1:1",
			"mukaashfehi 1:1",
			"mukaashfevo 1:1",
			"mukashefiah 1:1",
			"Makaashfaa 1:1",
			"Makaashfah 1:1",
			"Makaashfey 1:1",
			"Makaashfiy 1:1",
			"Makashefaa 1:1",
			"Makashefah 1:1",
			"Makashefeh 1:1",
			"Makashefei 1:1",
			"Makashefey 1:1",
			"Makashefiy 1:1",
			"Makashephi 1:1",
			"makaaashfe 1:1",
			"makaashefa 1:1",
			"makaashfea 1:1",
			"makaashfeh 1:1",
			"makashaafi 1:1",
			"makashafeh 1:1",
			"makashefah 1:1",
			"makashefia 1:1",
			"makashefie 1:1",
			"makashefii 1:1",
			"makashfeha 1:1",
			"mukaashefa 1:1",
			"mukaashfea 1:1",
			"mukaashfeh 1:1",
			"mukashaafi 1:1",
			"mukashafeh 1:1",
			"mukashefah 1:1",
			"mukashefia 1:1",
			"mukashefie 1:1",
			"mukashefii 1:1",
			"mukashfeha 1:1",
			"Makaashfa 1:1",
			"Makaashfe 1:1",
			"Makaashfi 1:1",
			"Makashefa 1:1",
			"Makashefe 1:1",
			"Makashefi 1:1",
			"Makashefy 1:1",
			"Mekaashfe 1:1",
			"Mikashefe 1:1",
			"makaashfa 1:1",
			"makahshfe 1:1",
			"makashafi 1:1",
			"makashafo 1:1",
			"makasheef 1:1",
			"makashefa 1:1",
			"makashefe 1:1",
			"makashefi 1:1",
			"makashefo 1:1",
			"makashfea 1:1",
			"makashfei 1:1",
			"makashhfe 1:1",
			"makshaafe 1:1",
			"makshafah 1:1",
			"mukaashfa 1:1",
			"mukashafo 1:1",
			"mukashefa 1:1",
			"mukashefe 1:1",
			"mukashefi 1:1",
			"mukashfea 1:1",
			"mukshafah 1:1",
			"Makaashf 1:1",
			"Makashef 1:1",
			"makashfe 1:1",
			"makhsafe 1:1",
			"makshafe 1:1",
			"mukashfe 1:1",
			"mukshafe 1:1",
			"vāhyūnn 1:1",
			"yūhannā 1:1",
			"مکاشفات 1:1",
			"مکاشفةٔ 1:1",
			"مکاشفها 1:1",
			"مکاشفهه 1:1",
			"مکاشفهو 1:1",
			"مکاشفهٔ 1:1",
			"مکاشفهی 1:1",
			"مکاشفيه 1:1",
			"مکاشفیه 1:1",
			"vāhyūn 1:1",
			"مكاشفه 1:1",
			"مکاشفا 1:1",
			"مکاشفة 1:1",
			"مکاشفه 1:1",
			"مکاشفى 1:1",
			"مکاشفہ 1:1",
			"مکاشفی 1:1",
			"مکشفاه 1:1",
			"vāhyū 1:1",
			"مکاشف 1:1",
			"مکشفه 1:1",
			"vāhy 1:1",
			"مکاش 1:1",
			"Rev 1:1",
			"vāh 1:1",
			"مکا 1:1",
			"مکش 1:1",
			"مک 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrMan (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (fas)", () => {
		expect(p.parse("Prayer of Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Pr Man 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("PrMan 1:1").osis()).toEqual("PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (fas)", () => {
		const samples = [
			"Prayer of Manasseh 1:1",
			"Pr Man 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (fas)", () => {
		expect(p.parse("Dovom Thessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Thessalonikeans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Thessalonikians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tessalonikeans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tessalonikians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomThessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomThessalonikeans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomThessalonikians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tessalonicyan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tessalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tessalonikyan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Thesalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Thessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Thessalonikan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom tessalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom tessalonikyan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTessalonikeans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTessalonikians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Thessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Thessalonikeans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Thessalonikians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tesalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tessalonikan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tessalonikee 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Thessalonici 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Thessalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tsalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTessalonicyan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTessalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTessalonikyan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomThesalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomThessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomThessalonikan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovomtessalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovomtessalonikyan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("dovvom tsālūnīkiān 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonikeans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonikians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tessalonikeans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tessalonikians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoThessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoThessalonikeans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoThessalonikians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tessalonici 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tessalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tsalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTesalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTessalonikan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTessalonikee 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomThessalonici 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomThessalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTsalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tessalonikeans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tessalonikians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thessalonikeans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thessalonikians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tessalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Thesalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Thessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Thessalonikan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do tessalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do tessalonikyan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTessalonikeans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTessalonikians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tsalonikee 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTessalonici 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTessalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTsalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم تسالونيکيانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم تسالونيکیانی 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم تسالونیکیانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم تسالونیکیانی 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tessalonicyan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tessalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tessalonikyan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonikan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tessalonikeans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tessalonikians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tesalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tessalonikan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tessalonikee 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Thessalonici 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Thessalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tsalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTessalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoThesalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoThessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoThessalonikan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dotessalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dotessalonikyan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Dovom Tsaloniki 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTsalonikee 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دو تسالونيکيانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دو تسالونیکیانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم تسالونيکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم تسالونيکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم تسالونیکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوم تسالونیکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دومتسالونيکيانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دومتسالونيکیانی 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دومتسالونیکیانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دومتسالونیکیانی 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tesalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tessalonikan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tessalonikee 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonici 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tsalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 تسالونيکيانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 تسالونيکیانی 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 تسالونیکیانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 تسالونیکیانی 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tessalonicyan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tessalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tessalonikyan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thesalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thessalonikan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tessalonici 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tessalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tsalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTesalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTessalonikan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTessalonikee 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoThessalonici 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoThessalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTsalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomTsaloniki 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دو تسالونيکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دو تسالونيکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دو تسالونیکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دو تسالونیکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوتسالونيکيانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوتسالونیکیانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دومتسالونيکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دومتسالونيکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دومتسالونیکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دومتسالونیکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲ تسالونيکيانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲ تسالونيکیانی 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲ تسالونیکیانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲ تسالونیکیانی 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tessalonici 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tessalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tsalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 تسالونيکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 تسالونيکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 تسالونیکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 تسالونیکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tesalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tessalonikan 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tessalonikee 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thessalonici 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thessalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tsalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2تسالونيکيانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2تسالونيکیانی 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2تسالونیکیانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2تسالونیکیانی 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tsalonikee 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTessalonici 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTessalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTsalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوتسالونيکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوتسالونيکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوتسالونیکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دوتسالونیکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲ تسالونيکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲ تسالونيکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲ تسالونیکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲ تسالونیکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تسالونيکيانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تسالونيکیانی 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تسالونیکیانه 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تسالونیکیانی 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tsalonikee 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tessalonici 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tessalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tsalonikian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2تسالونيکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2تسالونيکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2تسالونیکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2تسالونیکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Do Tsaloniki 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTsalonikee 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تسالونيکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تسالونيکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تسالونیکيان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تسالونیکیان 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tsaloniki 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tsalonikee 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DoTsaloniki 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tsaloniki 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("DovomThess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("dovvomts 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2tsln 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2تسلن 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("دومتس 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲tsln 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تسال 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تسلن 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2tsl 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2tsā 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2تسا 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2تسل 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲tsl 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تسا 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تسل 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2ts 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2تس 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲ts 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("۲تس 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (fas)", () => {
		const samples = [
			"Dovom Thessalonicians 1:1",
			"Dovom Thessalonikeans 1:1",
			"Dovom Thessalonikians 1:1",
			"Dovom Tessalonikeans 1:1",
			"Dovom Tessalonikians 1:1",
			"DovomThessalonicians 1:1",
			"DovomThessalonikeans 1:1",
			"DovomThessalonikians 1:1",
			"Dovom Tessalonicyan 1:1",
			"Dovom Tessalonikian 1:1",
			"Dovom Tessalonikyan 1:1",
			"Dovom Thesalonikian 1:1",
			"Dovom Thessalonians 1:1",
			"Dovom Thessalonikan 1:1",
			"Dovom tessalonikian 1:1",
			"Dovom tessalonikyan 1:1",
			"DovomTessalonikeans 1:1",
			"DovomTessalonikians 1:1",
			"Do Thessalonicians 1:1",
			"Do Thessalonikeans 1:1",
			"Do Thessalonikians 1:1",
			"Dovom Tesalonikian 1:1",
			"Dovom Tessalonians 1:1",
			"Dovom Tessalonikan 1:1",
			"Dovom Tessalonikee 1:1",
			"Dovom Thessalonici 1:1",
			"Dovom Thessalonika 1:1",
			"Dovom Tsalonicians 1:1",
			"DovomTessalonicyan 1:1",
			"DovomTessalonikian 1:1",
			"DovomTessalonikyan 1:1",
			"DovomThesalonikian 1:1",
			"DovomThessalonians 1:1",
			"DovomThessalonikan 1:1",
			"Dovomtessalonikian 1:1",
			"Dovomtessalonikyan 1:1",
			"dovvom tsālūnīkiān 1:1",
			"2 Thessalonicians 1:1",
			"2 Thessalonikeans 1:1",
			"2 Thessalonikians 1:1",
			"Do Tessalonikeans 1:1",
			"Do Tessalonikians 1:1",
			"DoThessalonicians 1:1",
			"DoThessalonikeans 1:1",
			"DoThessalonikians 1:1",
			"Dovom Tessalonici 1:1",
			"Dovom Tessalonika 1:1",
			"Dovom Tsalonikian 1:1",
			"DovomTesalonikian 1:1",
			"DovomTessalonians 1:1",
			"DovomTessalonikan 1:1",
			"DovomTessalonikee 1:1",
			"DovomThessalonici 1:1",
			"DovomThessalonika 1:1",
			"DovomTsalonicians 1:1",
			"2 Tessalonikeans 1:1",
			"2 Tessalonikians 1:1",
			"2Thessalonicians 1:1",
			"2Thessalonikeans 1:1",
			"2Thessalonikians 1:1",
			"Do Tessalonikian 1:1",
			"Do Thesalonikian 1:1",
			"Do Thessalonians 1:1",
			"Do Thessalonikan 1:1",
			"Do tessalonikian 1:1",
			"Do tessalonikyan 1:1",
			"DoTessalonikeans 1:1",
			"DoTessalonikians 1:1",
			"Dovom Tsalonikee 1:1",
			"DovomTessalonici 1:1",
			"DovomTessalonika 1:1",
			"DovomTsalonikian 1:1",
			"دوم تسالونيکيانه 1:1",
			"دوم تسالونيکیانی 1:1",
			"دوم تسالونیکیانه 1:1",
			"دوم تسالونیکیانی 1:1",
			"2 Tessalonicyan 1:1",
			"2 Tessalonikian 1:1",
			"2 Tessalonikyan 1:1",
			"2 Thesalonikian 1:1",
			"2 Thessalonians 1:1",
			"2 Thessalonikan 1:1",
			"2Tessalonikeans 1:1",
			"2Tessalonikians 1:1",
			"Do Tesalonikian 1:1",
			"Do Tessalonians 1:1",
			"Do Tessalonikan 1:1",
			"Do Tessalonikee 1:1",
			"Do Thessalonici 1:1",
			"Do Thessalonika 1:1",
			"Do Tsalonicians 1:1",
			"DoTessalonikian 1:1",
			"DoThesalonikian 1:1",
			"DoThessalonians 1:1",
			"DoThessalonikan 1:1",
			"Dotessalonikian 1:1",
			"Dotessalonikyan 1:1",
			"Dovom Tsaloniki 1:1",
			"DovomTsalonikee 1:1",
			"دو تسالونيکيانه 1:1",
			"دو تسالونیکیانه 1:1",
			"دوم تسالونيکيان 1:1",
			"دوم تسالونيکیان 1:1",
			"دوم تسالونیکيان 1:1",
			"دوم تسالونیکیان 1:1",
			"دومتسالونيکيانه 1:1",
			"دومتسالونيکیانی 1:1",
			"دومتسالونیکیانه 1:1",
			"دومتسالونیکیانی 1:1",
			"2 Tesalonikian 1:1",
			"2 Tessalonians 1:1",
			"2 Tessalonikan 1:1",
			"2 Tessalonikee 1:1",
			"2 Thessalonici 1:1",
			"2 Thessalonika 1:1",
			"2 Tsalonicians 1:1",
			"2 تسالونيکيانه 1:1",
			"2 تسالونيکیانی 1:1",
			"2 تسالونیکیانه 1:1",
			"2 تسالونیکیانی 1:1",
			"2Tessalonicyan 1:1",
			"2Tessalonikian 1:1",
			"2Tessalonikyan 1:1",
			"2Thesalonikian 1:1",
			"2Thessalonians 1:1",
			"2Thessalonikan 1:1",
			"Do Tessalonici 1:1",
			"Do Tessalonika 1:1",
			"Do Tsalonikian 1:1",
			"DoTesalonikian 1:1",
			"DoTessalonians 1:1",
			"DoTessalonikan 1:1",
			"DoTessalonikee 1:1",
			"DoThessalonici 1:1",
			"DoThessalonika 1:1",
			"DoTsalonicians 1:1",
			"DovomTsaloniki 1:1",
			"دو تسالونيکيان 1:1",
			"دو تسالونيکیان 1:1",
			"دو تسالونیکيان 1:1",
			"دو تسالونیکیان 1:1",
			"دوتسالونيکيانه 1:1",
			"دوتسالونیکیانه 1:1",
			"دومتسالونيکيان 1:1",
			"دومتسالونيکیان 1:1",
			"دومتسالونیکيان 1:1",
			"دومتسالونیکیان 1:1",
			"۲ تسالونيکيانه 1:1",
			"۲ تسالونيکیانی 1:1",
			"۲ تسالونیکیانه 1:1",
			"۲ تسالونیکیانی 1:1",
			"2 Tessalonici 1:1",
			"2 Tessalonika 1:1",
			"2 Tsalonikian 1:1",
			"2 تسالونيکيان 1:1",
			"2 تسالونيکیان 1:1",
			"2 تسالونیکيان 1:1",
			"2 تسالونیکیان 1:1",
			"2Tesalonikian 1:1",
			"2Tessalonians 1:1",
			"2Tessalonikan 1:1",
			"2Tessalonikee 1:1",
			"2Thessalonici 1:1",
			"2Thessalonika 1:1",
			"2Tsalonicians 1:1",
			"2تسالونيکيانه 1:1",
			"2تسالونيکیانی 1:1",
			"2تسالونیکیانه 1:1",
			"2تسالونیکیانی 1:1",
			"Do Tsalonikee 1:1",
			"DoTessalonici 1:1",
			"DoTessalonika 1:1",
			"DoTsalonikian 1:1",
			"دوتسالونيکيان 1:1",
			"دوتسالونيکیان 1:1",
			"دوتسالونیکيان 1:1",
			"دوتسالونیکیان 1:1",
			"۲ تسالونيکيان 1:1",
			"۲ تسالونيکیان 1:1",
			"۲ تسالونیکيان 1:1",
			"۲ تسالونیکیان 1:1",
			"۲تسالونيکيانه 1:1",
			"۲تسالونيکیانی 1:1",
			"۲تسالونیکیانه 1:1",
			"۲تسالونیکیانی 1:1",
			"2 Tsalonikee 1:1",
			"2Tessalonici 1:1",
			"2Tessalonika 1:1",
			"2Tsalonikian 1:1",
			"2تسالونيکيان 1:1",
			"2تسالونيکیان 1:1",
			"2تسالونیکيان 1:1",
			"2تسالونیکیان 1:1",
			"Do Tsaloniki 1:1",
			"DoTsalonikee 1:1",
			"۲تسالونيکيان 1:1",
			"۲تسالونيکیان 1:1",
			"۲تسالونیکيان 1:1",
			"۲تسالونیکیان 1:1",
			"2 Tsaloniki 1:1",
			"2Tsalonikee 1:1",
			"DoTsaloniki 1:1",
			"2Tsaloniki 1:1",
			"DovomThess 1:1",
			"dovvomts 1:1",
			"2Thess 1:1",
			"2tsln 1:1",
			"2تسلن 1:1",
			"دومتس 1:1",
			"۲tsln 1:1",
			"۲تسال 1:1",
			"۲تسلن 1:1",
			"2tsl 1:1",
			"2tsā 1:1",
			"2تسا 1:1",
			"2تسل 1:1",
			"۲tsl 1:1",
			"۲تسا 1:1",
			"۲تسل 1:1",
			"2ts 1:1",
			"2تس 1:1",
			"۲ts 1:1",
			"۲تس 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (fas)", () => {
		expect(p.parse("Avval Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Thessalonikeans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Thessalonikians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tessalonikeans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tessalonikians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalThessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalThessalonikeans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalThessalonikians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tessalonicyan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tessalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tessalonikyan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Thesalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Thessalonikan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval tessalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval tessalonikyan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTessalonikeans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTessalonikians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Thessalonikeans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Thessalonikians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tesalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tessalonikan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tessalonikee 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Thessalonici 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Thessalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tsalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTessalonicyan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTessalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTessalonikyan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalThesalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalThessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalThessalonikan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avvaltessalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avvaltessalonikyan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tessalonikeans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tessalonikians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekThessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekThessalonikeans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekThessalonikians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonikeans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonikians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tessalonici 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tessalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tsalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTesalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTessalonikan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTessalonikee 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalThessalonici 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalThessalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTsalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tessalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Thesalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Thessalonikan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek tessalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek tessalonikyan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTessalonikeans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTessalonikians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tessalonikeans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tessalonikians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thessalonikeans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thessalonikians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tsalonikee 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTessalonici 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTessalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTsalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tesalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tessalonikan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tessalonikee 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Thessalonici 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Thessalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tsalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTessalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekThesalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekThessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekThessalonikan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yektessalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yektessalonikyan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("avval tsālūnīkān 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اول تسالونيکيانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اول تسالونيکیانی 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اول تسالونیکیانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اول تسالونیکیانی 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tessalonicyan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tessalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tessalonikyan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonikan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tessalonikeans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tessalonikians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Avval Tsaloniki 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTsalonikee 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tessalonici 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tessalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tsalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTesalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTessalonikan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTessalonikee 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekThessalonici 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekThessalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTsalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اول تسالونيکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اول تسالونيکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اول تسالونیکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اول تسالونیکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اولتسالونيکيانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اولتسالونيکیانی 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اولتسالونیکیانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اولتسالونیکیانی 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("یک تسالونيکيانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("یک تسالونیکیانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tesalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tessalonikan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tessalonikee 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonici 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tsalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 تسالونيکيانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 تسالونيکیانی 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 تسالونیکیانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 تسالونیکیانی 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tessalonicyan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tessalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tessalonikyan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thesalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thessalonikan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalTsaloniki 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tsalonikee 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTessalonici 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTessalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTsalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اول تسالونیکان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اولتسالونيکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اولتسالونيکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اولتسالونیکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اولتسالونیکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("یک تسالونيکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("یک تسالونيکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("یک تسالونیکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("یک تسالونیکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("یکتسالونيکيانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("یکتسالونیکیانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱ تسالونيکيانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱ تسالونيکیانی 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱ تسالونیکیانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱ تسالونیکیانی 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tessalonici 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tessalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tsalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 تسالونيکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 تسالونيکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 تسالونیکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 تسالونیکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tesalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tessalonikan 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tessalonikee 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thessalonici 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thessalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tsalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تسالونيکيانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تسالونيکیانی 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تسالونیکیانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تسالونیکیانی 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Yek Tsaloniki 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTsalonikee 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("یکتسالونيکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("یکتسالونيکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("یکتسالونیکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("یکتسالونیکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱ تسالونيکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱ تسالونيکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱ تسالونیکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱ تسالونیکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسالونيکيانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسالونيکیانی 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسالونیکیانه 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسالونیکیانی 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tsalonikee 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tessalonici 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tessalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tsalonikian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تسالونيکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تسالونيکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تسالونیکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تسالونیکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("YekTsaloniki 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسالونيکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسالونيکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسالونیکيان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسالونیکیان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tsaloniki 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tsalonikee 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تسالونیکان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسالونیکان 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tsaloniki 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("AvvalThess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("avvalts 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1tsln 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تسلن 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("اولتس 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱tsln 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسال 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسلن 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1tsl 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1tsā 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تسا 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تسل 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱tsl 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسا 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تسل 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1ts 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1تس 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱ts 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("۱تس 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (fas)", () => {
		const samples = [
			"Avval Thessalonicians 1:1",
			"Avval Thessalonikeans 1:1",
			"Avval Thessalonikians 1:1",
			"Avval Tessalonikeans 1:1",
			"Avval Tessalonikians 1:1",
			"AvvalThessalonicians 1:1",
			"AvvalThessalonikeans 1:1",
			"AvvalThessalonikians 1:1",
			"Avval Tessalonicyan 1:1",
			"Avval Tessalonikian 1:1",
			"Avval Tessalonikyan 1:1",
			"Avval Thesalonikian 1:1",
			"Avval Thessalonians 1:1",
			"Avval Thessalonikan 1:1",
			"Avval tessalonikian 1:1",
			"Avval tessalonikyan 1:1",
			"AvvalTessalonikeans 1:1",
			"AvvalTessalonikians 1:1",
			"Yek Thessalonicians 1:1",
			"Yek Thessalonikeans 1:1",
			"Yek Thessalonikians 1:1",
			"Avval Tesalonikian 1:1",
			"Avval Tessalonians 1:1",
			"Avval Tessalonikan 1:1",
			"Avval Tessalonikee 1:1",
			"Avval Thessalonici 1:1",
			"Avval Thessalonika 1:1",
			"Avval Tsalonicians 1:1",
			"AvvalTessalonicyan 1:1",
			"AvvalTessalonikian 1:1",
			"AvvalTessalonikyan 1:1",
			"AvvalThesalonikian 1:1",
			"AvvalThessalonians 1:1",
			"AvvalThessalonikan 1:1",
			"Avvaltessalonikian 1:1",
			"Avvaltessalonikyan 1:1",
			"Yek Tessalonikeans 1:1",
			"Yek Tessalonikians 1:1",
			"YekThessalonicians 1:1",
			"YekThessalonikeans 1:1",
			"YekThessalonikians 1:1",
			"1 Thessalonicians 1:1",
			"1 Thessalonikeans 1:1",
			"1 Thessalonikians 1:1",
			"Avval Tessalonici 1:1",
			"Avval Tessalonika 1:1",
			"Avval Tsalonikian 1:1",
			"AvvalTesalonikian 1:1",
			"AvvalTessalonians 1:1",
			"AvvalTessalonikan 1:1",
			"AvvalTessalonikee 1:1",
			"AvvalThessalonici 1:1",
			"AvvalThessalonika 1:1",
			"AvvalTsalonicians 1:1",
			"Yek Tessalonikian 1:1",
			"Yek Thesalonikian 1:1",
			"Yek Thessalonians 1:1",
			"Yek Thessalonikan 1:1",
			"Yek tessalonikian 1:1",
			"Yek tessalonikyan 1:1",
			"YekTessalonikeans 1:1",
			"YekTessalonikians 1:1",
			"1 Tessalonikeans 1:1",
			"1 Tessalonikians 1:1",
			"1Thessalonicians 1:1",
			"1Thessalonikeans 1:1",
			"1Thessalonikians 1:1",
			"Avval Tsalonikee 1:1",
			"AvvalTessalonici 1:1",
			"AvvalTessalonika 1:1",
			"AvvalTsalonikian 1:1",
			"Yek Tesalonikian 1:1",
			"Yek Tessalonians 1:1",
			"Yek Tessalonikan 1:1",
			"Yek Tessalonikee 1:1",
			"Yek Thessalonici 1:1",
			"Yek Thessalonika 1:1",
			"Yek Tsalonicians 1:1",
			"YekTessalonikian 1:1",
			"YekThesalonikian 1:1",
			"YekThessalonians 1:1",
			"YekThessalonikan 1:1",
			"Yektessalonikian 1:1",
			"Yektessalonikyan 1:1",
			"avval tsālūnīkān 1:1",
			"اول تسالونيکيانه 1:1",
			"اول تسالونيکیانی 1:1",
			"اول تسالونیکیانه 1:1",
			"اول تسالونیکیانی 1:1",
			"1 Tessalonicyan 1:1",
			"1 Tessalonikian 1:1",
			"1 Tessalonikyan 1:1",
			"1 Thesalonikian 1:1",
			"1 Thessalonians 1:1",
			"1 Thessalonikan 1:1",
			"1Tessalonikeans 1:1",
			"1Tessalonikians 1:1",
			"Avval Tsaloniki 1:1",
			"AvvalTsalonikee 1:1",
			"Yek Tessalonici 1:1",
			"Yek Tessalonika 1:1",
			"Yek Tsalonikian 1:1",
			"YekTesalonikian 1:1",
			"YekTessalonians 1:1",
			"YekTessalonikan 1:1",
			"YekTessalonikee 1:1",
			"YekThessalonici 1:1",
			"YekThessalonika 1:1",
			"YekTsalonicians 1:1",
			"اول تسالونيکيان 1:1",
			"اول تسالونيکیان 1:1",
			"اول تسالونیکيان 1:1",
			"اول تسالونیکیان 1:1",
			"اولتسالونيکيانه 1:1",
			"اولتسالونيکیانی 1:1",
			"اولتسالونیکیانه 1:1",
			"اولتسالونیکیانی 1:1",
			"یک تسالونيکيانه 1:1",
			"یک تسالونیکیانه 1:1",
			"1 Tesalonikian 1:1",
			"1 Tessalonians 1:1",
			"1 Tessalonikan 1:1",
			"1 Tessalonikee 1:1",
			"1 Thessalonici 1:1",
			"1 Thessalonika 1:1",
			"1 Tsalonicians 1:1",
			"1 تسالونيکيانه 1:1",
			"1 تسالونيکیانی 1:1",
			"1 تسالونیکیانه 1:1",
			"1 تسالونیکیانی 1:1",
			"1Tessalonicyan 1:1",
			"1Tessalonikian 1:1",
			"1Tessalonikyan 1:1",
			"1Thesalonikian 1:1",
			"1Thessalonians 1:1",
			"1Thessalonikan 1:1",
			"AvvalTsaloniki 1:1",
			"Yek Tsalonikee 1:1",
			"YekTessalonici 1:1",
			"YekTessalonika 1:1",
			"YekTsalonikian 1:1",
			"اول تسالونیکان 1:1",
			"اولتسالونيکيان 1:1",
			"اولتسالونيکیان 1:1",
			"اولتسالونیکيان 1:1",
			"اولتسالونیکیان 1:1",
			"یک تسالونيکيان 1:1",
			"یک تسالونيکیان 1:1",
			"یک تسالونیکيان 1:1",
			"یک تسالونیکیان 1:1",
			"یکتسالونيکيانه 1:1",
			"یکتسالونیکیانه 1:1",
			"۱ تسالونيکيانه 1:1",
			"۱ تسالونيکیانی 1:1",
			"۱ تسالونیکیانه 1:1",
			"۱ تسالونیکیانی 1:1",
			"1 Tessalonici 1:1",
			"1 Tessalonika 1:1",
			"1 Tsalonikian 1:1",
			"1 تسالونيکيان 1:1",
			"1 تسالونيکیان 1:1",
			"1 تسالونیکيان 1:1",
			"1 تسالونیکیان 1:1",
			"1Tesalonikian 1:1",
			"1Tessalonians 1:1",
			"1Tessalonikan 1:1",
			"1Tessalonikee 1:1",
			"1Thessalonici 1:1",
			"1Thessalonika 1:1",
			"1Tsalonicians 1:1",
			"1تسالونيکيانه 1:1",
			"1تسالونيکیانی 1:1",
			"1تسالونیکیانه 1:1",
			"1تسالونیکیانی 1:1",
			"Yek Tsaloniki 1:1",
			"YekTsalonikee 1:1",
			"یکتسالونيکيان 1:1",
			"یکتسالونيکیان 1:1",
			"یکتسالونیکيان 1:1",
			"یکتسالونیکیان 1:1",
			"۱ تسالونيکيان 1:1",
			"۱ تسالونيکیان 1:1",
			"۱ تسالونیکيان 1:1",
			"۱ تسالونیکیان 1:1",
			"۱تسالونيکيانه 1:1",
			"۱تسالونيکیانی 1:1",
			"۱تسالونیکیانه 1:1",
			"۱تسالونیکیانی 1:1",
			"1 Tsalonikee 1:1",
			"1Tessalonici 1:1",
			"1Tessalonika 1:1",
			"1Tsalonikian 1:1",
			"1تسالونيکيان 1:1",
			"1تسالونيکیان 1:1",
			"1تسالونیکيان 1:1",
			"1تسالونیکیان 1:1",
			"YekTsaloniki 1:1",
			"۱تسالونيکيان 1:1",
			"۱تسالونيکیان 1:1",
			"۱تسالونیکيان 1:1",
			"۱تسالونیکیان 1:1",
			"1 Tsaloniki 1:1",
			"1Tsalonikee 1:1",
			"1تسالونیکان 1:1",
			"۱تسالونیکان 1:1",
			"1Tsaloniki 1:1",
			"AvvalThess 1:1",
			"avvalts 1:1",
			"1Thess 1:1",
			"1tsln 1:1",
			"1تسلن 1:1",
			"اولتس 1:1",
			"۱tsln 1:1",
			"۱تسال 1:1",
			"۱تسلن 1:1",
			"1tsl 1:1",
			"1tsā 1:1",
			"1تسا 1:1",
			"1تسل 1:1",
			"۱tsl 1:1",
			"۱تسا 1:1",
			"۱تسل 1:1",
			"1ts 1:1",
			"1تس 1:1",
			"۱ts 1:1",
			"۱تس 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (fas)", () => {
		expect(p.parse("تثني-ها-ها 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tessniyeh 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنيها-ها 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deut-ieh 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tesniyeh 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثني--ها 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنيه‌ها 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تسنیه‌ها 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تصنیه-ها 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tasnieh 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tesn-ha 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tesn-ie 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tesniah 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tesnieh 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tesniye 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tesnyeh 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tessieh 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tessiyh 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tessnie 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tessnyh 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tsn-ieh 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("tsniyeh 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنـييه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثني-ها 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثني-یه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنيـها 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنيـیه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنيي-ه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنی-یه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنی‌ها 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنی‌یه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تسنیـیه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تصنیـیه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Dtrnmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tesnah 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tsn-ha 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنـها 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنـیه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنييه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنيیه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنیها 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنیهه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنیهی 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنییه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تسنييه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Dt-ie 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tessn 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنئه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنیا 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنیه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنیو 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تسنئه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تسنیه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تصنیه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deut 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tesn 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tess 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنه 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثني 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثنی 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Tsn 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("tsn 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثـ 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تثن 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Dt 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("ts 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("تث 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (fas)", () => {
		const samples = [
			"تثني-ها-ها 1:1",
			"Tessniyeh 1:1",
			"تثنيها-ها 1:1",
			"Deut-ieh 1:1",
			"Tesniyeh 1:1",
			"تثني--ها 1:1",
			"تثنيه‌ها 1:1",
			"تسنیه‌ها 1:1",
			"تصنیه-ها 1:1",
			"Tasnieh 1:1",
			"Tesn-ha 1:1",
			"Tesn-ie 1:1",
			"Tesniah 1:1",
			"Tesnieh 1:1",
			"Tesniye 1:1",
			"Tesnyeh 1:1",
			"Tessieh 1:1",
			"Tessiyh 1:1",
			"Tessnie 1:1",
			"Tessnyh 1:1",
			"Tsn-ieh 1:1",
			"tsniyeh 1:1",
			"تثنـييه 1:1",
			"تثني-ها 1:1",
			"تثني-یه 1:1",
			"تثنيـها 1:1",
			"تثنيـیه 1:1",
			"تثنيي-ه 1:1",
			"تثنی-یه 1:1",
			"تثنی‌ها 1:1",
			"تثنی‌یه 1:1",
			"تسنیـیه 1:1",
			"تصنیـیه 1:1",
			"Dtrnmy 1:1",
			"Tesnah 1:1",
			"Tsn-ha 1:1",
			"تثنـها 1:1",
			"تثنـیه 1:1",
			"تثنييه 1:1",
			"تثنيیه 1:1",
			"تثنیها 1:1",
			"تثنیهه 1:1",
			"تثنیهی 1:1",
			"تثنییه 1:1",
			"تسنييه 1:1",
			"Dt-ie 1:1",
			"Tessn 1:1",
			"تثنئه 1:1",
			"تثنیا 1:1",
			"تثنیه 1:1",
			"تثنیو 1:1",
			"تسنئه 1:1",
			"تسنیه 1:1",
			"تصنیه 1:1",
			"Deut 1:1",
			"Tesn 1:1",
			"Tess 1:1",
			"تثنه 1:1",
			"تثني 1:1",
			"تثنی 1:1",
			"Tsn 1:1",
			"tsn 1:1",
			"تثـ 1:1",
			"تثن 1:1",
			"Dt 1:1",
			"ts 1:1",
			"تث 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (fas)", () => {
		expect(p.parse("Yosh'ua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yoshu'a 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yoshuah 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yoshu’a 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yosh’ua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yowshua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("yūsh'ai 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("yūsh’ai 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yoshua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yushua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("yūsh'a 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("yūsh'ā 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("yūsh’a 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("yūsh’ā 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yosha 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yusha 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یوشئع 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یوشعع 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یوشعه 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یوشعو 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یوشعی 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یوشهع 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یوشوع 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یوشیع 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یووشا 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یووشع 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Josh 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یوشا 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یوشع 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یوش 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("یش 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (fas)", () => {
		const samples = [
			"Yosh'ua 1:1",
			"Yoshu'a 1:1",
			"Yoshuah 1:1",
			"Yoshu’a 1:1",
			"Yosh’ua 1:1",
			"Yowshua 1:1",
			"yūsh'ai 1:1",
			"yūsh’ai 1:1",
			"Yoshua 1:1",
			"Yushua 1:1",
			"yūsh'a 1:1",
			"yūsh'ā 1:1",
			"yūsh’a 1:1",
			"yūsh’ā 1:1",
			"Yosha 1:1",
			"Yusha 1:1",
			"یوشئع 1:1",
			"یوشعع 1:1",
			"یوشعه 1:1",
			"یوشعو 1:1",
			"یوشعی 1:1",
			"یوشهع 1:1",
			"یوشوع 1:1",
			"یوشیع 1:1",
			"یووشا 1:1",
			"یووشع 1:1",
			"Josh 1:1",
			"یوشا 1:1",
			"یوشع 1:1",
			"یوش 1:1",
			"یش 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (fas)", () => {
		expect(p.parse("Davaranan 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Davarane 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Davooran 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Dawooran 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داوارانه 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داوورانه 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Davaran 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Dawaran 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داواران 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داوراان 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داورانن 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داورانه 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داورران 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داووران 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Davran 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داوارن 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داوران 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داوورن 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داورن 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Judg 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داور 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("داو 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (fas)", () => {
		const samples = [
			"Davaranan 1:1",
			"Davarane 1:1",
			"Davooran 1:1",
			"Dawooran 1:1",
			"داوارانه 1:1",
			"داوورانه 1:1",
			"Davaran 1:1",
			"Dawaran 1:1",
			"داواران 1:1",
			"داوراان 1:1",
			"داورانن 1:1",
			"داورانه 1:1",
			"داورران 1:1",
			"داووران 1:1",
			"Davran 1:1",
			"داوارن 1:1",
			"داوران 1:1",
			"داوورن 1:1",
			"داورن 1:1",
			"Judg 1:1",
			"داور 1:1",
			"داو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (fas)", () => {
		expect(p.parse("Roote 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rooth 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("rūthī 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روتهـ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روُتی 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روٗتی 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("رُوته 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("رُوتی 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("رُوُت 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("رُوٹی 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Root 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Ruth 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Ruti 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("rūth 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("rūtī 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روتؒ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روتؓ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روتا 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روتت 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روتـ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روته 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روتہ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روتۃ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روتی 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روطت 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روطہ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روُت 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روُث 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روٖت 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روٗت 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("رُوت 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("رُوط 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("رُوٿ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rut 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روت 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روث 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روط 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روٹ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روټ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روٿ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("روۃ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("رۆت 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (fas)", () => {
		const samples = [
			"Roote 1:1",
			"Rooth 1:1",
			"rūthī 1:1",
			"روتهـ 1:1",
			"روُتی 1:1",
			"روٗتی 1:1",
			"رُوته 1:1",
			"رُوتی 1:1",
			"رُوُت 1:1",
			"رُوٹی 1:1",
			"Root 1:1",
			"Ruth 1:1",
			"Ruti 1:1",
			"rūth 1:1",
			"rūtī 1:1",
			"روتؒ 1:1",
			"روتؓ 1:1",
			"روتا 1:1",
			"روتت 1:1",
			"روتـ 1:1",
			"روته 1:1",
			"روتہ 1:1",
			"روتۃ 1:1",
			"روتی 1:1",
			"روطت 1:1",
			"روطہ 1:1",
			"روُت 1:1",
			"روُث 1:1",
			"روٖت 1:1",
			"روٗت 1:1",
			"رُوت 1:1",
			"رُوط 1:1",
			"رُوٿ 1:1",
			"Rut 1:1",
			"روت 1:1",
			"روث 1:1",
			"روط 1:1",
			"روٹ 1:1",
			"روټ 1:1",
			"روٿ 1:1",
			"روۃ 1:1",
			"رۆت 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Esd (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (fas)", () => {
		expect(p.parse("1 Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1Esd 1:1").osis()).toEqual("1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (fas)", () => {
		const samples = [
			"1 Esdras 1:1",
			"1 Esd 1:1",
			"1Esd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Esd (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (fas)", () => {
		expect(p.parse("2 Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2Esd 1:1").osis()).toEqual("2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (fas)", () => {
		const samples = [
			"2 Esdras 1:1",
			"2 Esd 1:1",
			"2Esd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (fas)", () => {
		expect(p.parse("Eysha'iya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eysha'yaa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eyshaiyah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eyshayyah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eysha’iya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eysha’yaa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eysheya'a 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eysheya’a 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Iyshaiyah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ayshaiya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Esha'iya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Esha'yaa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eshaiyah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eshayyah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Esha’iya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Esha’yaa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Esheya'a 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Esheya’a 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eysha'ya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eyshaaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eyshaiya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eyshayaa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eyshayya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eysha’ya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eysheyaa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ishaiyah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Iysha'ya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Iyshayaa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Iysha’ya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعيا يا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعيا یا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعیا يا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعیا یا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ashaiya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ayshaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Esha'ya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eshaaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eshaiya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eshayaa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eshayya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Esha’ya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Esheyaa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eysh'ya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eyshaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eysh’ya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isha'ya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ishayaa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isha’ya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Iyshaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("esh'āyā 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("esh’āyā 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشع یاه 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعي یا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعی یا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ashaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Esh'ya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Eshaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Esh’ya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ishaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("ا شعیا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اش 3یا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشع یا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعياء 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعيائ 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعياا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعياه 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعيها 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعيیا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعیاء 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعیائ 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعیاا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعیاه 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعیها 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعییا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اِشعیا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("esh'a 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("esh'ā 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("esh’a 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("esh’ā 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("īshiā 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اش3یا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعيا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعيه 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعيى 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعيی 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعیآ 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعیا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعیه 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعیى 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعیی 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("ایشیا 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعي 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشعی 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("īsh 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("اشع 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("ایش 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (fas)", () => {
		const samples = [
			"Eysha'iya 1:1",
			"Eysha'yaa 1:1",
			"Eyshaiyah 1:1",
			"Eyshayyah 1:1",
			"Eysha’iya 1:1",
			"Eysha’yaa 1:1",
			"Eysheya'a 1:1",
			"Eysheya’a 1:1",
			"Iyshaiyah 1:1",
			"Ayshaiya 1:1",
			"Esha'iya 1:1",
			"Esha'yaa 1:1",
			"Eshaiyah 1:1",
			"Eshayyah 1:1",
			"Esha’iya 1:1",
			"Esha’yaa 1:1",
			"Esheya'a 1:1",
			"Esheya’a 1:1",
			"Eysha'ya 1:1",
			"Eyshaaya 1:1",
			"Eyshaiya 1:1",
			"Eyshayaa 1:1",
			"Eyshayya 1:1",
			"Eysha’ya 1:1",
			"Eysheyaa 1:1",
			"Ishaiyah 1:1",
			"Iysha'ya 1:1",
			"Iyshayaa 1:1",
			"Iysha’ya 1:1",
			"اشعيا يا 1:1",
			"اشعيا یا 1:1",
			"اشعیا يا 1:1",
			"اشعیا یا 1:1",
			"Ashaiya 1:1",
			"Ayshaya 1:1",
			"Esha'ya 1:1",
			"Eshaaya 1:1",
			"Eshaiya 1:1",
			"Eshayaa 1:1",
			"Eshayya 1:1",
			"Esha’ya 1:1",
			"Esheyaa 1:1",
			"Eysh'ya 1:1",
			"Eyshaya 1:1",
			"Eysh’ya 1:1",
			"Isha'ya 1:1",
			"Ishayaa 1:1",
			"Isha’ya 1:1",
			"Iyshaya 1:1",
			"esh'āyā 1:1",
			"esh’āyā 1:1",
			"اشع یاه 1:1",
			"اشعي یا 1:1",
			"اشعی یا 1:1",
			"Ashaya 1:1",
			"Esh'ya 1:1",
			"Eshaya 1:1",
			"Esh’ya 1:1",
			"Ishaya 1:1",
			"ا شعیا 1:1",
			"اش 3یا 1:1",
			"اشع یا 1:1",
			"اشعياء 1:1",
			"اشعيائ 1:1",
			"اشعياا 1:1",
			"اشعياه 1:1",
			"اشعيها 1:1",
			"اشعيیا 1:1",
			"اشعیاء 1:1",
			"اشعیائ 1:1",
			"اشعیاا 1:1",
			"اشعیاه 1:1",
			"اشعیها 1:1",
			"اشعییا 1:1",
			"اِشعیا 1:1",
			"esh'a 1:1",
			"esh'ā 1:1",
			"esh’a 1:1",
			"esh’ā 1:1",
			"īshiā 1:1",
			"اش3یا 1:1",
			"اشعيا 1:1",
			"اشعيه 1:1",
			"اشعيى 1:1",
			"اشعيی 1:1",
			"اشعیآ 1:1",
			"اشعیا 1:1",
			"اشعیه 1:1",
			"اشعیى 1:1",
			"اشعیی 1:1",
			"ایشیا 1:1",
			"اشعي 1:1",
			"اشعی 1:1",
			"Isa 1:1",
			"īsh 1:1",
			"اشع 1:1",
			"ایش 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (fas)", () => {
		expect(p.parse("Dovom Samoweyl 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom samoweyl 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("dovvom samu'īl 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("dovvom samu’īl 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom Samoeil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom Samouel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom Samowil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom Samu'il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom Samuwil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom Samu’il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom Samweil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom Samwiil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom samoeil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom samouel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom samowil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom samu'il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom samuwil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom samu’il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom samweil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom samwiil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("DovomSamoweyl 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovomsamoweyl 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom Samuil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovom samuil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("DovomSamoeil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("DovomSamouel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("DovomSamowil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("DovomSamu'il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("DovomSamuwil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("DovomSamu’il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("DovomSamweil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("DovomSamwiil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovomsamoeil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovomsamouel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovomsamowil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovomsamu'il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovomsamuwil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovomsamu’il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovomsamweil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovomsamwiil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Do samoweyl 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("DovomSamuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("DovomSamuil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovomsamuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dovomsamuil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سموئئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سموئیلہ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سموئیلی 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سموئییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سموائیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samoweyl 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Do samoeil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Do samouel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Do samowil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Do samu'il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Do samuwil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Do samu’il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Do samweil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Do samwiil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dosamoweyl 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سموئئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سموئیلہ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سموئیلی 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سموئییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سموائیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سمئویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سموءیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سموئيل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سموییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسموئئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسموئیلہ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسموئیلی 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسموئییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسموائیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samoeil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samouel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samowil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samu'il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuwil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samu’il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samweil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samwiil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سموئئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سموئیلہ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سموئیلی 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سموئییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سموائیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Samoweyl 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Do samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Do samuil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dosamoeil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dosamouel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dosamowil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dosamu'il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dosamuwil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dosamu’il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dosamweil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dosamwiil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سمئویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سموءیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سموئيل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سموییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسموئئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسموئیلہ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسموئیلی 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسموئییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسموائیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سمؤیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سموئل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوم سمویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسمئویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسموءیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسموئيل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسموییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سموئئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سموئیلہ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سموئیلی 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سموئییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سموائیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سمئویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سموءیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سموئيل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سموییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Samoeil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Samouel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Samowil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Samu'il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Samuwil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Samu’il 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Samweil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Samwiil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سموئئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سموئیلہ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سموئیلی 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سموئییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سموائیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dosamuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Dosamuil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("DovomSam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سمؤیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سموئل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دو سمویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسمئویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسموءیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسموئيل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسموییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسمؤیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسموئل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومسمویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سمئویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سموءیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سموئيل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سموییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سموئئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سموئیلہ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سموئیلی 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سموئییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سموائیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سمؤیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سموئل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 سمویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Samuil 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سمئویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سموءیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سموئيل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سموییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("dovvoms 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسمؤیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسموئل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دوسمویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سمؤیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سموئل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲ سمویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سمئویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سموءیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سموئيل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سموئیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سموایل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سموییل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سمؤیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سموئل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سمویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سمؤیل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سموئل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سمویل 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2sāmu 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سامو 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲sāmu 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سامو 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سموی 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2smu 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سمو 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("دومس 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲smu 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سمو 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2sm 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2سم 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲sm 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("۲سم 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (fas)", () => {
		const samples = [
			"Dovom Samoweyl 1:1",
			"Dovom samoweyl 1:1",
			"dovvom samu'īl 1:1",
			"dovvom samu’īl 1:1",
			"Dovom Samoeil 1:1",
			"Dovom Samouel 1:1",
			"Dovom Samowil 1:1",
			"Dovom Samu'il 1:1",
			"Dovom Samuwil 1:1",
			"Dovom Samu’il 1:1",
			"Dovom Samweil 1:1",
			"Dovom Samwiil 1:1",
			"Dovom samoeil 1:1",
			"Dovom samouel 1:1",
			"Dovom samowil 1:1",
			"Dovom samu'il 1:1",
			"Dovom samuwil 1:1",
			"Dovom samu’il 1:1",
			"Dovom samweil 1:1",
			"Dovom samwiil 1:1",
			"DovomSamoweyl 1:1",
			"Dovomsamoweyl 1:1",
			"Dovom Samuel 1:1",
			"Dovom Samuil 1:1",
			"Dovom samuel 1:1",
			"Dovom samuil 1:1",
			"DovomSamoeil 1:1",
			"DovomSamouel 1:1",
			"DovomSamowil 1:1",
			"DovomSamu'il 1:1",
			"DovomSamuwil 1:1",
			"DovomSamu’il 1:1",
			"DovomSamweil 1:1",
			"DovomSamwiil 1:1",
			"Dovomsamoeil 1:1",
			"Dovomsamouel 1:1",
			"Dovomsamowil 1:1",
			"Dovomsamu'il 1:1",
			"Dovomsamuwil 1:1",
			"Dovomsamu’il 1:1",
			"Dovomsamweil 1:1",
			"Dovomsamwiil 1:1",
			"Do samoweyl 1:1",
			"DovomSamuel 1:1",
			"DovomSamuil 1:1",
			"Dovomsamuel 1:1",
			"Dovomsamuil 1:1",
			"دوم سموئئیل 1:1",
			"دوم سموئیلہ 1:1",
			"دوم سموئیلی 1:1",
			"دوم سموئییل 1:1",
			"دوم سموائیل 1:1",
			"2 Samoweyl 1:1",
			"Do samoeil 1:1",
			"Do samouel 1:1",
			"Do samowil 1:1",
			"Do samu'il 1:1",
			"Do samuwil 1:1",
			"Do samu’il 1:1",
			"Do samweil 1:1",
			"Do samwiil 1:1",
			"Dosamoweyl 1:1",
			"دو سموئئیل 1:1",
			"دو سموئیلہ 1:1",
			"دو سموئیلی 1:1",
			"دو سموئییل 1:1",
			"دو سموائیل 1:1",
			"دوم سمئویل 1:1",
			"دوم سموءیل 1:1",
			"دوم سموئيل 1:1",
			"دوم سموئیل 1:1",
			"دوم سموایل 1:1",
			"دوم سموییل 1:1",
			"دومسموئئیل 1:1",
			"دومسموئیلہ 1:1",
			"دومسموئیلی 1:1",
			"دومسموئییل 1:1",
			"دومسموائیل 1:1",
			"2 Samoeil 1:1",
			"2 Samouel 1:1",
			"2 Samowil 1:1",
			"2 Samu'il 1:1",
			"2 Samuwil 1:1",
			"2 Samu’il 1:1",
			"2 Samweil 1:1",
			"2 Samwiil 1:1",
			"2 سموئئیل 1:1",
			"2 سموئیلہ 1:1",
			"2 سموئیلی 1:1",
			"2 سموئییل 1:1",
			"2 سموائیل 1:1",
			"2Samoweyl 1:1",
			"Do samuel 1:1",
			"Do samuil 1:1",
			"Dosamoeil 1:1",
			"Dosamouel 1:1",
			"Dosamowil 1:1",
			"Dosamu'il 1:1",
			"Dosamuwil 1:1",
			"Dosamu’il 1:1",
			"Dosamweil 1:1",
			"Dosamwiil 1:1",
			"دو سمئویل 1:1",
			"دو سموءیل 1:1",
			"دو سموئيل 1:1",
			"دو سموئیل 1:1",
			"دو سموایل 1:1",
			"دو سموییل 1:1",
			"دوسموئئیل 1:1",
			"دوسموئیلہ 1:1",
			"دوسموئیلی 1:1",
			"دوسموئییل 1:1",
			"دوسموائیل 1:1",
			"دوم سمؤیل 1:1",
			"دوم سموئل 1:1",
			"دوم سمویل 1:1",
			"دومسمئویل 1:1",
			"دومسموءیل 1:1",
			"دومسموئيل 1:1",
			"دومسموئیل 1:1",
			"دومسموایل 1:1",
			"دومسموییل 1:1",
			"۲ سموئئیل 1:1",
			"۲ سموئیلہ 1:1",
			"۲ سموئیلی 1:1",
			"۲ سموئییل 1:1",
			"۲ سموائیل 1:1",
			"2 Samuel 1:1",
			"2 Samuil 1:1",
			"2 سمئویل 1:1",
			"2 سموءیل 1:1",
			"2 سموئيل 1:1",
			"2 سموئیل 1:1",
			"2 سموایل 1:1",
			"2 سموییل 1:1",
			"2Samoeil 1:1",
			"2Samouel 1:1",
			"2Samowil 1:1",
			"2Samu'il 1:1",
			"2Samuwil 1:1",
			"2Samu’il 1:1",
			"2Samweil 1:1",
			"2Samwiil 1:1",
			"2سموئئیل 1:1",
			"2سموئیلہ 1:1",
			"2سموئیلی 1:1",
			"2سموئییل 1:1",
			"2سموائیل 1:1",
			"Dosamuel 1:1",
			"Dosamuil 1:1",
			"DovomSam 1:1",
			"دو سمؤیل 1:1",
			"دو سموئل 1:1",
			"دو سمویل 1:1",
			"دوسمئویل 1:1",
			"دوسموءیل 1:1",
			"دوسموئيل 1:1",
			"دوسموئیل 1:1",
			"دوسموایل 1:1",
			"دوسموییل 1:1",
			"دومسمؤیل 1:1",
			"دومسموئل 1:1",
			"دومسمویل 1:1",
			"۲ سمئویل 1:1",
			"۲ سموءیل 1:1",
			"۲ سموئيل 1:1",
			"۲ سموئیل 1:1",
			"۲ سموایل 1:1",
			"۲ سموییل 1:1",
			"۲سموئئیل 1:1",
			"۲سموئیلہ 1:1",
			"۲سموئیلی 1:1",
			"۲سموئییل 1:1",
			"۲سموائیل 1:1",
			"2 سمؤیل 1:1",
			"2 سموئل 1:1",
			"2 سمویل 1:1",
			"2Samuel 1:1",
			"2Samuil 1:1",
			"2سمئویل 1:1",
			"2سموءیل 1:1",
			"2سموئيل 1:1",
			"2سموئیل 1:1",
			"2سموایل 1:1",
			"2سموییل 1:1",
			"dovvoms 1:1",
			"دوسمؤیل 1:1",
			"دوسموئل 1:1",
			"دوسمویل 1:1",
			"۲ سمؤیل 1:1",
			"۲ سموئل 1:1",
			"۲ سمویل 1:1",
			"۲سمئویل 1:1",
			"۲سموءیل 1:1",
			"۲سموئيل 1:1",
			"۲سموئیل 1:1",
			"۲سموایل 1:1",
			"۲سموییل 1:1",
			"2سمؤیل 1:1",
			"2سموئل 1:1",
			"2سمویل 1:1",
			"۲سمؤیل 1:1",
			"۲سموئل 1:1",
			"۲سمویل 1:1",
			"2sāmu 1:1",
			"2سامو 1:1",
			"۲sāmu 1:1",
			"۲سامو 1:1",
			"۲سموی 1:1",
			"2Sam 1:1",
			"2smu 1:1",
			"2سمو 1:1",
			"دومس 1:1",
			"۲smu 1:1",
			"۲سمو 1:1",
			"2sm 1:1",
			"2سم 1:1",
			"۲sm 1:1",
			"۲سم 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (fas)", () => {
		expect(p.parse("Avval Samoweyl 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval samoweyl 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval Samoeil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval Samouel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval Samowil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval Samu'il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval Samuwil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval Samu’il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval Samweil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval Samwiil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval samoeil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval samouel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval samowil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval samu'il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval samuwil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval samu’il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval samweil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval samwiil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("AvvalSamoweyl 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avvalsamoweyl 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("avval samu'īl 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("avval samu’īl 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval Samuil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avval samuil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("AvvalSamoeil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("AvvalSamouel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("AvvalSamowil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("AvvalSamu'il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("AvvalSamuwil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("AvvalSamu’il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("AvvalSamweil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("AvvalSamwiil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avvalsamoeil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avvalsamouel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avvalsamowil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avvalsamu'il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avvalsamuwil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avvalsamu’il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avvalsamweil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avvalsamwiil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yek samoweyl 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("AvvalSamuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("AvvalSamuil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avvalsamuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Avvalsamuil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yek samoeil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yek samouel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yek samowil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yek samu'il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yek samuwil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yek samu’il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yek samweil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yek samwiil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yeksamoweyl 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سموئئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سموئیلہ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سموئیلی 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سموئییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سموائیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samoweyl 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yek samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yek samuil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yeksamoeil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yeksamouel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yeksamowil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yeksamu'il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yeksamuwil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yeksamu’il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yeksamweil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yeksamwiil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سمئویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سموءیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سموییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسموئئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسموئیلہ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسموئیلی 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسموئییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسموائیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سموئئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سموئیلہ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سموئیلی 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سموئییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سموائیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samoeil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samouel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samowil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samu'il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuwil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samu’il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samweil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samwiil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموئئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموئیلہ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموئیلی 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموئییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموائیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Samoweyl 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yeksamuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Yeksamuil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سمؤیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سموئل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اول سمویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسمئویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسموءیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسموییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سمئویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سموءیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سموییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسموئئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسموئیلہ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسموئیلی 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسموئییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسموائیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموئئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموئیلہ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموئیلی 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموئییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموائیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سمئویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموءیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Samoeil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Samouel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Samowil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Samu'il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Samuwil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Samu’il 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Samweil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Samwiil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سموئئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سموئیلہ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سموئیلی 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سموئییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سموائیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("AvvalSam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسمؤیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسموئل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولسمویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سمؤیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سموئل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یک سمویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسمئویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسموءیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسموییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سمئویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموءیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سموئئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سموئیلہ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سموئیلی 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سموئییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سموائیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سمؤیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سموئل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 سمویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Samuil 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سمئویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سموءیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سموییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسمؤیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسموئل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("یکسمویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سمؤیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سموئل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱ سمویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سمئویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سموءیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سموئيل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سموئیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سموایل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سموییل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سمؤیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سموئل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سمویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("avvals 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سمؤیل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سموئل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سمویل 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1sāmu 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سامو 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱sāmu 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سامو 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سموی 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1smu 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سمو 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("اولس 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱smu 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سمو 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1sm 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1سم 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱sm 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("۱سم 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (fas)", () => {
		const samples = [
			"Avval Samoweyl 1:1",
			"Avval samoweyl 1:1",
			"Avval Samoeil 1:1",
			"Avval Samouel 1:1",
			"Avval Samowil 1:1",
			"Avval Samu'il 1:1",
			"Avval Samuwil 1:1",
			"Avval Samu’il 1:1",
			"Avval Samweil 1:1",
			"Avval Samwiil 1:1",
			"Avval samoeil 1:1",
			"Avval samouel 1:1",
			"Avval samowil 1:1",
			"Avval samu'il 1:1",
			"Avval samuwil 1:1",
			"Avval samu’il 1:1",
			"Avval samweil 1:1",
			"Avval samwiil 1:1",
			"AvvalSamoweyl 1:1",
			"Avvalsamoweyl 1:1",
			"avval samu'īl 1:1",
			"avval samu’īl 1:1",
			"Avval Samuel 1:1",
			"Avval Samuil 1:1",
			"Avval samuel 1:1",
			"Avval samuil 1:1",
			"AvvalSamoeil 1:1",
			"AvvalSamouel 1:1",
			"AvvalSamowil 1:1",
			"AvvalSamu'il 1:1",
			"AvvalSamuwil 1:1",
			"AvvalSamu’il 1:1",
			"AvvalSamweil 1:1",
			"AvvalSamwiil 1:1",
			"Avvalsamoeil 1:1",
			"Avvalsamouel 1:1",
			"Avvalsamowil 1:1",
			"Avvalsamu'il 1:1",
			"Avvalsamuwil 1:1",
			"Avvalsamu’il 1:1",
			"Avvalsamweil 1:1",
			"Avvalsamwiil 1:1",
			"Yek samoweyl 1:1",
			"AvvalSamuel 1:1",
			"AvvalSamuil 1:1",
			"Avvalsamuel 1:1",
			"Avvalsamuil 1:1",
			"Yek samoeil 1:1",
			"Yek samouel 1:1",
			"Yek samowil 1:1",
			"Yek samu'il 1:1",
			"Yek samuwil 1:1",
			"Yek samu’il 1:1",
			"Yek samweil 1:1",
			"Yek samwiil 1:1",
			"Yeksamoweyl 1:1",
			"اول سموئئیل 1:1",
			"اول سموئیلہ 1:1",
			"اول سموئیلی 1:1",
			"اول سموئییل 1:1",
			"اول سموائیل 1:1",
			"1 Samoweyl 1:1",
			"Yek samuel 1:1",
			"Yek samuil 1:1",
			"Yeksamoeil 1:1",
			"Yeksamouel 1:1",
			"Yeksamowil 1:1",
			"Yeksamu'il 1:1",
			"Yeksamuwil 1:1",
			"Yeksamu’il 1:1",
			"Yeksamweil 1:1",
			"Yeksamwiil 1:1",
			"اول سمئویل 1:1",
			"اول سموءیل 1:1",
			"اول سموئيل 1:1",
			"اول سموئیل 1:1",
			"اول سموایل 1:1",
			"اول سموییل 1:1",
			"اولسموئئیل 1:1",
			"اولسموئیلہ 1:1",
			"اولسموئیلی 1:1",
			"اولسموئییل 1:1",
			"اولسموائیل 1:1",
			"یک سموئئیل 1:1",
			"یک سموئیلہ 1:1",
			"یک سموئیلی 1:1",
			"یک سموئییل 1:1",
			"یک سموائیل 1:1",
			"1 Samoeil 1:1",
			"1 Samouel 1:1",
			"1 Samowil 1:1",
			"1 Samu'il 1:1",
			"1 Samuwil 1:1",
			"1 Samu’il 1:1",
			"1 Samweil 1:1",
			"1 Samwiil 1:1",
			"1 سموئئیل 1:1",
			"1 سموئیلہ 1:1",
			"1 سموئیلی 1:1",
			"1 سموئییل 1:1",
			"1 سموائیل 1:1",
			"1Samoweyl 1:1",
			"Yeksamuel 1:1",
			"Yeksamuil 1:1",
			"اول سمؤیل 1:1",
			"اول سموئل 1:1",
			"اول سمویل 1:1",
			"اولسمئویل 1:1",
			"اولسموءیل 1:1",
			"اولسموئيل 1:1",
			"اولسموئیل 1:1",
			"اولسموایل 1:1",
			"اولسموییل 1:1",
			"یک سمئویل 1:1",
			"یک سموءیل 1:1",
			"یک سموئيل 1:1",
			"یک سموئیل 1:1",
			"یک سموایل 1:1",
			"یک سموییل 1:1",
			"یکسموئئیل 1:1",
			"یکسموئیلہ 1:1",
			"یکسموئیلی 1:1",
			"یکسموئییل 1:1",
			"یکسموائیل 1:1",
			"۱ سموئئیل 1:1",
			"۱ سموئیلہ 1:1",
			"۱ سموئیلی 1:1",
			"۱ سموئییل 1:1",
			"۱ سموائیل 1:1",
			"1 Samuel 1:1",
			"1 Samuil 1:1",
			"1 سمئویل 1:1",
			"1 سموءیل 1:1",
			"1 سموئيل 1:1",
			"1 سموئیل 1:1",
			"1 سموایل 1:1",
			"1 سموییل 1:1",
			"1Samoeil 1:1",
			"1Samouel 1:1",
			"1Samowil 1:1",
			"1Samu'il 1:1",
			"1Samuwil 1:1",
			"1Samu’il 1:1",
			"1Samweil 1:1",
			"1Samwiil 1:1",
			"1سموئئیل 1:1",
			"1سموئیلہ 1:1",
			"1سموئیلی 1:1",
			"1سموئییل 1:1",
			"1سموائیل 1:1",
			"AvvalSam 1:1",
			"اولسمؤیل 1:1",
			"اولسموئل 1:1",
			"اولسمویل 1:1",
			"یک سمؤیل 1:1",
			"یک سموئل 1:1",
			"یک سمویل 1:1",
			"یکسمئویل 1:1",
			"یکسموءیل 1:1",
			"یکسموئيل 1:1",
			"یکسموئیل 1:1",
			"یکسموایل 1:1",
			"یکسموییل 1:1",
			"۱ سمئویل 1:1",
			"۱ سموءیل 1:1",
			"۱ سموئيل 1:1",
			"۱ سموئیل 1:1",
			"۱ سموایل 1:1",
			"۱ سموییل 1:1",
			"۱سموئئیل 1:1",
			"۱سموئیلہ 1:1",
			"۱سموئیلی 1:1",
			"۱سموئییل 1:1",
			"۱سموائیل 1:1",
			"1 سمؤیل 1:1",
			"1 سموئل 1:1",
			"1 سمویل 1:1",
			"1Samuel 1:1",
			"1Samuil 1:1",
			"1سمئویل 1:1",
			"1سموءیل 1:1",
			"1سموئيل 1:1",
			"1سموئیل 1:1",
			"1سموایل 1:1",
			"1سموییل 1:1",
			"یکسمؤیل 1:1",
			"یکسموئل 1:1",
			"یکسمویل 1:1",
			"۱ سمؤیل 1:1",
			"۱ سموئل 1:1",
			"۱ سمویل 1:1",
			"۱سمئویل 1:1",
			"۱سموءیل 1:1",
			"۱سموئيل 1:1",
			"۱سموئیل 1:1",
			"۱سموایل 1:1",
			"۱سموییل 1:1",
			"1سمؤیل 1:1",
			"1سموئل 1:1",
			"1سمویل 1:1",
			"avvals 1:1",
			"۱سمؤیل 1:1",
			"۱سموئل 1:1",
			"۱سمویل 1:1",
			"1sāmu 1:1",
			"1سامو 1:1",
			"۱sāmu 1:1",
			"۱سامو 1:1",
			"۱سموی 1:1",
			"1Sam 1:1",
			"1smu 1:1",
			"1سمو 1:1",
			"اولس 1:1",
			"۱smu 1:1",
			"۱سمو 1:1",
			"1sm 1:1",
			"1سم 1:1",
			"۱sm 1:1",
			"۱سم 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (fas)", () => {
		expect(p.parse("Dovom Padeshahnan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovom padeshahnan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovom Padeshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovom Padeshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovom Padishahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovom padeshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovom padeshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovom padishahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("DovomPadeshahnan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovompadeshahnan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovom Padshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovom Padshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovom padshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovom padshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("DovomPadeshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("DovomPadeshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("DovomPadishahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovompadeshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovompadeshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovompadishahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Do padeshahnan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("DovomPadshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("DovomPadshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovompadshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dovompadshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Padeshahnan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Do padeshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Do padeshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Do padishahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dopadeshahnan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوم پادشاهاان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Padeshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Padeshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Padishahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Padeshahnan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Do padshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Do padshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dopadeshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dopadeshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dopadishahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دو پادشاهاان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوم پادشاهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دومپادشاهاان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Padshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Padshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 پادشاهاان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Padeshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Padeshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Padishahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dopadshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Dopadshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دو پادشاهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوم پادشاها 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوم پادشاهن 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوم پادشهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دومپادشاهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوپادشاهاان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲ پادشاهاان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 پادشاهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Padshahan 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Padshahon 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2پادشاهاان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دو پادشاها 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دو پادشاهن 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دو پادشهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دومپادشاها 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دومپادشاهن 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دومپادشهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوپادشاهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲ پادشاهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲پادشاهاان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 پادشاها 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 پادشاهن 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 پادشهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2پادشاهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوپادشاها 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوپادشاهن 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دوپادشهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲ پادشاها 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲ پادشاهن 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲ پادشهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲پادشاهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2پادشاها 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2پادشاهن 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2پادشهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("DovomKgs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲پادشاها 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲پادشاهن 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲پادشهان 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2pādsh 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲pādsh 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2پادش 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲پادش 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Kgs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2pād 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2پاد 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("دومپ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲pād 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲پاد 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2pā 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2پا 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲pā 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("۲پا 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (fas)", () => {
		const samples = [
			"Dovom Padeshahnan 1:1",
			"Dovom padeshahnan 1:1",
			"Dovom Padeshahan 1:1",
			"Dovom Padeshahon 1:1",
			"Dovom Padishahan 1:1",
			"Dovom padeshahan 1:1",
			"Dovom padeshahon 1:1",
			"Dovom padishahan 1:1",
			"DovomPadeshahnan 1:1",
			"Dovompadeshahnan 1:1",
			"Dovom Padshahan 1:1",
			"Dovom Padshahon 1:1",
			"Dovom padshahan 1:1",
			"Dovom padshahon 1:1",
			"DovomPadeshahan 1:1",
			"DovomPadeshahon 1:1",
			"DovomPadishahan 1:1",
			"Dovompadeshahan 1:1",
			"Dovompadeshahon 1:1",
			"Dovompadishahan 1:1",
			"Do padeshahnan 1:1",
			"DovomPadshahan 1:1",
			"DovomPadshahon 1:1",
			"Dovompadshahan 1:1",
			"Dovompadshahon 1:1",
			"2 Padeshahnan 1:1",
			"Do padeshahan 1:1",
			"Do padeshahon 1:1",
			"Do padishahan 1:1",
			"Dopadeshahnan 1:1",
			"دوم پادشاهاان 1:1",
			"2 Padeshahan 1:1",
			"2 Padeshahon 1:1",
			"2 Padishahan 1:1",
			"2Padeshahnan 1:1",
			"Do padshahan 1:1",
			"Do padshahon 1:1",
			"Dopadeshahan 1:1",
			"Dopadeshahon 1:1",
			"Dopadishahan 1:1",
			"دو پادشاهاان 1:1",
			"دوم پادشاهان 1:1",
			"دومپادشاهاان 1:1",
			"2 Padshahan 1:1",
			"2 Padshahon 1:1",
			"2 پادشاهاان 1:1",
			"2Padeshahan 1:1",
			"2Padeshahon 1:1",
			"2Padishahan 1:1",
			"Dopadshahan 1:1",
			"Dopadshahon 1:1",
			"دو پادشاهان 1:1",
			"دوم پادشاها 1:1",
			"دوم پادشاهن 1:1",
			"دوم پادشهان 1:1",
			"دومپادشاهان 1:1",
			"دوپادشاهاان 1:1",
			"۲ پادشاهاان 1:1",
			"2 پادشاهان 1:1",
			"2Padshahan 1:1",
			"2Padshahon 1:1",
			"2پادشاهاان 1:1",
			"دو پادشاها 1:1",
			"دو پادشاهن 1:1",
			"دو پادشهان 1:1",
			"دومپادشاها 1:1",
			"دومپادشاهن 1:1",
			"دومپادشهان 1:1",
			"دوپادشاهان 1:1",
			"۲ پادشاهان 1:1",
			"۲پادشاهاان 1:1",
			"2 پادشاها 1:1",
			"2 پادشاهن 1:1",
			"2 پادشهان 1:1",
			"2پادشاهان 1:1",
			"دوپادشاها 1:1",
			"دوپادشاهن 1:1",
			"دوپادشهان 1:1",
			"۲ پادشاها 1:1",
			"۲ پادشاهن 1:1",
			"۲ پادشهان 1:1",
			"۲پادشاهان 1:1",
			"2پادشاها 1:1",
			"2پادشاهن 1:1",
			"2پادشهان 1:1",
			"DovomKgs 1:1",
			"۲پادشاها 1:1",
			"۲پادشاهن 1:1",
			"۲پادشهان 1:1",
			"2pādsh 1:1",
			"۲pādsh 1:1",
			"2پادش 1:1",
			"۲پادش 1:1",
			"2Kgs 1:1",
			"2pād 1:1",
			"2پاد 1:1",
			"دومپ 1:1",
			"۲pād 1:1",
			"۲پاد 1:1",
			"2pā 1:1",
			"2پا 1:1",
			"۲pā 1:1",
			"۲پا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (fas)", () => {
		expect(p.parse("Avval Padeshahnan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avval padeshahnan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avval Padeshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avval Padeshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avval Padishahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avval padeshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avval padeshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avval padishahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("AvvalPadeshahnan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avvalpadeshahnan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avval Padshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avval Padshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avval padshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avval padshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("AvvalPadeshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("AvvalPadeshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("AvvalPadishahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avvalpadeshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avvalpadeshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avvalpadishahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Yek padeshahnan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("AvvalPadshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("AvvalPadshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avvalpadshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Avvalpadshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Yek padeshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Yek padeshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Yek padishahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Yekpadeshahnan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Padeshahnan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Yek padshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Yek padshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Yekpadeshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Yekpadeshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Yekpadishahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اول پادشاهاان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Padeshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Padeshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Padishahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Padeshahnan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Yekpadshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Yekpadshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اول پادشاهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اولپادشاهاان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("یک پادشاهاان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Padshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Padshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 پادشاهاان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Padeshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Padeshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Padishahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اول پادشاها 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اول پادشاهن 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اول پادشهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اولپادشاهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("یک پادشاهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("یکپادشاهاان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱ پادشاهاان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 پادشاهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Padshahan 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Padshahon 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1پادشاهاان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اولپادشاها 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اولپادشاهن 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اولپادشهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("یک پادشاها 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("یک پادشاهن 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("یک پادشهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("یکپادشاهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱ پادشاهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱پادشاهاان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 پادشاها 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 پادشاهن 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 پادشهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1پادشاهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("یکپادشاها 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("یکپادشاهن 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("یکپادشهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱ پادشاها 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱ پادشاهن 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱ پادشهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱پادشاهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1پادشاها 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1پادشاهن 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1پادشهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("AvvalKgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱پادشاها 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱پادشاهن 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱پادشهان 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1pādsh 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱pādsh 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1پادش 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱پادش 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Kgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1pād 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1پاد 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("اولپ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱pād 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱پاد 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1pā 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1پا 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱pā 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("۱پا 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (fas)", () => {
		const samples = [
			"Avval Padeshahnan 1:1",
			"Avval padeshahnan 1:1",
			"Avval Padeshahan 1:1",
			"Avval Padeshahon 1:1",
			"Avval Padishahan 1:1",
			"Avval padeshahan 1:1",
			"Avval padeshahon 1:1",
			"Avval padishahan 1:1",
			"AvvalPadeshahnan 1:1",
			"Avvalpadeshahnan 1:1",
			"Avval Padshahan 1:1",
			"Avval Padshahon 1:1",
			"Avval padshahan 1:1",
			"Avval padshahon 1:1",
			"AvvalPadeshahan 1:1",
			"AvvalPadeshahon 1:1",
			"AvvalPadishahan 1:1",
			"Avvalpadeshahan 1:1",
			"Avvalpadeshahon 1:1",
			"Avvalpadishahan 1:1",
			"Yek padeshahnan 1:1",
			"AvvalPadshahan 1:1",
			"AvvalPadshahon 1:1",
			"Avvalpadshahan 1:1",
			"Avvalpadshahon 1:1",
			"Yek padeshahan 1:1",
			"Yek padeshahon 1:1",
			"Yek padishahan 1:1",
			"Yekpadeshahnan 1:1",
			"1 Padeshahnan 1:1",
			"Yek padshahan 1:1",
			"Yek padshahon 1:1",
			"Yekpadeshahan 1:1",
			"Yekpadeshahon 1:1",
			"Yekpadishahan 1:1",
			"اول پادشاهاان 1:1",
			"1 Padeshahan 1:1",
			"1 Padeshahon 1:1",
			"1 Padishahan 1:1",
			"1Padeshahnan 1:1",
			"Yekpadshahan 1:1",
			"Yekpadshahon 1:1",
			"اول پادشاهان 1:1",
			"اولپادشاهاان 1:1",
			"یک پادشاهاان 1:1",
			"1 Padshahan 1:1",
			"1 Padshahon 1:1",
			"1 پادشاهاان 1:1",
			"1Padeshahan 1:1",
			"1Padeshahon 1:1",
			"1Padishahan 1:1",
			"اول پادشاها 1:1",
			"اول پادشاهن 1:1",
			"اول پادشهان 1:1",
			"اولپادشاهان 1:1",
			"یک پادشاهان 1:1",
			"یکپادشاهاان 1:1",
			"۱ پادشاهاان 1:1",
			"1 پادشاهان 1:1",
			"1Padshahan 1:1",
			"1Padshahon 1:1",
			"1پادشاهاان 1:1",
			"اولپادشاها 1:1",
			"اولپادشاهن 1:1",
			"اولپادشهان 1:1",
			"یک پادشاها 1:1",
			"یک پادشاهن 1:1",
			"یک پادشهان 1:1",
			"یکپادشاهان 1:1",
			"۱ پادشاهان 1:1",
			"۱پادشاهاان 1:1",
			"1 پادشاها 1:1",
			"1 پادشاهن 1:1",
			"1 پادشهان 1:1",
			"1پادشاهان 1:1",
			"یکپادشاها 1:1",
			"یکپادشاهن 1:1",
			"یکپادشهان 1:1",
			"۱ پادشاها 1:1",
			"۱ پادشاهن 1:1",
			"۱ پادشهان 1:1",
			"۱پادشاهان 1:1",
			"1پادشاها 1:1",
			"1پادشاهن 1:1",
			"1پادشهان 1:1",
			"AvvalKgs 1:1",
			"۱پادشاها 1:1",
			"۱پادشاهن 1:1",
			"۱پادشهان 1:1",
			"1pādsh 1:1",
			"۱pādsh 1:1",
			"1پادش 1:1",
			"۱پادش 1:1",
			"1Kgs 1:1",
			"1pād 1:1",
			"1پاد 1:1",
			"اولپ 1:1",
			"۱pād 1:1",
			"۱پاد 1:1",
			"1pā 1:1",
			"1پا 1:1",
			"۱pā 1:1",
			"۱پا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (fas)", () => {
		expect(p.parse("dovvom tawārikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Dovom Tawarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Dovom Towarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Dovom Towarykh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Dovom tawarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Dovom towarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Dovom towarykh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Dovom Toarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Dovom Towrikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Dovom toarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Dovom towrikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("DovomTawarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("DovomTowarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("DovomTowarykh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("DovomToarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("DovomTowrikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Do tawarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Do towarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Do towarykh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوم تواریکه 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Tawarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Towarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Towarykh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Do toarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Do towrikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("DoTawarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("DoTowarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("DoTowarykh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دو تواریکه 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوم تواريخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوم تواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوم تواریک 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دومتواریکه 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Toarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Towrikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 تواریکه 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Tawarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Towarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Towarykh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("DoToarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("DoTowrikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دو تواريخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دو تواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دو تواریک 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوتواریکه 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوم توارخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دومتواريخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دومتواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دومتواریک 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲ تواریکه 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 تواريخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 تواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 تواریک 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Toarikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Towrikh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2تواریکه 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("DovomChr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دو توارخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوتواريخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوتواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوتواریک 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دومتوارخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲ تواريخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲ تواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲ تواریک 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲تواریکه 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 توارخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2towāri 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2تواريخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2تواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2تواریک 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("dovvomt 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دوتوارخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲ توارخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲towāri 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲تواريخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲تواریخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲تواریک 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2towār 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2توارخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2تواری 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲towār 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲توارخ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲تواری 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2tawā 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2توار 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲توار 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Chr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2tow 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2توا 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("دومت 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲tow 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲توا 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2تو 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("۲تو 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (fas)", () => {
		const samples = [
			"dovvom tawārikh 1:1",
			"Dovom Tawarikh 1:1",
			"Dovom Towarikh 1:1",
			"Dovom Towarykh 1:1",
			"Dovom tawarikh 1:1",
			"Dovom towarikh 1:1",
			"Dovom towarykh 1:1",
			"Dovom Toarikh 1:1",
			"Dovom Towrikh 1:1",
			"Dovom toarikh 1:1",
			"Dovom towrikh 1:1",
			"DovomTawarikh 1:1",
			"DovomTowarikh 1:1",
			"DovomTowarykh 1:1",
			"DovomToarikh 1:1",
			"DovomTowrikh 1:1",
			"Do tawarikh 1:1",
			"Do towarikh 1:1",
			"Do towarykh 1:1",
			"دوم تواریکه 1:1",
			"2 Tawarikh 1:1",
			"2 Towarikh 1:1",
			"2 Towarykh 1:1",
			"Do toarikh 1:1",
			"Do towrikh 1:1",
			"DoTawarikh 1:1",
			"DoTowarikh 1:1",
			"DoTowarykh 1:1",
			"دو تواریکه 1:1",
			"دوم تواريخ 1:1",
			"دوم تواریخ 1:1",
			"دوم تواریک 1:1",
			"دومتواریکه 1:1",
			"2 Toarikh 1:1",
			"2 Towrikh 1:1",
			"2 تواریکه 1:1",
			"2Tawarikh 1:1",
			"2Towarikh 1:1",
			"2Towarykh 1:1",
			"DoToarikh 1:1",
			"DoTowrikh 1:1",
			"دو تواريخ 1:1",
			"دو تواریخ 1:1",
			"دو تواریک 1:1",
			"دوتواریکه 1:1",
			"دوم توارخ 1:1",
			"دومتواريخ 1:1",
			"دومتواریخ 1:1",
			"دومتواریک 1:1",
			"۲ تواریکه 1:1",
			"2 تواريخ 1:1",
			"2 تواریخ 1:1",
			"2 تواریک 1:1",
			"2Toarikh 1:1",
			"2Towrikh 1:1",
			"2تواریکه 1:1",
			"DovomChr 1:1",
			"دو توارخ 1:1",
			"دوتواريخ 1:1",
			"دوتواریخ 1:1",
			"دوتواریک 1:1",
			"دومتوارخ 1:1",
			"۲ تواريخ 1:1",
			"۲ تواریخ 1:1",
			"۲ تواریک 1:1",
			"۲تواریکه 1:1",
			"2 توارخ 1:1",
			"2towāri 1:1",
			"2تواريخ 1:1",
			"2تواریخ 1:1",
			"2تواریک 1:1",
			"dovvomt 1:1",
			"دوتوارخ 1:1",
			"۲ توارخ 1:1",
			"۲towāri 1:1",
			"۲تواريخ 1:1",
			"۲تواریخ 1:1",
			"۲تواریک 1:1",
			"2towār 1:1",
			"2توارخ 1:1",
			"2تواری 1:1",
			"۲towār 1:1",
			"۲توارخ 1:1",
			"۲تواری 1:1",
			"2tawā 1:1",
			"2توار 1:1",
			"۲توار 1:1",
			"2Chr 1:1",
			"2tow 1:1",
			"2توا 1:1",
			"دومت 1:1",
			"۲tow 1:1",
			"۲توا 1:1",
			"2تو 1:1",
			"۲تو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (fas)", () => {
		expect(p.parse("Avval Tawarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avval Towarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avval Towarykh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avval tawarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avval towarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avval towarykh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("avval tawārikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avval Toarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avval Towrikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avval toarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avval towrikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("AvvalTawarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("AvvalTowarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("AvvalTowarykh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avvaltawarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avvaltowarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avvaltowarykh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("AvvalToarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("AvvalTowrikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avvaltoarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Avvaltowrikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Yek tawarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Yek towarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Yek towarykh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Yek toarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Yek towrikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Yektawarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Yektowarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Yektowarykh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اول تواریکه 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Tawarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Towarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Towarykh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Yektoarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Yektowrikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اول تواريخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اول تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اول تواریک 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اولتواریکه 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("یک تواریکه 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Toarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Towrikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 تواریکه 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Tawarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Towarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Towarykh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اول توارخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اولتواريخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اولتواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اولتواریک 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("یک تواريخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("یک تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("یک تواریک 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("یکتواریکه 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱ تواریکه 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 تواريخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 تواریک 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Toarikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Towrikh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1تواریکه 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("AvvalChr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اولتوارخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("یک توارخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("یکتواريخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("یکتواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("یکتواریک 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱ تواريخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱ تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱ تواریک 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱تواریکه 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 توارخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1towāri 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1تواريخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1تواریک 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("یکتوارخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱ توارخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱towāri 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱تواريخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱تواریخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱تواریک 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1towār 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1توارخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1تواری 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("avvalt 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱towār 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱توارخ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱تواری 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1tawā 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1توار 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱توار 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Chr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1tow 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1توا 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("اولت 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱tow 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱توا 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1تو 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("۱تو 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (fas)", () => {
		const samples = [
			"Avval Tawarikh 1:1",
			"Avval Towarikh 1:1",
			"Avval Towarykh 1:1",
			"Avval tawarikh 1:1",
			"Avval towarikh 1:1",
			"Avval towarykh 1:1",
			"avval tawārikh 1:1",
			"Avval Toarikh 1:1",
			"Avval Towrikh 1:1",
			"Avval toarikh 1:1",
			"Avval towrikh 1:1",
			"AvvalTawarikh 1:1",
			"AvvalTowarikh 1:1",
			"AvvalTowarykh 1:1",
			"Avvaltawarikh 1:1",
			"Avvaltowarikh 1:1",
			"Avvaltowarykh 1:1",
			"AvvalToarikh 1:1",
			"AvvalTowrikh 1:1",
			"Avvaltoarikh 1:1",
			"Avvaltowrikh 1:1",
			"Yek tawarikh 1:1",
			"Yek towarikh 1:1",
			"Yek towarykh 1:1",
			"Yek toarikh 1:1",
			"Yek towrikh 1:1",
			"Yektawarikh 1:1",
			"Yektowarikh 1:1",
			"Yektowarykh 1:1",
			"اول تواریکه 1:1",
			"1 Tawarikh 1:1",
			"1 Towarikh 1:1",
			"1 Towarykh 1:1",
			"Yektoarikh 1:1",
			"Yektowrikh 1:1",
			"اول تواريخ 1:1",
			"اول تواریخ 1:1",
			"اول تواریک 1:1",
			"اولتواریکه 1:1",
			"یک تواریکه 1:1",
			"1 Toarikh 1:1",
			"1 Towrikh 1:1",
			"1 تواریکه 1:1",
			"1Tawarikh 1:1",
			"1Towarikh 1:1",
			"1Towarykh 1:1",
			"اول توارخ 1:1",
			"اولتواريخ 1:1",
			"اولتواریخ 1:1",
			"اولتواریک 1:1",
			"یک تواريخ 1:1",
			"یک تواریخ 1:1",
			"یک تواریک 1:1",
			"یکتواریکه 1:1",
			"۱ تواریکه 1:1",
			"1 تواريخ 1:1",
			"1 تواریخ 1:1",
			"1 تواریک 1:1",
			"1Toarikh 1:1",
			"1Towrikh 1:1",
			"1تواریکه 1:1",
			"AvvalChr 1:1",
			"اولتوارخ 1:1",
			"یک توارخ 1:1",
			"یکتواريخ 1:1",
			"یکتواریخ 1:1",
			"یکتواریک 1:1",
			"۱ تواريخ 1:1",
			"۱ تواریخ 1:1",
			"۱ تواریک 1:1",
			"۱تواریکه 1:1",
			"1 توارخ 1:1",
			"1towāri 1:1",
			"1تواريخ 1:1",
			"1تواریخ 1:1",
			"1تواریک 1:1",
			"یکتوارخ 1:1",
			"۱ توارخ 1:1",
			"۱towāri 1:1",
			"۱تواريخ 1:1",
			"۱تواریخ 1:1",
			"۱تواریک 1:1",
			"1towār 1:1",
			"1توارخ 1:1",
			"1تواری 1:1",
			"avvalt 1:1",
			"۱towār 1:1",
			"۱توارخ 1:1",
			"۱تواری 1:1",
			"1tawā 1:1",
			"1توار 1:1",
			"۱توار 1:1",
			"1Chr 1:1",
			"1tow 1:1",
			"1توا 1:1",
			"اولت 1:1",
			"۱tow 1:1",
			"۱توا 1:1",
			"1تو 1:1",
			"۱تو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (fas)", () => {
		expect(p.parse("عِ زراء 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezra a 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezra h 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Izra a 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Izra h 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("ع زراء 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عِ ذرا 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عِ زرا 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عِ زره 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عِزراء 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezraa 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezrah 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Izraa 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Izrah 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("ezrāy 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("ع ذرا 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("ع زرا 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("ع زره 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عزراء 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عزرای 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عِذرا 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عِزرا 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عِزره 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Izra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("ezrā 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عذرا 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عزرا 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عزره 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("ezr 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عزر 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("عز 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (fas)", () => {
		const samples = [
			"عِ زراء 1:1",
			"Ezra a 1:1",
			"Ezra h 1:1",
			"Izra a 1:1",
			"Izra h 1:1",
			"ع زراء 1:1",
			"عِ ذرا 1:1",
			"عِ زرا 1:1",
			"عِ زره 1:1",
			"عِزراء 1:1",
			"Ezraa 1:1",
			"Ezrah 1:1",
			"Izraa 1:1",
			"Izrah 1:1",
			"ezrāy 1:1",
			"ع ذرا 1:1",
			"ع زرا 1:1",
			"ع زره 1:1",
			"عزراء 1:1",
			"عزرای 1:1",
			"عِذرا 1:1",
			"عِزرا 1:1",
			"عِزره 1:1",
			"Ezra 1:1",
			"Izra 1:1",
			"ezrā 1:1",
			"عذرا 1:1",
			"عزرا 1:1",
			"عزره 1:1",
			"ezr 1:1",
			"عزر 1:1",
			"عز 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (fas)", () => {
		expect(p.parse("نحيميا-ها‌ها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيميا-یه‌ها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemiah-ya 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحِمیاه-ها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemia-ya 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيم-يا-ها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحِمیا-ها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحِمیه-ها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehem-yah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيم-ياها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيميا-ها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيميا-يا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيميا-يه 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيميا-یه 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيميه-ها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيميه-يا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيميه‌ها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيمیه-ها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Neheemia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Neheemya 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemyah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحمیه-ها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيمياها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحیمیاها 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِ حِمیا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحِم یا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحِمیاء 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحِمیاه 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحِمیاً 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحِمیّا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحِمیّه 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemya 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimya 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nihemia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيم-يا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيم-يه 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيم-یا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيم-یه 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيمياً 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيمیّه 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحیم-یا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحِمیا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehmya 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("nīmiān 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيميا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيميه 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيمیا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحيمیه 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحیمیا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحمیا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحِمی 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("nīmiā 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحمیا 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحمیه 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نِحِم 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("nīmī 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحمی 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Neh 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نحم 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نح 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("نه 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (fas)", () => {
		const samples = [
			"نحيميا-ها‌ها 1:1",
			"نحيميا-یه‌ها 1:1",
			"Nehemiah-ya 1:1",
			"نِحِمیاه-ها 1:1",
			"Nehemia-ya 1:1",
			"نحيم-يا-ها 1:1",
			"نِحِمیا-ها 1:1",
			"نِحِمیه-ها 1:1",
			"Nehem-yah 1:1",
			"نحيم-ياها 1:1",
			"نحيميا-ها 1:1",
			"نحيميا-يا 1:1",
			"نحيميا-يه 1:1",
			"نحيميا-یه 1:1",
			"نحيميه-ها 1:1",
			"نحيميه-يا 1:1",
			"نحيميه‌ها 1:1",
			"نحيمیه-ها 1:1",
			"Neheemia 1:1",
			"Neheemya 1:1",
			"Nehemyah 1:1",
			"نحمیه-ها 1:1",
			"نحيمياها 1:1",
			"نحیمیاها 1:1",
			"نِ حِمیا 1:1",
			"نِحِم یا 1:1",
			"نِحِمیاء 1:1",
			"نِحِمیاه 1:1",
			"نِحِمیاً 1:1",
			"نِحِمیّا 1:1",
			"نِحِمیّه 1:1",
			"Nehemia 1:1",
			"Nehemya 1:1",
			"Nehimia 1:1",
			"Nehimya 1:1",
			"Nihemia 1:1",
			"نحيم-يا 1:1",
			"نحيم-يه 1:1",
			"نحيم-یا 1:1",
			"نحيم-یه 1:1",
			"نحيمياً 1:1",
			"نحيمیّه 1:1",
			"نحیم-یا 1:1",
			"نِحِمیا 1:1",
			"Nehmya 1:1",
			"nīmiān 1:1",
			"نحيميا 1:1",
			"نحيميه 1:1",
			"نحيمیا 1:1",
			"نحيمیه 1:1",
			"نحیمیا 1:1",
			"نِحمیا 1:1",
			"نِحِمی 1:1",
			"nīmiā 1:1",
			"نحمیا 1:1",
			"نحمیه 1:1",
			"نِحِم 1:1",
			"nīmī 1:1",
			"نحمی 1:1",
			"Neh 1:1",
			"نحم 1:1",
			"نح 1:1",
			"نه 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book GkEsth (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (fas)", () => {
		expect(p.parse("Greek Esther 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Gk Esth 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Gk Est 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("GkEsth 1:1").osis()).toEqual("GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (fas)", () => {
		const samples = [
			"Greek Esther 1:1",
			"Gk Esth 1:1",
			"Gk Est 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (fas)", () => {
		expect(p.parse("Estehr 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esther 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("esterh 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("اِ ستر 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("اِستره 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("اِستـر 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("اِستَر 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Ester 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esthr 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("ester 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("استره 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("استِر 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("اِستر 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("اِسطر 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("اِسٹر 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esth 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Estr 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("استر 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("ast 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("است 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("اس 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (fas)", () => {
		const samples = [
			"Estehr 1:1",
			"Esther 1:1",
			"esterh 1:1",
			"اِ ستر 1:1",
			"اِستره 1:1",
			"اِستـر 1:1",
			"اِستَر 1:1",
			"Ester 1:1",
			"Esthr 1:1",
			"ester 1:1",
			"استره 1:1",
			"استِر 1:1",
			"اِستر 1:1",
			"اِسطر 1:1",
			"اِسٹر 1:1",
			"Esth 1:1",
			"Estr 1:1",
			"استر 1:1",
			"ast 1:1",
			"است 1:1",
			"اس 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (fas)", () => {
		expect(p.parse("Aiyoob 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Ayyoob 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Ayyoub 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Eiyoob 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("اِیوُب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایوُبی 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایُوُب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Aioub 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Ayobe 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Ayoub 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Ayuub 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Ayyub 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Eioub 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Eyyub 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Iyoub 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ayūbi 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ا یوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("اِیوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ای وب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایـوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایوبه 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایوبَ 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایوبی 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایووب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایوُب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایُوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایّوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Aiub 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Ayub 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Eyub 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ayūb 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("آیوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ئیوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ايوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("اِوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایوب 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایوپ 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Job 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ayū 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایو 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ایّ 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (fas)", () => {
		const samples = [
			"Aiyoob 1:1",
			"Ayyoob 1:1",
			"Ayyoub 1:1",
			"Eiyoob 1:1",
			"اِیوُب 1:1",
			"ایوُبی 1:1",
			"ایُوُب 1:1",
			"Aioub 1:1",
			"Ayobe 1:1",
			"Ayoub 1:1",
			"Ayuub 1:1",
			"Ayyub 1:1",
			"Eioub 1:1",
			"Eyyub 1:1",
			"Iyoub 1:1",
			"ayūbi 1:1",
			"ا یوب 1:1",
			"اِیوب 1:1",
			"ای وب 1:1",
			"ایـوب 1:1",
			"ایوبه 1:1",
			"ایوبَ 1:1",
			"ایوبی 1:1",
			"ایووب 1:1",
			"ایوُب 1:1",
			"ایُوب 1:1",
			"ایّوب 1:1",
			"Aiub 1:1",
			"Ayub 1:1",
			"Eyub 1:1",
			"ayūb 1:1",
			"آیوب 1:1",
			"ئیوب 1:1",
			"ايوب 1:1",
			"اِوب 1:1",
			"ایوب 1:1",
			"ایوپ 1:1",
			"Job 1:1",
			"ayū 1:1",
			"ایو 1:1",
			"ایّ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (fas)", () => {
		expect(p.parse("مزموُر-ها-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموُرها-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamoorah 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mizamoorah 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Māzamoorah 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زمير-ها-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموُرهاها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مَزموُر-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamirah 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamireh 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamoo’r 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamoure 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamurah 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamīrah 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamīreh 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmoorah 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmooreh 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mezamireh 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mezmoorah 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mizamireh 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mizamoo’r 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Māzamīrah 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Māzmooreh 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Māzāmīrah 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زَبُور-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زَبُور‌ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزامیر-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموُر-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مَزمور-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مَزمُورها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مِزمور-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مِزمُورها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Maz moor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazami'r 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamihr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamoor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamore 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamu'r 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamuhr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamuor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamure 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamuur 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamu’r 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmoure 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmurah 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mez moor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mezamihr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mezami’r 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mezmoo’r 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Miz moor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mizamihr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mizami’r 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mizamoor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Māzāmī’r 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Māzāmūre 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("mazamīrī 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("mazāmūrī 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زبيرهاها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زبيري-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زبُور‌ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زَبور‌ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زُبور‌ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزامیرها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمور-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمورهای 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموورها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموَرها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموُرها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Maz mor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamir 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamur 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazamīr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmoor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmore 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmu'r 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmuhr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmuor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmure 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmuur 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmu’r 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mezamur 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mezamīr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mizamur 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mizmoor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mizāmīr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Māzāmīr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Māzāmūr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("mazmūrī 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زبور‌ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زبير-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زمير-ها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزاميره 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزاميري 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزاميری 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزاميَر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزاميِر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزامیرا 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزامیره 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزامیَر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموُرر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموُره 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموُور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمُورر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مَزامير 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مَزموُر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مَزميَر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مَزميِر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مَزمیرا 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مِزامير 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مِزموُر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مِزميَر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مِزميِر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مِزمیرا 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mazmur 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mezmur 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mizmur 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("mazmūr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("zaboor 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زميرها 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زَبُور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زُبُور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مز مور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزامير 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزامیر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مززمور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزممور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمورر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموره 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموَر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزموُر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزميِر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمَور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمُور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمُُر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمّور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمیرا 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمیری 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مَزمور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مَزمُر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مِزمور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("zabūr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("zamīr 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زبيري 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزامي 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزامی 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمُر 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مظمور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مَزمي 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مِزمي 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("mazm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زبور 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("زمير 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمو 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمي 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزمُ 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزا 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مزم 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ps 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("مز 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (fas)", () => {
		const samples = [
			"مزموُر-ها-ها 1:1",
			"مزموُرها-ها 1:1",
			"Mazamoorah 1:1",
			"Mizamoorah 1:1",
			"Māzamoorah 1:1",
			"زمير-ها-ها 1:1",
			"مزموُرهاها 1:1",
			"مَزموُر-ها 1:1",
			"Mazamirah 1:1",
			"Mazamireh 1:1",
			"Mazamoo’r 1:1",
			"Mazamoure 1:1",
			"Mazamurah 1:1",
			"Mazamīrah 1:1",
			"Mazamīreh 1:1",
			"Mazmoorah 1:1",
			"Mazmooreh 1:1",
			"Mezamireh 1:1",
			"Mezmoorah 1:1",
			"Mizamireh 1:1",
			"Mizamoo’r 1:1",
			"Māzamīrah 1:1",
			"Māzmooreh 1:1",
			"Māzāmīrah 1:1",
			"زَبُور-ها 1:1",
			"زَبُور‌ها 1:1",
			"مزامیر-ها 1:1",
			"مزموُر-ها 1:1",
			"مَزمور-ها 1:1",
			"مَزمُورها 1:1",
			"مِزمور-ها 1:1",
			"مِزمُورها 1:1",
			"Maz moor 1:1",
			"Mazami'r 1:1",
			"Mazamihr 1:1",
			"Mazamoor 1:1",
			"Mazamore 1:1",
			"Mazamu'r 1:1",
			"Mazamuhr 1:1",
			"Mazamuor 1:1",
			"Mazamure 1:1",
			"Mazamuur 1:1",
			"Mazamu’r 1:1",
			"Mazmoure 1:1",
			"Mazmurah 1:1",
			"Mez moor 1:1",
			"Mezamihr 1:1",
			"Mezami’r 1:1",
			"Mezmoo’r 1:1",
			"Miz moor 1:1",
			"Mizamihr 1:1",
			"Mizami’r 1:1",
			"Mizamoor 1:1",
			"Māzāmī’r 1:1",
			"Māzāmūre 1:1",
			"mazamīrī 1:1",
			"mazāmūrī 1:1",
			"زبيرهاها 1:1",
			"زبيري-ها 1:1",
			"زبُور‌ها 1:1",
			"زَبور‌ها 1:1",
			"زُبور‌ها 1:1",
			"مزامیرها 1:1",
			"مزمور-ها 1:1",
			"مزمورهای 1:1",
			"مزموورها 1:1",
			"مزموَرها 1:1",
			"مزموُرها 1:1",
			"Maz mor 1:1",
			"Mazamir 1:1",
			"Mazamor 1:1",
			"Mazamur 1:1",
			"Mazamīr 1:1",
			"Mazmoor 1:1",
			"Mazmore 1:1",
			"Mazmu'r 1:1",
			"Mazmuhr 1:1",
			"Mazmuor 1:1",
			"Mazmure 1:1",
			"Mazmuur 1:1",
			"Mazmu’r 1:1",
			"Mezamur 1:1",
			"Mezamīr 1:1",
			"Mizamur 1:1",
			"Mizmoor 1:1",
			"Mizāmīr 1:1",
			"Māzāmīr 1:1",
			"Māzāmūr 1:1",
			"mazmūrī 1:1",
			"زبور‌ها 1:1",
			"زبير-ها 1:1",
			"زمير-ها 1:1",
			"مزاميره 1:1",
			"مزاميري 1:1",
			"مزاميری 1:1",
			"مزاميَر 1:1",
			"مزاميِر 1:1",
			"مزامیرا 1:1",
			"مزامیره 1:1",
			"مزامیَر 1:1",
			"مزموُرر 1:1",
			"مزموُره 1:1",
			"مزموُور 1:1",
			"مزمُورر 1:1",
			"مَزامير 1:1",
			"مَزموُر 1:1",
			"مَزميَر 1:1",
			"مَزميِر 1:1",
			"مَزمیرا 1:1",
			"مِزامير 1:1",
			"مِزموُر 1:1",
			"مِزميَر 1:1",
			"مِزميِر 1:1",
			"مِزمیرا 1:1",
			"Mazmor 1:1",
			"Mazmur 1:1",
			"Mezmur 1:1",
			"Mizmur 1:1",
			"mazmūr 1:1",
			"zaboor 1:1",
			"زميرها 1:1",
			"زَبُور 1:1",
			"زُبُور 1:1",
			"مز مور 1:1",
			"مزامير 1:1",
			"مزامیر 1:1",
			"مززمور 1:1",
			"مزممور 1:1",
			"مزمورر 1:1",
			"مزموره 1:1",
			"مزموور 1:1",
			"مزموَر 1:1",
			"مزموُر 1:1",
			"مزميِر 1:1",
			"مزمَور 1:1",
			"مزمُور 1:1",
			"مزمُُر 1:1",
			"مزمّور 1:1",
			"مزمیرا 1:1",
			"مزمیری 1:1",
			"مَزمور 1:1",
			"مَزمُر 1:1",
			"مِزمور 1:1",
			"zabūr 1:1",
			"zamīr 1:1",
			"زبيري 1:1",
			"مزامي 1:1",
			"مزامی 1:1",
			"مزمور 1:1",
			"مزمُر 1:1",
			"مظمور 1:1",
			"مَزمي 1:1",
			"مِزمي 1:1",
			"mazm 1:1",
			"زبور 1:1",
			"زمير 1:1",
			"مزمو 1:1",
			"مزمي 1:1",
			"مزمُ 1:1",
			"مزا 1:1",
			"مزم 1:1",
			"Ps 1:1",
			"مز 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrAzar (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (fas)", () => {
		expect(p.parse("Prayer of Azariah 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Pr Azar 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("PrAzar 1:1").osis()).toEqual("PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (fas)", () => {
		const samples = [
			"Prayer of Azariah 1:1",
			"Pr Azar 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (fas)", () => {
		expect(p.parse("امثالا-ها-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالا-ها‌ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثال‌تان-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثال‌مان-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلات-ها-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلات-ها‌ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthala-haa 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthale-haa 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("hikmā-la-ha 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالشان-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثاليات-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلاتيه-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلاتيه‌ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amsale-haa 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthāle-ha 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("hikmata-ha 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("hikmāha-ha 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثال‌هایی 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلاتی‌ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلات‌تان 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلايي-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلايي‌ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthal-ha 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("hikmāt-ha 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("hikmāy-ha 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالا-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالهاها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالياتي 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالی-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالی‌ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثال‌تان 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثال‌مان 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثال‌های 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثـال-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثـالاها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثـال‌ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلات-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلاتشان 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلات‌ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثیات-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Am thale 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Am thals 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthalah 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthaleh 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Am’sālah 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Am’thāla 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Am’thāli 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Hikmatah 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("a'mthāli 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("a’mthāli 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("hikmā-la 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثال-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالاءِ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالاها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالشان 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالـيت 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالمان 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثاليات 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثال‌ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثـالها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلا-ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلاتها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلاتيه 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلی‌ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثیه‌ها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Am sale 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Am thal 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amsālah 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthaal 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthael 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthale 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthall 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthals 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthalā 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthāla 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthāli 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthālī 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Am’sāla 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Hikmatā 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Hikmālā 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("a'mthāl 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("a’mthāl 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("hikmāha 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("hikmāya 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالات 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالاً 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالهم 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثاليت 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثـالا 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثـلات 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلاءل 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلاءِ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلاتي 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلاتی 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلاها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلايي 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلهما 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثَالا 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثیاها 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Am sal 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amsaal 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amsāla 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amsāli 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amsālī 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthal 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amthel 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("a'mthā 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("a’mthā 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("hikmāt 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثاال 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالا 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالل 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالي 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثالی 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثـال 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثل ل 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلاء 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلات 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلال 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثليت 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثيلا 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثيلي 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثَلي 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثیات 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Amsal 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("amsāl 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("hikmā 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثآل 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثال 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلا 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلل 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثله 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلي 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثلی 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثیا 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثیت 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثیه 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امصال 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prov 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("hikm 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثا 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امثل 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امصل 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امت 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("امث 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("ام 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (fas)", () => {
		const samples = [
			"امثالا-ها-ها 1:1",
			"امثالا-ها‌ها 1:1",
			"امثال‌تان-ها 1:1",
			"امثال‌مان-ها 1:1",
			"امثلات-ها-ها 1:1",
			"امثلات-ها‌ها 1:1",
			"Amthala-haa 1:1",
			"Amthale-haa 1:1",
			"hikmā-la-ha 1:1",
			"امثالشان-ها 1:1",
			"امثاليات-ها 1:1",
			"امثلاتيه-ها 1:1",
			"امثلاتيه‌ها 1:1",
			"Amsale-haa 1:1",
			"Amthāle-ha 1:1",
			"hikmata-ha 1:1",
			"hikmāha-ha 1:1",
			"امثال‌هایی 1:1",
			"امثلاتی‌ها 1:1",
			"امثلات‌تان 1:1",
			"امثلايي-ها 1:1",
			"امثلايي‌ها 1:1",
			"Amthal-ha 1:1",
			"hikmāt-ha 1:1",
			"hikmāy-ha 1:1",
			"امثالا-ها 1:1",
			"امثالهاها 1:1",
			"امثالياتي 1:1",
			"امثالی-ها 1:1",
			"امثالی‌ها 1:1",
			"امثال‌تان 1:1",
			"امثال‌مان 1:1",
			"امثال‌های 1:1",
			"امثـال-ها 1:1",
			"امثـالاها 1:1",
			"امثـال‌ها 1:1",
			"امثلات-ها 1:1",
			"امثلاتشان 1:1",
			"امثلات‌ها 1:1",
			"امثیات-ها 1:1",
			"Am thale 1:1",
			"Am thals 1:1",
			"Amthalah 1:1",
			"Amthaleh 1:1",
			"Am’sālah 1:1",
			"Am’thāla 1:1",
			"Am’thāli 1:1",
			"Hikmatah 1:1",
			"a'mthāli 1:1",
			"a’mthāli 1:1",
			"hikmā-la 1:1",
			"امثال-ها 1:1",
			"امثالاءِ 1:1",
			"امثالاها 1:1",
			"امثالشان 1:1",
			"امثالـيت 1:1",
			"امثالمان 1:1",
			"امثاليات 1:1",
			"امثال‌ها 1:1",
			"امثـالها 1:1",
			"امثلا-ها 1:1",
			"امثلاتها 1:1",
			"امثلاتيه 1:1",
			"امثلی‌ها 1:1",
			"امثیه‌ها 1:1",
			"Am sale 1:1",
			"Am thal 1:1",
			"Amsālah 1:1",
			"Amthaal 1:1",
			"Amthael 1:1",
			"Amthale 1:1",
			"Amthall 1:1",
			"Amthals 1:1",
			"Amthalā 1:1",
			"Amthāla 1:1",
			"Amthāli 1:1",
			"Amthālī 1:1",
			"Am’sāla 1:1",
			"Hikmatā 1:1",
			"Hikmālā 1:1",
			"a'mthāl 1:1",
			"a’mthāl 1:1",
			"hikmāha 1:1",
			"hikmāya 1:1",
			"امثالات 1:1",
			"امثالاً 1:1",
			"امثالها 1:1",
			"امثالهم 1:1",
			"امثاليت 1:1",
			"امثـالا 1:1",
			"امثـلات 1:1",
			"امثلاءل 1:1",
			"امثلاءِ 1:1",
			"امثلاتي 1:1",
			"امثلاتی 1:1",
			"امثلاها 1:1",
			"امثلايي 1:1",
			"امثلهما 1:1",
			"امثَالا 1:1",
			"امثیاها 1:1",
			"Am sal 1:1",
			"Amsaal 1:1",
			"Amsāla 1:1",
			"Amsāli 1:1",
			"Amsālī 1:1",
			"Amthal 1:1",
			"Amthel 1:1",
			"a'mthā 1:1",
			"a’mthā 1:1",
			"hikmāt 1:1",
			"امثاال 1:1",
			"امثالا 1:1",
			"امثالل 1:1",
			"امثالي 1:1",
			"امثالی 1:1",
			"امثـال 1:1",
			"امثل ل 1:1",
			"امثلاء 1:1",
			"امثلات 1:1",
			"امثلال 1:1",
			"امثليت 1:1",
			"امثيلا 1:1",
			"امثيلي 1:1",
			"امثَلي 1:1",
			"امثیات 1:1",
			"Amsal 1:1",
			"amsāl 1:1",
			"hikmā 1:1",
			"امثآل 1:1",
			"امثال 1:1",
			"امثلا 1:1",
			"امثلل 1:1",
			"امثله 1:1",
			"امثلي 1:1",
			"امثلی 1:1",
			"امثیا 1:1",
			"امثیت 1:1",
			"امثیه 1:1",
			"امصال 1:1",
			"Prov 1:1",
			"hikm 1:1",
			"امثا 1:1",
			"امثل 1:1",
			"امصل 1:1",
			"امت 1:1",
			"امث 1:1",
			"ام 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (fas)", () => {
		expect(p.parse("kolliyāt 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jam aeh 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jama'ah 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jama'at 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jama’ah 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jama’at 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("jāme'eh 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("jāme’eh 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jam ae 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jam'ah 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jam'at 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jam3ah 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jama'a 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jamaah 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jamaih 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jama’a 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jam’ah 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jam’at 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامع ه 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامعـه 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامعهـ 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامعهه 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامعهی 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامعیه 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامـعه 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jam'a 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jam3a 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jamaa 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Jam’a 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("jāme' 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("jāme’ 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامعا 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامعه 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامعۀ 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامعہ 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامهع 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامہع 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("کلیات 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eccl 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جامع 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("jām 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جام 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("جا 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (fas)", () => {
		const samples = [
			"kolliyāt 1:1",
			"Jam aeh 1:1",
			"Jama'ah 1:1",
			"Jama'at 1:1",
			"Jama’ah 1:1",
			"Jama’at 1:1",
			"jāme'eh 1:1",
			"jāme’eh 1:1",
			"Jam ae 1:1",
			"Jam'ah 1:1",
			"Jam'at 1:1",
			"Jam3ah 1:1",
			"Jama'a 1:1",
			"Jamaah 1:1",
			"Jamaih 1:1",
			"Jama’a 1:1",
			"Jam’ah 1:1",
			"Jam’at 1:1",
			"جامع ه 1:1",
			"جامعـه 1:1",
			"جامعهـ 1:1",
			"جامعهه 1:1",
			"جامعهی 1:1",
			"جامعیه 1:1",
			"جامـعه 1:1",
			"Jam'a 1:1",
			"Jam3a 1:1",
			"Jamaa 1:1",
			"Jam’a 1:1",
			"jāme' 1:1",
			"jāme’ 1:1",
			"جامعا 1:1",
			"جامعه 1:1",
			"جامعۀ 1:1",
			"جامعہ 1:1",
			"جامهع 1:1",
			"جامہع 1:1",
			"کلیات 1:1",
			"Eccl 1:1",
			"جامع 1:1",
			"jām 1:1",
			"جام 1:1",
			"جا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book SgThree (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (fas)", () => {
		expect(p.parse("Song of the Three Young Men 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("SgThree 1:1").osis()).toEqual("SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (fas)", () => {
		const samples = [
			"Song of the Three Young Men 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (fas)", () => {
		expect(p.parse("Ghazal Ghazal-Ha-Haa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل‌ها‌ها‌ها‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal Ghazal_haa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal Ghazalhaaa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal_Ghazal_haa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal Ghazal ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal Ghazal-ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal Ghazal_ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal Ghazalhaa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal Ghazal’ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal-Ghazal-ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal-Ghazal’ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal_Ghazal-ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal_Ghazalhaa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazl Ghazal_haa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazl Ghazalhaaa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazl_Ghazal_haa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل‌ها‌ها-ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل‌ها‌ها‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal Ghazalha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal-Ghazalha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("GhazalGhazal ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("GhazalGhazal-ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("GhazalGhazalHaa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("GhazalGhazal_ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("GhazalGhazalhaa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazal_Ghazalha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazl Ghazal-ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazl Ghazal_ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazl Ghazalhaa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazl-Ghazal-ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazl_Ghazal-ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazl_Ghazalhaa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("GhazalGhazalha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazl Ghazalha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazl-Ghazalha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("GhazlGhazal-Ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("GhazlGhazal-ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("GhazlGhazal_ha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("GhazlGhazalhaa 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ghazl_Ghazalha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("GhazlGhazalha 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل ها-ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل ها‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل‌ها-ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل‌ها‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزلــهاا 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل‌هاها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغزل-ها‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغزل‌ها‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلۀ غزلۀ ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلۀ غزلۀ-ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلۀ غزلۀ‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل‌ها‌ها‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل هاا 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزلــها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزلـهاا 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزلۀ ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل‌هاا 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغ غزل-ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغ غزل‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغزلــهاا 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل سلیمان 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل-ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزلـها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزلهاا 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزل‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل-غزل‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغ غزلها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغزل هاا 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغزل-هاا 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغزلــها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلـغزلـها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلـغزل‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلۀ غزلها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل‌غزل‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل غزلها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغزل ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغزل-ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل‌ها-ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل‌ها‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغزلها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلها‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل‌هاها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل سلی 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزله‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("shīrāy 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل-ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغزل 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلیات 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل‌ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("shīri 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("shīrā 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل س 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("shīr 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غ-ها 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلغ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزله 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزلی 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Sol 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غزل 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("غز 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (fas)", () => {
		const samples = [
			"Ghazal Ghazal-Ha-Haa 1:1",
			"غزل غزل‌ها‌ها‌ها‌ها 1:1",
			"Ghazal Ghazal_haa 1:1",
			"Ghazal Ghazalhaaa 1:1",
			"Ghazal_Ghazal_haa 1:1",
			"Ghazal Ghazal ha 1:1",
			"Ghazal Ghazal-ha 1:1",
			"Ghazal Ghazal_ha 1:1",
			"Ghazal Ghazalhaa 1:1",
			"Ghazal Ghazal’ha 1:1",
			"Ghazal-Ghazal-ha 1:1",
			"Ghazal-Ghazal’ha 1:1",
			"Ghazal_Ghazal-ha 1:1",
			"Ghazal_Ghazalhaa 1:1",
			"Ghazl Ghazal_haa 1:1",
			"Ghazl Ghazalhaaa 1:1",
			"Ghazl_Ghazal_haa 1:1",
			"غزل غزل‌ها‌ها-ها 1:1",
			"غزل غزل‌ها‌ها‌ها 1:1",
			"Ghazal Ghazalha 1:1",
			"Ghazal-Ghazalha 1:1",
			"GhazalGhazal ha 1:1",
			"GhazalGhazal-ha 1:1",
			"GhazalGhazalHaa 1:1",
			"GhazalGhazal_ha 1:1",
			"GhazalGhazalhaa 1:1",
			"Ghazal_Ghazalha 1:1",
			"Ghazl Ghazal-ha 1:1",
			"Ghazl Ghazal_ha 1:1",
			"Ghazl Ghazalhaa 1:1",
			"Ghazl-Ghazal-ha 1:1",
			"Ghazl_Ghazal-ha 1:1",
			"Ghazl_Ghazalhaa 1:1",
			"GhazalGhazalha 1:1",
			"Ghazl Ghazalha 1:1",
			"Ghazl-Ghazalha 1:1",
			"GhazlGhazal-Ha 1:1",
			"GhazlGhazal-ha 1:1",
			"GhazlGhazal_ha 1:1",
			"GhazlGhazalhaa 1:1",
			"Ghazl_Ghazalha 1:1",
			"GhazlGhazalha 1:1",
			"غزل غزل ها-ها 1:1",
			"غزل غزل ها‌ها 1:1",
			"غزل غزل‌ها-ها 1:1",
			"غزل غزل‌ها‌ها 1:1",
			"غزل غزلــهاا 1:1",
			"غزل غزل‌هاها 1:1",
			"غزلغزل-ها‌ها 1:1",
			"غزلغزل‌ها‌ها 1:1",
			"غزلۀ غزلۀ ها 1:1",
			"غزلۀ غزلۀ-ها 1:1",
			"غزلۀ غزلۀ‌ها 1:1",
			"غزل‌ها‌ها‌ها 1:1",
			"غزل غزل هاا 1:1",
			"غزل غزلــها 1:1",
			"غزل غزلـهاا 1:1",
			"غزل غزلۀ ها 1:1",
			"غزل غزل‌هاا 1:1",
			"غزلغ غزل-ها 1:1",
			"غزلغ غزل‌ها 1:1",
			"غزلغزلــهاا 1:1",
			"غزل سلیمان 1:1",
			"غزل غزل ها 1:1",
			"غزل غزل-ها 1:1",
			"غزل غزلـها 1:1",
			"غزل غزلهاا 1:1",
			"غزل غزل‌ها 1:1",
			"غزل-غزل‌ها 1:1",
			"غزلغ غزلها 1:1",
			"غزلغزل هاا 1:1",
			"غزلغزل-هاا 1:1",
			"غزلغزلــها 1:1",
			"غزلـغزلـها 1:1",
			"غزلـغزل‌ها 1:1",
			"غزلۀ غزلها 1:1",
			"غزل‌غزل‌ها 1:1",
			"غزل غزلها 1:1",
			"غزلغزل ها 1:1",
			"غزلغزل-ها 1:1",
			"غزل‌ها-ها 1:1",
			"غزل‌ها‌ها 1:1",
			"غزلغزلها 1:1",
			"غزلها‌ها 1:1",
			"غزل‌هاها 1:1",
			"غزل سلی 1:1",
			"غزله‌ها 1:1",
			"shīrāy 1:1",
			"غزل-ها 1:1",
			"غزلغزل 1:1",
			"غزلیات 1:1",
			"غزل‌ها 1:1",
			"shīri 1:1",
			"shīrā 1:1",
			"غزل س 1:1",
			"غزلها 1:1",
			"Song 1:1",
			"shīr 1:1",
			"غ-ها 1:1",
			"غزلغ 1:1",
			"غزله 1:1",
			"غزلی 1:1",
			"Sol 1:1",
			"غزل 1:1",
			"غز 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (fas)", () => {
		expect(p.parse("Irmeiyaah-ha-ha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yirmeiaah-ha-ha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("yirmiyaah-ha-ha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياتُ-ها-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Armiaah-ha-ha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييات-ها-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمييا-ها-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمييا-ها‌ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmeiyaah-ha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yirmeiaah-ha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("yirmiyaah-ha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييا-ها-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييا-ها‌ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياتها-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمييايي-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمييايي‌ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermeyiah-ha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياتَ-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياتُ-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياتِ-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياها-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييايي-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييايي‌ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمييات-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمييات-يا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرميياي-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرميياي‌ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Armiaah-ha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("yirmiiyaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييات-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييات-يا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياه-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياه‌ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياي-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياي‌ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمييا-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمييا-يا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمييا‌ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Aarmiiaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Aarmiiyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Aermiiaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Aermiiyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Erm'yaaha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermeyiaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermeyiaha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermiiyaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Erm’yaaha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irm'yaaha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmeiyaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irm’yaaha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yirmeiaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrm'yaaha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmiiyaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrm’yaaha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("yirmiiyaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("yirmiyaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييا-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييا-يا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياتـه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياتها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياتُه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياتِه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييا‌ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرميياءِ 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمييايي 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیا يا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیا یا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Aarmiyaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Aermiyaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Armiiyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Erm'yaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermeiyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermeyaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermeyahh 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermiiyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermiyaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Erm’yaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmeiyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmeyaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmeyahh 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmiiyaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmiiyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmiyaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrm'yaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmeiyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmeyaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmeyahh 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmiiyaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmiiyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrm’yaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("yirmiiya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياءِ 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياتَ 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياتُ 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياتِ 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييايي 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمييات 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرميياه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرميياي 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمی یا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمی یه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمی-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیاءه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیاءى 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیائه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیاها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمی‌ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Armeyaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Armeyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Armiaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Armiyaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Erm'iah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Erm'yaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermeyaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermeyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermia'h 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermiaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermiaha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermia’h 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermiyaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermiyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Erm’iah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Erm’yaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irm'iah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmeyaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmeyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmia'h 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmiaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmiaha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmia’h 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmiyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irm’iah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrm'iah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrm'yaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmeyaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmeyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmia'h 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmiaah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmiaha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmia’h 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmiyah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrm’iah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrm’yaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("yirmīyā 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييات 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميياي 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارميیاه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمی-ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمی‌ها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِر میا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرم یا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمياء 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمياا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمييا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرميیا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیاء 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیاا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیاه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیاى 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیها 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمییا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمییه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Erm'ya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermeia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermeya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermiaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermiah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermiya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Erm’ya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irm'ya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmeia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmeya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmiaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmiah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmiya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irm’ya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrm'ya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmeia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmeya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmiaa 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmiah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmiya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrm’ya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("yirmiy 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("yirmīy 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ا رمیا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ار میا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمييا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمیاء 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمیاا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمیاه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمییا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمییه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِر 3ا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرميا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمیى 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ermia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Irmia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yrmia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("yirmī 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمیا 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمیه 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمیى 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("اِرمی 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارمی 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jer 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ارم 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ار 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (fas)", () => {
		const samples = [
			"Irmeiyaah-ha-ha 1:1",
			"Yirmeiaah-ha-ha 1:1",
			"yirmiyaah-ha-ha 1:1",
			"ارميياتُ-ها-ها 1:1",
			"Armiaah-ha-ha 1:1",
			"ارمييات-ها-ها 1:1",
			"اِرمييا-ها-ها 1:1",
			"اِرمييا-ها‌ها 1:1",
			"Irmeiyaah-ha 1:1",
			"Yirmeiaah-ha 1:1",
			"yirmiyaah-ha 1:1",
			"ارمييا-ها-ها 1:1",
			"ارمييا-ها‌ها 1:1",
			"ارميياتها-ها 1:1",
			"اِرمييايي-ها 1:1",
			"اِرمييايي‌ها 1:1",
			"Ermeyiah-ha 1:1",
			"ارميياتَ-ها 1:1",
			"ارميياتُ-ها 1:1",
			"ارميياتِ-ها 1:1",
			"ارميياها-ها 1:1",
			"ارمييايي-ها 1:1",
			"ارمييايي‌ها 1:1",
			"اِرمييات-ها 1:1",
			"اِرمييات-يا 1:1",
			"اِرميياي-ها 1:1",
			"اِرميياي‌ها 1:1",
			"Armiaah-ha 1:1",
			"yirmiiyaah 1:1",
			"ارمييات-ها 1:1",
			"ارمييات-يا 1:1",
			"ارميياه-ها 1:1",
			"ارميياه‌ها 1:1",
			"ارميياي-ها 1:1",
			"ارميياي‌ها 1:1",
			"اِرمييا-ها 1:1",
			"اِرمييا-يا 1:1",
			"اِرمييا‌ها 1:1",
			"Aarmiiaah 1:1",
			"Aarmiiyah 1:1",
			"Aermiiaah 1:1",
			"Aermiiyah 1:1",
			"Erm'yaaha 1:1",
			"Ermeyiaah 1:1",
			"Ermeyiaha 1:1",
			"Ermiiyaah 1:1",
			"Erm’yaaha 1:1",
			"Irm'yaaha 1:1",
			"Irmeiyaah 1:1",
			"Irm’yaaha 1:1",
			"Yirmeiaah 1:1",
			"Yrm'yaaha 1:1",
			"Yrmiiyaah 1:1",
			"Yrm’yaaha 1:1",
			"yirmiiyaa 1:1",
			"yirmiyaah 1:1",
			"ارمييا-ها 1:1",
			"ارمييا-يا 1:1",
			"ارميياتـه 1:1",
			"ارميياتها 1:1",
			"ارميياتُه 1:1",
			"ارميياتِه 1:1",
			"ارمييا‌ها 1:1",
			"اِرميياءِ 1:1",
			"اِرمييايي 1:1",
			"اِرمیا يا 1:1",
			"اِرمیا یا 1:1",
			"Aarmiyaa 1:1",
			"Aermiyaa 1:1",
			"Armiiyah 1:1",
			"Erm'yaah 1:1",
			"Ermeiyah 1:1",
			"Ermeyaah 1:1",
			"Ermeyahh 1:1",
			"Ermiiyah 1:1",
			"Ermiyaah 1:1",
			"Erm’yaah 1:1",
			"Irmeiyah 1:1",
			"Irmeyaah 1:1",
			"Irmeyahh 1:1",
			"Irmiiyaa 1:1",
			"Irmiiyah 1:1",
			"Irmiyaah 1:1",
			"Yrm'yaah 1:1",
			"Yrmeiyah 1:1",
			"Yrmeyaah 1:1",
			"Yrmeyahh 1:1",
			"Yrmiiyaa 1:1",
			"Yrmiiyah 1:1",
			"Yrm’yaah 1:1",
			"yirmiiya 1:1",
			"ارميياءِ 1:1",
			"ارميياتَ 1:1",
			"ارميياتُ 1:1",
			"ارميياتِ 1:1",
			"ارميياها 1:1",
			"ارمييايي 1:1",
			"اِرمييات 1:1",
			"اِرميياه 1:1",
			"اِرميياي 1:1",
			"اِرمی یا 1:1",
			"اِرمی یه 1:1",
			"اِرمی-ها 1:1",
			"اِرمیاءه 1:1",
			"اِرمیاءى 1:1",
			"اِرمیائه 1:1",
			"اِرمیاها 1:1",
			"اِرمی‌ها 1:1",
			"Armeyaa 1:1",
			"Armeyah 1:1",
			"Armiaah 1:1",
			"Armiyaa 1:1",
			"Erm'iah 1:1",
			"Erm'yaa 1:1",
			"Ermeyaa 1:1",
			"Ermeyah 1:1",
			"Ermia'h 1:1",
			"Ermiaah 1:1",
			"Ermiaha 1:1",
			"Ermia’h 1:1",
			"Ermiyaa 1:1",
			"Ermiyah 1:1",
			"Erm’iah 1:1",
			"Erm’yaa 1:1",
			"Irm'iah 1:1",
			"Irmeyaa 1:1",
			"Irmeyah 1:1",
			"Irmia'h 1:1",
			"Irmiaah 1:1",
			"Irmiaha 1:1",
			"Irmia’h 1:1",
			"Irmiyah 1:1",
			"Irm’iah 1:1",
			"Yrm'iah 1:1",
			"Yrm'yaa 1:1",
			"Yrmeyaa 1:1",
			"Yrmeyah 1:1",
			"Yrmia'h 1:1",
			"Yrmiaah 1:1",
			"Yrmiaha 1:1",
			"Yrmia’h 1:1",
			"Yrmiyah 1:1",
			"Yrm’iah 1:1",
			"Yrm’yaa 1:1",
			"yirmīyā 1:1",
			"ارمييات 1:1",
			"ارميياه 1:1",
			"ارميياي 1:1",
			"ارميیاه 1:1",
			"ارمی-ها 1:1",
			"ارمی‌ها 1:1",
			"اِر میا 1:1",
			"اِرم یا 1:1",
			"اِرمياء 1:1",
			"اِرمياا 1:1",
			"اِرمييا 1:1",
			"اِرميیا 1:1",
			"اِرمیاء 1:1",
			"اِرمیاا 1:1",
			"اِرمیاه 1:1",
			"اِرمیاى 1:1",
			"اِرمیها 1:1",
			"اِرمییا 1:1",
			"اِرمییه 1:1",
			"Erm'ya 1:1",
			"Ermeia 1:1",
			"Ermeya 1:1",
			"Ermiaa 1:1",
			"Ermiah 1:1",
			"Ermiya 1:1",
			"Erm’ya 1:1",
			"Irm'ya 1:1",
			"Irmeia 1:1",
			"Irmeya 1:1",
			"Irmiaa 1:1",
			"Irmiah 1:1",
			"Irmiya 1:1",
			"Irm’ya 1:1",
			"Yrm'ya 1:1",
			"Yrmeia 1:1",
			"Yrmeya 1:1",
			"Yrmiaa 1:1",
			"Yrmiah 1:1",
			"Yrmiya 1:1",
			"Yrm’ya 1:1",
			"yirmiy 1:1",
			"yirmīy 1:1",
			"ا رمیا 1:1",
			"ار میا 1:1",
			"ارمييا 1:1",
			"ارمیاء 1:1",
			"ارمیاا 1:1",
			"ارمیاه 1:1",
			"ارمییا 1:1",
			"ارمییه 1:1",
			"اِر 3ا 1:1",
			"اِرميا 1:1",
			"اِرمیا 1:1",
			"اِرمیه 1:1",
			"اِرمیى 1:1",
			"Ermia 1:1",
			"Irmia 1:1",
			"Yrmia 1:1",
			"yirmī 1:1",
			"ارمیا 1:1",
			"ارمیه 1:1",
			"ارمیى 1:1",
			"اِرمی 1:1",
			"ارمی 1:1",
			"Jer 1:1",
			"ارم 1:1",
			"ار 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (fas)", () => {
		expect(p.parse("Hizkiyaelh 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizkiyailh 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiy'aal 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiyaalh 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiyaelh 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiyahal 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiyailh 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiyalha 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiy’aal 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقییائله 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizkiyael 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizkiyail 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizkiyalh 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqeyael 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqeyail 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiy'al 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiya'l 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiyaal 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiyael 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiyahl 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiyail 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiyalh 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiya’l 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiy’al 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیائله 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیالله 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقییائل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقییاله 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزکیائله 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزکیالله 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizkiyal 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqeyal 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hizqiyal 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیئال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیا ل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیائل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیاال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیاله 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیالی 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیايل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقییال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزِقیال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزکیئال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزکیائل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزکیالی 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزکیايل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزکییال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("hazqiāl 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزقیئال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزقیائل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزقیايل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزقییال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزکیائل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزکیايل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزکییال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیئل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیلی 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقییل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزکیئل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزکیال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزکیلی 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("hazqīl 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزقیئل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزقیال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزکیئل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزکیال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیا 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزقیل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزکال 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حِزکیل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("hazqī 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزقیل 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezek 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("hazq 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزقی 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حزق 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("حز 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (fas)", () => {
		const samples = [
			"Hizkiyaelh 1:1",
			"Hizkiyailh 1:1",
			"Hizqiy'aal 1:1",
			"Hizqiyaalh 1:1",
			"Hizqiyaelh 1:1",
			"Hizqiyahal 1:1",
			"Hizqiyailh 1:1",
			"Hizqiyalha 1:1",
			"Hizqiy’aal 1:1",
			"حِزقییائله 1:1",
			"Hizkiyael 1:1",
			"Hizkiyail 1:1",
			"Hizkiyalh 1:1",
			"Hizqeyael 1:1",
			"Hizqeyail 1:1",
			"Hizqiy'al 1:1",
			"Hizqiya'l 1:1",
			"Hizqiyaal 1:1",
			"Hizqiyael 1:1",
			"Hizqiyahl 1:1",
			"Hizqiyail 1:1",
			"Hizqiyalh 1:1",
			"Hizqiya’l 1:1",
			"Hizqiy’al 1:1",
			"حِزقیائله 1:1",
			"حِزقیالله 1:1",
			"حِزقییائل 1:1",
			"حِزقییاله 1:1",
			"حِزکیائله 1:1",
			"حِزکیالله 1:1",
			"Hizkiyal 1:1",
			"Hizqeyal 1:1",
			"Hizqiyal 1:1",
			"حِزقیئال 1:1",
			"حِزقیا ل 1:1",
			"حِزقیائل 1:1",
			"حِزقیاال 1:1",
			"حِزقیاله 1:1",
			"حِزقیالی 1:1",
			"حِزقیايل 1:1",
			"حِزقییال 1:1",
			"حِزِقیال 1:1",
			"حِزکیئال 1:1",
			"حِزکیائل 1:1",
			"حِزکیالی 1:1",
			"حِزکیايل 1:1",
			"حِزکییال 1:1",
			"hazqiāl 1:1",
			"حزقیئال 1:1",
			"حزقیائل 1:1",
			"حزقیايل 1:1",
			"حزقییال 1:1",
			"حزکیائل 1:1",
			"حزکیايل 1:1",
			"حزکییال 1:1",
			"حِزقیئل 1:1",
			"حِزقیال 1:1",
			"حِزقیلی 1:1",
			"حِزقییل 1:1",
			"حِزکیئل 1:1",
			"حِزکیال 1:1",
			"حِزکیلی 1:1",
			"hazqīl 1:1",
			"حزقیئل 1:1",
			"حزقیال 1:1",
			"حزکیئل 1:1",
			"حزکیال 1:1",
			"حِزقال 1:1",
			"حِزقیا 1:1",
			"حِزقیل 1:1",
			"حِزکال 1:1",
			"حِزکیل 1:1",
			"hazqī 1:1",
			"حزقیل 1:1",
			"Ezek 1:1",
			"hazq 1:1",
			"حزقی 1:1",
			"حزق 1:1",
			"حز 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (fas)", () => {
		expect(p.parse("Daniyaelh 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Daniyailh 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيائلله 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیائلله 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Daniyael 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Daniyahl 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Daniyail 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Danyaelh 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Danyailh 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيئلله 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيائله 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيائلی 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيالله 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیئلله 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیائله 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیائلی 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیالله 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Daniyal 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Daniyel 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Danyael 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Danyahl 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Danyail 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيئلی 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيائل 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيالی 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيايل 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيیال 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیئلی 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیائل 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیالی 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیايل 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانییال 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Daniel 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Danyal 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Danyel 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("dāniāl 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيئل 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيال 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيلی 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانيیل 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیئل 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیال 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیلی 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانییل 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("dānīl 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیا 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانیل 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("dānī 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دانی 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dan 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("dān 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دان 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("دا 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (fas)", () => {
		const samples = [
			"Daniyaelh 1:1",
			"Daniyailh 1:1",
			"دانيائلله 1:1",
			"دانیائلله 1:1",
			"Daniyael 1:1",
			"Daniyahl 1:1",
			"Daniyail 1:1",
			"Danyaelh 1:1",
			"Danyailh 1:1",
			"دانيئلله 1:1",
			"دانيائله 1:1",
			"دانيائلی 1:1",
			"دانيالله 1:1",
			"دانیئلله 1:1",
			"دانیائله 1:1",
			"دانیائلی 1:1",
			"دانیالله 1:1",
			"Daniyal 1:1",
			"Daniyel 1:1",
			"Danyael 1:1",
			"Danyahl 1:1",
			"Danyail 1:1",
			"دانيئلی 1:1",
			"دانيائل 1:1",
			"دانيالی 1:1",
			"دانيايل 1:1",
			"دانيیال 1:1",
			"دانیئلی 1:1",
			"دانیائل 1:1",
			"دانیالی 1:1",
			"دانیايل 1:1",
			"دانییال 1:1",
			"Daniel 1:1",
			"Danyal 1:1",
			"Danyel 1:1",
			"dāniāl 1:1",
			"دانيئل 1:1",
			"دانيال 1:1",
			"دانيلی 1:1",
			"دانيیل 1:1",
			"دانیئل 1:1",
			"دانیال 1:1",
			"دانیلی 1:1",
			"دانییل 1:1",
			"dānīl 1:1",
			"دانیا 1:1",
			"دانیل 1:1",
			"dānī 1:1",
			"دانی 1:1",
			"Dan 1:1",
			"dān 1:1",
			"دان 1:1",
			"دا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (fas)", () => {
		expect(p.parse("Hosha-i-ya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosha-y-ya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoziah-haa 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoziyah-ha 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Husha-i-ya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Husha-y-ya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيائي-ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيائي‌ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيايي-ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيايي‌ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشيايي-ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشيايي‌ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoseya-ha 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoshay-ya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoziah-ha 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيات-ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيات‌ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزياي-ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيايانه 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزياي‌ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشيات-ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشيات‌ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشيايانه 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosee-ya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoshaeah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoshiyah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosia-ya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hos’iyaa 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hozaiyah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hozia-ya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Husaiyah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hushia-y 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hushiyah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("hushaiya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيا-ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيايان 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيا‌ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشعي-ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشعي‌ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشيا-ها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشيايان 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosea’y 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoseiah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosha-i 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosha’y 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosheah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosia’y 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosiyah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hozaiah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hozayah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hozia-y 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hozia’y 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoziyah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Husha-i 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hushaeh 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Husha’y 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Husheah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hushiya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Huzayah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("hosh'ai 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("hosh’ai 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("hushaia 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيائي 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزياها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيايي 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيایی 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشياها 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشيايي 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هُوْزيا 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosaya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoseya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoshae 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoshea 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoshia 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosiya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoziaa 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoziah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoziya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hushae 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hushea 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hushia 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("hosh'a 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("hosh’a 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("huzaiy 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("huziaa 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("huziah 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيات 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزياه 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزياي 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوش؏عع 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشئعع 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشاعع 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشععه 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشعلل 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشعیی 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشيات 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشياي 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هُوزيا 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هُوشيا 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hosha 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoshe 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoshu 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hozia 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Husha 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hushe 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hushi 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Huzia 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("huzai 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("huzia 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيا 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزيه 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوش؏ع 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوش؏ه 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشئع 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشاع 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشعع 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشعل 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشعه 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشعي 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشعی 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشيا 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هُوزي 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("hosh 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوزي 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوش؏ 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشا 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشع 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوشي 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hos 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوز 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هوش 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("هو 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (fas)", () => {
		const samples = [
			"Hosha-i-ya 1:1",
			"Hosha-y-ya 1:1",
			"Hoziah-haa 1:1",
			"Hoziyah-ha 1:1",
			"Husha-i-ya 1:1",
			"Husha-y-ya 1:1",
			"هوزيائي-ها 1:1",
			"هوزيائي‌ها 1:1",
			"هوزيايي-ها 1:1",
			"هوزيايي‌ها 1:1",
			"هوشيايي-ها 1:1",
			"هوشيايي‌ها 1:1",
			"Hoseya-ha 1:1",
			"Hoshay-ya 1:1",
			"Hoziah-ha 1:1",
			"هوزيات-ها 1:1",
			"هوزيات‌ها 1:1",
			"هوزياي-ها 1:1",
			"هوزيايانه 1:1",
			"هوزياي‌ها 1:1",
			"هوشيات-ها 1:1",
			"هوشيات‌ها 1:1",
			"هوشيايانه 1:1",
			"Hosee-ya 1:1",
			"Hoshaeah 1:1",
			"Hoshiyah 1:1",
			"Hosia-ya 1:1",
			"Hos’iyaa 1:1",
			"Hozaiyah 1:1",
			"Hozia-ya 1:1",
			"Husaiyah 1:1",
			"Hushia-y 1:1",
			"Hushiyah 1:1",
			"hushaiya 1:1",
			"هوزيا-ها 1:1",
			"هوزيايان 1:1",
			"هوزيا‌ها 1:1",
			"هوشعي-ها 1:1",
			"هوشعي‌ها 1:1",
			"هوشيا-ها 1:1",
			"هوشيايان 1:1",
			"Hosea’y 1:1",
			"Hoseiah 1:1",
			"Hosha-i 1:1",
			"Hosha’y 1:1",
			"Hosheah 1:1",
			"Hosia’y 1:1",
			"Hosiyah 1:1",
			"Hozaiah 1:1",
			"Hozayah 1:1",
			"Hozia-y 1:1",
			"Hozia’y 1:1",
			"Hoziyah 1:1",
			"Husha-i 1:1",
			"Hushaeh 1:1",
			"Husha’y 1:1",
			"Husheah 1:1",
			"Hushiya 1:1",
			"Huzayah 1:1",
			"hosh'ai 1:1",
			"hosh’ai 1:1",
			"hushaia 1:1",
			"هوزيائي 1:1",
			"هوزياها 1:1",
			"هوزيايي 1:1",
			"هوزيایی 1:1",
			"هوشياها 1:1",
			"هوشيايي 1:1",
			"هُوْزيا 1:1",
			"Hosaya 1:1",
			"Hoseya 1:1",
			"Hoshae 1:1",
			"Hoshea 1:1",
			"Hoshia 1:1",
			"Hosiya 1:1",
			"Hoziaa 1:1",
			"Hoziah 1:1",
			"Hoziya 1:1",
			"Hushae 1:1",
			"Hushea 1:1",
			"Hushia 1:1",
			"hosh'a 1:1",
			"hosh’a 1:1",
			"huzaiy 1:1",
			"huziaa 1:1",
			"huziah 1:1",
			"هوزيات 1:1",
			"هوزياه 1:1",
			"هوزياي 1:1",
			"هوش؏عع 1:1",
			"هوشئعع 1:1",
			"هوشاعع 1:1",
			"هوشععه 1:1",
			"هوشعلل 1:1",
			"هوشعیی 1:1",
			"هوشيات 1:1",
			"هوشياي 1:1",
			"هُوزيا 1:1",
			"هُوشيا 1:1",
			"Hosha 1:1",
			"Hoshe 1:1",
			"Hoshu 1:1",
			"Hozia 1:1",
			"Husha 1:1",
			"Hushe 1:1",
			"Hushi 1:1",
			"Huzia 1:1",
			"huzai 1:1",
			"huzia 1:1",
			"هوزيا 1:1",
			"هوزيه 1:1",
			"هوش؏ع 1:1",
			"هوش؏ه 1:1",
			"هوشئع 1:1",
			"هوشاع 1:1",
			"هوشعع 1:1",
			"هوشعل 1:1",
			"هوشعه 1:1",
			"هوشعي 1:1",
			"هوشعی 1:1",
			"هوشيا 1:1",
			"هُوزي 1:1",
			"hosh 1:1",
			"هوزي 1:1",
			"هوش؏ 1:1",
			"هوشا 1:1",
			"هوشع 1:1",
			"هوشي 1:1",
			"Hos 1:1",
			"هوز 1:1",
			"هوش 1:1",
			"هو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (fas)", () => {
		expect(p.parse("یوئئییلـ 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئییلیہ 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoo'eil 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoo'iel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoo'iil 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoo’eil 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoo’iel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoo’iil 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئئیلـ 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئئیلل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئئیله 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئئیلی 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئئییل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئیئلل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئیئلی 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئیلیه 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئیلیہ 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئیلیی 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئییلـ 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئییلل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئییله 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئییلہ 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئییلی 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یووئیلل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یووئییل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoo'el 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yooael 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yooeal 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yooeil 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoo’el 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("yū'īli 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("yū’īli 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئئیل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئیئل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئیلـ 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئیلل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئیله 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئیلہ 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئیلی 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئییل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یووئیل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Jo'el 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Joael 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Joeal 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Joeil 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Jo’el 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoeil 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yooel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yooil 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yuoil 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("yū'īl 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("yū’īl 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئیل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Joel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئی 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یویل 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("یوئ 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (fas)", () => {
		const samples = [
			"یوئئییلـ 1:1",
			"یوئییلیہ 1:1",
			"Yoo'eil 1:1",
			"Yoo'iel 1:1",
			"Yoo'iil 1:1",
			"Yoo’eil 1:1",
			"Yoo’iel 1:1",
			"Yoo’iil 1:1",
			"یوئئیلـ 1:1",
			"یوئئیلل 1:1",
			"یوئئیله 1:1",
			"یوئئیلی 1:1",
			"یوئئییل 1:1",
			"یوئیئلل 1:1",
			"یوئیئلی 1:1",
			"یوئیلیه 1:1",
			"یوئیلیہ 1:1",
			"یوئیلیی 1:1",
			"یوئییلـ 1:1",
			"یوئییلل 1:1",
			"یوئییله 1:1",
			"یوئییلہ 1:1",
			"یوئییلی 1:1",
			"یووئیلل 1:1",
			"یووئییل 1:1",
			"Yoo'el 1:1",
			"Yooael 1:1",
			"Yooeal 1:1",
			"Yooeil 1:1",
			"Yoo’el 1:1",
			"yū'īli 1:1",
			"yū’īli 1:1",
			"یوئئیل 1:1",
			"یوئیئل 1:1",
			"یوئیلـ 1:1",
			"یوئیلل 1:1",
			"یوئیله 1:1",
			"یوئیلہ 1:1",
			"یوئیلی 1:1",
			"یوئییل 1:1",
			"یووئیل 1:1",
			"Jo'el 1:1",
			"Joael 1:1",
			"Joeal 1:1",
			"Joeil 1:1",
			"Jo’el 1:1",
			"Yoeil 1:1",
			"Yooel 1:1",
			"Yooil 1:1",
			"Yuoil 1:1",
			"yū'īl 1:1",
			"yū’īl 1:1",
			"یوئیل 1:1",
			"Joel 1:1",
			"یوئل 1:1",
			"یوئی 1:1",
			"یویل 1:1",
			"یوئ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (fas)", () => {
		expect(p.parse("عامووسسیی 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموووسسس 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموووسیی 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامووووسہ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Aamooose 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموسسیی 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموسییہ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامووسسه 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامووسسہ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامووسیہ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامووسیی 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموووسس 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموووسه 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموووسہ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموووسی 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Aamooos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Aamoose 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Aamouse 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموسسس 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموسسه 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموسسی 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموسیہ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامووسس 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامووسـ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامووسه 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامووسہ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامووسی 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموووس 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Aamoes 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Aamoos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Aamose 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Aamoss 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amooos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amoose 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموسس 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموسـ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموسه 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموسہ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموسی 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامووس 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Aamos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amose 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amous 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("āmūsī 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عاموس 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("āmūs 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامس 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عامو 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عام 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("ām 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("عا 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (fas)", () => {
		const samples = [
			"عامووسسیی 1:1",
			"عاموووسسس 1:1",
			"عاموووسیی 1:1",
			"عامووووسہ 1:1",
			"Aamooose 1:1",
			"عاموسسیی 1:1",
			"عاموسییہ 1:1",
			"عامووسسه 1:1",
			"عامووسسہ 1:1",
			"عامووسیہ 1:1",
			"عامووسیی 1:1",
			"عاموووسس 1:1",
			"عاموووسه 1:1",
			"عاموووسہ 1:1",
			"عاموووسی 1:1",
			"Aamooos 1:1",
			"Aamoose 1:1",
			"Aamouse 1:1",
			"عاموسسس 1:1",
			"عاموسسه 1:1",
			"عاموسسی 1:1",
			"عاموسیہ 1:1",
			"عامووسس 1:1",
			"عامووسـ 1:1",
			"عامووسه 1:1",
			"عامووسہ 1:1",
			"عامووسی 1:1",
			"عاموووس 1:1",
			"Aamoes 1:1",
			"Aamoos 1:1",
			"Aamose 1:1",
			"Aamoss 1:1",
			"Amooos 1:1",
			"Amoose 1:1",
			"عاموسس 1:1",
			"عاموسـ 1:1",
			"عاموسه 1:1",
			"عاموسہ 1:1",
			"عاموسی 1:1",
			"عامووس 1:1",
			"Aamos 1:1",
			"Amose 1:1",
			"Amous 1:1",
			"āmūsī 1:1",
			"عاموس 1:1",
			"Amos 1:1",
			"āmūs 1:1",
			"عامس 1:1",
			"عامو 1:1",
			"عام 1:1",
			"ām 1:1",
			"عا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (fas)", () => {
		expect(p.parse("عُوبدیات‌نامه-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیات‌نامه‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیات‌نامه-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیات‌نامه‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیائیان‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیائیان‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیات‌نامه 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیای‌نامه 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبيديائي-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبيديائي‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبيديايي-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبيديايي‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیائی-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیائی‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیايي-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیايي‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیات‌نامه 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیای‌نامه 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديائي-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديائيانه 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديائي‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديايي-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديايي‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیائی-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیائی‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیايي-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیايي‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیائی-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیائی‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیايی-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیايی‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبيديات-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبيديات‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیائیان 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیات-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیات‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیاي-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیائی-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیائی‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیايی-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیايی‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديائيان 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديات-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديات‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيدياي-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيدياي‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیائیان 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیات-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیات‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیاي-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیائیان 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیات-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیات‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیاه‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیايانه 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیای-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبيديا-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیا-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ouba-diyah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubad-diyah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubad-iya-i 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("obad-ya-ha 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("obad-ya-ye 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیائیان 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیات-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیات‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیايانه 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیای-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديا-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديا‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیا-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیا-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیا-یی 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیا‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبيديائي 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبيدياها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبيديايي 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیائی 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیاها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیايي 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadiya’i 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ouba-diya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oubadiyah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oubadiyeh 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubad-diya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubad-iyeh 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Uubadiyah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("obad-ya-y 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیا-ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیا-یی 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیا‌ها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديائي 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيدياها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديايي 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبَدِیاء 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیائی 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیاها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیايي 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیائی 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیاها 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیايی 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبيديات 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبَدیاء 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیات 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیاي 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obad-iya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obad-yah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadeyah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadeyeh 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadiyah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadiyeh 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadya’i 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ouba-dia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ouba-dya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oubadiya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oubadyah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubad-iya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubad-yah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubadiyah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubadiyeh 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Uubadiya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("obad-iya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("obadiyah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیائی 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیايی 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديات 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيدياي 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبَدِیا 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبَدیاء 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبَدیاى 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبَدیاي 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبَدیاہ 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبَدیای 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیات 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیاي 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیات 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیاه 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیاي 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیای 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبيديا 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبَدیا 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبیدیا 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obad-ya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadeya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadiah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadiya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadyah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oobadia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oobadya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ouba-di 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oubadia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oubadya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oubedia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubad-ya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubadiya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubadyah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("obad-ya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("obadiya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("obdayyā 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبادیا 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدِیا 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیات 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیاه 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیاى 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیاي 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیاہ 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیای 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبيديا 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبَديا 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبَدیآ 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبَدیا 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبَدیه 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبیدیا 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عُوبدیا 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obedia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oubadi 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubadia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubadya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ubedia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("obdiyā 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدیا 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبَدی 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبدی 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obad 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوبد 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("obd 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عوب 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("عو 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (fas)", () => {
		const samples = [
			"عُوبدیات‌نامه-ها 1:1",
			"عُوبدیات‌نامه‌ها 1:1",
			"عوبدیات‌نامه-ها 1:1",
			"عوبدیات‌نامه‌ها 1:1",
			"عُوبدیائیان‌ها 1:1",
			"عوبدیائیان‌ها 1:1",
			"عُوبدیات‌نامه 1:1",
			"عُوبدیای‌نامه 1:1",
			"عُوبيديائي-ها 1:1",
			"عُوبيديائي‌ها 1:1",
			"عُوبيديايي-ها 1:1",
			"عُوبيديايي‌ها 1:1",
			"عُوبیدیائی-ها 1:1",
			"عُوبیدیائی‌ها 1:1",
			"عُوبیدیايي-ها 1:1",
			"عُوبیدیايي‌ها 1:1",
			"عوبدیات‌نامه 1:1",
			"عوبدیای‌نامه 1:1",
			"عوبيديائي-ها 1:1",
			"عوبيديائيانه 1:1",
			"عوبيديائي‌ها 1:1",
			"عوبيديايي-ها 1:1",
			"عوبيديايي‌ها 1:1",
			"عوبیدیائی-ها 1:1",
			"عوبیدیائی‌ها 1:1",
			"عوبیدیايي-ها 1:1",
			"عوبیدیايي‌ها 1:1",
			"عُوبدیائی-ها 1:1",
			"عُوبدیائی‌ها 1:1",
			"عُوبدیايی-ها 1:1",
			"عُوبدیايی‌ها 1:1",
			"عُوبيديات-ها 1:1",
			"عُوبيديات‌ها 1:1",
			"عُوبیدیائیان 1:1",
			"عُوبیدیات-ها 1:1",
			"عُوبیدیات‌ها 1:1",
			"عُوبیدیاي-ها 1:1",
			"عوبدیائی-ها 1:1",
			"عوبدیائی‌ها 1:1",
			"عوبدیايی-ها 1:1",
			"عوبدیايی‌ها 1:1",
			"عوبيديائيان 1:1",
			"عوبيديات-ها 1:1",
			"عوبيديات‌ها 1:1",
			"عوبيدياي-ها 1:1",
			"عوبيدياي‌ها 1:1",
			"عوبیدیائیان 1:1",
			"عوبیدیات-ها 1:1",
			"عوبیدیات‌ها 1:1",
			"عوبیدیاي-ها 1:1",
			"عُوبدیائیان 1:1",
			"عُوبدیات-ها 1:1",
			"عُوبدیات‌ها 1:1",
			"عُوبدیاه‌ها 1:1",
			"عُوبدیايانه 1:1",
			"عُوبدیای-ها 1:1",
			"عُوبيديا-ها 1:1",
			"عُوبیدیا-ها 1:1",
			"Ouba-diyah 1:1",
			"Ubad-diyah 1:1",
			"Ubad-iya-i 1:1",
			"obad-ya-ha 1:1",
			"obad-ya-ye 1:1",
			"عوبدیائیان 1:1",
			"عوبدیات-ها 1:1",
			"عوبدیات‌ها 1:1",
			"عوبدیايانه 1:1",
			"عوبدیای-ها 1:1",
			"عوبيديا-ها 1:1",
			"عوبيديا‌ها 1:1",
			"عوبیدیا-ها 1:1",
			"عُوبدیا-ها 1:1",
			"عُوبدیا-یی 1:1",
			"عُوبدیا‌ها 1:1",
			"عُوبيديائي 1:1",
			"عُوبيدياها 1:1",
			"عُوبيديايي 1:1",
			"عُوبیدیائی 1:1",
			"عُوبیدیاها 1:1",
			"عُوبیدیايي 1:1",
			"Obadiya’i 1:1",
			"Ouba-diya 1:1",
			"Oubadiyah 1:1",
			"Oubadiyeh 1:1",
			"Ubad-diya 1:1",
			"Ubad-iyeh 1:1",
			"Uubadiyah 1:1",
			"obad-ya-y 1:1",
			"عوبدیا-ها 1:1",
			"عوبدیا-یی 1:1",
			"عوبدیا‌ها 1:1",
			"عوبيديائي 1:1",
			"عوبيدياها 1:1",
			"عوبيديايي 1:1",
			"عوبَدِیاء 1:1",
			"عوبیدیائی 1:1",
			"عوبیدیاها 1:1",
			"عوبیدیايي 1:1",
			"عُوبدیائی 1:1",
			"عُوبدیاها 1:1",
			"عُوبدیايی 1:1",
			"عُوبيديات 1:1",
			"عُوبَدیاء 1:1",
			"عُوبیدیات 1:1",
			"عُوبیدیاي 1:1",
			"Obad-iya 1:1",
			"Obad-yah 1:1",
			"Obadeyah 1:1",
			"Obadeyeh 1:1",
			"Obadiyah 1:1",
			"Obadiyeh 1:1",
			"Obadya’i 1:1",
			"Ouba-dia 1:1",
			"Ouba-dya 1:1",
			"Oubadiya 1:1",
			"Oubadyah 1:1",
			"Ubad-iya 1:1",
			"Ubad-yah 1:1",
			"Ubadiyah 1:1",
			"Ubadiyeh 1:1",
			"Uubadiya 1:1",
			"obad-iya 1:1",
			"obadiyah 1:1",
			"عوبدیائی 1:1",
			"عوبدیايی 1:1",
			"عوبيديات 1:1",
			"عوبيدياي 1:1",
			"عوبَدِیا 1:1",
			"عوبَدیاء 1:1",
			"عوبَدیاى 1:1",
			"عوبَدیاي 1:1",
			"عوبَدیاہ 1:1",
			"عوبَدیای 1:1",
			"عوبیدیات 1:1",
			"عوبیدیاي 1:1",
			"عُوبدیات 1:1",
			"عُوبدیاه 1:1",
			"عُوبدیاي 1:1",
			"عُوبدیای 1:1",
			"عُوبيديا 1:1",
			"عُوبَدیا 1:1",
			"عُوبیدیا 1:1",
			"Obad-ya 1:1",
			"Obadeya 1:1",
			"Obadiah 1:1",
			"Obadiya 1:1",
			"Obadyah 1:1",
			"Oobadia 1:1",
			"Oobadya 1:1",
			"Ouba-di 1:1",
			"Oubadia 1:1",
			"Oubadya 1:1",
			"Oubedia 1:1",
			"Ubad-ya 1:1",
			"Ubadiya 1:1",
			"Ubadyah 1:1",
			"obad-ya 1:1",
			"obadiya 1:1",
			"obdayyā 1:1",
			"عوبادیا 1:1",
			"عوبدِیا 1:1",
			"عوبدیات 1:1",
			"عوبدیاه 1:1",
			"عوبدیاى 1:1",
			"عوبدیاي 1:1",
			"عوبدیاہ 1:1",
			"عوبدیای 1:1",
			"عوبيديا 1:1",
			"عوبَديا 1:1",
			"عوبَدیآ 1:1",
			"عوبَدیا 1:1",
			"عوبَدیه 1:1",
			"عوبیدیا 1:1",
			"عُوبدیا 1:1",
			"Obadia 1:1",
			"Obadya 1:1",
			"Obedia 1:1",
			"Oubadi 1:1",
			"Ubadia 1:1",
			"Ubadya 1:1",
			"Ubedia 1:1",
			"obdiyā 1:1",
			"عوبدیا 1:1",
			"عوبَدی 1:1",
			"عوبدی 1:1",
			"Obad 1:1",
			"عوبد 1:1",
			"obd 1:1",
			"عوب 1:1",
			"عو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (fas)", () => {
		expect(p.parse("حضرت یونس علیه السلام 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("داستان پیامبر یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("ماجرای حضرت یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس در شکم ماهی 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه‌گی‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه‌ها‌ی 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه‌ی‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونوس‌نامه‌ای 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونوس‌نامه‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونَس‌نامه‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونُس‌نامه‌ای 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونُس‌نامه‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس در نینوا 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسی‌نامه‌ای 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسی‌نامه‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسی‌های‌شان 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه‌شان 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه‌هات 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه‌گان 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌های‌نامه 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسی‌نامه‌ی 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه-ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه‌اش 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه‌ای 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه‌گی 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌های‌شان 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("حکایات یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("داستان یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("ماجرای یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس و ماهی 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس پیامبر 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسی-ها-ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسیه-نامه 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسی‌ای‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسی‌ها‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه‌ی 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونوس‌نامه 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونَس‌نامه 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونُس‌نامه 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Joonasse-i 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Joonasse-y 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("حکایت یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("يونس-ها-ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("يونس‌ها‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس-ها-ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسی-نامه 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسی‌نامه 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌ای‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌ها‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonasse-i 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonasse-y 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Joonassah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("حضرت یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("دعای یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("سوره یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("نجات یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("يونس-نامه 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("يونسيه-ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("پیام یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("کتاب یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌نامه 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌ها‌ی 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونوس-ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونوس‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونَس-ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونَس‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونُس-ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونُس‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonasseh 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jounisse 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yoonus-i 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yoonus-y 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Younas-i 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Younas-y 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Younasse 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("قصه یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("يونسي‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسی-ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسی‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌های 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونوس‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonasah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonasse 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonassi 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Joonase 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Joonass 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jounasi 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yonas-i 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yonas-y 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yonasah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yoonass 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yooness 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yoonisi 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yoonoss 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yoonusi 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yoonuss 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Younass 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Younesi 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Younisi 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Younusi 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Younuss 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunasah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunus-i 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunus-y 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("يونس-ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("يونس‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس-ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسیان 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌ات 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌ای 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌ها 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌یه 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یوونییس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonahs 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonase 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonasi 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonass 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Joniss 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Joonas 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Joonis 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jounas 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jounis 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yonass 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yonese 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yonisi 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yonusi 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yonuss 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yoonas 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yoones 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yoonis 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yoonus 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Younas 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Younes 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Younis 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Younus 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunass 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunese 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunisi 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunuse 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunusi 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunuss 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("يونسيه 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یوناسی 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسسی 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس‌ی 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونیاس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونییس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یووناس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یوونوس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یوونیس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُوناس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونوس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونَس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونُس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonas 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jonis 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yonus 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunas 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunis 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunus 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("يونسي 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("يونسّ 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یوناس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسـ 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسه 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسہ 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونسی 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونوس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونُس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونیس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یوونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یُونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("يونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونس 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونش 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یونص 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("یون 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("ین 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (fas)", () => {
		const samples = [
			"حضرت یونس علیه السلام 1:1",
			"داستان پیامبر یونس 1:1",
			"ماجرای حضرت یونس 1:1",
			"یونس در شکم ماهی 1:1",
			"یونس‌نامه‌گی‌ها 1:1",
			"یونس‌نامه‌ها‌ی 1:1",
			"یونس‌نامه‌ی‌ها 1:1",
			"یُونوس‌نامه‌ای 1:1",
			"یُونوس‌نامه‌ها 1:1",
			"یُونَس‌نامه‌ها 1:1",
			"یُونُس‌نامه‌ای 1:1",
			"یُونُس‌نامه‌ها 1:1",
			"یونس در نینوا 1:1",
			"یونسی‌نامه‌ای 1:1",
			"یونسی‌نامه‌ها 1:1",
			"یونسی‌های‌شان 1:1",
			"یونس‌نامه‌شان 1:1",
			"یونس‌نامه‌هات 1:1",
			"یونس‌نامه‌گان 1:1",
			"یونس‌های‌نامه 1:1",
			"یونسی‌نامه‌ی 1:1",
			"یونس‌نامه-ها 1:1",
			"یونس‌نامه‌اش 1:1",
			"یونس‌نامه‌ای 1:1",
			"یونس‌نامه‌ها 1:1",
			"یونس‌نامه‌گی 1:1",
			"یونس‌های‌شان 1:1",
			"حکایات یونس 1:1",
			"داستان یونس 1:1",
			"ماجرای یونس 1:1",
			"یونس و ماهی 1:1",
			"یونس پیامبر 1:1",
			"یونسی-ها-ها 1:1",
			"یونسیه-نامه 1:1",
			"یونسی‌ای‌ها 1:1",
			"یونسی‌ها‌ها 1:1",
			"یونس‌نامه‌ی 1:1",
			"یُونوس‌نامه 1:1",
			"یُونَس‌نامه 1:1",
			"یُونُس‌نامه 1:1",
			"Joonasse-i 1:1",
			"Joonasse-y 1:1",
			"حکایت یونس 1:1",
			"يونس-ها-ها 1:1",
			"يونس‌ها‌ها 1:1",
			"یونس-ها-ها 1:1",
			"یونسی-نامه 1:1",
			"یونسی‌نامه 1:1",
			"یونس‌ای‌ها 1:1",
			"یونس‌ها‌ها 1:1",
			"Jonasse-i 1:1",
			"Jonasse-y 1:1",
			"Joonassah 1:1",
			"حضرت یونس 1:1",
			"دعای یونس 1:1",
			"سوره یونس 1:1",
			"نجات یونس 1:1",
			"يونس-نامه 1:1",
			"يونسيه-ها 1:1",
			"پیام یونس 1:1",
			"کتاب یونس 1:1",
			"یونس‌نامه 1:1",
			"یونس‌ها‌ی 1:1",
			"یُونوس-ها 1:1",
			"یُونوس‌ها 1:1",
			"یُونَس-ها 1:1",
			"یُونَس‌ها 1:1",
			"یُونُس-ها 1:1",
			"یُونُس‌ها 1:1",
			"Jonasseh 1:1",
			"Jounisse 1:1",
			"Yoonus-i 1:1",
			"Yoonus-y 1:1",
			"Younas-i 1:1",
			"Younas-y 1:1",
			"Younasse 1:1",
			"قصه یونس 1:1",
			"يونسي‌ها 1:1",
			"یونسی-ها 1:1",
			"یونسی‌ها 1:1",
			"یونس‌های 1:1",
			"یونوس‌ها 1:1",
			"Jonasah 1:1",
			"Jonasse 1:1",
			"Jonassi 1:1",
			"Joonase 1:1",
			"Joonass 1:1",
			"Jounasi 1:1",
			"Yonas-i 1:1",
			"Yonas-y 1:1",
			"Yonasah 1:1",
			"Yoonass 1:1",
			"Yooness 1:1",
			"Yoonisi 1:1",
			"Yoonoss 1:1",
			"Yoonusi 1:1",
			"Yoonuss 1:1",
			"Younass 1:1",
			"Younesi 1:1",
			"Younisi 1:1",
			"Younusi 1:1",
			"Younuss 1:1",
			"Yunasah 1:1",
			"Yunus-i 1:1",
			"Yunus-y 1:1",
			"يونس-ها 1:1",
			"يونس‌ها 1:1",
			"یونس-ها 1:1",
			"یونسیان 1:1",
			"یونس‌ات 1:1",
			"یونس‌ای 1:1",
			"یونس‌ها 1:1",
			"یونس‌یه 1:1",
			"یوونییس 1:1",
			"Jonahs 1:1",
			"Jonase 1:1",
			"Jonasi 1:1",
			"Jonass 1:1",
			"Joniss 1:1",
			"Joonas 1:1",
			"Joonis 1:1",
			"Jounas 1:1",
			"Jounis 1:1",
			"Yonass 1:1",
			"Yonese 1:1",
			"Yonisi 1:1",
			"Yonusi 1:1",
			"Yonuss 1:1",
			"Yoonas 1:1",
			"Yoones 1:1",
			"Yoonis 1:1",
			"Yoonus 1:1",
			"Younas 1:1",
			"Younes 1:1",
			"Younis 1:1",
			"Younus 1:1",
			"Yunass 1:1",
			"Yunese 1:1",
			"Yunisi 1:1",
			"Yunuse 1:1",
			"Yunusi 1:1",
			"Yunuss 1:1",
			"يونسيه 1:1",
			"یوناسی 1:1",
			"یونسسی 1:1",
			"یونس‌ی 1:1",
			"یونیاس 1:1",
			"یونییس 1:1",
			"یووناس 1:1",
			"یوونوس 1:1",
			"یوونیس 1:1",
			"یُوناس 1:1",
			"یُونوس 1:1",
			"یُونَس 1:1",
			"یُونُس 1:1",
			"Jonah 1:1",
			"Jonas 1:1",
			"Jonis 1:1",
			"Yonus 1:1",
			"Yunas 1:1",
			"Yunis 1:1",
			"Yunus 1:1",
			"يونسي 1:1",
			"يونسّ 1:1",
			"یوناس 1:1",
			"یونسس 1:1",
			"یونسـ 1:1",
			"یونسه 1:1",
			"یونسہ 1:1",
			"یونسی 1:1",
			"یونوس 1:1",
			"یونُس 1:1",
			"یونیس 1:1",
			"یوونس 1:1",
			"یُونس 1:1",
			"يونس 1:1",
			"یونس 1:1",
			"یونش 1:1",
			"یونص 1:1",
			"یون 1:1",
			"ین 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (fas)", () => {
		expect(p.parse("Mikaaha 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mikahah 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("mīkhāyā 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاهئی 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاهیه 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاهیی 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Micaha 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mikaah 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mykaha 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("mīkhāy 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاءه 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکائه 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکائہ 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکااه 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاهء 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاهة 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاهـ 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاهو 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاهِ 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاهہ 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاِه 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاہئ 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاہا 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاہه 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاہو 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاہی 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Micah 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mikah 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mikha 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mycah 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mykah 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("mīkhā 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("ميكاه 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("ميکاه 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میكاه 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاة 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاه 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکاۂ 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکای 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mika 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکا 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میکه 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mic 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("میک 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("می 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (fas)", () => {
		const samples = [
			"Mikaaha 1:1",
			"Mikahah 1:1",
			"mīkhāyā 1:1",
			"میکاهئی 1:1",
			"میکاهیه 1:1",
			"میکاهیی 1:1",
			"Micaha 1:1",
			"Mikaah 1:1",
			"Mykaha 1:1",
			"mīkhāy 1:1",
			"میکاءه 1:1",
			"میکائه 1:1",
			"میکائہ 1:1",
			"میکااه 1:1",
			"میکاهء 1:1",
			"میکاهة 1:1",
			"میکاهـ 1:1",
			"میکاهو 1:1",
			"میکاهِ 1:1",
			"میکاهہ 1:1",
			"میکاِه 1:1",
			"میکاہئ 1:1",
			"میکاہا 1:1",
			"میکاہه 1:1",
			"میکاہو 1:1",
			"میکاہی 1:1",
			"Micah 1:1",
			"Mikah 1:1",
			"Mikha 1:1",
			"Mycah 1:1",
			"Mykah 1:1",
			"mīkhā 1:1",
			"ميكاه 1:1",
			"ميکاه 1:1",
			"میكاه 1:1",
			"میکاة 1:1",
			"میکاه 1:1",
			"میکاۂ 1:1",
			"میکای 1:1",
			"Mika 1:1",
			"میکا 1:1",
			"میکه 1:1",
			"Mic 1:1",
			"میک 1:1",
			"می 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (fas)", () => {
		expect(p.parse("ناحوم‌ها‌ها 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحوما-ها 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیائه 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیائہ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیییه 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومائه 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومائہ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیئی 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیہئ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیہا 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیہه 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومییء 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومییئ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومییه 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحوم‌ها 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Naahoum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah-oum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nahumme 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومئی 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحوموو 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومہئ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومہا 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومہه 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیء 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیئ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیة 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیه 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیہ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیۂ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومیی 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Naahom 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Naahum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah-um 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nahoum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nahuum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("nāhūmi 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحو-م 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومء 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومئ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحوما 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومة 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومـ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومه 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومو 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومہ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومۂ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحومی 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحووم 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nahom 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nahum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("nāhūm 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحوم 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("nāhū 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحم 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناحو 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("نحوم 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ناح 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("نا 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (fas)", () => {
		const samples = [
			"ناحوم‌ها‌ها 1:1",
			"ناحوما-ها 1:1",
			"ناحومیائه 1:1",
			"ناحومیائہ 1:1",
			"ناحومیییه 1:1",
			"ناحومائه 1:1",
			"ناحومائہ 1:1",
			"ناحومیئی 1:1",
			"ناحومیہئ 1:1",
			"ناحومیہا 1:1",
			"ناحومیہه 1:1",
			"ناحومییء 1:1",
			"ناحومییئ 1:1",
			"ناحومییه 1:1",
			"ناحوم‌ها 1:1",
			"Naahoum 1:1",
			"Nah-oum 1:1",
			"Nahumme 1:1",
			"ناحومئی 1:1",
			"ناحوموو 1:1",
			"ناحومہئ 1:1",
			"ناحومہا 1:1",
			"ناحومہه 1:1",
			"ناحومیء 1:1",
			"ناحومیئ 1:1",
			"ناحومیة 1:1",
			"ناحومیه 1:1",
			"ناحومیہ 1:1",
			"ناحومیۂ 1:1",
			"ناحومیی 1:1",
			"Naahom 1:1",
			"Naahum 1:1",
			"Nah-um 1:1",
			"Nahoum 1:1",
			"Nahuum 1:1",
			"nāhūmi 1:1",
			"ناحو-م 1:1",
			"ناحومء 1:1",
			"ناحومئ 1:1",
			"ناحوما 1:1",
			"ناحومة 1:1",
			"ناحومـ 1:1",
			"ناحومه 1:1",
			"ناحومو 1:1",
			"ناحومہ 1:1",
			"ناحومۂ 1:1",
			"ناحومی 1:1",
			"ناحووم 1:1",
			"Nahom 1:1",
			"Nahum 1:1",
			"nāhūm 1:1",
			"ناحوم 1:1",
			"nāhū 1:1",
			"ناحم 1:1",
			"ناحو 1:1",
			"نحوم 1:1",
			"Nah 1:1",
			"ناح 1:1",
			"نا 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (fas)", () => {
		expect(p.parse("حَبَقوقیائه 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیائہ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیییه 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقائه 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقائہ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیئی 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیہئ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیہا 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیہه 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقییء 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقییئ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقییه 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakkook 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbacook 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbakkuc 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbakook 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقئی 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقوو 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقہئ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقہا 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقہه 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیء 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیئ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیة 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیه 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیہ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیۂ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقیی 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habacook 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakkuc 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakkuk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakook 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbacuc 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbakuc 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbakuk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقء 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقئ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقا 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقة 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقـ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقه 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقو 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقہ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقۂ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوقی 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقووق 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habacuc 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakuc 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakuk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("habaqūq 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوق 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقوک 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("habaqū 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حبَقوق 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبقوق 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حَبَقق 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("habaq 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حبقوق 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حبقا 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حبقو 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hab 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حبق 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("حب 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (fas)", () => {
		const samples = [
			"حَبَقوقیائه 1:1",
			"حَبَقوقیائہ 1:1",
			"حَبَقوقیییه 1:1",
			"حَبَقوقائه 1:1",
			"حَبَقوقائہ 1:1",
			"حَبَقوقیئی 1:1",
			"حَبَقوقیہئ 1:1",
			"حَبَقوقیہا 1:1",
			"حَبَقوقیہه 1:1",
			"حَبَقوقییء 1:1",
			"حَبَقوقییئ 1:1",
			"حَبَقوقییه 1:1",
			"Habakkook 1:1",
			"Habbacook 1:1",
			"Habbakkuc 1:1",
			"Habbakook 1:1",
			"حَبَقوقئی 1:1",
			"حَبَقوقوو 1:1",
			"حَبَقوقہئ 1:1",
			"حَبَقوقہا 1:1",
			"حَبَقوقہه 1:1",
			"حَبَقوقیء 1:1",
			"حَبَقوقیئ 1:1",
			"حَبَقوقیة 1:1",
			"حَبَقوقیه 1:1",
			"حَبَقوقیہ 1:1",
			"حَبَقوقیۂ 1:1",
			"حَبَقوقیی 1:1",
			"Habacook 1:1",
			"Habakkuc 1:1",
			"Habakkuk 1:1",
			"Habakook 1:1",
			"Habbacuc 1:1",
			"Habbakuc 1:1",
			"Habbakuk 1:1",
			"حَبَقوقء 1:1",
			"حَبَقوقئ 1:1",
			"حَبَقوقا 1:1",
			"حَبَقوقة 1:1",
			"حَبَقوقـ 1:1",
			"حَبَقوقه 1:1",
			"حَبَقوقو 1:1",
			"حَبَقوقہ 1:1",
			"حَبَقوقۂ 1:1",
			"حَبَقوقی 1:1",
			"حَبَقووق 1:1",
			"Habacuc 1:1",
			"Habakuc 1:1",
			"Habakuk 1:1",
			"habaqūq 1:1",
			"حَبَقوق 1:1",
			"حَبَقوک 1:1",
			"habaqū 1:1",
			"حبَقوق 1:1",
			"حَبقوق 1:1",
			"حَبَقق 1:1",
			"habaq 1:1",
			"حبقوق 1:1",
			"حبقا 1:1",
			"حبقو 1:1",
			"Hab 1:1",
			"حبق 1:1",
			"حب 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (fas)", () => {
		expect(p.parse("کتاب پیام‌های ضفينيا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌نامه‌هاتان 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌نامه‌گی‌ها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینيا‌نامه‌ی‌ها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌نامه‌ها‌ی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌نامه‌ی‌ها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینيا‌نامه‌شان 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌نامه‌شان 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌نامه‌هات 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینيا‌نامه‌ای 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینيا‌نامه‌ها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌نامه‌ای 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌نامه‌ها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌های‌شان 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینيا‌نامه‌ی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌نامه‌ی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("حکایت ضفينيا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("رساله ضفينيا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("سخنان ضفينيا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفینيا‌ی‌ها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌ای‌ها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("دعای ضفينيا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینيا‌نامه 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صف‌نامه‌گان 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌نامه 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("نامه ضفينيا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("پیام صفینيا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("پیام ضفينيا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("کتاب صفینیا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("کتاب ضفينيا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Dhofaniyah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Dhofeniyah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینيا نبی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صف‌نامه‌ها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفینيا‌یی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا نبی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضف‌نامه‌ها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Dhofeniya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefaniyah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefeniyah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zephanaya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zephaniah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zofaniyah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zofeniyah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینيا‌ها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینيا‌یی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینیا-ها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینیا‌ای 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صف‌نامه‌ی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیاءء 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیاءة 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیاءہ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیاءۂ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیاءی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیائء 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیائة 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیائه 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیائہ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیائۂ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیائی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفینياها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا-ها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌ای 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌یی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Dhof-nia 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Dhofania 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Dhofenya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Dhofinia 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Dhofinya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefanaya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefaniah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefeniya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zephania 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zofeniya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("zofanjīy 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفن‌نامه 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینیاها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینیا‌ی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیاء 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیاة 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیاه 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیاہ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیاۂ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیہء 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیہة 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیہہ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیہۂ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينياها 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا‌ی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zef-nia 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefania 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefanya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefenya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefinya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zof-nia 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zofania 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zofenya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zofinia 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zofinya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("zofanjā 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("zofanjī 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("سِفَنیا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صف‌نامه 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفانیا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیہ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفَنیۂ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفینيا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صَفینیا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيای 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضف‌نامه 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفينيا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفینیا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفينيا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضف‌نیا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفنیا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zeph 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفنی 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صف‌ن 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضفیا 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضف‌ن 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("zof 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صفن 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("صف 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ضف 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (fas)", () => {
		const samples = [
			"کتاب پیام‌های ضفينيا 1:1",
			"ضفينيا‌نامه‌هاتان 1:1",
			"ضفينيا‌نامه‌گی‌ها 1:1",
			"صفینيا‌نامه‌ی‌ها 1:1",
			"ضفينيا‌نامه‌ها‌ی 1:1",
			"ضفينيا‌نامه‌ی‌ها 1:1",
			"صفینيا‌نامه‌شان 1:1",
			"ضفينيا‌نامه‌شان 1:1",
			"ضفينيا‌نامه‌هات 1:1",
			"صفینيا‌نامه‌ای 1:1",
			"صفینيا‌نامه‌ها 1:1",
			"ضفينيا‌نامه‌ای 1:1",
			"ضفينيا‌نامه‌ها 1:1",
			"ضفينيا‌های‌شان 1:1",
			"صفینيا‌نامه‌ی 1:1",
			"ضفينيا‌نامه‌ی 1:1",
			"حکایت ضفينيا 1:1",
			"رساله ضفينيا 1:1",
			"سخنان ضفينيا 1:1",
			"صَفینيا‌ی‌ها 1:1",
			"ضفينيا‌ای‌ها 1:1",
			"دعای ضفينيا 1:1",
			"صفینيا‌نامه 1:1",
			"صف‌نامه‌گان 1:1",
			"ضفينيا‌نامه 1:1",
			"نامه ضفينيا 1:1",
			"پیام صفینيا 1:1",
			"پیام ضفينيا 1:1",
			"کتاب صفینیا 1:1",
			"کتاب ضفينيا 1:1",
			"Dhofaniyah 1:1",
			"Dhofeniyah 1:1",
			"صفینيا نبی 1:1",
			"صف‌نامه‌ها 1:1",
			"صَفینيا‌یی 1:1",
			"ضفينيا نبی 1:1",
			"ضف‌نامه‌ها 1:1",
			"Dhofeniya 1:1",
			"Zefaniyah 1:1",
			"Zefeniyah 1:1",
			"Zephanaya 1:1",
			"Zephaniah 1:1",
			"Zofaniyah 1:1",
			"Zofeniyah 1:1",
			"صفینيا‌ها 1:1",
			"صفینيا‌یی 1:1",
			"صفینیا-ها 1:1",
			"صفینیا‌ای 1:1",
			"صف‌نامه‌ی 1:1",
			"صَفَنیاءء 1:1",
			"صَفَنیاءة 1:1",
			"صَفَنیاءہ 1:1",
			"صَفَنیاءۂ 1:1",
			"صَفَنیاءی 1:1",
			"صَفَنیائء 1:1",
			"صَفَنیائة 1:1",
			"صَفَنیائه 1:1",
			"صَفَنیائہ 1:1",
			"صَفَنیائۂ 1:1",
			"صَفَنیائی 1:1",
			"صَفینياها 1:1",
			"ضفينيا-ها 1:1",
			"ضفينيا‌ای 1:1",
			"ضفينيا‌یی 1:1",
			"Dhof-nia 1:1",
			"Dhofania 1:1",
			"Dhofenya 1:1",
			"Dhofinia 1:1",
			"Dhofinya 1:1",
			"Zefanaya 1:1",
			"Zefaniah 1:1",
			"Zefeniya 1:1",
			"Zephania 1:1",
			"Zofeniya 1:1",
			"zofanjīy 1:1",
			"صفن‌نامه 1:1",
			"صفینیاها 1:1",
			"صفینیا‌ی 1:1",
			"صَفَنیاء 1:1",
			"صَفَنیاة 1:1",
			"صَفَنیاه 1:1",
			"صَفَنیاہ 1:1",
			"صَفَنیاۂ 1:1",
			"صَفَنیہء 1:1",
			"صَفَنیہة 1:1",
			"صَفَنیہہ 1:1",
			"صَفَنیہۂ 1:1",
			"ضفينياها 1:1",
			"ضفينيا‌ی 1:1",
			"Zef-nia 1:1",
			"Zefania 1:1",
			"Zefanya 1:1",
			"Zefenya 1:1",
			"Zefinya 1:1",
			"Zof-nia 1:1",
			"Zofania 1:1",
			"Zofenya 1:1",
			"Zofinia 1:1",
			"Zofinya 1:1",
			"zofanjā 1:1",
			"zofanjī 1:1",
			"سِفَنیا 1:1",
			"صف‌نامه 1:1",
			"صَفانیا 1:1",
			"صَفَنیا 1:1",
			"صَفَنیہ 1:1",
			"صَفَنیۂ 1:1",
			"صَفینيا 1:1",
			"صَفینیا 1:1",
			"ضفينيای 1:1",
			"ضف‌نامه 1:1",
			"صفينيا 1:1",
			"صفینیا 1:1",
			"ضفينيا 1:1",
			"ضف‌نیا 1:1",
			"صفنیا 1:1",
			"Zeph 1:1",
			"صفنی 1:1",
			"صف‌ن 1:1",
			"ضفیا 1:1",
			"ضف‌ن 1:1",
			"zof 1:1",
			"صفن 1:1",
			"صف 1:1",
			"ضف 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (fas)", () => {
		expect(p.parse("حَجّی‌نامه‌نامه‌ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّیان‌نامه‌ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّی‌نامه‌نامه 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّیان‌نامه‌ی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّی‌نامه‌های 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّای‌نامه‌ی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّی‌نامه-ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّی‌نامه‌ای 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّی‌نامه‌ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجای‌نامه‌ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّیان‌نامه 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّی‌نامه‌ی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّی‌نامه 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّی‌ها‌ی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّای‌نامه 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّای‌ها‌ی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّیان‌ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّی‌نامه 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggai-ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggay-ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggāy-ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggāī-ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggāī’ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajjay-ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajjāī-ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجای‌نامه 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجای‌ها‌ی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّی-ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیانه 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیہئة 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیہئۀ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیہئہ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیہئۂ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّی‌ای 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّی‌ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّای-ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّایانه 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّاییان 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّای‌ای 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّای‌ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّیی‌ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّی‌های 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggai-i 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggaiya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggai’y 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggāy-i 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggāy-y 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggā’ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajjay-i 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajjā-ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajjī-ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajjī’ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("haggāī’y 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("haggā’ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("hajjī-ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("hajjī’ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجایه‌ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیئة 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیئۀ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیئہ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیئۂ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیاء 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیات 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیان 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیہء 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیہة 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیہۀ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیہۂ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّی‌ی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّایان 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّاییه 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّای‌ی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّی‌ای 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّی‌ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggaii 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggi-i 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggiya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggā-y 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggā’i 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajiyah 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajiyay 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("hajjāīy 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("hajjīyy 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجای-ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجایانه 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجای‌ای 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجای‌ها 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیء 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیة 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیه 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیہ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّیی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّایی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّیان 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّی‌ی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag-ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggay 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggāi 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggāy 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag’ya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag’āi 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag’āy 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajjai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajjay 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajjiy 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajjāy 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajjāī 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("hajjāī 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("hajjīy 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجایان 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجای‌ی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجَّی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّای 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag-i 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hagai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hagay 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggi 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggy 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hagya 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hajai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("haggā 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("hajjā 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("hajjī 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجایه 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجییی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حَجّی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hagi 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hagy 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجای 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجـی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجّی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجیی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجا 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجـ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حجی 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("حج 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (fas)", () => {
		const samples = [
			"حَجّی‌نامه‌نامه‌ها 1:1",
			"حَجّیان‌نامه‌ها 1:1",
			"حَجّی‌نامه‌نامه 1:1",
			"حَجّیان‌نامه‌ی 1:1",
			"حَجّی‌نامه‌های 1:1",
			"حَجّای‌نامه‌ی 1:1",
			"حَجّی‌نامه-ها 1:1",
			"حَجّی‌نامه‌ای 1:1",
			"حَجّی‌نامه‌ها 1:1",
			"حجای‌نامه‌ها 1:1",
			"حَجّیان‌نامه 1:1",
			"حَجّی‌نامه‌ی 1:1",
			"حَجَّی‌نامه 1:1",
			"حَجَّی‌ها‌ی 1:1",
			"حَجّای‌نامه 1:1",
			"حَجّای‌ها‌ی 1:1",
			"حَجّیان‌ها 1:1",
			"حَجّی‌نامه 1:1",
			"Haggai-ya 1:1",
			"Haggay-ya 1:1",
			"Haggāy-ya 1:1",
			"Haggāī-ya 1:1",
			"Haggāī’ya 1:1",
			"Hajjay-ya 1:1",
			"Hajjāī-ya 1:1",
			"حجای‌نامه 1:1",
			"حجای‌ها‌ی 1:1",
			"حَجَّی-ها 1:1",
			"حَجَّیانه 1:1",
			"حَجَّیہئة 1:1",
			"حَجَّیہئۀ 1:1",
			"حَجَّیہئہ 1:1",
			"حَجَّیہئۂ 1:1",
			"حَجَّی‌ای 1:1",
			"حَجَّی‌ها 1:1",
			"حَجّای-ها 1:1",
			"حَجّایانه 1:1",
			"حَجّاییان 1:1",
			"حَجّای‌ای 1:1",
			"حَجّای‌ها 1:1",
			"حَجّیی‌ها 1:1",
			"حَجّی‌های 1:1",
			"Haggai-i 1:1",
			"Haggaiya 1:1",
			"Haggai’y 1:1",
			"Haggāy-i 1:1",
			"Haggāy-y 1:1",
			"Haggā’ya 1:1",
			"Hajjay-i 1:1",
			"Hajjā-ya 1:1",
			"Hajjī-ya 1:1",
			"Hajjī’ya 1:1",
			"haggāī’y 1:1",
			"haggā’ya 1:1",
			"hajjī-ya 1:1",
			"hajjī’ya 1:1",
			"حجایه‌ها 1:1",
			"حَجَّیئة 1:1",
			"حَجَّیئۀ 1:1",
			"حَجَّیئہ 1:1",
			"حَجَّیئۂ 1:1",
			"حَجَّیاء 1:1",
			"حَجَّیات 1:1",
			"حَجَّیان 1:1",
			"حَجَّیہء 1:1",
			"حَجَّیہة 1:1",
			"حَجَّیہۀ 1:1",
			"حَجَّیہۂ 1:1",
			"حَجَّی‌ی 1:1",
			"حَجّایان 1:1",
			"حَجّاییه 1:1",
			"حَجّای‌ی 1:1",
			"حَجّی‌ای 1:1",
			"حَجّی‌ها 1:1",
			"Haggaii 1:1",
			"Haggi-i 1:1",
			"Haggiya 1:1",
			"Haggā-y 1:1",
			"Haggā’i 1:1",
			"Hajiyah 1:1",
			"Hajiyay 1:1",
			"hajjāīy 1:1",
			"hajjīyy 1:1",
			"حجای-ها 1:1",
			"حجایانه 1:1",
			"حجای‌ای 1:1",
			"حجای‌ها 1:1",
			"حَجَّیء 1:1",
			"حَجَّیة 1:1",
			"حَجَّیه 1:1",
			"حَجَّیہ 1:1",
			"حَجَّیی 1:1",
			"حَجّایی 1:1",
			"حَجّیان 1:1",
			"حَجّی‌ی 1:1",
			"Hag-ya 1:1",
			"Haggai 1:1",
			"Haggay 1:1",
			"Haggāi 1:1",
			"Haggāy 1:1",
			"Hag’ya 1:1",
			"Hag’āi 1:1",
			"Hag’āy 1:1",
			"Hajjai 1:1",
			"Hajjay 1:1",
			"Hajjiy 1:1",
			"Hajjāy 1:1",
			"Hajjāī 1:1",
			"hajjāī 1:1",
			"hajjīy 1:1",
			"حجایان 1:1",
			"حجای‌ی 1:1",
			"حَجَّی 1:1",
			"حَجّای 1:1",
			"Hag-i 1:1",
			"Hagai 1:1",
			"Hagay 1:1",
			"Haggi 1:1",
			"Haggy 1:1",
			"Hagya 1:1",
			"Hajai 1:1",
			"haggā 1:1",
			"hajjā 1:1",
			"hajjī 1:1",
			"حجایه 1:1",
			"حجییی 1:1",
			"حَجّی 1:1",
			"Hagi 1:1",
			"Hagy 1:1",
			"حجای 1:1",
			"حجـی 1:1",
			"حجّی 1:1",
			"حجیی 1:1",
			"Hag 1:1",
			"حجا 1:1",
			"حجـ 1:1",
			"حجی 1:1",
			"حج 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (fas)", () => {
		expect(p.parse("کتاب پیام‌های زکريا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("کتاب پیام‌های زکریا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا‌نامه‌هاتان 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا‌نامه‌گی‌ها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا‌نامه‌هاتان 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا‌نامه‌گی‌ها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا‌نامه‌ی‌ها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا‌نامه‌ی‌ها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زَکريا‌نامه‌ها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زَکریا‌نامه‌ها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا‌نامه‌شان 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا‌نامه‌هات 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا‌نامه‌گان 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا‌نامه‌شان 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا‌نامه‌هات 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا‌نامه‌گان 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زَکريا‌نامه‌ی 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زَکریا‌نامه‌ی 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا‌نامه‌ای 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا‌نامه‌ها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا‌نامه‌ای 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا‌نامه‌ها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا‌نامه‌ی 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا‌نامه‌ی 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("حکایت زکريا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("حکایت زکریا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("رساله زکريا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("رساله زکریا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زَکريا‌نامه 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زَکریا‌نامه 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("سخنان زکريا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("سخنان زکریا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا‌نامه 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا‌نامه 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("نامه زکريا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("نامه زکریا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("پیام زکريا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("پیام زکریا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("کتاب زکريا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("کتاب زکریا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zakaraiya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zakarayah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zakariyya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zakhariah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zakhariya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zechariah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zekhariah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زَکريا-ها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زَکریا-ها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریائۀئہ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریائہئہ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریائۂئہ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریائۃئہ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zakaraya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zakariah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zakariya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecharia 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zejarīyā 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zekariah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zekariya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("zejarīyā 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زَکرياها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زَکریاها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا-ها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا‌ای 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا-ها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریائۀء 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریائہء 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریائۂء 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریائۃء 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاۀئہ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاہئہ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاۂئہ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاۃئہ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا‌ای 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zakaria 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zejarīy 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zekaria 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زِکَریا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکرياها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا‌ی 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریائۀ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریائہ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریائۂ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریائۃ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاها 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاۀء 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاہء 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاۂء 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاۃء 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا‌ی 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زک‌نامه 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zejarī 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("zejarī 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زَکريا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زَکریا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاء 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاه 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاۀ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاہ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاۂ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریاۃ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("zejār 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکريا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکریا 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zech 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکری 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زکر 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("زک 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (fas)", () => {
		const samples = [
			"کتاب پیام‌های زکريا 1:1",
			"کتاب پیام‌های زکریا 1:1",
			"زکريا‌نامه‌هاتان 1:1",
			"زکريا‌نامه‌گی‌ها 1:1",
			"زکریا‌نامه‌هاتان 1:1",
			"زکریا‌نامه‌گی‌ها 1:1",
			"زکريا‌نامه‌ی‌ها 1:1",
			"زکریا‌نامه‌ی‌ها 1:1",
			"زَکريا‌نامه‌ها 1:1",
			"زَکریا‌نامه‌ها 1:1",
			"زکريا‌نامه‌شان 1:1",
			"زکريا‌نامه‌هات 1:1",
			"زکريا‌نامه‌گان 1:1",
			"زکریا‌نامه‌شان 1:1",
			"زکریا‌نامه‌هات 1:1",
			"زکریا‌نامه‌گان 1:1",
			"زَکريا‌نامه‌ی 1:1",
			"زَکریا‌نامه‌ی 1:1",
			"زکريا‌نامه‌ای 1:1",
			"زکريا‌نامه‌ها 1:1",
			"زکریا‌نامه‌ای 1:1",
			"زکریا‌نامه‌ها 1:1",
			"زکريا‌نامه‌ی 1:1",
			"زکریا‌نامه‌ی 1:1",
			"حکایت زکريا 1:1",
			"حکایت زکریا 1:1",
			"رساله زکريا 1:1",
			"رساله زکریا 1:1",
			"زَکريا‌نامه 1:1",
			"زَکریا‌نامه 1:1",
			"سخنان زکريا 1:1",
			"سخنان زکریا 1:1",
			"زکريا‌نامه 1:1",
			"زکریا‌نامه 1:1",
			"نامه زکريا 1:1",
			"نامه زکریا 1:1",
			"پیام زکريا 1:1",
			"پیام زکریا 1:1",
			"کتاب زکريا 1:1",
			"کتاب زکریا 1:1",
			"Zakaraiya 1:1",
			"Zakarayah 1:1",
			"Zakariyya 1:1",
			"Zakhariah 1:1",
			"Zakhariya 1:1",
			"Zechariah 1:1",
			"Zekhariah 1:1",
			"زَکريا-ها 1:1",
			"زَکریا-ها 1:1",
			"زکریائۀئہ 1:1",
			"زکریائہئہ 1:1",
			"زکریائۂئہ 1:1",
			"زکریائۃئہ 1:1",
			"Zakaraya 1:1",
			"Zakariah 1:1",
			"Zakariya 1:1",
			"Zecharia 1:1",
			"Zejarīyā 1:1",
			"Zekariah 1:1",
			"Zekariya 1:1",
			"zejarīyā 1:1",
			"زَکرياها 1:1",
			"زَکریاها 1:1",
			"زکريا-ها 1:1",
			"زکريا‌ای 1:1",
			"زکریا-ها 1:1",
			"زکریائۀء 1:1",
			"زکریائہء 1:1",
			"زکریائۂء 1:1",
			"زکریائۃء 1:1",
			"زکریاۀئہ 1:1",
			"زکریاہئہ 1:1",
			"زکریاۂئہ 1:1",
			"زکریاۃئہ 1:1",
			"زکریا‌ای 1:1",
			"Zakaria 1:1",
			"Zejarīy 1:1",
			"Zekaria 1:1",
			"زِکَریا 1:1",
			"زکرياها 1:1",
			"زکريا‌ی 1:1",
			"زکریائۀ 1:1",
			"زکریائہ 1:1",
			"زکریائۂ 1:1",
			"زکریائۃ 1:1",
			"زکریاها 1:1",
			"زکریاۀء 1:1",
			"زکریاہء 1:1",
			"زکریاۂء 1:1",
			"زکریاۃء 1:1",
			"زکریا‌ی 1:1",
			"زک‌نامه 1:1",
			"Zejarī 1:1",
			"zejarī 1:1",
			"زَکريا 1:1",
			"زَکریا 1:1",
			"زکریاء 1:1",
			"زکریاه 1:1",
			"زکریاۀ 1:1",
			"زکریاہ 1:1",
			"زکریاۂ 1:1",
			"زکریاۃ 1:1",
			"zejār 1:1",
			"زکريا 1:1",
			"زکریا 1:1",
			"Zech 1:1",
			"زکری 1:1",
			"زکر 1:1",
			"زک 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (fas)", () => {
		expect(p.parse("اعمال رسولان در کتاب مقدس 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان‌نامه‌هاتان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان‌نامه‌گی‌ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("رساله اعمال رسولان مقدس 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان‌نامه‌ی‌ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان‌نامه‌شان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان‌نامه‌هات 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان‌نامه‌گان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان‌نامه‌اش 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان‌نامه‌ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان‌های‌شان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان‌هات‌ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کتاب پیام‌های رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسول‌نامه‌ای 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسول‌نامه‌ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رَسولان‌نامه 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay Rasulan-haa 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("داستان رسولان مقدس 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("رساله اعمال رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارنامه‌های رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای الهی رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان الهی 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسول‌نامه‌ی 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کتاب کارهای رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کتاب کارهای رسولین 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay e Rasoolan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay-e-Rasoolan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhaye Rasulanha 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال رسولان مقدس 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال مقدس رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان‌هات 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کتاب اعمال رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کتاب اعمال رسولین 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A'mal e Rusuleen 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A'mal-e-Rusuleen 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amaal e Rusuleen 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amaal-e-Rusuleen 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A’mal e Rusuleen 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A’mal-e-Rusuleen 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay Rasulanha 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay e Rasulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay e Rusulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay-e-Rasulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay-e-Rusulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhaye Rasoolan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhaye Rasoolha 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال پیام‌آوران 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان‌ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسول‌نامه 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رَسولا‌ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کتاب مقدس رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A'mal e Rusulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A'mal-e-Rusulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amaal e Rusulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amaal-e-Rusulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amal e Rusuleen 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amal-e-Rusuleen 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A’mal e Rusulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A’mal-e-Rusulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karha e Rasulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karha-e-Rasulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhaye Rasulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhaye Rusulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارنامه رسول‌ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولا-ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولا‌ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولی‌ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رَسول‌ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A'maal e Rusul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A'maal-e-Rusul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amaal Rusuleen 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amal e Rusulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amal-e-Rusulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A’maal e Rusul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A’maal-e-Rusul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karha e Rasool 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karha-e-Rasool 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay Rasulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay Rusulha 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال الرسولین 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارنامه رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولیان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسول‌ها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رَسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رُسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A'mal e Rusul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A'mal-e-Rusul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amaal Rusulan 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A’mal e Rusul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A’mal-e-Rusul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay Rasool 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay Rusool 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhaye Rasul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhaye Rusul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال رَسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال رَسولین 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمالی رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("حکایات رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولین 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رَسولا 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رَسولی 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amal e Rusul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amal-e-Rusul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Karhay Rusul 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال الرسول 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال رسولین 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارنامه رسول 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولا 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسولی 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمل رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای رسول 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال رسول 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کار رسولان 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارنامه ر 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کار رسول 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کارهای ر 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال ر 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمالها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A'maal 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A'male 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amaale 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A’maal 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A’male 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("a'mālī 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("a’mālī 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمالی 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعملها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("عمالها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A'mal 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amaal 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amale 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amali 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("A’mal 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("a'māl 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("a’māl 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمال 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعملی 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("عمالی 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("عملها 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("کار ر 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Acts 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Amal 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعما 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعمل 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("عمال 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("عملی 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("a'm 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("a’m 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اعم 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("عمل 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("ک ر 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("اع 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (fas)", () => {
		const samples = [
			"اعمال رسولان در کتاب مقدس 1:1",
			"کارهای رسولان‌نامه‌هاتان 1:1",
			"کارهای رسولان‌نامه‌گی‌ها 1:1",
			"رساله اعمال رسولان مقدس 1:1",
			"کارهای رسولان‌نامه‌ی‌ها 1:1",
			"کارهای رسولان‌نامه‌شان 1:1",
			"کارهای رسولان‌نامه‌هات 1:1",
			"کارهای رسولان‌نامه‌گان 1:1",
			"کارهای رسولان‌نامه‌اش 1:1",
			"کارهای رسولان‌نامه‌ها 1:1",
			"کارهای رسولان‌های‌شان 1:1",
			"کارهای رسولان‌هات‌ها 1:1",
			"کتاب پیام‌های رسولان 1:1",
			"کارهای رسول‌نامه‌ای 1:1",
			"کارهای رسول‌نامه‌ها 1:1",
			"کارهای رَسولان‌نامه 1:1",
			"Karhay Rasulan-haa 1:1",
			"داستان رسولان مقدس 1:1",
			"رساله اعمال رسولان 1:1",
			"کارنامه‌های رسولان 1:1",
			"کارهای الهی رسولان 1:1",
			"کارهای رسولان الهی 1:1",
			"کارهای رسول‌نامه‌ی 1:1",
			"کتاب کارهای رسولان 1:1",
			"کتاب کارهای رسولین 1:1",
			"Karhay e Rasoolan 1:1",
			"Karhay-e-Rasoolan 1:1",
			"Karhaye Rasulanha 1:1",
			"اعمال رسولان مقدس 1:1",
			"اعمال مقدس رسولان 1:1",
			"کارهای رسولان‌هات 1:1",
			"کتاب اعمال رسولان 1:1",
			"کتاب اعمال رسولین 1:1",
			"A'mal e Rusuleen 1:1",
			"A'mal-e-Rusuleen 1:1",
			"Amaal e Rusuleen 1:1",
			"Amaal-e-Rusuleen 1:1",
			"A’mal e Rusuleen 1:1",
			"A’mal-e-Rusuleen 1:1",
			"Karhay Rasulanha 1:1",
			"Karhay e Rasulan 1:1",
			"Karhay e Rusulan 1:1",
			"Karhay-e-Rasulan 1:1",
			"Karhay-e-Rusulan 1:1",
			"Karhaye Rasoolan 1:1",
			"Karhaye Rasoolha 1:1",
			"اعمال پیام‌آوران 1:1",
			"کارهای رسولان‌ها 1:1",
			"کارهای رسول‌نامه 1:1",
			"کارهای رَسولا‌ها 1:1",
			"کتاب مقدس رسولان 1:1",
			"A'mal e Rusulan 1:1",
			"A'mal-e-Rusulan 1:1",
			"Amaal e Rusulan 1:1",
			"Amaal-e-Rusulan 1:1",
			"Amal e Rusuleen 1:1",
			"Amal-e-Rusuleen 1:1",
			"A’mal e Rusulan 1:1",
			"A’mal-e-Rusulan 1:1",
			"Karha e Rasulan 1:1",
			"Karha-e-Rasulan 1:1",
			"Karhaye Rasulan 1:1",
			"Karhaye Rusulan 1:1",
			"کارنامه رسول‌ها 1:1",
			"کارهای رسولا-ها 1:1",
			"کارهای رسولا‌ها 1:1",
			"کارهای رسولی‌ها 1:1",
			"کارهای رَسول‌ها 1:1",
			"A'maal e Rusul 1:1",
			"A'maal-e-Rusul 1:1",
			"Amaal Rusuleen 1:1",
			"Amal e Rusulan 1:1",
			"Amal-e-Rusulan 1:1",
			"A’maal e Rusul 1:1",
			"A’maal-e-Rusul 1:1",
			"Karha e Rasool 1:1",
			"Karha-e-Rasool 1:1",
			"Karhay Rasulan 1:1",
			"Karhay Rusulha 1:1",
			"اعمال الرسولین 1:1",
			"کارنامه رسولان 1:1",
			"کارهای رسولیان 1:1",
			"کارهای رسول‌ها 1:1",
			"کارهای رَسولان 1:1",
			"کارهای رُسولان 1:1",
			"A'mal e Rusul 1:1",
			"A'mal-e-Rusul 1:1",
			"Amaal Rusulan 1:1",
			"A’mal e Rusul 1:1",
			"A’mal-e-Rusul 1:1",
			"Karhay Rasool 1:1",
			"Karhay Rusool 1:1",
			"Karhaye Rasul 1:1",
			"Karhaye Rusul 1:1",
			"اعمال رَسولان 1:1",
			"اعمال رَسولین 1:1",
			"اعمالی رسولان 1:1",
			"حکایات رسولان 1:1",
			"کارهای رسولان 1:1",
			"کارهای رسولین 1:1",
			"کارهای رَسولا 1:1",
			"کارهای رَسولی 1:1",
			"Amal e Rusul 1:1",
			"Amal-e-Rusul 1:1",
			"Karhay Rusul 1:1",
			"اعمال الرسول 1:1",
			"اعمال رسولان 1:1",
			"اعمال رسولین 1:1",
			"کارنامه رسول 1:1",
			"کارهای رسولا 1:1",
			"کارهای رسولی 1:1",
			"اعمل رسولان 1:1",
			"کارهای رسول 1:1",
			"اعمال رسول 1:1",
			"کار رسولان 1:1",
			"کارنامه ر 1:1",
			"کار رسول 1:1",
			"کارهای ر 1:1",
			"اعمال ر 1:1",
			"اعمالها 1:1",
			"A'maal 1:1",
			"A'male 1:1",
			"Amaale 1:1",
			"A’maal 1:1",
			"A’male 1:1",
			"a'mālī 1:1",
			"a’mālī 1:1",
			"اعمالی 1:1",
			"اعملها 1:1",
			"عمالها 1:1",
			"A'mal 1:1",
			"Amaal 1:1",
			"Amale 1:1",
			"Amali 1:1",
			"A’mal 1:1",
			"a'māl 1:1",
			"a’māl 1:1",
			"اعمال 1:1",
			"اعملی 1:1",
			"عمالی 1:1",
			"عملها 1:1",
			"کار ر 1:1",
			"Acts 1:1",
			"Amal 1:1",
			"اعما 1:1",
			"اعمل 1:1",
			"عمال 1:1",
			"عملی 1:1",
			"a'm 1:1",
			"a’m 1:1",
			"اعم 1:1",
			"عمل 1:1",
			"ک ر 1:1",
			"اع 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (fas)", () => {
		expect(p.parse("Maalakie 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Maalakii 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal'aaki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malaakie 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malaakii 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal’aaki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("mal'ākhi 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("mal'ākhī 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("mal’ākhi 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("mal’ākhī 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Maalaki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malaaki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malachi 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malakee 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malakey 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malakie 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malakii 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("مَلاکیی 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malaki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Melaki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Milaki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("ملاکیه 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("مَلاکى 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("مَلاکي 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("مَلاکی 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("مَلاکے 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("mal'a 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("mal’a 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("ملاکی 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("مَلكی 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("مَلکي 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("ملاک 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("ملکى 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("ملکی 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("ملکے 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("مَلك 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("ملا 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("مل 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (fas)", () => {
		const samples = [
			"Maalakie 1:1",
			"Maalakii 1:1",
			"Mal'aaki 1:1",
			"Malaakie 1:1",
			"Malaakii 1:1",
			"Mal’aaki 1:1",
			"mal'ākhi 1:1",
			"mal'ākhī 1:1",
			"mal’ākhi 1:1",
			"mal’ākhī 1:1",
			"Maalaki 1:1",
			"Malaaki 1:1",
			"Malachi 1:1",
			"Malakee 1:1",
			"Malakey 1:1",
			"Malakie 1:1",
			"Malakii 1:1",
			"مَلاکیی 1:1",
			"Malaki 1:1",
			"Melaki 1:1",
			"Milaki 1:1",
			"ملاکیه 1:1",
			"مَلاکى 1:1",
			"مَلاکي 1:1",
			"مَلاکی 1:1",
			"مَلاکے 1:1",
			"mal'a 1:1",
			"mal’a 1:1",
			"ملاکی 1:1",
			"مَلكی 1:1",
			"مَلکي 1:1",
			"ملاک 1:1",
			"ملکى 1:1",
			"ملکی 1:1",
			"ملکے 1:1",
			"مَلك 1:1",
			"Mal 1:1",
			"ملا 1:1",
			"مل 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (fas)", () => {
		expect(p.parse("Mat'thiya 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat’thiya 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("mattā'ūsi 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("mattā’ūsi 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattheei 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("mattā'ūs 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("mattā’ūs 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Maathai 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Maattey 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat'tee 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat'thi 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthea 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthee 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthei 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat’tee 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat’thi 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Maatti 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat'ti 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat'ty 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat'yi 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattee 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattey 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthi 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthy 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattie 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattii 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat’ti 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat’ty 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat’yi 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mettie 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mitthy 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("مَتّتی 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matai 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathi 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathy 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matti 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matty 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Metty 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mitti 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("mattā 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("متایی 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("مَتتی 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("مَتّى 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("مَتّي 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("مَتّی 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("مَتیه 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("مَتیی 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("متای 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("متتی 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("متّی 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("مَتي 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("متت 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("متى 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("متي 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("متی 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("مت 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (fas)", () => {
		const samples = [
			"Mat'thiya 1:1",
			"Mat’thiya 1:1",
			"mattā'ūsi 1:1",
			"mattā’ūsi 1:1",
			"Mattheei 1:1",
			"mattā'ūs 1:1",
			"mattā’ūs 1:1",
			"Maathai 1:1",
			"Maattey 1:1",
			"Mat'tee 1:1",
			"Mat'thi 1:1",
			"Matthea 1:1",
			"Matthee 1:1",
			"Matthei 1:1",
			"Mat’tee 1:1",
			"Mat’thi 1:1",
			"Maatti 1:1",
			"Mat'ti 1:1",
			"Mat'ty 1:1",
			"Mat'yi 1:1",
			"Mattee 1:1",
			"Mattey 1:1",
			"Matthi 1:1",
			"Matthy 1:1",
			"Mattie 1:1",
			"Mattii 1:1",
			"Mat’ti 1:1",
			"Mat’ty 1:1",
			"Mat’yi 1:1",
			"Mettie 1:1",
			"Mitthy 1:1",
			"مَتّتی 1:1",
			"Matai 1:1",
			"Mathi 1:1",
			"Mathy 1:1",
			"Matti 1:1",
			"Matty 1:1",
			"Metty 1:1",
			"Mitti 1:1",
			"mattā 1:1",
			"متایی 1:1",
			"مَتتی 1:1",
			"مَتّى 1:1",
			"مَتّي 1:1",
			"مَتّی 1:1",
			"مَتیه 1:1",
			"مَتیی 1:1",
			"Matt 1:1",
			"متای 1:1",
			"متتی 1:1",
			"متّی 1:1",
			"مَتي 1:1",
			"متت 1:1",
			"متى 1:1",
			"متي 1:1",
			"متی 1:1",
			"مت 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (fas)", () => {
		expect(p.parse("Marcoosee 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marqoosee 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marcoose 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marcoos 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marcous 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marcuse 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markoos 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markuss 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marqoos 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marqose 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marqous 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marquos 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marquss 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("mārqūsi 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مَرقُسه 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مَرقُوس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marcos 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marcus 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markus 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marqos 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marqus 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("mārqūs 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرقُوس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مَرقسه 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مَرقوس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مَرقوص 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مَرقُس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مَركُس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مَرکُس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("mārqū 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرقسی 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرقوس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرقُس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرقّس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مَرقس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مَرقص 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرقس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرقص 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرقو 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مركس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرکس 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرق 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مرک 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("مر 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (fas)", () => {
		const samples = [
			"Marcoosee 1:1",
			"Marqoosee 1:1",
			"Marcoose 1:1",
			"Marcoos 1:1",
			"Marcous 1:1",
			"Marcuse 1:1",
			"Markoos 1:1",
			"Markuss 1:1",
			"Marqoos 1:1",
			"Marqose 1:1",
			"Marqous 1:1",
			"Marquos 1:1",
			"Marquss 1:1",
			"mārqūsi 1:1",
			"مَرقُسه 1:1",
			"مَرقُوس 1:1",
			"Marcos 1:1",
			"Marcus 1:1",
			"Markos 1:1",
			"Markus 1:1",
			"Marqos 1:1",
			"Marqus 1:1",
			"mārqūs 1:1",
			"مرقُوس 1:1",
			"مَرقسه 1:1",
			"مَرقوس 1:1",
			"مَرقوص 1:1",
			"مَرقُس 1:1",
			"مَركُس 1:1",
			"مَرکُس 1:1",
			"mārqū 1:1",
			"مرقسی 1:1",
			"مرقوس 1:1",
			"مرقُس 1:1",
			"مرقّس 1:1",
			"مَرقس 1:1",
			"مَرقص 1:1",
			"Mark 1:1",
			"مرقس 1:1",
			"مرقص 1:1",
			"مرقو 1:1",
			"مركس 1:1",
			"مرکس 1:1",
			"مرق 1:1",
			"مرک 1:1",
			"مر 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (fas)", () => {
		expect(p.parse("Looqaat 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lokaah 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lokaat 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Looqaa 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Looqah 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Loqaah 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Loqaat 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaah 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luqaat 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقاءه 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Looqa 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luqaa 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luqah 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("lūqān 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقاء 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقات 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقاه 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقای 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوكاء 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوكاه 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوکاء 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوکاه 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Loka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Loqa 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luqa 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("lūqā 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقآ 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقا 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقة 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقه 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقى 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوقی 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوكا 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوكة 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوکا 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوکة 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("lūq 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لوق 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("لو 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (fas)", () => {
		const samples = [
			"Looqaat 1:1",
			"Lokaah 1:1",
			"Lokaat 1:1",
			"Looqaa 1:1",
			"Looqah 1:1",
			"Loqaah 1:1",
			"Loqaat 1:1",
			"Lukaah 1:1",
			"Luqaat 1:1",
			"لوقاءه 1:1",
			"Looqa 1:1",
			"Luqaa 1:1",
			"Luqah 1:1",
			"lūqān 1:1",
			"لوقاء 1:1",
			"لوقات 1:1",
			"لوقاه 1:1",
			"لوقای 1:1",
			"لوكاء 1:1",
			"لوكاه 1:1",
			"لوکاء 1:1",
			"لوکاه 1:1",
			"Loka 1:1",
			"Loqa 1:1",
			"Luka 1:1",
			"Luke 1:1",
			"Luqa 1:1",
			"lūqā 1:1",
			"لوقآ 1:1",
			"لوقا 1:1",
			"لوقة 1:1",
			"لوقه 1:1",
			"لوقى 1:1",
			"لوقی 1:1",
			"لوكا 1:1",
			"لوكة 1:1",
			"لوکا 1:1",
			"لوکة 1:1",
			"lūq 1:1",
			"لوق 1:1",
			"لو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (fas)", () => {
		expect(p.parse("Avval Yoohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval Yohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval Yohannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval Yoohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval Yuhanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval Yuhannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("AvvalYoohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval Yohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval Yoohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوحناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوهناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("AvvalYohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("AvvalYohannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("AvvalYoohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("AvvalYuhanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("AvvalYuhannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Yek Yoohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("avval yohannā 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول Yoohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval Yohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval Yuhana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوحناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوحنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوحناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوهناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوهنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوهناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("AvvalYohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("AvvalYoohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("AvvalYuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوحناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوهناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Yek Yohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Yek Yohannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Yek Yoohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Yek Yuhanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Yek Yuhannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("YekYoohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول Yohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول Yohannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول Yoohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول Yuhanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول Yuhannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولYoohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yoohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوحنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوحنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوحنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوحنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوحنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوهنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوهنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوهنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوهنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوهنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avval یوهنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("AvvalYohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("AvvalYuhana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوحناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوحنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوحناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوهناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوهنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوهناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Yek Yohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Yek Yoohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Yek Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("YekYohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("YekYohannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("YekYoohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("YekYuhanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("YekYuhannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول Yohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول Yoohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوحناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوهناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولYohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولYohannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولYoohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولYuhanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولYuhannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ Yoohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yohannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yoohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yuhanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yuhannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yoohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوحنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوحنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوحنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوحنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوحنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوهنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوهنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوهنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوهنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوهنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Avvalیوهنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Yek Yohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Yek Yuhana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("YekYohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("YekYoohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("YekYuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول Yohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول Yuhana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوحناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوحنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوحناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوهناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوهنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوهناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولYohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولYoohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولYuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوحناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوهناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوحناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوهناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ Yohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ Yohannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ Yoohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ Yuhanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ Yuhannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱Yoohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yoohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوحناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوهناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yohannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yoohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yuhanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yuhannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("AvvalJohn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("YekYohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("YekYuhana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوحنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوحنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوحنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوحنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوحنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوهنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوهنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوهنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوهنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوهنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اول یوهنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولYohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولYuhana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوحناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوحنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوحناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوهناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوهنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوهناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوحناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوحنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوحناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوهناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوهنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوهناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوحناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوهناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ Yohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ Yoohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوحناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوهناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱Yohanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱Yohannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱Yoohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱Yuhanaah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱Yuhannah 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yuhana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوحناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوحنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوحناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوهناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوهنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوهناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yoohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوحناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوهناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوحنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوحنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوحنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوحنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوحنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوهنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوهنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوهنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوهنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوهنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیوهنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوحنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوحنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوحنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوحنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوحنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوهنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوهنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوهنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوهنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوهنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یک یوهنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوحناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوحنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوحناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوهناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوهنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوهناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ Yohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ Yuhana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوحناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوحنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوحناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوهناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوهنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوهناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱Yohanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱Yoohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوحناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوهناءه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوحنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوحنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوحنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوحنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوحنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوهنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوهنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوهنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوهنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوهنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 یوهنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yuhana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوحناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوحنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوحناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوهناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوهنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوهناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوحنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوحنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوحنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوحنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوحنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوهنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوهنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوهنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوهنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوهنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("یکیوهنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوحنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوحنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوحنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوحنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوحنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوهنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوهنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوهنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوهنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوهنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱ یوهنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱Yohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱Yuhana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوحناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوحنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوحناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوهناء 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوهنات 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوهناه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوحنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوحنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوحنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوحنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوحنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوهنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوهنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوهنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوهنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوهنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوهنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("avvlyo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوحنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوحنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوحنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوحنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوحنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوحنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوهنآ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوهنا 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوهنة 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوهنه 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوهنى 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوهنی 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1yohn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوحن 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("اولیو 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱yohn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوحن 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1yoh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یوح 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱yoh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یوح 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1yo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1یو 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱yo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("۱یو 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (fas)", () => {
		const samples = [
			"Avval Yoohanaah 1:1",
			"Avval Yohanaah 1:1",
			"Avval Yohannah 1:1",
			"Avval Yoohanna 1:1",
			"Avval Yuhanaah 1:1",
			"Avval Yuhannah 1:1",
			"AvvalYoohanaah 1:1",
			"Avval Yohanna 1:1",
			"Avval Yoohana 1:1",
			"Avval Yuhanna 1:1",
			"Avval یوحناءه 1:1",
			"Avval یوهناءه 1:1",
			"AvvalYohanaah 1:1",
			"AvvalYohannah 1:1",
			"AvvalYoohanna 1:1",
			"AvvalYuhanaah 1:1",
			"AvvalYuhannah 1:1",
			"Yek Yoohanaah 1:1",
			"avval yohannā 1:1",
			"اول Yoohanaah 1:1",
			"Avval Yohana 1:1",
			"Avval Yuhana 1:1",
			"Avval یوحناء 1:1",
			"Avval یوحنات 1:1",
			"Avval یوحناه 1:1",
			"Avval یوهناء 1:1",
			"Avval یوهنات 1:1",
			"Avval یوهناه 1:1",
			"AvvalYohanna 1:1",
			"AvvalYoohana 1:1",
			"AvvalYuhanna 1:1",
			"Avvalیوحناءه 1:1",
			"Avvalیوهناءه 1:1",
			"Yek Yohanaah 1:1",
			"Yek Yohannah 1:1",
			"Yek Yoohanna 1:1",
			"Yek Yuhanaah 1:1",
			"Yek Yuhannah 1:1",
			"YekYoohanaah 1:1",
			"اول Yohanaah 1:1",
			"اول Yohannah 1:1",
			"اول Yoohanna 1:1",
			"اول Yuhanaah 1:1",
			"اول Yuhannah 1:1",
			"اولYoohanaah 1:1",
			"1 Yoohanaah 1:1",
			"Avval یوحنآ 1:1",
			"Avval یوحنا 1:1",
			"Avval یوحنة 1:1",
			"Avval یوحنه 1:1",
			"Avval یوحنى 1:1",
			"Avval یوحنی 1:1",
			"Avval یوهنآ 1:1",
			"Avval یوهنا 1:1",
			"Avval یوهنة 1:1",
			"Avval یوهنه 1:1",
			"Avval یوهنى 1:1",
			"Avval یوهنی 1:1",
			"AvvalYohana 1:1",
			"AvvalYuhana 1:1",
			"Avvalیوحناء 1:1",
			"Avvalیوحنات 1:1",
			"Avvalیوحناه 1:1",
			"Avvalیوهناء 1:1",
			"Avvalیوهنات 1:1",
			"Avvalیوهناه 1:1",
			"Yek Yohanna 1:1",
			"Yek Yoohana 1:1",
			"Yek Yuhanna 1:1",
			"YekYohanaah 1:1",
			"YekYohannah 1:1",
			"YekYoohanna 1:1",
			"YekYuhanaah 1:1",
			"YekYuhannah 1:1",
			"اول Yohanna 1:1",
			"اول Yoohana 1:1",
			"اول Yuhanna 1:1",
			"اول یوحناءه 1:1",
			"اول یوهناءه 1:1",
			"اولYohanaah 1:1",
			"اولYohannah 1:1",
			"اولYoohanna 1:1",
			"اولYuhanaah 1:1",
			"اولYuhannah 1:1",
			"۱ Yoohanaah 1:1",
			"1 Yohanaah 1:1",
			"1 Yohannah 1:1",
			"1 Yoohanna 1:1",
			"1 Yuhanaah 1:1",
			"1 Yuhannah 1:1",
			"1Yoohanaah 1:1",
			"Avvalیوحنآ 1:1",
			"Avvalیوحنا 1:1",
			"Avvalیوحنة 1:1",
			"Avvalیوحنه 1:1",
			"Avvalیوحنى 1:1",
			"Avvalیوحنی 1:1",
			"Avvalیوهنآ 1:1",
			"Avvalیوهنا 1:1",
			"Avvalیوهنة 1:1",
			"Avvalیوهنه 1:1",
			"Avvalیوهنى 1:1",
			"Avvalیوهنی 1:1",
			"Yek Yohana 1:1",
			"Yek Yuhana 1:1",
			"YekYohanna 1:1",
			"YekYoohana 1:1",
			"YekYuhanna 1:1",
			"اول Yohana 1:1",
			"اول Yuhana 1:1",
			"اول یوحناء 1:1",
			"اول یوحنات 1:1",
			"اول یوحناه 1:1",
			"اول یوهناء 1:1",
			"اول یوهنات 1:1",
			"اول یوهناه 1:1",
			"اولYohanna 1:1",
			"اولYoohana 1:1",
			"اولYuhanna 1:1",
			"اولیوحناءه 1:1",
			"اولیوهناءه 1:1",
			"یک یوحناءه 1:1",
			"یک یوهناءه 1:1",
			"۱ Yohanaah 1:1",
			"۱ Yohannah 1:1",
			"۱ Yoohanna 1:1",
			"۱ Yuhanaah 1:1",
			"۱ Yuhannah 1:1",
			"۱Yoohanaah 1:1",
			"1 Yohanna 1:1",
			"1 Yoohana 1:1",
			"1 Yuhanna 1:1",
			"1 یوحناءه 1:1",
			"1 یوهناءه 1:1",
			"1Yohanaah 1:1",
			"1Yohannah 1:1",
			"1Yoohanna 1:1",
			"1Yuhanaah 1:1",
			"1Yuhannah 1:1",
			"AvvalJohn 1:1",
			"YekYohana 1:1",
			"YekYuhana 1:1",
			"اول یوحنآ 1:1",
			"اول یوحنا 1:1",
			"اول یوحنة 1:1",
			"اول یوحنه 1:1",
			"اول یوحنى 1:1",
			"اول یوحنی 1:1",
			"اول یوهنآ 1:1",
			"اول یوهنا 1:1",
			"اول یوهنة 1:1",
			"اول یوهنه 1:1",
			"اول یوهنى 1:1",
			"اول یوهنی 1:1",
			"اولYohana 1:1",
			"اولYuhana 1:1",
			"اولیوحناء 1:1",
			"اولیوحنات 1:1",
			"اولیوحناه 1:1",
			"اولیوهناء 1:1",
			"اولیوهنات 1:1",
			"اولیوهناه 1:1",
			"یک یوحناء 1:1",
			"یک یوحنات 1:1",
			"یک یوحناه 1:1",
			"یک یوهناء 1:1",
			"یک یوهنات 1:1",
			"یک یوهناه 1:1",
			"یکیوحناءه 1:1",
			"یکیوهناءه 1:1",
			"۱ Yohanna 1:1",
			"۱ Yoohana 1:1",
			"۱ Yuhanna 1:1",
			"۱ یوحناءه 1:1",
			"۱ یوهناءه 1:1",
			"۱Yohanaah 1:1",
			"۱Yohannah 1:1",
			"۱Yoohanna 1:1",
			"۱Yuhanaah 1:1",
			"۱Yuhannah 1:1",
			"1 Yohana 1:1",
			"1 Yuhana 1:1",
			"1 یوحناء 1:1",
			"1 یوحنات 1:1",
			"1 یوحناه 1:1",
			"1 یوهناء 1:1",
			"1 یوهنات 1:1",
			"1 یوهناه 1:1",
			"1Yohanna 1:1",
			"1Yoohana 1:1",
			"1Yuhanna 1:1",
			"1یوحناءه 1:1",
			"1یوهناءه 1:1",
			"اولیوحنآ 1:1",
			"اولیوحنا 1:1",
			"اولیوحنة 1:1",
			"اولیوحنه 1:1",
			"اولیوحنى 1:1",
			"اولیوحنی 1:1",
			"اولیوهنآ 1:1",
			"اولیوهنا 1:1",
			"اولیوهنة 1:1",
			"اولیوهنه 1:1",
			"اولیوهنى 1:1",
			"اولیوهنی 1:1",
			"یک یوحنآ 1:1",
			"یک یوحنا 1:1",
			"یک یوحنة 1:1",
			"یک یوحنه 1:1",
			"یک یوحنى 1:1",
			"یک یوحنی 1:1",
			"یک یوهنآ 1:1",
			"یک یوهنا 1:1",
			"یک یوهنة 1:1",
			"یک یوهنه 1:1",
			"یک یوهنى 1:1",
			"یک یوهنی 1:1",
			"یکیوحناء 1:1",
			"یکیوحنات 1:1",
			"یکیوحناه 1:1",
			"یکیوهناء 1:1",
			"یکیوهنات 1:1",
			"یکیوهناه 1:1",
			"۱ Yohana 1:1",
			"۱ Yuhana 1:1",
			"۱ یوحناء 1:1",
			"۱ یوحنات 1:1",
			"۱ یوحناه 1:1",
			"۱ یوهناء 1:1",
			"۱ یوهنات 1:1",
			"۱ یوهناه 1:1",
			"۱Yohanna 1:1",
			"۱Yoohana 1:1",
			"۱Yuhanna 1:1",
			"۱یوحناءه 1:1",
			"۱یوهناءه 1:1",
			"1 یوحنآ 1:1",
			"1 یوحنا 1:1",
			"1 یوحنة 1:1",
			"1 یوحنه 1:1",
			"1 یوحنى 1:1",
			"1 یوحنی 1:1",
			"1 یوهنآ 1:1",
			"1 یوهنا 1:1",
			"1 یوهنة 1:1",
			"1 یوهنه 1:1",
			"1 یوهنى 1:1",
			"1 یوهنی 1:1",
			"1Yohana 1:1",
			"1Yuhana 1:1",
			"1یوحناء 1:1",
			"1یوحنات 1:1",
			"1یوحناه 1:1",
			"1یوهناء 1:1",
			"1یوهنات 1:1",
			"1یوهناه 1:1",
			"یکیوحنآ 1:1",
			"یکیوحنا 1:1",
			"یکیوحنة 1:1",
			"یکیوحنه 1:1",
			"یکیوحنى 1:1",
			"یکیوحنی 1:1",
			"یکیوهنآ 1:1",
			"یکیوهنا 1:1",
			"یکیوهنة 1:1",
			"یکیوهنه 1:1",
			"یکیوهنى 1:1",
			"یکیوهنی 1:1",
			"۱ یوحنآ 1:1",
			"۱ یوحنا 1:1",
			"۱ یوحنة 1:1",
			"۱ یوحنه 1:1",
			"۱ یوحنى 1:1",
			"۱ یوحنی 1:1",
			"۱ یوهنآ 1:1",
			"۱ یوهنا 1:1",
			"۱ یوهنة 1:1",
			"۱ یوهنه 1:1",
			"۱ یوهنى 1:1",
			"۱ یوهنی 1:1",
			"۱Yohana 1:1",
			"۱Yuhana 1:1",
			"۱یوحناء 1:1",
			"۱یوحنات 1:1",
			"۱یوحناه 1:1",
			"۱یوهناء 1:1",
			"۱یوهنات 1:1",
			"۱یوهناه 1:1",
			"1یوحنآ 1:1",
			"1یوحنا 1:1",
			"1یوحنة 1:1",
			"1یوحنه 1:1",
			"1یوحنى 1:1",
			"1یوحنی 1:1",
			"1یوهنآ 1:1",
			"1یوهنا 1:1",
			"1یوهنة 1:1",
			"1یوهنه 1:1",
			"1یوهنى 1:1",
			"1یوهنی 1:1",
			"avvlyo 1:1",
			"۱یوحنآ 1:1",
			"۱یوحنا 1:1",
			"۱یوحنة 1:1",
			"۱یوحنه 1:1",
			"۱یوحنى 1:1",
			"۱یوحنی 1:1",
			"۱یوهنآ 1:1",
			"۱یوهنا 1:1",
			"۱یوهنة 1:1",
			"۱یوهنه 1:1",
			"۱یوهنى 1:1",
			"۱یوهنی 1:1",
			"1John 1:1",
			"1yohn 1:1",
			"1یوحن 1:1",
			"اولیو 1:1",
			"۱yohn 1:1",
			"۱یوحن 1:1",
			"1yoh 1:1",
			"1یوح 1:1",
			"۱yoh 1:1",
			"۱یوح 1:1",
			"1yo 1:1",
			"1یو 1:1",
			"۱yo 1:1",
			"۱یو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (fas)", () => {
		expect(p.parse("Dovom Yoohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom Yohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom Yohannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom Yoohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom Yuhanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom Yuhannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DovomYoohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("dovvom yohannā 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom Yohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom Yoohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوحناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوهناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DovomYohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DovomYohannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DovomYoohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DovomYuhanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DovomYuhannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم Yoohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Do Yoohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom Yohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom Yuhana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوحناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوحنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوحناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوهناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوهنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوهناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DovomYohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DovomYoohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DovomYuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوحناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوهناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم Yohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم Yohannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم Yoohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم Yuhanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم Yuhannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومYoohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yoohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Do Yohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Do Yohannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Do Yoohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Do Yuhanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Do Yuhannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DoYoohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوحنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوحنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوحنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوحنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوحنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوهنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوهنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوهنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوهنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوهنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovom یوهنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DovomYohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DovomYuhana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوحناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوحنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوحناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوهناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوهنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوهناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم Yohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم Yoohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوحناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوهناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومYohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومYohannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومYoohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومYuhanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومYuhannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ Yoohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yohannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yoohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yuhanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yuhannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yoohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Do Yohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Do Yoohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Do Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DoYohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DoYohannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DoYoohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DoYuhanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DoYuhannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوحنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوحنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوحنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوحنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوحنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوهنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوهنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوهنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوهنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوهنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Dovomیوهنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوحناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوهناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم Yohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم Yuhana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوحناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوحنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوحناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوهناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوهنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوهناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومYohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومYoohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومYuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوحناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوهناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ Yohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ Yohannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ Yoohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ Yuhanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ Yuhannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲Yoohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yoohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوحناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوهناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yohannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yoohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yuhanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yuhannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Do Yohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Do Yuhana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DoYohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DoYoohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DoYuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DovomJohn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوحناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوحنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوحناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوهناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوهنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوهناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوحنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوحنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوحنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوحنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوحنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوهنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوهنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوهنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوهنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوهنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دوم یوهنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومYohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومYuhana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوحناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوحنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوحناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوهناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوهنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوهناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوحناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوهناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ Yohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ Yoohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوحناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوهناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲Yohanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲Yohannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲Yoohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲Yuhanaah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲Yuhannah 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yuhana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوحناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوحنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوحناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوهناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوهنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوهناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yoohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوحناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوهناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DoYohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("DoYuhana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("dovvomyo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوحنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوحنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوحنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوحنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوحنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوهنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوهنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوهنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوهنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوهنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دو یوهنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوحنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوحنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوحنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوحنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوحنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوهنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوهنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوهنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوهنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوهنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیوهنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوحناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوحنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوحناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوهناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوهنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوهناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ Yohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ Yuhana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوحناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوحنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوحناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوهناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوهنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوهناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲Yohanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲Yoohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوحناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوهناءه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوحنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوحنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوحنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوحنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوحنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوهنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوهنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوهنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوهنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوهنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 یوهنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yuhana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوحناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوحنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوحناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوهناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوهنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوهناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوحنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوحنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوحنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوحنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوحنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوهنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوهنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوهنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوهنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوهنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دویوهنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوحنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوحنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوحنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوحنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوحنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوهنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوهنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوهنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوهنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوهنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲ یوهنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲Yohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲Yuhana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوحناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوحنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوحناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوهناء 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوهنات 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوهناه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوحنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوحنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوحنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوحنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوحنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوهنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوهنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوهنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوهنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوهنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوهنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوحنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوحنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوحنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوحنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوحنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوحنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوهنآ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوهنا 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوهنة 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوهنه 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوهنى 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوهنی 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2yohn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوحن 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("دومیو 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲yohn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوحن 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2yoh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یوح 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲yoh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یوح 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2yo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2یو 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲yo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("۲یو 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (fas)", () => {
		const samples = [
			"Dovom Yoohanaah 1:1",
			"Dovom Yohanaah 1:1",
			"Dovom Yohannah 1:1",
			"Dovom Yoohanna 1:1",
			"Dovom Yuhanaah 1:1",
			"Dovom Yuhannah 1:1",
			"DovomYoohanaah 1:1",
			"dovvom yohannā 1:1",
			"Dovom Yohanna 1:1",
			"Dovom Yoohana 1:1",
			"Dovom Yuhanna 1:1",
			"Dovom یوحناءه 1:1",
			"Dovom یوهناءه 1:1",
			"DovomYohanaah 1:1",
			"DovomYohannah 1:1",
			"DovomYoohanna 1:1",
			"DovomYuhanaah 1:1",
			"DovomYuhannah 1:1",
			"دوم Yoohanaah 1:1",
			"Do Yoohanaah 1:1",
			"Dovom Yohana 1:1",
			"Dovom Yuhana 1:1",
			"Dovom یوحناء 1:1",
			"Dovom یوحنات 1:1",
			"Dovom یوحناه 1:1",
			"Dovom یوهناء 1:1",
			"Dovom یوهنات 1:1",
			"Dovom یوهناه 1:1",
			"DovomYohanna 1:1",
			"DovomYoohana 1:1",
			"DovomYuhanna 1:1",
			"Dovomیوحناءه 1:1",
			"Dovomیوهناءه 1:1",
			"دوم Yohanaah 1:1",
			"دوم Yohannah 1:1",
			"دوم Yoohanna 1:1",
			"دوم Yuhanaah 1:1",
			"دوم Yuhannah 1:1",
			"دومYoohanaah 1:1",
			"2 Yoohanaah 1:1",
			"Do Yohanaah 1:1",
			"Do Yohannah 1:1",
			"Do Yoohanna 1:1",
			"Do Yuhanaah 1:1",
			"Do Yuhannah 1:1",
			"DoYoohanaah 1:1",
			"Dovom یوحنآ 1:1",
			"Dovom یوحنا 1:1",
			"Dovom یوحنة 1:1",
			"Dovom یوحنه 1:1",
			"Dovom یوحنى 1:1",
			"Dovom یوحنی 1:1",
			"Dovom یوهنآ 1:1",
			"Dovom یوهنا 1:1",
			"Dovom یوهنة 1:1",
			"Dovom یوهنه 1:1",
			"Dovom یوهنى 1:1",
			"Dovom یوهنی 1:1",
			"DovomYohana 1:1",
			"DovomYuhana 1:1",
			"Dovomیوحناء 1:1",
			"Dovomیوحنات 1:1",
			"Dovomیوحناه 1:1",
			"Dovomیوهناء 1:1",
			"Dovomیوهنات 1:1",
			"Dovomیوهناه 1:1",
			"دوم Yohanna 1:1",
			"دوم Yoohana 1:1",
			"دوم Yuhanna 1:1",
			"دوم یوحناءه 1:1",
			"دوم یوهناءه 1:1",
			"دومYohanaah 1:1",
			"دومYohannah 1:1",
			"دومYoohanna 1:1",
			"دومYuhanaah 1:1",
			"دومYuhannah 1:1",
			"۲ Yoohanaah 1:1",
			"2 Yohanaah 1:1",
			"2 Yohannah 1:1",
			"2 Yoohanna 1:1",
			"2 Yuhanaah 1:1",
			"2 Yuhannah 1:1",
			"2Yoohanaah 1:1",
			"Do Yohanna 1:1",
			"Do Yoohana 1:1",
			"Do Yuhanna 1:1",
			"DoYohanaah 1:1",
			"DoYohannah 1:1",
			"DoYoohanna 1:1",
			"DoYuhanaah 1:1",
			"DoYuhannah 1:1",
			"Dovomیوحنآ 1:1",
			"Dovomیوحنا 1:1",
			"Dovomیوحنة 1:1",
			"Dovomیوحنه 1:1",
			"Dovomیوحنى 1:1",
			"Dovomیوحنی 1:1",
			"Dovomیوهنآ 1:1",
			"Dovomیوهنا 1:1",
			"Dovomیوهنة 1:1",
			"Dovomیوهنه 1:1",
			"Dovomیوهنى 1:1",
			"Dovomیوهنی 1:1",
			"دو یوحناءه 1:1",
			"دو یوهناءه 1:1",
			"دوم Yohana 1:1",
			"دوم Yuhana 1:1",
			"دوم یوحناء 1:1",
			"دوم یوحنات 1:1",
			"دوم یوحناه 1:1",
			"دوم یوهناء 1:1",
			"دوم یوهنات 1:1",
			"دوم یوهناه 1:1",
			"دومYohanna 1:1",
			"دومYoohana 1:1",
			"دومYuhanna 1:1",
			"دومیوحناءه 1:1",
			"دومیوهناءه 1:1",
			"۲ Yohanaah 1:1",
			"۲ Yohannah 1:1",
			"۲ Yoohanna 1:1",
			"۲ Yuhanaah 1:1",
			"۲ Yuhannah 1:1",
			"۲Yoohanaah 1:1",
			"2 Yohanna 1:1",
			"2 Yoohana 1:1",
			"2 Yuhanna 1:1",
			"2 یوحناءه 1:1",
			"2 یوهناءه 1:1",
			"2Yohanaah 1:1",
			"2Yohannah 1:1",
			"2Yoohanna 1:1",
			"2Yuhanaah 1:1",
			"2Yuhannah 1:1",
			"Do Yohana 1:1",
			"Do Yuhana 1:1",
			"DoYohanna 1:1",
			"DoYoohana 1:1",
			"DoYuhanna 1:1",
			"DovomJohn 1:1",
			"دو یوحناء 1:1",
			"دو یوحنات 1:1",
			"دو یوحناه 1:1",
			"دو یوهناء 1:1",
			"دو یوهنات 1:1",
			"دو یوهناه 1:1",
			"دوم یوحنآ 1:1",
			"دوم یوحنا 1:1",
			"دوم یوحنة 1:1",
			"دوم یوحنه 1:1",
			"دوم یوحنى 1:1",
			"دوم یوحنی 1:1",
			"دوم یوهنآ 1:1",
			"دوم یوهنا 1:1",
			"دوم یوهنة 1:1",
			"دوم یوهنه 1:1",
			"دوم یوهنى 1:1",
			"دوم یوهنی 1:1",
			"دومYohana 1:1",
			"دومYuhana 1:1",
			"دومیوحناء 1:1",
			"دومیوحنات 1:1",
			"دومیوحناه 1:1",
			"دومیوهناء 1:1",
			"دومیوهنات 1:1",
			"دومیوهناه 1:1",
			"دویوحناءه 1:1",
			"دویوهناءه 1:1",
			"۲ Yohanna 1:1",
			"۲ Yoohana 1:1",
			"۲ Yuhanna 1:1",
			"۲ یوحناءه 1:1",
			"۲ یوهناءه 1:1",
			"۲Yohanaah 1:1",
			"۲Yohannah 1:1",
			"۲Yoohanna 1:1",
			"۲Yuhanaah 1:1",
			"۲Yuhannah 1:1",
			"2 Yohana 1:1",
			"2 Yuhana 1:1",
			"2 یوحناء 1:1",
			"2 یوحنات 1:1",
			"2 یوحناه 1:1",
			"2 یوهناء 1:1",
			"2 یوهنات 1:1",
			"2 یوهناه 1:1",
			"2Yohanna 1:1",
			"2Yoohana 1:1",
			"2Yuhanna 1:1",
			"2یوحناءه 1:1",
			"2یوهناءه 1:1",
			"DoYohana 1:1",
			"DoYuhana 1:1",
			"dovvomyo 1:1",
			"دو یوحنآ 1:1",
			"دو یوحنا 1:1",
			"دو یوحنة 1:1",
			"دو یوحنه 1:1",
			"دو یوحنى 1:1",
			"دو یوحنی 1:1",
			"دو یوهنآ 1:1",
			"دو یوهنا 1:1",
			"دو یوهنة 1:1",
			"دو یوهنه 1:1",
			"دو یوهنى 1:1",
			"دو یوهنی 1:1",
			"دومیوحنآ 1:1",
			"دومیوحنا 1:1",
			"دومیوحنة 1:1",
			"دومیوحنه 1:1",
			"دومیوحنى 1:1",
			"دومیوحنی 1:1",
			"دومیوهنآ 1:1",
			"دومیوهنا 1:1",
			"دومیوهنة 1:1",
			"دومیوهنه 1:1",
			"دومیوهنى 1:1",
			"دومیوهنی 1:1",
			"دویوحناء 1:1",
			"دویوحنات 1:1",
			"دویوحناه 1:1",
			"دویوهناء 1:1",
			"دویوهنات 1:1",
			"دویوهناه 1:1",
			"۲ Yohana 1:1",
			"۲ Yuhana 1:1",
			"۲ یوحناء 1:1",
			"۲ یوحنات 1:1",
			"۲ یوحناه 1:1",
			"۲ یوهناء 1:1",
			"۲ یوهنات 1:1",
			"۲ یوهناه 1:1",
			"۲Yohanna 1:1",
			"۲Yoohana 1:1",
			"۲Yuhanna 1:1",
			"۲یوحناءه 1:1",
			"۲یوهناءه 1:1",
			"2 یوحنآ 1:1",
			"2 یوحنا 1:1",
			"2 یوحنة 1:1",
			"2 یوحنه 1:1",
			"2 یوحنى 1:1",
			"2 یوحنی 1:1",
			"2 یوهنآ 1:1",
			"2 یوهنا 1:1",
			"2 یوهنة 1:1",
			"2 یوهنه 1:1",
			"2 یوهنى 1:1",
			"2 یوهنی 1:1",
			"2Yohana 1:1",
			"2Yuhana 1:1",
			"2یوحناء 1:1",
			"2یوحنات 1:1",
			"2یوحناه 1:1",
			"2یوهناء 1:1",
			"2یوهنات 1:1",
			"2یوهناه 1:1",
			"دویوحنآ 1:1",
			"دویوحنا 1:1",
			"دویوحنة 1:1",
			"دویوحنه 1:1",
			"دویوحنى 1:1",
			"دویوحنی 1:1",
			"دویوهنآ 1:1",
			"دویوهنا 1:1",
			"دویوهنة 1:1",
			"دویوهنه 1:1",
			"دویوهنى 1:1",
			"دویوهنی 1:1",
			"۲ یوحنآ 1:1",
			"۲ یوحنا 1:1",
			"۲ یوحنة 1:1",
			"۲ یوحنه 1:1",
			"۲ یوحنى 1:1",
			"۲ یوحنی 1:1",
			"۲ یوهنآ 1:1",
			"۲ یوهنا 1:1",
			"۲ یوهنة 1:1",
			"۲ یوهنه 1:1",
			"۲ یوهنى 1:1",
			"۲ یوهنی 1:1",
			"۲Yohana 1:1",
			"۲Yuhana 1:1",
			"۲یوحناء 1:1",
			"۲یوحنات 1:1",
			"۲یوحناه 1:1",
			"۲یوهناء 1:1",
			"۲یوهنات 1:1",
			"۲یوهناه 1:1",
			"2یوحنآ 1:1",
			"2یوحنا 1:1",
			"2یوحنة 1:1",
			"2یوحنه 1:1",
			"2یوحنى 1:1",
			"2یوحنی 1:1",
			"2یوهنآ 1:1",
			"2یوهنا 1:1",
			"2یوهنة 1:1",
			"2یوهنه 1:1",
			"2یوهنى 1:1",
			"2یوهنی 1:1",
			"۲یوحنآ 1:1",
			"۲یوحنا 1:1",
			"۲یوحنة 1:1",
			"۲یوحنه 1:1",
			"۲یوحنى 1:1",
			"۲یوحنی 1:1",
			"۲یوهنآ 1:1",
			"۲یوهنا 1:1",
			"۲یوهنة 1:1",
			"۲یوهنه 1:1",
			"۲یوهنى 1:1",
			"۲یوهنی 1:1",
			"2John 1:1",
			"2yohn 1:1",
			"2یوحن 1:1",
			"دومیو 1:1",
			"۲yohn 1:1",
			"۲یوحن 1:1",
			"2yoh 1:1",
			"2یوح 1:1",
			"۲yoh 1:1",
			"۲یوح 1:1",
			"2yo 1:1",
			"2یو 1:1",
			"۲yo 1:1",
			"۲یو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (fas)", () => {
		expect(p.parse("Sevom Yoohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Sevom Yohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Sevom Yohannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Sevom Yoohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Sevom Yuhanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Sevom Yuhannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SevomYoohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("sevvom yohannā 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Seh Yoohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Sevom Yohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Sevom Yoohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Sevom Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SevomYohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SevomYohannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SevomYoohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SevomYuhanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SevomYuhannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Se Yoohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Seh Yohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Seh Yohannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Seh Yoohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Seh Yuhanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Seh Yuhannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SehYoohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Sevom Yohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Sevom Yuhana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SevomYohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SevomYoohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SevomYuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yoohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Se Yohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Se Yohannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Se Yoohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Se Yuhanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Se Yuhannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SeYoohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Seh Yohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Seh Yoohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Seh Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SehYohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SehYohannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SehYoohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SehYuhanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SehYuhannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SevomYohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SevomYuhana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوحناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوهناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ Yoohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yohannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yoohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yuhanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yuhannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yoohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Se Yohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Se Yoohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Se Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SeYohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SeYohannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SeYoohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SeYuhanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SeYuhannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Seh Yohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Seh Yuhana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SehYohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SehYoohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SehYuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوحناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوهناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوحناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوحنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوحناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوهناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوهنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوهناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوحناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوهناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ Yohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ Yohannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ Yoohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ Yuhanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ Yuhannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳Yoohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yoohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوحناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوهناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yohannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yoohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yuhanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yuhannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Se Yohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Se Yuhana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SeYohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SeYoohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SeYuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SehYohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SehYuhana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوحناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوحنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوحناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوهناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوهنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوهناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوحناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوهناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوحنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوحنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوحنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوحنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوحنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوهنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوهنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوهنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوهنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوهنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سوم یوهنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوحناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوحنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوحناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوهناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوهنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوهناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ Yohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ Yoohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوحناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوهناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳Yohanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳Yohannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳Yoohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳Yuhanaah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳Yuhannah 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yuhana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوحناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوحنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوحناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوهناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوهنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوهناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yoohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوحناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوهناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SeYohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("SeYuhana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("sevvomyo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوحنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوحنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوحنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوحنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوحنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوهنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوهنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوهنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوهنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوهنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سه یوهنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوحناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوحنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوحناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوهناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوهنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوهناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوحنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوحنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوحنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوحنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوحنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوهنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوهنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوهنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوهنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوهنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیوهنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ Yohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ Yuhana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوحناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوحنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوحناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوهناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوهنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوهناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳Yohanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳Yoohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوحناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوهناءه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوحنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوحنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوحنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوحنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوحنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوهنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوهنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوهنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوهنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوهنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 یوهنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yuhana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوحناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوحنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوحناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوهناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوهنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوهناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوحنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوحنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوحنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوحنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوحنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوهنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوهنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوهنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوهنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوهنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سهیوهنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوحنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوحنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوحنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوحنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوحنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوهنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوهنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوهنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوهنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوهنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳ یوهنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳Yohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳Yuhana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوحناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوحنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوحناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوهناء 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوهنات 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوهناه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوحنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوحنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوحنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوحنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوحنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوهنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوهنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوهنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوهنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوهنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوهنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوحنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوحنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوحنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوحنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوحنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوحنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوهنآ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوهنا 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوهنة 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوهنه 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوهنى 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوهنی 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3yohn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوحن 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("سومیو 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳yohn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوحن 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3yoh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یوح 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳yoh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یوح 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3yo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3یو 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳yo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("۳یو 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (fas)", () => {
		const samples = [
			"Sevom Yoohanaah 1:1",
			"Sevom Yohanaah 1:1",
			"Sevom Yohannah 1:1",
			"Sevom Yoohanna 1:1",
			"Sevom Yuhanaah 1:1",
			"Sevom Yuhannah 1:1",
			"SevomYoohanaah 1:1",
			"sevvom yohannā 1:1",
			"Seh Yoohanaah 1:1",
			"Sevom Yohanna 1:1",
			"Sevom Yoohana 1:1",
			"Sevom Yuhanna 1:1",
			"SevomYohanaah 1:1",
			"SevomYohannah 1:1",
			"SevomYoohanna 1:1",
			"SevomYuhanaah 1:1",
			"SevomYuhannah 1:1",
			"Se Yoohanaah 1:1",
			"Seh Yohanaah 1:1",
			"Seh Yohannah 1:1",
			"Seh Yoohanna 1:1",
			"Seh Yuhanaah 1:1",
			"Seh Yuhannah 1:1",
			"SehYoohanaah 1:1",
			"Sevom Yohana 1:1",
			"Sevom Yuhana 1:1",
			"SevomYohanna 1:1",
			"SevomYoohana 1:1",
			"SevomYuhanna 1:1",
			"3 Yoohanaah 1:1",
			"Se Yohanaah 1:1",
			"Se Yohannah 1:1",
			"Se Yoohanna 1:1",
			"Se Yuhanaah 1:1",
			"Se Yuhannah 1:1",
			"SeYoohanaah 1:1",
			"Seh Yohanna 1:1",
			"Seh Yoohana 1:1",
			"Seh Yuhanna 1:1",
			"SehYohanaah 1:1",
			"SehYohannah 1:1",
			"SehYoohanna 1:1",
			"SehYuhanaah 1:1",
			"SehYuhannah 1:1",
			"SevomYohana 1:1",
			"SevomYuhana 1:1",
			"سوم یوحناءه 1:1",
			"سوم یوهناءه 1:1",
			"۳ Yoohanaah 1:1",
			"3 Yohanaah 1:1",
			"3 Yohannah 1:1",
			"3 Yoohanna 1:1",
			"3 Yuhanaah 1:1",
			"3 Yuhannah 1:1",
			"3Yoohanaah 1:1",
			"Se Yohanna 1:1",
			"Se Yoohana 1:1",
			"Se Yuhanna 1:1",
			"SeYohanaah 1:1",
			"SeYohannah 1:1",
			"SeYoohanna 1:1",
			"SeYuhanaah 1:1",
			"SeYuhannah 1:1",
			"Seh Yohana 1:1",
			"Seh Yuhana 1:1",
			"SehYohanna 1:1",
			"SehYoohana 1:1",
			"SehYuhanna 1:1",
			"سه یوحناءه 1:1",
			"سه یوهناءه 1:1",
			"سوم یوحناء 1:1",
			"سوم یوحنات 1:1",
			"سوم یوحناه 1:1",
			"سوم یوهناء 1:1",
			"سوم یوهنات 1:1",
			"سوم یوهناه 1:1",
			"سومیوحناءه 1:1",
			"سومیوهناءه 1:1",
			"۳ Yohanaah 1:1",
			"۳ Yohannah 1:1",
			"۳ Yoohanna 1:1",
			"۳ Yuhanaah 1:1",
			"۳ Yuhannah 1:1",
			"۳Yoohanaah 1:1",
			"3 Yohanna 1:1",
			"3 Yoohana 1:1",
			"3 Yuhanna 1:1",
			"3 یوحناءه 1:1",
			"3 یوهناءه 1:1",
			"3Yohanaah 1:1",
			"3Yohannah 1:1",
			"3Yoohanna 1:1",
			"3Yuhanaah 1:1",
			"3Yuhannah 1:1",
			"Se Yohana 1:1",
			"Se Yuhana 1:1",
			"SeYohanna 1:1",
			"SeYoohana 1:1",
			"SeYuhanna 1:1",
			"SehYohana 1:1",
			"SehYuhana 1:1",
			"سه یوحناء 1:1",
			"سه یوحنات 1:1",
			"سه یوحناه 1:1",
			"سه یوهناء 1:1",
			"سه یوهنات 1:1",
			"سه یوهناه 1:1",
			"سهیوحناءه 1:1",
			"سهیوهناءه 1:1",
			"سوم یوحنآ 1:1",
			"سوم یوحنا 1:1",
			"سوم یوحنة 1:1",
			"سوم یوحنه 1:1",
			"سوم یوحنى 1:1",
			"سوم یوحنی 1:1",
			"سوم یوهنآ 1:1",
			"سوم یوهنا 1:1",
			"سوم یوهنة 1:1",
			"سوم یوهنه 1:1",
			"سوم یوهنى 1:1",
			"سوم یوهنی 1:1",
			"سومیوحناء 1:1",
			"سومیوحنات 1:1",
			"سومیوحناه 1:1",
			"سومیوهناء 1:1",
			"سومیوهنات 1:1",
			"سومیوهناه 1:1",
			"۳ Yohanna 1:1",
			"۳ Yoohana 1:1",
			"۳ Yuhanna 1:1",
			"۳ یوحناءه 1:1",
			"۳ یوهناءه 1:1",
			"۳Yohanaah 1:1",
			"۳Yohannah 1:1",
			"۳Yoohanna 1:1",
			"۳Yuhanaah 1:1",
			"۳Yuhannah 1:1",
			"3 Yohana 1:1",
			"3 Yuhana 1:1",
			"3 یوحناء 1:1",
			"3 یوحنات 1:1",
			"3 یوحناه 1:1",
			"3 یوهناء 1:1",
			"3 یوهنات 1:1",
			"3 یوهناه 1:1",
			"3Yohanna 1:1",
			"3Yoohana 1:1",
			"3Yuhanna 1:1",
			"3یوحناءه 1:1",
			"3یوهناءه 1:1",
			"SeYohana 1:1",
			"SeYuhana 1:1",
			"sevvomyo 1:1",
			"سه یوحنآ 1:1",
			"سه یوحنا 1:1",
			"سه یوحنة 1:1",
			"سه یوحنه 1:1",
			"سه یوحنى 1:1",
			"سه یوحنی 1:1",
			"سه یوهنآ 1:1",
			"سه یوهنا 1:1",
			"سه یوهنة 1:1",
			"سه یوهنه 1:1",
			"سه یوهنى 1:1",
			"سه یوهنی 1:1",
			"سهیوحناء 1:1",
			"سهیوحنات 1:1",
			"سهیوحناه 1:1",
			"سهیوهناء 1:1",
			"سهیوهنات 1:1",
			"سهیوهناه 1:1",
			"سومیوحنآ 1:1",
			"سومیوحنا 1:1",
			"سومیوحنة 1:1",
			"سومیوحنه 1:1",
			"سومیوحنى 1:1",
			"سومیوحنی 1:1",
			"سومیوهنآ 1:1",
			"سومیوهنا 1:1",
			"سومیوهنة 1:1",
			"سومیوهنه 1:1",
			"سومیوهنى 1:1",
			"سومیوهنی 1:1",
			"۳ Yohana 1:1",
			"۳ Yuhana 1:1",
			"۳ یوحناء 1:1",
			"۳ یوحنات 1:1",
			"۳ یوحناه 1:1",
			"۳ یوهناء 1:1",
			"۳ یوهنات 1:1",
			"۳ یوهناه 1:1",
			"۳Yohanna 1:1",
			"۳Yoohana 1:1",
			"۳Yuhanna 1:1",
			"۳یوحناءه 1:1",
			"۳یوهناءه 1:1",
			"3 یوحنآ 1:1",
			"3 یوحنا 1:1",
			"3 یوحنة 1:1",
			"3 یوحنه 1:1",
			"3 یوحنى 1:1",
			"3 یوحنی 1:1",
			"3 یوهنآ 1:1",
			"3 یوهنا 1:1",
			"3 یوهنة 1:1",
			"3 یوهنه 1:1",
			"3 یوهنى 1:1",
			"3 یوهنی 1:1",
			"3Yohana 1:1",
			"3Yuhana 1:1",
			"3یوحناء 1:1",
			"3یوحنات 1:1",
			"3یوحناه 1:1",
			"3یوهناء 1:1",
			"3یوهنات 1:1",
			"3یوهناه 1:1",
			"سهیوحنآ 1:1",
			"سهیوحنا 1:1",
			"سهیوحنة 1:1",
			"سهیوحنه 1:1",
			"سهیوحنى 1:1",
			"سهیوحنی 1:1",
			"سهیوهنآ 1:1",
			"سهیوهنا 1:1",
			"سهیوهنة 1:1",
			"سهیوهنه 1:1",
			"سهیوهنى 1:1",
			"سهیوهنی 1:1",
			"۳ یوحنآ 1:1",
			"۳ یوحنا 1:1",
			"۳ یوحنة 1:1",
			"۳ یوحنه 1:1",
			"۳ یوحنى 1:1",
			"۳ یوحنی 1:1",
			"۳ یوهنآ 1:1",
			"۳ یوهنا 1:1",
			"۳ یوهنة 1:1",
			"۳ یوهنه 1:1",
			"۳ یوهنى 1:1",
			"۳ یوهنی 1:1",
			"۳Yohana 1:1",
			"۳Yuhana 1:1",
			"۳یوحناء 1:1",
			"۳یوحنات 1:1",
			"۳یوحناه 1:1",
			"۳یوهناء 1:1",
			"۳یوهنات 1:1",
			"۳یوهناه 1:1",
			"3یوحنآ 1:1",
			"3یوحنا 1:1",
			"3یوحنة 1:1",
			"3یوحنه 1:1",
			"3یوحنى 1:1",
			"3یوحنی 1:1",
			"3یوهنآ 1:1",
			"3یوهنا 1:1",
			"3یوهنة 1:1",
			"3یوهنه 1:1",
			"3یوهنى 1:1",
			"3یوهنی 1:1",
			"۳یوحنآ 1:1",
			"۳یوحنا 1:1",
			"۳یوحنة 1:1",
			"۳یوحنه 1:1",
			"۳یوحنى 1:1",
			"۳یوحنی 1:1",
			"۳یوهنآ 1:1",
			"۳یوهنا 1:1",
			"۳یوهنة 1:1",
			"۳یوهنه 1:1",
			"۳یوهنى 1:1",
			"۳یوهنی 1:1",
			"3John 1:1",
			"3yohn 1:1",
			"3یوحن 1:1",
			"سومیو 1:1",
			"۳yohn 1:1",
			"۳یوحن 1:1",
			"3yoh 1:1",
			"3یوح 1:1",
			"۳yoh 1:1",
			"۳یوح 1:1",
			"3yo 1:1",
			"3یو 1:1",
			"۳yo 1:1",
			"۳یو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (fas)", () => {
		expect(p.parse("Yoohanaah 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yohanaah 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yohannah 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yoohanna 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanaah 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannah 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("yohannān 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yohanna 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yoohana 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("yohannā 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحناءه 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوهناءه 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yohana 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhana 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحناء 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحنات 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحناه 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحنای 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوهناء 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوهنات 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوهناه 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحنآ 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحنا 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحنة 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحنه 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحنى 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحنی 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوهنآ 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوهنا 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوهنة 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوهنه 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوهنى 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوهنی 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوحن 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یوح 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("yo 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("یو 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (fas)", () => {
		const samples = [
			"Yoohanaah 1:1",
			"Yohanaah 1:1",
			"Yohannah 1:1",
			"Yoohanna 1:1",
			"Yuhanaah 1:1",
			"Yuhannah 1:1",
			"yohannān 1:1",
			"Yohanna 1:1",
			"Yoohana 1:1",
			"Yuhanna 1:1",
			"yohannā 1:1",
			"یوحناءه 1:1",
			"یوهناءه 1:1",
			"Yohana 1:1",
			"Yuhana 1:1",
			"یوحناء 1:1",
			"یوحنات 1:1",
			"یوحناه 1:1",
			"یوحنای 1:1",
			"یوهناء 1:1",
			"یوهنات 1:1",
			"یوهناه 1:1",
			"یوحنآ 1:1",
			"یوحنا 1:1",
			"یوحنة 1:1",
			"یوحنه 1:1",
			"یوحنى 1:1",
			"یوحنی 1:1",
			"یوهنآ 1:1",
			"یوهنا 1:1",
			"یوهنة 1:1",
			"یوهنه 1:1",
			"یوهنى 1:1",
			"یوهنی 1:1",
			"John 1:1",
			"یوحن 1:1",
			"یوح 1:1",
			"yo 1:1",
			"یو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (fas)", () => {
		expect(p.parse("رومیانیان 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیونیان 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Roomiyan 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیانان 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیانها 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیونان 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیونها 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Roomean 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Roomian 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Roomiun 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rumiyan 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("rūmiānī 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("روميانه 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("روميانی 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("روميونه 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("روميونی 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیانن 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیانه 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیانی 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیونن 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیونه 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیونی 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Romian 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Romiun 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Romyan 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rumian 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rumiun 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("rūmiān 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("روميان 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیان 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیون 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومیا 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("rūmī 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رومی 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("rūm 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("روم 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("رو 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (fas)", () => {
		const samples = [
			"رومیانیان 1:1",
			"رومیونیان 1:1",
			"Roomiyan 1:1",
			"رومیانان 1:1",
			"رومیانها 1:1",
			"رومیونان 1:1",
			"رومیونها 1:1",
			"Roomean 1:1",
			"Roomian 1:1",
			"Roomiun 1:1",
			"Rumiyan 1:1",
			"rūmiānī 1:1",
			"روميانه 1:1",
			"روميانی 1:1",
			"روميونه 1:1",
			"روميونی 1:1",
			"رومیانن 1:1",
			"رومیانه 1:1",
			"رومیانی 1:1",
			"رومیونن 1:1",
			"رومیونه 1:1",
			"رومیونی 1:1",
			"Romian 1:1",
			"Romiun 1:1",
			"Romyan 1:1",
			"Rumian 1:1",
			"Rumiun 1:1",
			"rūmiān 1:1",
			"روميان 1:1",
			"رومیان 1:1",
			"رومیون 1:1",
			"رومیا 1:1",
			"rūmī 1:1",
			"رومی 1:1",
			"Rom 1:1",
			"rūm 1:1",
			"روم 1:1",
			"رو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (fas)", () => {
		expect(p.parse("Dovom Corinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Dovom Qorinthiyan 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Dovom Corinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Dovom Corintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Dovom Korinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Dovom Qorinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Dovom Qorinthyun 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Dovom Qorintiyan 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomCorinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomQorinthiyan 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Dovom Korintian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Dovom Qorintian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Dovom Qorintyun 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomCorinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomCorintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomKorinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomQorinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomQorinthyun 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomQorintiyan 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Do Corinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Do Qorinthiyan 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomKorintian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomQorintian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomQorintyun 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیانیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیونیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Qorinthiyan 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Do Corinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Do Corintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Do Korinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Do Qorinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Do Qorinthyun 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Do Qorintiyan 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DoCorinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DoQorinthiyan 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Dovom Corinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیانیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیونیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیانان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیانها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیونان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیونها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیانیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیونیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Qorinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Qorinthyun 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Qorintiyan 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیانیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیونیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Corinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Qorinthiyan 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Do Korintian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Do Qorintian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Do Qorintyun 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DoCorinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DoCorintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DoKorinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DoQorinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DoQorinthyun 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DoQorintiyan 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomCorinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیانان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیانها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیونان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیونها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیانیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیونیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیانن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیانه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیانی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیونن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیونه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیونی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیانان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیانها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیونان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیونها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیانیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیونیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korintian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Qorintian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Qorintyun 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیانان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیانها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیونان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیونها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Corinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Corintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Korinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Qorinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Qorinthyun 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Qorintiyan 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیانیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیونیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DoKorintian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DoQorintian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DoQorintyun 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیانن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیانه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیانی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیونن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیونه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیونی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیانان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیانها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیونان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیونها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتيان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوم قرنتیون 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیانن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیانه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیانی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیونن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیونه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیونی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیانان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیانها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیونان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیونها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیانیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیونیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیانن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیانه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیانی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیونن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیونه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیونی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Korintian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Qorintian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Qorintyun 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیانان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیانها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیونان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیونها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Do Corinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتيان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دو قرنتیون 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیانن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیانه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیانی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیونن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیونه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیونی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتيان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومقرنتیون 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیانن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیانه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیانی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیونن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیونه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیونی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیانان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیانها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیونان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیونها 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتيان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 قرنتیون 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیانن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیانه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیانی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیونن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیونه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیونی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DoCorinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتيان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دوقرنتیون 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتيان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲ قرنتیون 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیانن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیانه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیانی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیونن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیونه 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیونی 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Corinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتيان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنتیون 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("DovomCor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتيان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیان 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنتیون 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2qrnt 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرنت 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲qrnt 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرنت 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Cor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2qrn 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قرن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("دومق 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲qrn 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قرن 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2qr 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2قر 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲qr 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("۲قر 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (fas)", () => {
		const samples = [
			"Dovom Corinthians 1:1",
			"Dovom Qorinthiyan 1:1",
			"Dovom Corinthian 1:1",
			"Dovom Corintians 1:1",
			"Dovom Korinthian 1:1",
			"Dovom Qorinthian 1:1",
			"Dovom Qorinthyun 1:1",
			"Dovom Qorintiyan 1:1",
			"DovomCorinthians 1:1",
			"DovomQorinthiyan 1:1",
			"Dovom Korintian 1:1",
			"Dovom Qorintian 1:1",
			"Dovom Qorintyun 1:1",
			"DovomCorinthian 1:1",
			"DovomCorintians 1:1",
			"DovomKorinthian 1:1",
			"DovomQorinthian 1:1",
			"DovomQorinthyun 1:1",
			"DovomQorintiyan 1:1",
			"Do Corinthians 1:1",
			"Do Qorinthiyan 1:1",
			"DovomKorintian 1:1",
			"DovomQorintian 1:1",
			"DovomQorintyun 1:1",
			"دوم قرنتیانیان 1:1",
			"دوم قرنتیونیان 1:1",
			"2 Corinthians 1:1",
			"2 Qorinthiyan 1:1",
			"Do Corinthian 1:1",
			"Do Corintians 1:1",
			"Do Korinthian 1:1",
			"Do Qorinthian 1:1",
			"Do Qorinthyun 1:1",
			"Do Qorintiyan 1:1",
			"DoCorinthians 1:1",
			"DoQorinthiyan 1:1",
			"Dovom Corinth 1:1",
			"دو قرنتیانیان 1:1",
			"دو قرنتیونیان 1:1",
			"دوم قرنتیانان 1:1",
			"دوم قرنتیانها 1:1",
			"دوم قرنتیونان 1:1",
			"دوم قرنتیونها 1:1",
			"دومقرنتیانیان 1:1",
			"دومقرنتیونیان 1:1",
			"2 Corinthian 1:1",
			"2 Corintians 1:1",
			"2 Korinthian 1:1",
			"2 Qorinthian 1:1",
			"2 Qorinthyun 1:1",
			"2 Qorintiyan 1:1",
			"2 قرنتیانیان 1:1",
			"2 قرنتیونیان 1:1",
			"2Corinthians 1:1",
			"2Qorinthiyan 1:1",
			"Do Korintian 1:1",
			"Do Qorintian 1:1",
			"Do Qorintyun 1:1",
			"DoCorinthian 1:1",
			"DoCorintians 1:1",
			"DoKorinthian 1:1",
			"DoQorinthian 1:1",
			"DoQorinthyun 1:1",
			"DoQorintiyan 1:1",
			"DovomCorinth 1:1",
			"دو قرنتیانان 1:1",
			"دو قرنتیانها 1:1",
			"دو قرنتیونان 1:1",
			"دو قرنتیونها 1:1",
			"دوقرنتیانیان 1:1",
			"دوقرنتیونیان 1:1",
			"دوم قرنتیانن 1:1",
			"دوم قرنتیانه 1:1",
			"دوم قرنتیانی 1:1",
			"دوم قرنتیونن 1:1",
			"دوم قرنتیونه 1:1",
			"دوم قرنتیونی 1:1",
			"دومقرنتیانان 1:1",
			"دومقرنتیانها 1:1",
			"دومقرنتیونان 1:1",
			"دومقرنتیونها 1:1",
			"۲ قرنتیانیان 1:1",
			"۲ قرنتیونیان 1:1",
			"2 Korintian 1:1",
			"2 Qorintian 1:1",
			"2 Qorintyun 1:1",
			"2 قرنتیانان 1:1",
			"2 قرنتیانها 1:1",
			"2 قرنتیونان 1:1",
			"2 قرنتیونها 1:1",
			"2Corinthian 1:1",
			"2Corintians 1:1",
			"2Korinthian 1:1",
			"2Qorinthian 1:1",
			"2Qorinthyun 1:1",
			"2Qorintiyan 1:1",
			"2قرنتیانیان 1:1",
			"2قرنتیونیان 1:1",
			"DoKorintian 1:1",
			"DoQorintian 1:1",
			"DoQorintyun 1:1",
			"دو قرنتیانن 1:1",
			"دو قرنتیانه 1:1",
			"دو قرنتیانی 1:1",
			"دو قرنتیونن 1:1",
			"دو قرنتیونه 1:1",
			"دو قرنتیونی 1:1",
			"دوقرنتیانان 1:1",
			"دوقرنتیانها 1:1",
			"دوقرنتیونان 1:1",
			"دوقرنتیونها 1:1",
			"دوم قرنتيان 1:1",
			"دوم قرنتیان 1:1",
			"دوم قرنتیون 1:1",
			"دومقرنتیانن 1:1",
			"دومقرنتیانه 1:1",
			"دومقرنتیانی 1:1",
			"دومقرنتیونن 1:1",
			"دومقرنتیونه 1:1",
			"دومقرنتیونی 1:1",
			"۲ قرنتیانان 1:1",
			"۲ قرنتیانها 1:1",
			"۲ قرنتیونان 1:1",
			"۲ قرنتیونها 1:1",
			"۲قرنتیانیان 1:1",
			"۲قرنتیونیان 1:1",
			"2 قرنتیانن 1:1",
			"2 قرنتیانه 1:1",
			"2 قرنتیانی 1:1",
			"2 قرنتیونن 1:1",
			"2 قرنتیونه 1:1",
			"2 قرنتیونی 1:1",
			"2Korintian 1:1",
			"2Qorintian 1:1",
			"2Qorintyun 1:1",
			"2قرنتیانان 1:1",
			"2قرنتیانها 1:1",
			"2قرنتیونان 1:1",
			"2قرنتیونها 1:1",
			"Do Corinth 1:1",
			"دو قرنتيان 1:1",
			"دو قرنتیان 1:1",
			"دو قرنتیون 1:1",
			"دوقرنتیانن 1:1",
			"دوقرنتیانه 1:1",
			"دوقرنتیانی 1:1",
			"دوقرنتیونن 1:1",
			"دوقرنتیونه 1:1",
			"دوقرنتیونی 1:1",
			"دومقرنتيان 1:1",
			"دومقرنتیان 1:1",
			"دومقرنتیون 1:1",
			"۲ قرنتیانن 1:1",
			"۲ قرنتیانه 1:1",
			"۲ قرنتیانی 1:1",
			"۲ قرنتیونن 1:1",
			"۲ قرنتیونه 1:1",
			"۲ قرنتیونی 1:1",
			"۲قرنتیانان 1:1",
			"۲قرنتیانها 1:1",
			"۲قرنتیونان 1:1",
			"۲قرنتیونها 1:1",
			"2 Corinth 1:1",
			"2 قرنتيان 1:1",
			"2 قرنتیان 1:1",
			"2 قرنتیون 1:1",
			"2قرنتیانن 1:1",
			"2قرنتیانه 1:1",
			"2قرنتیانی 1:1",
			"2قرنتیونن 1:1",
			"2قرنتیونه 1:1",
			"2قرنتیونی 1:1",
			"DoCorinth 1:1",
			"دوقرنتيان 1:1",
			"دوقرنتیان 1:1",
			"دوقرنتیون 1:1",
			"۲ قرنتيان 1:1",
			"۲ قرنتیان 1:1",
			"۲ قرنتیون 1:1",
			"۲قرنتیانن 1:1",
			"۲قرنتیانه 1:1",
			"۲قرنتیانی 1:1",
			"۲قرنتیونن 1:1",
			"۲قرنتیونه 1:1",
			"۲قرنتیونی 1:1",
			"2Corinth 1:1",
			"2قرنتيان 1:1",
			"2قرنتیان 1:1",
			"2قرنتیون 1:1",
			"DovomCor 1:1",
			"۲قرنتيان 1:1",
			"۲قرنتیان 1:1",
			"۲قرنتیون 1:1",
			"2qrnt 1:1",
			"2قرنت 1:1",
			"۲qrnt 1:1",
			"۲قرنت 1:1",
			"2Cor 1:1",
			"2qrn 1:1",
			"2قرن 1:1",
			"دومق 1:1",
			"۲qrn 1:1",
			"۲قرن 1:1",
			"2qr 1:1",
			"2قر 1:1",
			"۲qr 1:1",
			"۲قر 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (fas)", () => {
		expect(p.parse("Avval Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Avval Qorinthiyan 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Avval Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Avval Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Avval Korinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Avval Qorinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Avval Qorinthyun 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Avval Qorintiyan 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalCorinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalQorinthiyan 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Avval Korintian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Avval Qorintian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Avval Qorintyun 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalCorinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalCorintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalKorinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalQorinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalQorinthyun 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalQorintiyan 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Yek Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Yek Qorinthiyan 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalKorintian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalQorintian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalQorintyun 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Yek Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Yek Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Yek Korinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Yek Qorinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Yek Qorinthyun 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Yek Qorintiyan 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("YekCorinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("YekQorinthiyan 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیانیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیونیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Qorinthiyan 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Avval Corinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Yek Korintian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Yek Qorintian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Yek Qorintyun 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("YekCorinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("YekCorintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("YekKorinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("YekQorinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("YekQorinthyun 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("YekQorintiyan 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیانان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیانها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیونان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیونها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیانیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیونیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیانیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیونیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Qorinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Qorinthyun 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Qorintiyan 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیانیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیونیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Qorinthiyan 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalCorinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("YekKorintian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("YekQorintian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("YekQorintyun 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیانن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیانه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیانی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیونن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیونه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیونی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیانان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیانها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیونان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیونها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیانان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیانها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیونان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیونها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیانیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیونیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیانیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیونیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korintian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Qorintian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Qorintyun 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیانان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیانها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیونان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیونها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Korinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Qorinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Qorinthyun 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Qorintiyan 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیانیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیونیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Yek Corinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتيان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اول قرنتیون 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیانن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیانه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیانی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیونن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیونه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیونی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیانن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیانه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیانی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیونن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیونه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیونی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیانان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیانها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیونان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیونها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیانان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیانها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیونان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیونها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیانیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیونیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیانن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیانه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیانی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیونن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیونه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیونی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Korintian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Qorintian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Qorintyun 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیانان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیانها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیونان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیونها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("YekCorinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتيان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولقرنتیون 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتيان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یک قرنتیون 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیانن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیانه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیانی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیونن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیونه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیونی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیانن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیانه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیانی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیونن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیونه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیونی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیانان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیانها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیونان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیونها 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتيان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 قرنتیون 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیانن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیانه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیانی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیونن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیونه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیونی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتيان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("یکقرنتیون 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتيان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱ قرنتیون 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیانن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیانه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیانی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیونن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیونه 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیونی 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Corinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتيان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنتیون 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("AvvalCor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتيان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیان 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنتیون 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1qrnt 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرنت 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱qrnt 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرنت 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Cor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1qrn 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قرن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("اولق 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱qrn 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قرن 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1qr 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1قر 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱qr 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("۱قر 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (fas)", () => {
		const samples = [
			"Avval Corinthians 1:1",
			"Avval Qorinthiyan 1:1",
			"Avval Corinthian 1:1",
			"Avval Corintians 1:1",
			"Avval Korinthian 1:1",
			"Avval Qorinthian 1:1",
			"Avval Qorinthyun 1:1",
			"Avval Qorintiyan 1:1",
			"AvvalCorinthians 1:1",
			"AvvalQorinthiyan 1:1",
			"Avval Korintian 1:1",
			"Avval Qorintian 1:1",
			"Avval Qorintyun 1:1",
			"AvvalCorinthian 1:1",
			"AvvalCorintians 1:1",
			"AvvalKorinthian 1:1",
			"AvvalQorinthian 1:1",
			"AvvalQorinthyun 1:1",
			"AvvalQorintiyan 1:1",
			"Yek Corinthians 1:1",
			"Yek Qorinthiyan 1:1",
			"AvvalKorintian 1:1",
			"AvvalQorintian 1:1",
			"AvvalQorintyun 1:1",
			"Yek Corinthian 1:1",
			"Yek Corintians 1:1",
			"Yek Korinthian 1:1",
			"Yek Qorinthian 1:1",
			"Yek Qorinthyun 1:1",
			"Yek Qorintiyan 1:1",
			"YekCorinthians 1:1",
			"YekQorinthiyan 1:1",
			"اول قرنتیانیان 1:1",
			"اول قرنتیونیان 1:1",
			"1 Corinthians 1:1",
			"1 Qorinthiyan 1:1",
			"Avval Corinth 1:1",
			"Yek Korintian 1:1",
			"Yek Qorintian 1:1",
			"Yek Qorintyun 1:1",
			"YekCorinthian 1:1",
			"YekCorintians 1:1",
			"YekKorinthian 1:1",
			"YekQorinthian 1:1",
			"YekQorinthyun 1:1",
			"YekQorintiyan 1:1",
			"اول قرنتیانان 1:1",
			"اول قرنتیانها 1:1",
			"اول قرنتیونان 1:1",
			"اول قرنتیونها 1:1",
			"اولقرنتیانیان 1:1",
			"اولقرنتیونیان 1:1",
			"یک قرنتیانیان 1:1",
			"یک قرنتیونیان 1:1",
			"1 Corinthian 1:1",
			"1 Corintians 1:1",
			"1 Korinthian 1:1",
			"1 Qorinthian 1:1",
			"1 Qorinthyun 1:1",
			"1 Qorintiyan 1:1",
			"1 قرنتیانیان 1:1",
			"1 قرنتیونیان 1:1",
			"1Corinthians 1:1",
			"1Qorinthiyan 1:1",
			"AvvalCorinth 1:1",
			"YekKorintian 1:1",
			"YekQorintian 1:1",
			"YekQorintyun 1:1",
			"اول قرنتیانن 1:1",
			"اول قرنتیانه 1:1",
			"اول قرنتیانی 1:1",
			"اول قرنتیونن 1:1",
			"اول قرنتیونه 1:1",
			"اول قرنتیونی 1:1",
			"اولقرنتیانان 1:1",
			"اولقرنتیانها 1:1",
			"اولقرنتیونان 1:1",
			"اولقرنتیونها 1:1",
			"یک قرنتیانان 1:1",
			"یک قرنتیانها 1:1",
			"یک قرنتیونان 1:1",
			"یک قرنتیونها 1:1",
			"یکقرنتیانیان 1:1",
			"یکقرنتیونیان 1:1",
			"۱ قرنتیانیان 1:1",
			"۱ قرنتیونیان 1:1",
			"1 Korintian 1:1",
			"1 Qorintian 1:1",
			"1 Qorintyun 1:1",
			"1 قرنتیانان 1:1",
			"1 قرنتیانها 1:1",
			"1 قرنتیونان 1:1",
			"1 قرنتیونها 1:1",
			"1Corinthian 1:1",
			"1Corintians 1:1",
			"1Korinthian 1:1",
			"1Qorinthian 1:1",
			"1Qorinthyun 1:1",
			"1Qorintiyan 1:1",
			"1قرنتیانیان 1:1",
			"1قرنتیونیان 1:1",
			"Yek Corinth 1:1",
			"اول قرنتيان 1:1",
			"اول قرنتیان 1:1",
			"اول قرنتیون 1:1",
			"اولقرنتیانن 1:1",
			"اولقرنتیانه 1:1",
			"اولقرنتیانی 1:1",
			"اولقرنتیونن 1:1",
			"اولقرنتیونه 1:1",
			"اولقرنتیونی 1:1",
			"یک قرنتیانن 1:1",
			"یک قرنتیانه 1:1",
			"یک قرنتیانی 1:1",
			"یک قرنتیونن 1:1",
			"یک قرنتیونه 1:1",
			"یک قرنتیونی 1:1",
			"یکقرنتیانان 1:1",
			"یکقرنتیانها 1:1",
			"یکقرنتیونان 1:1",
			"یکقرنتیونها 1:1",
			"۱ قرنتیانان 1:1",
			"۱ قرنتیانها 1:1",
			"۱ قرنتیونان 1:1",
			"۱ قرنتیونها 1:1",
			"۱قرنتیانیان 1:1",
			"۱قرنتیونیان 1:1",
			"1 قرنتیانن 1:1",
			"1 قرنتیانه 1:1",
			"1 قرنتیانی 1:1",
			"1 قرنتیونن 1:1",
			"1 قرنتیونه 1:1",
			"1 قرنتیونی 1:1",
			"1Korintian 1:1",
			"1Qorintian 1:1",
			"1Qorintyun 1:1",
			"1قرنتیانان 1:1",
			"1قرنتیانها 1:1",
			"1قرنتیونان 1:1",
			"1قرنتیونها 1:1",
			"YekCorinth 1:1",
			"اولقرنتيان 1:1",
			"اولقرنتیان 1:1",
			"اولقرنتیون 1:1",
			"یک قرنتيان 1:1",
			"یک قرنتیان 1:1",
			"یک قرنتیون 1:1",
			"یکقرنتیانن 1:1",
			"یکقرنتیانه 1:1",
			"یکقرنتیانی 1:1",
			"یکقرنتیونن 1:1",
			"یکقرنتیونه 1:1",
			"یکقرنتیونی 1:1",
			"۱ قرنتیانن 1:1",
			"۱ قرنتیانه 1:1",
			"۱ قرنتیانی 1:1",
			"۱ قرنتیونن 1:1",
			"۱ قرنتیونه 1:1",
			"۱ قرنتیونی 1:1",
			"۱قرنتیانان 1:1",
			"۱قرنتیانها 1:1",
			"۱قرنتیونان 1:1",
			"۱قرنتیونها 1:1",
			"1 Corinth 1:1",
			"1 قرنتيان 1:1",
			"1 قرنتیان 1:1",
			"1 قرنتیون 1:1",
			"1قرنتیانن 1:1",
			"1قرنتیانه 1:1",
			"1قرنتیانی 1:1",
			"1قرنتیونن 1:1",
			"1قرنتیونه 1:1",
			"1قرنتیونی 1:1",
			"یکقرنتيان 1:1",
			"یکقرنتیان 1:1",
			"یکقرنتیون 1:1",
			"۱ قرنتيان 1:1",
			"۱ قرنتیان 1:1",
			"۱ قرنتیون 1:1",
			"۱قرنتیانن 1:1",
			"۱قرنتیانه 1:1",
			"۱قرنتیانی 1:1",
			"۱قرنتیونن 1:1",
			"۱قرنتیونه 1:1",
			"۱قرنتیونی 1:1",
			"1Corinth 1:1",
			"1قرنتيان 1:1",
			"1قرنتیان 1:1",
			"1قرنتیون 1:1",
			"AvvalCor 1:1",
			"۱قرنتيان 1:1",
			"۱قرنتیان 1:1",
			"۱قرنتیون 1:1",
			"1qrnt 1:1",
			"1قرنت 1:1",
			"۱qrnt 1:1",
			"۱قرنت 1:1",
			"1Cor 1:1",
			"1qrn 1:1",
			"1قرن 1:1",
			"اولق 1:1",
			"۱qrn 1:1",
			"۱قرن 1:1",
			"1qr 1:1",
			"1قر 1:1",
			"۱qr 1:1",
			"۱قر 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (fas)", () => {
		expect(p.parse("کتاب پیام‌های غلاطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("کتاب پیام‌های غلطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان‌نامه‌هاتان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان‌نامه‌گی‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان‌نامه‌ی‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيانی‌نامه‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان‌نامه‌شان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان‌نامه‌هات 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان‌نامه‌گان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غَلطيون‌نامه‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيانی‌نامه‌ی 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان‌نامه‌ای 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان‌نامه‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غَلطيه‌نامه‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiyanians 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiyunians 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("رساله غلاطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("سخنان غلاطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان‌نامه‌ی 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatianians 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("حکایت غلطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("رساله غلطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("سخنان غلطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيانی‌نامه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غَلطيون‌نامه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("نامه غلاطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("پیام غلاطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("کتاب غلاطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatianian 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطيانی-ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطيانی‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان‌نامه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غَلطيه‌نامه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("نامه غلطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("پیام غلطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("کتاب غلطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatianun 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiyans 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ghalatians 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ghalatiyan 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ghalatiyun 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطيان-ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطيان‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطیانیان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطیونیان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيانی-ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيانی‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غَلطيون-ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غَلطيون‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatians 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiyan 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiyun 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ghalatian 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ghalatiun 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ghalatyan 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ghalatyon 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ghalātīān 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("ghalātiān 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطيه-ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطيه‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطیانان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطیونان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاط‌نامه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان-ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيون-ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيون‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیان-ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیانیان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیان‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیونیان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غَلطيه-ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غَلطيه‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatian 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiun 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatyan 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatyon 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطيانی 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطیانن 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطیانه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطیونن 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطیونه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيه-ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيه‌ها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیانان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیونان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلط‌نامه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غَلطيه‌ی 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("ghalāti 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("ghalātī 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطیان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطیها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطیون 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيانی 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیانن 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیانه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیونن 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیونه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غل‌نامه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غَلطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غَلطيون 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("ghalāt 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطيه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطیه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيون 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیان 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیها 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیون 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غَلطيه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galat 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("ghalā 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاطی 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطيه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلطیه 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلاط 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلا 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلط 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غلظ 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("غل 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (fas)", () => {
		const samples = [
			"کتاب پیام‌های غلاطيان 1:1",
			"کتاب پیام‌های غلطيان 1:1",
			"غلطيان‌نامه‌هاتان 1:1",
			"غلطيان‌نامه‌گی‌ها 1:1",
			"غلطيان‌نامه‌ی‌ها 1:1",
			"غلطيانی‌نامه‌ها 1:1",
			"غلطيان‌نامه‌شان 1:1",
			"غلطيان‌نامه‌هات 1:1",
			"غلطيان‌نامه‌گان 1:1",
			"غَلطيون‌نامه‌ها 1:1",
			"غلطيانی‌نامه‌ی 1:1",
			"غلطيان‌نامه‌ای 1:1",
			"غلطيان‌نامه‌ها 1:1",
			"غَلطيه‌نامه‌ها 1:1",
			"Galatiyanians 1:1",
			"Galatiyunians 1:1",
			"رساله غلاطيان 1:1",
			"سخنان غلاطيان 1:1",
			"غلطيان‌نامه‌ی 1:1",
			"Galatianians 1:1",
			"حکایت غلطيان 1:1",
			"رساله غلطيان 1:1",
			"سخنان غلطيان 1:1",
			"غلطيانی‌نامه 1:1",
			"غَلطيون‌نامه 1:1",
			"نامه غلاطيان 1:1",
			"پیام غلاطيان 1:1",
			"کتاب غلاطيان 1:1",
			"Galatianian 1:1",
			"غلاطيانی-ها 1:1",
			"غلاطيانی‌ها 1:1",
			"غلطيان‌نامه 1:1",
			"غَلطيه‌نامه 1:1",
			"نامه غلطيان 1:1",
			"پیام غلطيان 1:1",
			"کتاب غلطيان 1:1",
			"Galatianun 1:1",
			"Galatiyans 1:1",
			"Ghalatians 1:1",
			"Ghalatiyan 1:1",
			"Ghalatiyun 1:1",
			"غلاطيان-ها 1:1",
			"غلاطيان‌ها 1:1",
			"غلاطیانیان 1:1",
			"غلاطیونیان 1:1",
			"غلطيانی-ها 1:1",
			"غلطيانی‌ها 1:1",
			"غَلطيون-ها 1:1",
			"غَلطيون‌ها 1:1",
			"Galatians 1:1",
			"Galatiyan 1:1",
			"Galatiyun 1:1",
			"Ghalatian 1:1",
			"Ghalatiun 1:1",
			"Ghalatyan 1:1",
			"Ghalatyon 1:1",
			"Ghalātīān 1:1",
			"ghalātiān 1:1",
			"غلاطيه-ها 1:1",
			"غلاطيه‌ها 1:1",
			"غلاطیانان 1:1",
			"غلاطیونان 1:1",
			"غلاط‌نامه 1:1",
			"غلطيان-ها 1:1",
			"غلطيان‌ها 1:1",
			"غلطيون-ها 1:1",
			"غلطيون‌ها 1:1",
			"غلطیان-ها 1:1",
			"غلطیانیان 1:1",
			"غلطیان‌ها 1:1",
			"غلطیونیان 1:1",
			"غَلطيه-ها 1:1",
			"غَلطيه‌ها 1:1",
			"Galatian 1:1",
			"Galatiun 1:1",
			"Galatyan 1:1",
			"Galatyon 1:1",
			"غلاطيانی 1:1",
			"غلاطیانن 1:1",
			"غلاطیانه 1:1",
			"غلاطیونن 1:1",
			"غلاطیونه 1:1",
			"غلطيه-ها 1:1",
			"غلطيه‌ها 1:1",
			"غلطیانان 1:1",
			"غلطیونان 1:1",
			"غلط‌نامه 1:1",
			"غَلطيه‌ی 1:1",
			"ghalāti 1:1",
			"ghalātī 1:1",
			"غلاطيان 1:1",
			"غلاطیان 1:1",
			"غلاطیها 1:1",
			"غلاطیون 1:1",
			"غلطيانی 1:1",
			"غلطیانن 1:1",
			"غلطیانه 1:1",
			"غلطیونن 1:1",
			"غلطیونه 1:1",
			"غل‌نامه 1:1",
			"غَلطيان 1:1",
			"غَلطيون 1:1",
			"ghalāt 1:1",
			"غلاطيه 1:1",
			"غلاطیه 1:1",
			"غلطيان 1:1",
			"غلطيون 1:1",
			"غلطیان 1:1",
			"غلطیها 1:1",
			"غلطیون 1:1",
			"غَلطيه 1:1",
			"Galat 1:1",
			"ghalā 1:1",
			"غلاطی 1:1",
			"غلطيه 1:1",
			"غلطیه 1:1",
			"غلاط 1:1",
			"Gal 1:1",
			"غلا 1:1",
			"غلط 1:1",
			"غلظ 1:1",
			"غل 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (fas)", () => {
		expect(p.parse("کتاب پیام‌های افِسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("کتاب پیام‌های افسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان‌نامه‌هاتان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان‌نامه‌گی‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسيان‌نامه‌ی‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان‌نامه‌ی‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسيان‌نامه‌شان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسيان‌نامه‌هات 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسيان‌نامه‌گان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان‌نامه‌شان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان‌نامه‌هات 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان‌نامه‌گان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسيان‌نامه‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان‌نامه‌ای 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان‌نامه‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيون‌نامه‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسيان‌نامه‌ای 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسيان‌نامه‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisisiyanians 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان‌نامه‌ی 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسيان‌نامه‌ی 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اَفِسسيان‌نامه 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("رساله افِسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("سخنان افِسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afissiyunians 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسي‌نامه‌ای 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسي‌نامه‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("حکایت افسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("رساله افسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("سخنان افسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("نامه افِسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("پیام افِسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("کتاب افِسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisiyunians 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان‌نامه 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيون‌نامه 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسي‌نامه‌ی 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسياني-ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسياني‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسيان‌نامه 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اَفِسسيان-ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اَفِسسيان‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("نامه افسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("پیام افسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("کتاب افسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afesiyanian 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسياني-ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسياني‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسيان-ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسيان‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afesisiyan 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afesisyani 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afessisian 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisisiyun 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisisyani 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان-ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيون-ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيون‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسي‌نامه 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسيان-ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسيان‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اَفِسسياني 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اَفِسسيوني 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اَفِسسیانه 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اَفِسسیونه 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اَفِسُسیان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اِفِسُسیان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afesisyan 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afesisyun 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afesiyoon 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afesiyyan 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afessiyan 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afessiyon 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afessiyun 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisisian 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisisyun 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisiyani 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisiyyun 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afissiyan 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afissiyun 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephesians 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسياني 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسیانن 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسیانه 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسیونن 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسیونه 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اَفِسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اَفِسسيون 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اَفِسسیان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afesiyan 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afesiyun 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisiyan 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisiyun 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afissian 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisyani 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisyoon 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afsiyoon 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afssiyan 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephesian 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("afssiyān 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسياني 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيوني 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسي‌ها 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افس‌نامه 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسیان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسسیون 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسياني 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسيوني 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسیانن 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسیانه 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسیونن 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسیونه 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afesian 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afesiān 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afesyan 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afisian 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afsiyan 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("afsiyān 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسيون 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسیان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسیون 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسيان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسیان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افِسیون 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اَفِسسي 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسیان 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسیون 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسسي 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افس‌ن 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Afso 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("afso 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسـ 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسو 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افسی 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eph 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("afs 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("افس 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("اف 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (fas)", () => {
		const samples = [
			"کتاب پیام‌های افِسسيان 1:1",
			"کتاب پیام‌های افسسيان 1:1",
			"افسسيان‌نامه‌هاتان 1:1",
			"افسسيان‌نامه‌گی‌ها 1:1",
			"افِسسيان‌نامه‌ی‌ها 1:1",
			"افسسيان‌نامه‌ی‌ها 1:1",
			"افِسسيان‌نامه‌شان 1:1",
			"افِسسيان‌نامه‌هات 1:1",
			"افِسسيان‌نامه‌گان 1:1",
			"افسسيان‌نامه‌شان 1:1",
			"افسسيان‌نامه‌هات 1:1",
			"افسسيان‌نامه‌گان 1:1",
			"افِسسيان‌نامه‌ها 1:1",
			"افسسيان‌نامه‌ای 1:1",
			"افسسيان‌نامه‌ها 1:1",
			"افسسيون‌نامه‌ها 1:1",
			"افِسيان‌نامه‌ای 1:1",
			"افِسيان‌نامه‌ها 1:1",
			"Afisisiyanians 1:1",
			"افسسيان‌نامه‌ی 1:1",
			"افِسيان‌نامه‌ی 1:1",
			"اَفِسسيان‌نامه 1:1",
			"رساله افِسسيان 1:1",
			"سخنان افِسسيان 1:1",
			"Afissiyunians 1:1",
			"افسسي‌نامه‌ای 1:1",
			"افسسي‌نامه‌ها 1:1",
			"حکایت افسسيان 1:1",
			"رساله افسسيان 1:1",
			"سخنان افسسيان 1:1",
			"نامه افِسسيان 1:1",
			"پیام افِسسيان 1:1",
			"کتاب افِسسيان 1:1",
			"Afisiyunians 1:1",
			"افسسيان‌نامه 1:1",
			"افسسيون‌نامه 1:1",
			"افسسي‌نامه‌ی 1:1",
			"افِسسياني-ها 1:1",
			"افِسسياني‌ها 1:1",
			"افِسيان‌نامه 1:1",
			"اَفِسسيان-ها 1:1",
			"اَفِسسيان‌ها 1:1",
			"نامه افسسيان 1:1",
			"پیام افسسيان 1:1",
			"کتاب افسسيان 1:1",
			"Afesiyanian 1:1",
			"افسسياني-ها 1:1",
			"افسسياني‌ها 1:1",
			"افِسسيان-ها 1:1",
			"افِسسيان‌ها 1:1",
			"Afesisiyan 1:1",
			"Afesisyani 1:1",
			"Afessisian 1:1",
			"Afisisiyun 1:1",
			"Afisisyani 1:1",
			"افسسيان-ها 1:1",
			"افسسيان‌ها 1:1",
			"افسسيون-ها 1:1",
			"افسسيون‌ها 1:1",
			"افسسي‌نامه 1:1",
			"افِسيان-ها 1:1",
			"افِسيان‌ها 1:1",
			"اَفِسسياني 1:1",
			"اَفِسسيوني 1:1",
			"اَفِسسیانه 1:1",
			"اَفِسسیونه 1:1",
			"اَفِسُسیان 1:1",
			"اِفِسُسیان 1:1",
			"Afesisyan 1:1",
			"Afesisyun 1:1",
			"Afesiyoon 1:1",
			"Afesiyyan 1:1",
			"Afessiyan 1:1",
			"Afessiyon 1:1",
			"Afessiyun 1:1",
			"Afisisian 1:1",
			"Afisisyun 1:1",
			"Afisiyani 1:1",
			"Afisiyyun 1:1",
			"Afissiyan 1:1",
			"Afissiyun 1:1",
			"Ephesians 1:1",
			"افِسسياني 1:1",
			"افِسسیانن 1:1",
			"افِسسیانه 1:1",
			"افِسسیونن 1:1",
			"افِسسیونه 1:1",
			"اَفِسسيان 1:1",
			"اَفِسسيون 1:1",
			"اَفِسسیان 1:1",
			"Afesiyan 1:1",
			"Afesiyun 1:1",
			"Afisiyan 1:1",
			"Afisiyun 1:1",
			"Afissian 1:1",
			"Afisyani 1:1",
			"Afisyoon 1:1",
			"Afsiyoon 1:1",
			"Afssiyan 1:1",
			"Ephesian 1:1",
			"afssiyān 1:1",
			"افسسياني 1:1",
			"افسسيوني 1:1",
			"افسسي‌ها 1:1",
			"افس‌نامه 1:1",
			"افِسسيان 1:1",
			"افِسسیان 1:1",
			"افِسسیون 1:1",
			"افِسياني 1:1",
			"افِسيوني 1:1",
			"افِسیانن 1:1",
			"افِسیانه 1:1",
			"افِسیونن 1:1",
			"افِسیونه 1:1",
			"Afesian 1:1",
			"Afesiān 1:1",
			"Afesyan 1:1",
			"Afisian 1:1",
			"Afsiyan 1:1",
			"afsiyān 1:1",
			"افسسيان 1:1",
			"افسسيون 1:1",
			"افسسیان 1:1",
			"افسسیون 1:1",
			"افِسيان 1:1",
			"افِسیان 1:1",
			"افِسیون 1:1",
			"اَفِسسي 1:1",
			"افسیان 1:1",
			"افسیون 1:1",
			"افسسي 1:1",
			"افس‌ن 1:1",
			"Afso 1:1",
			"afso 1:1",
			"افسـ 1:1",
			"افسو 1:1",
			"افسی 1:1",
			"Eph 1:1",
			"afs 1:1",
			"افس 1:1",
			"اف 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (fas)", () => {
		expect(p.parse("کتاب پیام‌های فيليپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("کتاب پیام‌های فیلیپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان‌نامه‌هاتان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان‌نامه‌گی‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيان‌نامه‌گی‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان‌نامه‌ی‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيان‌نامه‌ی‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان‌نامه‌شان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان‌نامه‌هات 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان‌نامه‌گان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيان‌نامه‌شان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيان‌نامه‌هات 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيان‌نامه‌گان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان‌نامه‌ای 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان‌نامه‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيون‌نامه‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيان‌نامه‌ای 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيان‌نامه‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان‌نامه‌ی 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيه‌نامه‌ای 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيه‌نامه‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيان‌نامه‌ی 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("حکایت فيليپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("رساله فيليپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("رساله فیلیپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("سخنان فيليپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("سخنان فیلیپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيه‌نامه‌ی 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipiyanians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان‌نامه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيان‌نامه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيون‌نامه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيان‌نامه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("نامه فيليپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("نامه فیلیپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("پیام فيليپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("پیام فیلیپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("کتاب فيليپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("کتاب فیلیپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipyunians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپياني-ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپياني‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپياني-ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپياني‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيه‌نامه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپياني-ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپياني‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان-ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيون-ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيون‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيان-ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيان‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيون-ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيون‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيان-ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيان‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيون-ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيون‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپیانیان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپیونیان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippean 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيه-ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيه‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيه-ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيه‌ها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپیانان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپیونان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipiyan 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipiyon 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipiyun 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filippian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipyans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fīlīppiān 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fīlīppīān 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fīlīpīyon 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipiun 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("fīlīppiān 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپياني 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپياني 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيوني 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلپ‌نامه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيانی 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپیانن 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپیانه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپیونن 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپیونه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipyon 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipyun 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fīlīpian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fīlīpīān 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipes 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيليپيون 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيون 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيون 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپیان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپیها 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپیون 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیل‌نامه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("fīlīppī 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فلیپیان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فل‌نامه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فيلیپيه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلپیان 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپيه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلیپیه 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("fīlīp 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلپی 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phil 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فلیپ 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فل‌ن 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلپ 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیلی 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فیل 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فل 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("فی 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (fas)", () => {
		const samples = [
			"کتاب پیام‌های فيليپيان 1:1",
			"کتاب پیام‌های فیلیپيان 1:1",
			"فيليپيان‌نامه‌هاتان 1:1",
			"فيليپيان‌نامه‌گی‌ها 1:1",
			"فیلیپيان‌نامه‌گی‌ها 1:1",
			"فيليپيان‌نامه‌ی‌ها 1:1",
			"فیلیپيان‌نامه‌ی‌ها 1:1",
			"فيليپيان‌نامه‌شان 1:1",
			"فيليپيان‌نامه‌هات 1:1",
			"فيليپيان‌نامه‌گان 1:1",
			"فیلیپيان‌نامه‌شان 1:1",
			"فیلیپيان‌نامه‌هات 1:1",
			"فیلیپيان‌نامه‌گان 1:1",
			"فيليپيان‌نامه‌ای 1:1",
			"فيليپيان‌نامه‌ها 1:1",
			"فيلیپيون‌نامه‌ها 1:1",
			"فیلیپيان‌نامه‌ای 1:1",
			"فیلیپيان‌نامه‌ها 1:1",
			"فيليپيان‌نامه‌ی 1:1",
			"فيلیپيه‌نامه‌ای 1:1",
			"فيلیپيه‌نامه‌ها 1:1",
			"فیلیپيان‌نامه‌ی 1:1",
			"حکایت فيليپيان 1:1",
			"رساله فيليپيان 1:1",
			"رساله فیلیپيان 1:1",
			"سخنان فيليپيان 1:1",
			"سخنان فیلیپيان 1:1",
			"فيلیپيه‌نامه‌ی 1:1",
			"Filipiyanians 1:1",
			"فيليپيان‌نامه 1:1",
			"فيلیپيان‌نامه 1:1",
			"فيلیپيون‌نامه 1:1",
			"فیلیپيان‌نامه 1:1",
			"نامه فيليپيان 1:1",
			"نامه فیلیپيان 1:1",
			"پیام فيليپيان 1:1",
			"پیام فیلیپيان 1:1",
			"کتاب فيليپيان 1:1",
			"کتاب فیلیپيان 1:1",
			"Filipyunians 1:1",
			"فيليپياني-ها 1:1",
			"فيليپياني‌ها 1:1",
			"فيلیپياني-ها 1:1",
			"فيلیپياني‌ها 1:1",
			"فيلیپيه‌نامه 1:1",
			"فیلیپياني-ها 1:1",
			"فیلیپياني‌ها 1:1",
			"Philippians 1:1",
			"فيليپيان-ها 1:1",
			"فيليپيان‌ها 1:1",
			"فيليپيون-ها 1:1",
			"فيليپيون‌ها 1:1",
			"فيلیپيان-ها 1:1",
			"فيلیپيان‌ها 1:1",
			"فيلیپيون-ها 1:1",
			"فيلیپيون‌ها 1:1",
			"فیلیپيان-ها 1:1",
			"فیلیپيان‌ها 1:1",
			"فیلیپيون-ها 1:1",
			"فیلیپيون‌ها 1:1",
			"فیلیپیانیان 1:1",
			"فیلیپیونیان 1:1",
			"Philipians 1:1",
			"Philippean 1:1",
			"فيلیپيه-ها 1:1",
			"فيلیپيه‌ها 1:1",
			"فیلیپيه-ها 1:1",
			"فیلیپيه‌ها 1:1",
			"فیلیپیانان 1:1",
			"فیلیپیونان 1:1",
			"Filipians 1:1",
			"Filipiyan 1:1",
			"Filipiyon 1:1",
			"Filipiyun 1:1",
			"Filippian 1:1",
			"Filipyans 1:1",
			"Fīlīppiān 1:1",
			"Fīlīppīān 1:1",
			"Fīlīpīyon 1:1",
			"Philipiun 1:1",
			"fīlīppiān 1:1",
			"فيليپياني 1:1",
			"فيلیپياني 1:1",
			"فيلیپيوني 1:1",
			"فیلپ‌نامه 1:1",
			"فیلیپيانی 1:1",
			"فیلیپیانن 1:1",
			"فیلیپیانه 1:1",
			"فیلیپیونن 1:1",
			"فیلیپیونه 1:1",
			"Filipian 1:1",
			"Filipyon 1:1",
			"Filipyun 1:1",
			"Fīlīpian 1:1",
			"Fīlīpīān 1:1",
			"Philipes 1:1",
			"فيليپيان 1:1",
			"فيليپيون 1:1",
			"فيلیپيان 1:1",
			"فيلیپيون 1:1",
			"فیلیپيان 1:1",
			"فیلیپيون 1:1",
			"فیلیپیان 1:1",
			"فیلیپیها 1:1",
			"فیلیپیون 1:1",
			"فیل‌نامه 1:1",
			"Philipi 1:1",
			"fīlīppī 1:1",
			"فلیپیان 1:1",
			"فل‌نامه 1:1",
			"فيلیپيه 1:1",
			"فیلپیان 1:1",
			"فیلیپيه 1:1",
			"فیلیپیه 1:1",
			"fīlīp 1:1",
			"فیلپی 1:1",
			"Phil 1:1",
			"فلیپ 1:1",
			"فل‌ن 1:1",
			"فیلپ 1:1",
			"فیلی 1:1",
			"فیل 1:1",
			"فل 1:1",
			"فی 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (fas)", () => {
		expect(p.parse("کتاب پیام‌های کولوسيان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کتاب پیام‌های کولُسیان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان‌نامه‌هاتان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان‌نامه‌گی‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیان‌نامه‌گی‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان‌نامه‌ی‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیان‌نامه‌ی‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان‌نامه‌شان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان‌نامه‌هات 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان‌نامه‌گان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیان‌نامه‌شان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیان‌نامه‌هات 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیان‌نامه‌گان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان‌نامه‌ای 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان‌نامه‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيون‌نامه‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیان‌نامه‌ای 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیان‌نامه‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُلوسيان‌نامه‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُلوسيون‌نامه‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلوسيان‌نامه‌ای 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلوسيان‌نامه‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولسيون‌نامه‌ای 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولسيون‌نامه‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان‌نامه‌ی 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیان‌نامه‌ی 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("حکایت کولوسيان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("رساله کولوسيان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("رساله کولُسیان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("سخنان کولوسيان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("سخنان کولُسیان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلوسيان‌نامه‌ی 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولسيون‌نامه‌ی 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolusiyanians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolusiyunians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("نامه کولوسيان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("نامه کولُسیان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("پیام کولوسيان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("پیام کولُسیان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کتاب کولوسيان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کتاب کولُسیان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان‌نامه 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيون‌نامه 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیان‌نامه 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُلوسيان‌نامه 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُلوسيون‌نامه 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolosiyanian 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolossianian 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلوسيان‌نامه 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولسيون‌نامه 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيانی-ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيانی‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیانی-ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیانی‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colossiyans 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolosiyanun 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolusiyanun 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلوسيانی-ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلوسيانی‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان-ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيون-ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيون‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیان-ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیانیان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیان‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیونیان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُلوسيون-ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُلوسيون‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colossians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colossiyun 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kalossiyan 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolosiyoon 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolusiyans 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolussiyan 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلوسيان-ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلوسيان‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولسيون-ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولسيون‌ها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیانان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیونان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colossian 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colusiyan 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colūsiyān 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolosiyan 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolosiyun 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolusians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolusiyan 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolusiyun 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolusyans 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kūlosiyan 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kūlusiyān 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيانی 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسسیان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیانن 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیانه 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیانی 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیونن 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیونه 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colusian 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolosian 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolossiy 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolusian 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kūlosian 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kūlūsiān 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلوسيانی 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولسيانی 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولسيونی 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولوسيون 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسيون 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیها 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیون 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُلوسيان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُلوسيون 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُل‌نامه 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolosia 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolosiy 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kulusiy 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("kūlsiān 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلوسيان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلُسیان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کل‌نامه 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولسيون 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولسیان 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولُسیه 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("kūlow 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("kūlsī 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولسی 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کلوس 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولس 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کولو 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Col 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("kūl 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کول 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کُل 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کل 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("کو 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (fas)", () => {
		const samples = [
			"کتاب پیام‌های کولوسيان 1:1",
			"کتاب پیام‌های کولُسیان 1:1",
			"کولوسيان‌نامه‌هاتان 1:1",
			"کولوسيان‌نامه‌گی‌ها 1:1",
			"کولُسیان‌نامه‌گی‌ها 1:1",
			"کولوسيان‌نامه‌ی‌ها 1:1",
			"کولُسیان‌نامه‌ی‌ها 1:1",
			"کولوسيان‌نامه‌شان 1:1",
			"کولوسيان‌نامه‌هات 1:1",
			"کولوسيان‌نامه‌گان 1:1",
			"کولُسیان‌نامه‌شان 1:1",
			"کولُسیان‌نامه‌هات 1:1",
			"کولُسیان‌نامه‌گان 1:1",
			"کولوسيان‌نامه‌ای 1:1",
			"کولوسيان‌نامه‌ها 1:1",
			"کولوسيون‌نامه‌ها 1:1",
			"کولُسیان‌نامه‌ای 1:1",
			"کولُسیان‌نامه‌ها 1:1",
			"کُلوسيان‌نامه‌ها 1:1",
			"کُلوسيون‌نامه‌ها 1:1",
			"کلوسيان‌نامه‌ای 1:1",
			"کلوسيان‌نامه‌ها 1:1",
			"کولسيون‌نامه‌ای 1:1",
			"کولسيون‌نامه‌ها 1:1",
			"کولوسيان‌نامه‌ی 1:1",
			"کولُسیان‌نامه‌ی 1:1",
			"حکایت کولوسيان 1:1",
			"رساله کولوسيان 1:1",
			"رساله کولُسیان 1:1",
			"سخنان کولوسيان 1:1",
			"سخنان کولُسیان 1:1",
			"کلوسيان‌نامه‌ی 1:1",
			"کولسيون‌نامه‌ی 1:1",
			"Kolusiyanians 1:1",
			"Kolusiyunians 1:1",
			"نامه کولوسيان 1:1",
			"نامه کولُسیان 1:1",
			"پیام کولوسيان 1:1",
			"پیام کولُسیان 1:1",
			"کتاب کولوسيان 1:1",
			"کتاب کولُسیان 1:1",
			"کولوسيان‌نامه 1:1",
			"کولوسيون‌نامه 1:1",
			"کولُسیان‌نامه 1:1",
			"کُلوسيان‌نامه 1:1",
			"کُلوسيون‌نامه 1:1",
			"Kolosiyanian 1:1",
			"Kolossianian 1:1",
			"کلوسيان‌نامه 1:1",
			"کولسيون‌نامه 1:1",
			"کولوسيانی-ها 1:1",
			"کولوسيانی‌ها 1:1",
			"کولُسیانی-ها 1:1",
			"کولُسیانی‌ها 1:1",
			"Colossiyans 1:1",
			"Kolosiyanun 1:1",
			"Kolusiyanun 1:1",
			"کلوسيانی-ها 1:1",
			"کلوسيانی‌ها 1:1",
			"کولوسيان-ها 1:1",
			"کولوسيان‌ها 1:1",
			"کولوسيون-ها 1:1",
			"کولوسيون‌ها 1:1",
			"کولُسیان-ها 1:1",
			"کولُسیانیان 1:1",
			"کولُسیان‌ها 1:1",
			"کولُسیونیان 1:1",
			"کُلوسيون-ها 1:1",
			"کُلوسيون‌ها 1:1",
			"Colossians 1:1",
			"Colossiyun 1:1",
			"Kalossiyan 1:1",
			"Kolosiyoon 1:1",
			"Kolusiyans 1:1",
			"Kolussiyan 1:1",
			"کلوسيان-ها 1:1",
			"کلوسيان‌ها 1:1",
			"کولسيون-ها 1:1",
			"کولسيون‌ها 1:1",
			"کولُسیانان 1:1",
			"کولُسیونان 1:1",
			"Colossian 1:1",
			"Colusiyan 1:1",
			"Colūsiyān 1:1",
			"Kolosiyan 1:1",
			"Kolosiyun 1:1",
			"Kolusians 1:1",
			"Kolusiyan 1:1",
			"Kolusiyun 1:1",
			"Kolusyans 1:1",
			"Kūlosiyan 1:1",
			"Kūlusiyān 1:1",
			"کولوسيانی 1:1",
			"کولُسسیان 1:1",
			"کولُسیانن 1:1",
			"کولُسیانه 1:1",
			"کولُسیانی 1:1",
			"کولُسیونن 1:1",
			"کولُسیونه 1:1",
			"Colusian 1:1",
			"Kolosian 1:1",
			"Kolossiy 1:1",
			"Kolusian 1:1",
			"Kūlosian 1:1",
			"Kūlūsiān 1:1",
			"کلوسيانی 1:1",
			"کولسيانی 1:1",
			"کولسيونی 1:1",
			"کولوسيان 1:1",
			"کولوسيون 1:1",
			"کولُسيون 1:1",
			"کولُسیان 1:1",
			"کولُسیها 1:1",
			"کولُسیون 1:1",
			"کُلوسيان 1:1",
			"کُلوسيون 1:1",
			"کُل‌نامه 1:1",
			"Kolosia 1:1",
			"Kolosiy 1:1",
			"Kulusiy 1:1",
			"kūlsiān 1:1",
			"کلوسيان 1:1",
			"کلُسیان 1:1",
			"کل‌نامه 1:1",
			"کولسيون 1:1",
			"کولسیان 1:1",
			"کولُسیه 1:1",
			"kūlow 1:1",
			"kūlsī 1:1",
			"کولسی 1:1",
			"کلوس 1:1",
			"کولس 1:1",
			"کولو 1:1",
			"Col 1:1",
			"kūl 1:1",
			"کول 1:1",
			"کُل 1:1",
			"کل 1:1",
			"کو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (fas)", () => {
		expect(p.parse("دومين نامه به تيموتيوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("کتاب مقدس تيموتيوس دوم 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("پولُس به تيموتيوس دوم 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("درس‌های تيموتيوس دوم 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيوس‌نامه‌ای 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيوس‌نامه‌ها 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيوس‌نامه‌ی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("رساله دوم تيموتيوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("فرمان دوم تيموتيوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("موعظه دوم تيموتيوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيوس رسول 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيوس مقدس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيوس‌نامه 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("نامه دوم تيموتيوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("پیام تيموتيوس دوم 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("کتاب دوم تيموتيوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("dovvom tīmutā'ūs 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("dovvom tīmutā’ūs 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيوسی-ها 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيوسی‌ها 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTimothaeus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTimothaios 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovvomTimotheos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيوس-ها 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيوس‌ها 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTimotaios 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTimoteous 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTimothaos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTimotheos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTimotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومين تيموتيوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوَم تيموتيوسی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوُم تيموتيوسی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوّم تيموتيوسی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTimotaos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTimoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTimoteus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTīmutāus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovvomTimothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيوسی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تیموتائوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تیموتاووس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتیموتائوسه 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتیموتائوسی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوَم تيموتيوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوُم تيموتيوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوّم تيموتيوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DoTimothaeus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTimoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTimothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوتیموتائوسه 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوتیموتائوسی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تیموتاؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتیموتئاؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتیموتئوسه 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتیموتاؤسی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتیموتائوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتیموتیئوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوَم تيموتيو 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 تیموتائوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Timothaeus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Timothaios 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیموتائوسه 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیموتائوسی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DoTimothaos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DoTimotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوتیموتئاؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوتیموتئوسه 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوتیموتاؤسی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوتیموتائوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوتیموتیئوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تيموتيو 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تیموتاؤ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتیموتئوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتیموتاؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتیموتائس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتیموتیؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتیموتیوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲ تیموتائوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتائوسه 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتائوسی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Timotaios 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Timoteous 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Timothaos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Timotheus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2ndTimothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیموتئاؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیموتئوسه 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیموتاؤسی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیموتائوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیموتیئوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DoTimoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DoTimoteus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوتیموتئوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوتیموتاؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوتیموتائس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوتیموتیؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوتیموتیوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتئاؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتئوسه 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتاؤسی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتائوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتیئوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Timotaos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Timoteus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیموتئوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیموتاؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیموتائس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیموتیؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیموتیوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DoTimothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تیموت 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲ تیموتاؤ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتئوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتاؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتائس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتیؤس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتیوس 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Timoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Timothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("DovomTīm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("dovvomtī 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تیمو 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموتاؤ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوم تیم 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲ تیموت 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲ تیمو 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیموت 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2tīmt 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیمت 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دومتی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲ تیم 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲tīmt 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیمت 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیمو 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2tīm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تیم 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("دوّم 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲tīm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تیم 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2tī 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2تی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲tī 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲تی 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("۲ت 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (fas)", () => {
		const samples = [
			"دومين نامه به تيموتيوس 1:1",
			"کتاب مقدس تيموتيوس دوم 1:1",
			"پولُس به تيموتيوس دوم 1:1",
			"درس‌های تيموتيوس دوم 1:1",
			"دوم تيموتيوس‌نامه‌ای 1:1",
			"دوم تيموتيوس‌نامه‌ها 1:1",
			"دوم تيموتيوس‌نامه‌ی 1:1",
			"رساله دوم تيموتيوس 1:1",
			"فرمان دوم تيموتيوس 1:1",
			"موعظه دوم تيموتيوس 1:1",
			"دوم تيموتيوس رسول 1:1",
			"دوم تيموتيوس مقدس 1:1",
			"دوم تيموتيوس‌نامه 1:1",
			"نامه دوم تيموتيوس 1:1",
			"پیام تيموتيوس دوم 1:1",
			"کتاب دوم تيموتيوس 1:1",
			"dovvom tīmutā'ūs 1:1",
			"dovvom tīmutā’ūs 1:1",
			"دوم تيموتيوسی-ها 1:1",
			"دوم تيموتيوسی‌ها 1:1",
			"DovomTimothaeus 1:1",
			"DovomTimothaios 1:1",
			"DovvomTimotheos 1:1",
			"دوم تيموتيوس-ها 1:1",
			"دوم تيموتيوس‌ها 1:1",
			"DovomTimotaios 1:1",
			"DovomTimoteous 1:1",
			"DovomTimothaos 1:1",
			"DovomTimotheos 1:1",
			"DovomTimotheus 1:1",
			"دومين تيموتيوس 1:1",
			"دوَم تيموتيوسی 1:1",
			"دوُم تيموتيوسی 1:1",
			"دوّم تيموتيوسی 1:1",
			"DovomTimotaos 1:1",
			"DovomTimoteos 1:1",
			"DovomTimoteus 1:1",
			"DovomTīmutāus 1:1",
			"DovvomTimothy 1:1",
			"دوم تيموتيوسی 1:1",
			"دوم تیموتائوس 1:1",
			"دوم تیموتاووس 1:1",
			"دومتیموتائوسه 1:1",
			"دومتیموتائوسی 1:1",
			"دوَم تيموتيوس 1:1",
			"دوُم تيموتيوس 1:1",
			"دوّم تيموتيوس 1:1",
			"DoTimothaeus 1:1",
			"DovomTimoteo 1:1",
			"DovomTimothy 1:1",
			"دوتیموتائوسه 1:1",
			"دوتیموتائوسی 1:1",
			"دوم تيموتيوس 1:1",
			"دوم تیموتاؤس 1:1",
			"دومتیموتئاؤس 1:1",
			"دومتیموتئوسه 1:1",
			"دومتیموتاؤسی 1:1",
			"دومتیموتائوس 1:1",
			"دومتیموتیئوس 1:1",
			"دوَم تيموتيو 1:1",
			"2 تیموتائوس 1:1",
			"2Timothaeus 1:1",
			"2Timothaios 1:1",
			"2تیموتائوسه 1:1",
			"2تیموتائوسی 1:1",
			"DoTimothaos 1:1",
			"DoTimotheus 1:1",
			"دوتیموتئاؤس 1:1",
			"دوتیموتئوسه 1:1",
			"دوتیموتاؤسی 1:1",
			"دوتیموتائوس 1:1",
			"دوتیموتیئوس 1:1",
			"دوم تيموتيو 1:1",
			"دوم تیموتاؤ 1:1",
			"دومتیموتئوس 1:1",
			"دومتیموتاؤس 1:1",
			"دومتیموتائس 1:1",
			"دومتیموتیؤس 1:1",
			"دومتیموتیوس 1:1",
			"۲ تیموتائوس 1:1",
			"۲تیموتائوسه 1:1",
			"۲تیموتائوسی 1:1",
			"2Timotaios 1:1",
			"2Timoteous 1:1",
			"2Timothaos 1:1",
			"2Timotheus 1:1",
			"2ndTimothy 1:1",
			"2تیموتئاؤس 1:1",
			"2تیموتئوسه 1:1",
			"2تیموتاؤسی 1:1",
			"2تیموتائوس 1:1",
			"2تیموتیئوس 1:1",
			"DoTimoteos 1:1",
			"DoTimoteus 1:1",
			"دوتیموتئوس 1:1",
			"دوتیموتاؤس 1:1",
			"دوتیموتائس 1:1",
			"دوتیموتیؤس 1:1",
			"دوتیموتیوس 1:1",
			"۲تیموتئاؤس 1:1",
			"۲تیموتئوسه 1:1",
			"۲تیموتاؤسی 1:1",
			"۲تیموتائوس 1:1",
			"۲تیموتیئوس 1:1",
			"2Timotaos 1:1",
			"2Timoteos 1:1",
			"2Timoteus 1:1",
			"2تیموتئوس 1:1",
			"2تیموتاؤس 1:1",
			"2تیموتائس 1:1",
			"2تیموتیؤس 1:1",
			"2تیموتیوس 1:1",
			"DoTimothy 1:1",
			"دوم تیموت 1:1",
			"۲ تیموتاؤ 1:1",
			"۲تیموتئوس 1:1",
			"۲تیموتاؤس 1:1",
			"۲تیموتائس 1:1",
			"۲تیموتیؤس 1:1",
			"۲تیموتیوس 1:1",
			"2Timoteo 1:1",
			"2Timothy 1:1",
			"DovomTim 1:1",
			"DovomTīm 1:1",
			"dovvomtī 1:1",
			"دوم تیمو 1:1",
			"۲تیموتاؤ 1:1",
			"دوم تیم 1:1",
			"۲ تیموت 1:1",
			"۲ تیمو 1:1",
			"۲تیموت 1:1",
			"2tīmt 1:1",
			"2تیمت 1:1",
			"دومتی 1:1",
			"۲ تیم 1:1",
			"۲tīmt 1:1",
			"۲تیمت 1:1",
			"۲تیمو 1:1",
			"2Tim 1:1",
			"2tīm 1:1",
			"2تیم 1:1",
			"دوّم 1:1",
			"۲tīm 1:1",
			"۲تیم 1:1",
			"2tī 1:1",
			"2تی 1:1",
			"۲tī 1:1",
			"۲تی 1:1",
			"۲ت 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (fas)", () => {
		expect(p.parse("رساله اول پولُس به تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("نامه الهام‌شده به تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس‌نامه‌هاتان 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس‌نامه‌گی‌ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس‌نامه‌ی‌ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولين نامه به تيموتيوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولین نامه به تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("نامه پولُس به تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("کتاب مقدس تيموتيوس اول 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤسی‌نامه‌ای 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤسی‌نامه‌ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤسی‌های‌شان 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس‌نامه‌شان 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس‌نامه‌هات 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("پولُس به تيموتيوس اول 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("پولُس به تیموتاؤس اول 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيوس‌نامه‌ای 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيوس‌نامه‌ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤسی‌نامه‌ی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس‌نامه‌ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس‌های‌شان 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("درس‌های تيموتيوس اول 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("درس‌های تیموتاؤس اول 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یادداشت تیموتاؤس اول 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيوس‌نامه‌ی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤسی‌نامه 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("رساله اول تيموتيوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("رساله اول تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("فرمان اول تيموتيوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("فرمان اول تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("موعظه اول تيموتيوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("موعظه اول تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("کتاب مقدس تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("آیات تیموتاؤس اول 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيوس رسول 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيوس مقدس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيوس‌نامه 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس رسول 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس مقدس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوَل تیموتاؤسی‌ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوُل تیموتاؤسی‌ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("نامه اول تيموتيوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("نامه اول تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("پیام اول تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("پیام تيموتيوس اول 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("پیام تیموتاؤس اول 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("کتاب اول تيموتيوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("کتاب اول تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("کتاب تیموتاؤس اول 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيوسی-ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيوسی‌ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس نبی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤسی-ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤسی‌ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوَل تیموتاؤس-ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTimothaeus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTimothaios 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("avval tīmutā'ūs 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("avval tīmutā’ūs 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيوس-ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيوس‌ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس-ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤسیان 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس‌ها 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("پندهای تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTimotaios 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTimoteous 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTimothaos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTimotheos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTimotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalstTimothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولين تيموتيوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوَل تيموتيوسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوَل تیموتاؤسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوُل تيموتيوسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوّل تيموتيوسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTimotaos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTimoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTimoteus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTīmutāus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("YekTimothaeus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيوسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتائوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاووس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیمُوتاوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتیموتائوسه 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتیموتائوسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوَل تيموتيوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوَل تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوُل تيموتيوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوُل تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوّل تيموتيوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوّل تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTimoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTimothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("YekTimoteous 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("YekTimothaos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("YekTimotheos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("YekTimotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیمُتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتیموتئاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتیموتئوسه 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتیموتاؤسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتیموتائوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتیموتیئوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوَل تيموتيو 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یکتیموتائوسه 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یکتیموتائوسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 تیموتائوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Timothaeus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Timothaios 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیموتائوسه 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیموتائوسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("YekTimotaos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("YekTimoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("YekTimoteus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تيموتيو 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتاؤ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتیموتئوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتیموتائس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتیموتیؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتیموتیوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یکتیموتئاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یکتیموتئوسه 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یکتیموتاؤسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یکتیموتائوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یکتیموتیئوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱ تیموتائوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتائوسه 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتائوسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Timotaios 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Timoteous 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Timothaos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Timotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1stTimothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیموتئاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیموتئوسه 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیموتاؤسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیموتائوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیموتیئوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("YekTimothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموتا 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یکتیموتئوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یکتیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یکتیموتائس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یکتیموتیؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("یکتیموتیوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتئاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتئوسه 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتاؤسی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتائوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتیئوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Timotaos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Timoteus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیموتئوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیموتائس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیموتیؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیموتیوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Timoteous 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Timotheos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Timotheus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیموت 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتئوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتاؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتائس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتیؤس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتیوس 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Timoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Timothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("AvvalTīm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیمو 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموتاؤ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("avvaltī 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اول تیم 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("YekTim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیموت 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1tīmt 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیمت 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اولتی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱tīmt 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیمت 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیمو 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1tīm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تیم 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("اوّل 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱tīm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تیم 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1tī 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1تی 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱tī 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("۱تی 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (fas)", () => {
		const samples = [
			"رساله اول پولُس به تیموتاؤس 1:1",
			"نامه الهام‌شده به تیموتاؤس 1:1",
			"اول تیموتاؤس‌نامه‌هاتان 1:1",
			"اول تیموتاؤس‌نامه‌گی‌ها 1:1",
			"اول تیموتاؤس‌نامه‌ی‌ها 1:1",
			"اولين نامه به تيموتيوس 1:1",
			"اولین نامه به تیموتاؤس 1:1",
			"نامه پولُس به تیموتاؤس 1:1",
			"کتاب مقدس تيموتيوس اول 1:1",
			"اول تیموتاؤسی‌نامه‌ای 1:1",
			"اول تیموتاؤسی‌نامه‌ها 1:1",
			"اول تیموتاؤسی‌های‌شان 1:1",
			"اول تیموتاؤس‌نامه‌شان 1:1",
			"اول تیموتاؤس‌نامه‌هات 1:1",
			"پولُس به تيموتيوس اول 1:1",
			"پولُس به تیموتاؤس اول 1:1",
			"اول تيموتيوس‌نامه‌ای 1:1",
			"اول تيموتيوس‌نامه‌ها 1:1",
			"اول تیموتاؤسی‌نامه‌ی 1:1",
			"اول تیموتاؤس‌نامه‌ها 1:1",
			"اول تیموتاؤس‌های‌شان 1:1",
			"درس‌های تيموتيوس اول 1:1",
			"درس‌های تیموتاؤس اول 1:1",
			"یادداشت تیموتاؤس اول 1:1",
			"اول تيموتيوس‌نامه‌ی 1:1",
			"اول تیموتاؤسی‌نامه 1:1",
			"رساله اول تيموتيوس 1:1",
			"رساله اول تیموتاؤس 1:1",
			"فرمان اول تيموتيوس 1:1",
			"فرمان اول تیموتاؤس 1:1",
			"موعظه اول تيموتيوس 1:1",
			"موعظه اول تیموتاؤس 1:1",
			"کتاب مقدس تیموتاؤس 1:1",
			"آیات تیموتاؤس اول 1:1",
			"اول تيموتيوس رسول 1:1",
			"اول تيموتيوس مقدس 1:1",
			"اول تيموتيوس‌نامه 1:1",
			"اول تیموتاؤس رسول 1:1",
			"اول تیموتاؤس مقدس 1:1",
			"اوَل تیموتاؤسی‌ها 1:1",
			"اوُل تیموتاؤسی‌ها 1:1",
			"نامه اول تيموتيوس 1:1",
			"نامه اول تیموتاؤس 1:1",
			"پیام اول تیموتاؤس 1:1",
			"پیام تيموتيوس اول 1:1",
			"پیام تیموتاؤس اول 1:1",
			"کتاب اول تيموتيوس 1:1",
			"کتاب اول تیموتاؤس 1:1",
			"کتاب تیموتاؤس اول 1:1",
			"اول تيموتيوسی-ها 1:1",
			"اول تيموتيوسی‌ها 1:1",
			"اول تیموتاؤس نبی 1:1",
			"اول تیموتاؤسی-ها 1:1",
			"اول تیموتاؤسی‌ها 1:1",
			"اوَل تیموتاؤس-ها 1:1",
			"AvvalTimothaeus 1:1",
			"AvvalTimothaios 1:1",
			"avval tīmutā'ūs 1:1",
			"avval tīmutā’ūs 1:1",
			"اول تيموتيوس-ها 1:1",
			"اول تيموتيوس‌ها 1:1",
			"اول تیموتاؤس-ها 1:1",
			"اول تیموتاؤسیان 1:1",
			"اول تیموتاؤس‌ها 1:1",
			"پندهای تیموتاؤس 1:1",
			"AvvalTimotaios 1:1",
			"AvvalTimoteous 1:1",
			"AvvalTimothaos 1:1",
			"AvvalTimotheos 1:1",
			"AvvalTimotheus 1:1",
			"AvvalstTimothy 1:1",
			"اولين تيموتيوس 1:1",
			"اوَل تيموتيوسی 1:1",
			"اوَل تیموتاؤسی 1:1",
			"اوُل تيموتيوسی 1:1",
			"اوّل تيموتيوسی 1:1",
			"AvvalTimotaos 1:1",
			"AvvalTimoteos 1:1",
			"AvvalTimoteus 1:1",
			"AvvalTīmutāus 1:1",
			"YekTimothaeus 1:1",
			"اول تيموتيوسی 1:1",
			"اول تیموتاؤسی 1:1",
			"اول تیموتائوس 1:1",
			"اول تیموتاووس 1:1",
			"اول تیمُوتاوس 1:1",
			"اولتیموتائوسه 1:1",
			"اولتیموتائوسی 1:1",
			"اوَل تيموتيوس 1:1",
			"اوَل تیموتاؤس 1:1",
			"اوُل تيموتيوس 1:1",
			"اوُل تیموتاؤس 1:1",
			"اوّل تيموتيوس 1:1",
			"اوّل تیموتاؤس 1:1",
			"AvvalTimoteo 1:1",
			"AvvalTimothy 1:1",
			"YekTimoteous 1:1",
			"YekTimothaos 1:1",
			"YekTimotheos 1:1",
			"YekTimotheus 1:1",
			"اول تيموتيوس 1:1",
			"اول تیموتاؤس 1:1",
			"اول تیمُتاؤس 1:1",
			"اولتیموتئاؤس 1:1",
			"اولتیموتئوسه 1:1",
			"اولتیموتاؤسی 1:1",
			"اولتیموتائوس 1:1",
			"اولتیموتیئوس 1:1",
			"اوَل تيموتيو 1:1",
			"یکتیموتائوسه 1:1",
			"یکتیموتائوسی 1:1",
			"1 تیموتائوس 1:1",
			"1Timothaeus 1:1",
			"1Timothaios 1:1",
			"1تیموتائوسه 1:1",
			"1تیموتائوسی 1:1",
			"YekTimotaos 1:1",
			"YekTimoteos 1:1",
			"YekTimoteus 1:1",
			"اول تيموتيو 1:1",
			"اول تیموتاؤ 1:1",
			"اولتیموتئوس 1:1",
			"اولتیموتاؤس 1:1",
			"اولتیموتائس 1:1",
			"اولتیموتیؤس 1:1",
			"اولتیموتیوس 1:1",
			"یکتیموتئاؤس 1:1",
			"یکتیموتئوسه 1:1",
			"یکتیموتاؤسی 1:1",
			"یکتیموتائوس 1:1",
			"یکتیموتیئوس 1:1",
			"۱ تیموتائوس 1:1",
			"۱تیموتائوسه 1:1",
			"۱تیموتائوسی 1:1",
			"1Timotaios 1:1",
			"1Timoteous 1:1",
			"1Timothaos 1:1",
			"1Timotheus 1:1",
			"1stTimothy 1:1",
			"1تیموتئاؤس 1:1",
			"1تیموتئوسه 1:1",
			"1تیموتاؤسی 1:1",
			"1تیموتائوس 1:1",
			"1تیموتیئوس 1:1",
			"YekTimothy 1:1",
			"اول تیموتا 1:1",
			"یکتیموتئوس 1:1",
			"یکتیموتاؤس 1:1",
			"یکتیموتائس 1:1",
			"یکتیموتیؤس 1:1",
			"یکتیموتیوس 1:1",
			"۱تیموتئاؤس 1:1",
			"۱تیموتئوسه 1:1",
			"۱تیموتاؤسی 1:1",
			"۱تیموتائوس 1:1",
			"۱تیموتیئوس 1:1",
			"1Timotaos 1:1",
			"1Timoteos 1:1",
			"1Timoteus 1:1",
			"1تیموتئوس 1:1",
			"1تیموتاؤس 1:1",
			"1تیموتائس 1:1",
			"1تیموتیؤس 1:1",
			"1تیموتیوس 1:1",
			"Timoteous 1:1",
			"Timotheos 1:1",
			"Timotheus 1:1",
			"اول تیموت 1:1",
			"۱تیموتئوس 1:1",
			"۱تیموتاؤس 1:1",
			"۱تیموتائس 1:1",
			"۱تیموتیؤس 1:1",
			"۱تیموتیوس 1:1",
			"1Timoteo 1:1",
			"1Timothy 1:1",
			"AvvalTim 1:1",
			"AvvalTīm 1:1",
			"اول تیمو 1:1",
			"۱تیموتاؤ 1:1",
			"avvaltī 1:1",
			"اول تیم 1:1",
			"YekTim 1:1",
			"۱تیموت 1:1",
			"1tīmt 1:1",
			"1تیمت 1:1",
			"اولتی 1:1",
			"۱tīmt 1:1",
			"۱تیمت 1:1",
			"۱تیمو 1:1",
			"1Tim 1:1",
			"1tīm 1:1",
			"1تیم 1:1",
			"اوّل 1:1",
			"۱tīm 1:1",
			"۱تیم 1:1",
			"1tī 1:1",
			"1تی 1:1",
			"۱tī 1:1",
			"۱تی 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (fas)", () => {
		expect(p.parse("کتاب پیام‌های تايتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("کتاب پیام‌های تيتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس‌نامه‌هاتان 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس‌نامه‌گی‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس‌نامه‌ی‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوس‌نامه‌گی‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس‌نامه‌شان 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس‌نامه‌هات 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس‌نامه‌گان 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوس‌نامه‌ی‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس‌نامه‌ای 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس‌نامه‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوس‌نامه‌شان 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوس‌نامه‌هات 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوس‌نامه‌گان 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس‌نامه‌ی 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوس‌نامه‌ای 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوس‌نامه‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تای‌توس‌نامه 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوس‌نامه‌ی 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("حکایت تايتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("رساله تايتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("سخنان تايتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس‌نامه 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تایتوس‌نامه 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("رساله تيتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("سخنان تيتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("نامه تايتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("پیام تايتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("کتاب تايتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوسي-ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوسي‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تایتوسی-ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تایتوسی‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تای‌توس-ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تای‌توس‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوس‌نامه 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("نامه تيتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("پیام تيتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("کتاب تيتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Taytūsian 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tayṭusian 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس-ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تایتوس‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوسي-ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوسي‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titusian 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تای‌توسی 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوس-ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوس‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوث-ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوث‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوش-ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوش‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوص-ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوص‌ها 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Taitoos 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Taitous 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Taytoos 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Taytous 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوسي 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تایتوسی 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تای‌توس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Taitus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Taitūṣ 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Taytus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tayṭus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titoos 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tytous 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tāitus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تايتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تایتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوسي 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوثه 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوثی 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوسه 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوسی 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوشه 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوشی 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوصه 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوصی 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titūs 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tytus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tītūs 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tīṭus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوش 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيتوص 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوث 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوش 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتوص 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیطوس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیطُس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیتو 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیطس 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تاي 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تيت 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تیت 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تي 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("تی 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (fas)", () => {
		const samples = [
			"کتاب پیام‌های تايتوس 1:1",
			"کتاب پیام‌های تيتوس 1:1",
			"تايتوس‌نامه‌هاتان 1:1",
			"تايتوس‌نامه‌گی‌ها 1:1",
			"تايتوس‌نامه‌ی‌ها 1:1",
			"تيتوس‌نامه‌گی‌ها 1:1",
			"تايتوس‌نامه‌شان 1:1",
			"تايتوس‌نامه‌هات 1:1",
			"تايتوس‌نامه‌گان 1:1",
			"تيتوس‌نامه‌ی‌ها 1:1",
			"تايتوس‌نامه‌ای 1:1",
			"تايتوس‌نامه‌ها 1:1",
			"تيتوس‌نامه‌شان 1:1",
			"تيتوس‌نامه‌هات 1:1",
			"تيتوس‌نامه‌گان 1:1",
			"تايتوس‌نامه‌ی 1:1",
			"تيتوس‌نامه‌ای 1:1",
			"تيتوس‌نامه‌ها 1:1",
			"تای‌توس‌نامه 1:1",
			"تيتوس‌نامه‌ی 1:1",
			"حکایت تايتوس 1:1",
			"رساله تايتوس 1:1",
			"سخنان تايتوس 1:1",
			"تايتوس‌نامه 1:1",
			"تایتوس‌نامه 1:1",
			"رساله تيتوس 1:1",
			"سخنان تيتوس 1:1",
			"نامه تايتوس 1:1",
			"پیام تايتوس 1:1",
			"کتاب تايتوس 1:1",
			"تايتوسي-ها 1:1",
			"تايتوسي‌ها 1:1",
			"تایتوسی-ها 1:1",
			"تایتوسی‌ها 1:1",
			"تای‌توس-ها 1:1",
			"تای‌توس‌ها 1:1",
			"تيتوس‌نامه 1:1",
			"نامه تيتوس 1:1",
			"پیام تيتوس 1:1",
			"کتاب تيتوس 1:1",
			"Taytūsian 1:1",
			"Tayṭusian 1:1",
			"تايتوس-ها 1:1",
			"تايتوس‌ها 1:1",
			"تایتوس‌ها 1:1",
			"تيتوسي-ها 1:1",
			"تيتوسي‌ها 1:1",
			"Titusian 1:1",
			"تای‌توسی 1:1",
			"تيتوس-ها 1:1",
			"تيتوس‌ها 1:1",
			"تیتوث-ها 1:1",
			"تیتوث‌ها 1:1",
			"تیتوش-ها 1:1",
			"تیتوش‌ها 1:1",
			"تیتوص-ها 1:1",
			"تیتوص‌ها 1:1",
			"Taitoos 1:1",
			"Taitous 1:1",
			"Taytoos 1:1",
			"Taytous 1:1",
			"تايتوسي 1:1",
			"تایتوسی 1:1",
			"تای‌توس 1:1",
			"Taitus 1:1",
			"Taitūṣ 1:1",
			"Taytus 1:1",
			"Tayṭus 1:1",
			"Titoos 1:1",
			"Tytous 1:1",
			"Tāitus 1:1",
			"تايتوس 1:1",
			"تایتوس 1:1",
			"تيتوسي 1:1",
			"تیتوثه 1:1",
			"تیتوثی 1:1",
			"تیتوسه 1:1",
			"تیتوسی 1:1",
			"تیتوشه 1:1",
			"تیتوشی 1:1",
			"تیتوصه 1:1",
			"تیتوصی 1:1",
			"Titus 1:1",
			"Titūs 1:1",
			"Tytus 1:1",
			"Tītūs 1:1",
			"Tīṭus 1:1",
			"تيتوس 1:1",
			"تيتوش 1:1",
			"تيتوص 1:1",
			"تیتوث 1:1",
			"تیتوس 1:1",
			"تیتوش 1:1",
			"تیتوص 1:1",
			"تیطوس 1:1",
			"تیطُس 1:1",
			"تیتو 1:1",
			"تیطس 1:1",
			"تاي 1:1",
			"تيت 1:1",
			"تیت 1:1",
			"تي 1:1",
			"تی 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (fas)", () => {
		expect(p.parse("کتاب پیام‌های فيلمان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("کتاب پیام‌های فيلمون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمان‌نامه‌هاتان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمان‌نامه‌گی‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون‌نامه‌گی‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمان‌نامه‌ی‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون‌نامه‌ی‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمان‌نامه‌شان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمان‌نامه‌هات 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمان‌نامه‌گان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون‌نامه‌شان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون‌نامه‌هات 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون‌نامه‌گان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمان‌نامه‌اش 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمان‌نامه‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون‌نامه‌اش 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون‌نامه‌ای 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون‌نامه‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمان‌نامه‌ای 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمان‌نامه‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمون‌نامه‌ای 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمون‌نامه‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون‌نامه‌ی 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمان‌نامه‌ی 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمون‌نامه‌ی 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("حکایت فيلمان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("رساله فيلمان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("رساله فيلمون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("سخنان فيلمان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("سخنان فيلمون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمونی‌نامه 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون‌نامه 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمان‌نامه 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمون‌نامه 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("نامه فيلمان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("نامه فيلمون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("پیام فيلمان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("پیام فيلمون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("کتاب فيلمان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("کتاب فيلمون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمونی-ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمونی‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمونی-ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمونی‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimaani 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimoonn 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimount 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philemaan 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philemona 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philemoni 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philemonn 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philemoon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philemoun 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمان-ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمان‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون-ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمان-ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمان‌ها 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلیموناء 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلیمونیة 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلیمونیی 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimani 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimona 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimoni 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimonn 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimoon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimoun 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fīlimoun 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philemon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philimon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philmoun 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("fīlīmoni 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فلم‌نامه 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمونیی 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فِلیمُون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلموناء 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمونیة 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمونیی 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلیمونئ 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلیمونا 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلیمونت 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلیمونه 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلیمونى 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلیمونی 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimun 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimūn 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fīlimun 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fīlīmon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fīlīmun 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philmun 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phlmoun 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("fīlīmon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمونت 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمونه 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمونی 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمانت 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمانه 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمونئ 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمونا 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمونت 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمونه 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمونى 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمونی 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلیمون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فلیمون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فيلمون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمان 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلمون 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("fīlīm 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فلیمو 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phlm 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فلیم 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فیلم 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فلم 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("فلی 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (fas)", () => {
		const samples = [
			"کتاب پیام‌های فيلمان 1:1",
			"کتاب پیام‌های فيلمون 1:1",
			"فيلمان‌نامه‌هاتان 1:1",
			"فيلمان‌نامه‌گی‌ها 1:1",
			"فيلمون‌نامه‌گی‌ها 1:1",
			"فيلمان‌نامه‌ی‌ها 1:1",
			"فيلمون‌نامه‌ی‌ها 1:1",
			"فيلمان‌نامه‌شان 1:1",
			"فيلمان‌نامه‌هات 1:1",
			"فيلمان‌نامه‌گان 1:1",
			"فيلمون‌نامه‌شان 1:1",
			"فيلمون‌نامه‌هات 1:1",
			"فيلمون‌نامه‌گان 1:1",
			"فيلمان‌نامه‌اش 1:1",
			"فيلمان‌نامه‌ها 1:1",
			"فيلمون‌نامه‌اش 1:1",
			"فيلمون‌نامه‌ای 1:1",
			"فيلمون‌نامه‌ها 1:1",
			"فیلمان‌نامه‌ای 1:1",
			"فیلمان‌نامه‌ها 1:1",
			"فیلمون‌نامه‌ای 1:1",
			"فیلمون‌نامه‌ها 1:1",
			"فيلمون‌نامه‌ی 1:1",
			"فیلمان‌نامه‌ی 1:1",
			"فیلمون‌نامه‌ی 1:1",
			"حکایت فيلمان 1:1",
			"رساله فيلمان 1:1",
			"رساله فيلمون 1:1",
			"سخنان فيلمان 1:1",
			"سخنان فيلمون 1:1",
			"فيلمونی‌نامه 1:1",
			"فيلمون‌نامه 1:1",
			"فیلمان‌نامه 1:1",
			"فیلمون‌نامه 1:1",
			"نامه فيلمان 1:1",
			"نامه فيلمون 1:1",
			"پیام فيلمان 1:1",
			"پیام فيلمون 1:1",
			"کتاب فيلمان 1:1",
			"کتاب فيلمون 1:1",
			"فيلمونی-ها 1:1",
			"فيلمونی‌ها 1:1",
			"فیلمونی-ها 1:1",
			"فیلمونی‌ها 1:1",
			"Filimaani 1:1",
			"Filimoonn 1:1",
			"Filimount 1:1",
			"Philemaan 1:1",
			"Philemona 1:1",
			"Philemoni 1:1",
			"Philemonn 1:1",
			"Philemoon 1:1",
			"Philemoun 1:1",
			"فيلمان-ها 1:1",
			"فيلمان‌ها 1:1",
			"فيلمون-ها 1:1",
			"فيلمون‌ها 1:1",
			"فیلمان-ها 1:1",
			"فیلمان‌ها 1:1",
			"فیلیموناء 1:1",
			"فیلیمونیة 1:1",
			"فیلیمونیی 1:1",
			"Filimani 1:1",
			"Filimona 1:1",
			"Filimoni 1:1",
			"Filimonn 1:1",
			"Filimoon 1:1",
			"Filimoun 1:1",
			"Fīlimoun 1:1",
			"Philemon 1:1",
			"Philimon 1:1",
			"Philmoun 1:1",
			"fīlīmoni 1:1",
			"فلم‌نامه 1:1",
			"فيلمونیی 1:1",
			"فِلیمُون 1:1",
			"فیلموناء 1:1",
			"فیلمونیة 1:1",
			"فیلمونیی 1:1",
			"فیلیمونئ 1:1",
			"فیلیمونا 1:1",
			"فیلیمونت 1:1",
			"فیلیمونه 1:1",
			"فیلیمونى 1:1",
			"فیلیمونی 1:1",
			"Filimon 1:1",
			"Filimun 1:1",
			"Filimūn 1:1",
			"Fīlimun 1:1",
			"Fīlīmon 1:1",
			"Fīlīmun 1:1",
			"Philmun 1:1",
			"Phlmoun 1:1",
			"fīlīmon 1:1",
			"فيلمونت 1:1",
			"فيلمونه 1:1",
			"فيلمونی 1:1",
			"فیلمانت 1:1",
			"فیلمانه 1:1",
			"فیلمونئ 1:1",
			"فیلمونا 1:1",
			"فیلمونت 1:1",
			"فیلمونه 1:1",
			"فیلمونى 1:1",
			"فیلمونی 1:1",
			"فیلیمون 1:1",
			"فلیمون 1:1",
			"فيلمان 1:1",
			"فيلمون 1:1",
			"فیلمان 1:1",
			"فیلمون 1:1",
			"fīlīm 1:1",
			"فلیمو 1:1",
			"Phlm 1:1",
			"فلیم 1:1",
			"فیلم 1:1",
			"فلم 1:1",
			"فلی 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (fas)", () => {
		expect(p.parse("Abraaniyaan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraaniyaan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ibraaniyaan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraanians 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraaniyun 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraniyaan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraniyyan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebreeanian 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebraanian 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebraniyan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ibraanians 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ibraaniyan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیانات 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Abraanian 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Abraanion 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Abraanyan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraanian 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraanien 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraanion 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraanyan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraneean 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraniaan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraniean 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraniyan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraniyon 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraniyun 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebrianian 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebranian 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ibraanyan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیائن 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیانا 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیانت 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیاند 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیانز 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیانس 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیانـ 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیانه 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیانڈ 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیانی 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیونه 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebranian 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebranion 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraniun 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraniya 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ibranian 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ebrāniān 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانيان 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیآن 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیان 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیهن 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیون 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانیین 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebreean 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebraan 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ebrānī 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرانی 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebran 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبران 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ebri 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبرا 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبری 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heb 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ebr 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عبر 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("عب 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (fas)", () => {
		const samples = [
			"Abraaniyaan 1:1",
			"Ebraaniyaan 1:1",
			"Ibraaniyaan 1:1",
			"Ebraanians 1:1",
			"Ebraaniyun 1:1",
			"Ebraniyaan 1:1",
			"Ebraniyyan 1:1",
			"Ebreeanian 1:1",
			"Hebraanian 1:1",
			"Hebraniyan 1:1",
			"Ibraanians 1:1",
			"Ibraaniyan 1:1",
			"عبرانیانات 1:1",
			"Abraanian 1:1",
			"Abraanion 1:1",
			"Abraanyan 1:1",
			"Ebraanian 1:1",
			"Ebraanien 1:1",
			"Ebraanion 1:1",
			"Ebraanyan 1:1",
			"Ebraneean 1:1",
			"Ebraniaan 1:1",
			"Ebraniean 1:1",
			"Ebraniyan 1:1",
			"Ebraniyon 1:1",
			"Ebraniyun 1:1",
			"Ebrianian 1:1",
			"Hebranian 1:1",
			"Ibraanyan 1:1",
			"عبرانیائن 1:1",
			"عبرانیانا 1:1",
			"عبرانیانت 1:1",
			"عبرانیاند 1:1",
			"عبرانیانز 1:1",
			"عبرانیانس 1:1",
			"عبرانیانـ 1:1",
			"عبرانیانه 1:1",
			"عبرانیانڈ 1:1",
			"عبرانیانی 1:1",
			"عبرانیونه 1:1",
			"Ebranian 1:1",
			"Ebranion 1:1",
			"Ebraniun 1:1",
			"Ebraniya 1:1",
			"Ibranian 1:1",
			"ebrāniān 1:1",
			"عبرانيان 1:1",
			"عبرانیآن 1:1",
			"عبرانیان 1:1",
			"عبرانیهن 1:1",
			"عبرانیون 1:1",
			"عبرانیین 1:1",
			"Ebreean 1:1",
			"Ebraan 1:1",
			"ebrānī 1:1",
			"عبرانی 1:1",
			"Ebran 1:1",
			"عبران 1:1",
			"ebri 1:1",
			"عبرا 1:1",
			"عبری 1:1",
			"Heb 1:1",
			"ebr 1:1",
			"عبر 1:1",
			"عب 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (fas)", () => {
		expect(p.parse("Yaaqoobey 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaaqoobi 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaqoobee 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaqoobeh 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaqoobey 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaaqoob 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaaqubi 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaqoobi 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaqubee 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaqubeh 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ya'qūbi 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ya’qūbi 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوباء 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوبات 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوبته 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaaqub 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaqoob 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaqoub 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaqubi 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ya'qūb 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ya’qūb 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوبئ 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوبا 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوبت 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوبه 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوبى 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوبی 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوپه 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوپی 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaqub 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ya'qū 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ya’qū 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوب 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقوپ 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعقو 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jas 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یعق 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("یع 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (fas)", () => {
		const samples = [
			"Yaaqoobey 1:1",
			"Yaaqoobi 1:1",
			"Yaqoobee 1:1",
			"Yaqoobeh 1:1",
			"Yaqoobey 1:1",
			"Yaaqoob 1:1",
			"Yaaqubi 1:1",
			"Yaqoobi 1:1",
			"Yaqubee 1:1",
			"Yaqubeh 1:1",
			"ya'qūbi 1:1",
			"ya’qūbi 1:1",
			"یعقوباء 1:1",
			"یعقوبات 1:1",
			"یعقوبته 1:1",
			"Yaaqub 1:1",
			"Yaqoob 1:1",
			"Yaqoub 1:1",
			"Yaqubi 1:1",
			"ya'qūb 1:1",
			"ya’qūb 1:1",
			"یعقوبئ 1:1",
			"یعقوبا 1:1",
			"یعقوبت 1:1",
			"یعقوبه 1:1",
			"یعقوبى 1:1",
			"یعقوبی 1:1",
			"یعقوپه 1:1",
			"یعقوپی 1:1",
			"Yaqub 1:1",
			"ya'qū 1:1",
			"ya’qū 1:1",
			"یعقوب 1:1",
			"یعقوپ 1:1",
			"یعقو 1:1",
			"Jas 1:1",
			"یعق 1:1",
			"یع 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (fas)", () => {
		expect(p.parse("دوم پترس‌نامه‌هاتان 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس‌نامه‌گی‌ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس‌نامه‌ی‌ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس‌نامه‌ی‌ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومین نامه به پترس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس‌نامه‌شان 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس‌نامه‌هات 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس‌نامه‌گان 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس‌نامه‌شان 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس‌نامه‌هات 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس‌نامه‌گان 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("درس‌های پترس دوم 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("درس‌های پطرس دوم 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس‌نامه‌اش 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس‌نامه‌ای 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس‌نامه‌ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس‌نامه‌اش 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس‌نامه‌ای 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس‌نامه‌ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس‌نامه‌ی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس‌نامه‌ی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("پندهای پترس دوم 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom Patrissi 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom patrissi 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("رساله دوم پترس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("رساله دوم پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("فرمان دوم پترس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("موعظه پترس دوم 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom Pataris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom Patrasa 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom Patriss 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom pataris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom patrasa 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom patriss 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPatrissi 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovompatrissi 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("dovvom petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس رسول 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس مقدس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس‌نامه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس مقدس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس‌نامه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("نامه دوم پترس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("نامه دوم پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("پیام دوم پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("پیام پترس دوم 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("کتاب دوم پترس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("کتاب دوم پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom Patras 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom Patris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom Patrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom Peters 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom patras 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom patris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom patrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom peters 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPataris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPatrasa 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPatriss 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovompataris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovompatrasa 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovompatriss 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("SecondPetros 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترسی-ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترسی‌ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسی-ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسی‌ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Do patrissi 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovom peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPatras 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPatris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPatros 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPatrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPeters 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPetras 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPetros 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPetrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovompatras 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovompatris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovompatrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovompeters 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("SecondPeter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس-ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس‌ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس-ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسساه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس‌ها 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Patrissi 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Do pataris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Do patrasa 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Do patriss 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dopatrissi 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPeter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dovompeter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرسساه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پِطرُس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرسساه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومین پترس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pataris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Patrasa 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Patriss 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرسساه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Patrissi 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2ndPetros 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Do patras 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Do patris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Do patrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Do peters 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dopataris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dopatrasa 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dopatriss 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرسسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرسسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرسسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرسسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرسسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرصئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرصا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرصس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرصه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرصى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرصی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرسسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرسسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرسسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرسسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرسسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرسساه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرسساه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Patras 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Patris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Patrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Peters 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرسسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرسسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرسسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرسسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرسسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pataris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Patrasa 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Patriss 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2ndPeter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرسساه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Do peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DoPatras 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DoPatros 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DoPeters 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DoPetras 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DoPetros 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DoPetrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dopatras 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dopatris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dopatrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dopeters 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DovomPtr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("dovvompt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرسس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرصئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرصا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرصس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرصه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرصى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرصی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پترس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوم پطرص 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرسس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرصئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرصا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرصس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرصه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرصى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرصی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرسسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرسسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرسسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرسسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرسسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرسسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرسسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرسسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرسسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرسسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرسساه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرسس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرصئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرصا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرصس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرصه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرصى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرصی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Patras 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Patris 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Patrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Peters 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرسسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرسسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرسسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرسسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرسسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DoPeter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DoPtrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Dopeter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دو پطرص 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطرص 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرسس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرصئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرصا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرصس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرصه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرصى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرصی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرسس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرصئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرصا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرصس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرصه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرصى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرصی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرسسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرسسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرسسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرسسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرسسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 پطرص 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2ptrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرسس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرصئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرصا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرصس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرصه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرصى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرصی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپتر 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپطر 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دوپطرص 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ پطرص 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ptrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرسئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرسا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرسس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرسه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرسى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرسی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرصئ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرصا 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرصس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرصه 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرصى 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرصی 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطرص 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DoPet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("DoPtr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپت 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("دومپط 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرس 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطرص 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2ptr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پطر 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲ptr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پتر 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پطر 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پت 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2پط 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پت 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پط 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("۲پ 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (fas)", () => {
		const samples = [
			"دوم پترس‌نامه‌هاتان 1:1",
			"دوم پطرس‌نامه‌گی‌ها 1:1",
			"دوم پترس‌نامه‌ی‌ها 1:1",
			"دوم پطرس‌نامه‌ی‌ها 1:1",
			"دومین نامه به پترس 1:1",
			"دوم پترس‌نامه‌شان 1:1",
			"دوم پترس‌نامه‌هات 1:1",
			"دوم پترس‌نامه‌گان 1:1",
			"دوم پطرس‌نامه‌شان 1:1",
			"دوم پطرس‌نامه‌هات 1:1",
			"دوم پطرس‌نامه‌گان 1:1",
			"درس‌های پترس دوم 1:1",
			"درس‌های پطرس دوم 1:1",
			"دوم پترس‌نامه‌اش 1:1",
			"دوم پترس‌نامه‌ای 1:1",
			"دوم پترس‌نامه‌ها 1:1",
			"دوم پطرس‌نامه‌اش 1:1",
			"دوم پطرس‌نامه‌ای 1:1",
			"دوم پطرس‌نامه‌ها 1:1",
			"دوم پترس‌نامه‌ی 1:1",
			"دوم پطرس‌نامه‌ی 1:1",
			"پندهای پترس دوم 1:1",
			"Dovom Patrissi 1:1",
			"Dovom patrissi 1:1",
			"رساله دوم پترس 1:1",
			"رساله دوم پطرس 1:1",
			"فرمان دوم پترس 1:1",
			"موعظه پترس دوم 1:1",
			"Dovom Pataris 1:1",
			"Dovom Patrasa 1:1",
			"Dovom Patriss 1:1",
			"Dovom pataris 1:1",
			"Dovom patrasa 1:1",
			"Dovom patriss 1:1",
			"DovomPatrissi 1:1",
			"Dovompatrissi 1:1",
			"dovvom petrus 1:1",
			"دوم پترس رسول 1:1",
			"دوم پترس مقدس 1:1",
			"دوم پترس‌نامه 1:1",
			"دوم پطرس مقدس 1:1",
			"دوم پطرس‌نامه 1:1",
			"نامه دوم پترس 1:1",
			"نامه دوم پطرس 1:1",
			"پیام دوم پطرس 1:1",
			"پیام پترس دوم 1:1",
			"کتاب دوم پترس 1:1",
			"کتاب دوم پطرس 1:1",
			"Dovom Patras 1:1",
			"Dovom Patris 1:1",
			"Dovom Patrus 1:1",
			"Dovom Peters 1:1",
			"Dovom patras 1:1",
			"Dovom patris 1:1",
			"Dovom patrus 1:1",
			"Dovom peters 1:1",
			"DovomPataris 1:1",
			"DovomPatrasa 1:1",
			"DovomPatriss 1:1",
			"Dovompataris 1:1",
			"Dovompatrasa 1:1",
			"Dovompatriss 1:1",
			"SecondPetros 1:1",
			"دوم پترسی-ها 1:1",
			"دوم پترسی‌ها 1:1",
			"دوم پطرسی-ها 1:1",
			"دوم پطرسی‌ها 1:1",
			"Do patrissi 1:1",
			"Dovom Peter 1:1",
			"Dovom peter 1:1",
			"DovomPatras 1:1",
			"DovomPatris 1:1",
			"DovomPatros 1:1",
			"DovomPatrus 1:1",
			"DovomPeters 1:1",
			"DovomPetras 1:1",
			"DovomPetros 1:1",
			"DovomPetrus 1:1",
			"Dovompatras 1:1",
			"Dovompatris 1:1",
			"Dovompatrus 1:1",
			"Dovompeters 1:1",
			"SecondPeter 1:1",
			"دوم پترس-ها 1:1",
			"دوم پترس‌ها 1:1",
			"دوم پطرس-ها 1:1",
			"دوم پطرسساه 1:1",
			"دوم پطرس‌ها 1:1",
			"2 Patrissi 1:1",
			"Do pataris 1:1",
			"Do patrasa 1:1",
			"Do patriss 1:1",
			"Dopatrissi 1:1",
			"DovomPeter 1:1",
			"Dovompeter 1:1",
			"دو پطرسساه 1:1",
			"دوم پطرسسئ 1:1",
			"دوم پطرسسا 1:1",
			"دوم پطرسسه 1:1",
			"دوم پطرسسى 1:1",
			"دوم پطرسسی 1:1",
			"دوم پِطرُس 1:1",
			"دومپطرسساه 1:1",
			"دومین پترس 1:1",
			"2 Pataris 1:1",
			"2 Patrasa 1:1",
			"2 Patriss 1:1",
			"2 پطرسساه 1:1",
			"2Patrissi 1:1",
			"2ndPetros 1:1",
			"Do patras 1:1",
			"Do patris 1:1",
			"Do patrus 1:1",
			"Do peters 1:1",
			"Dopataris 1:1",
			"Dopatrasa 1:1",
			"Dopatriss 1:1",
			"دو پطرسسئ 1:1",
			"دو پطرسسا 1:1",
			"دو پطرسسه 1:1",
			"دو پطرسسى 1:1",
			"دو پطرسسی 1:1",
			"دوم پترسی 1:1",
			"دوم پطرسئ 1:1",
			"دوم پطرسا 1:1",
			"دوم پطرسس 1:1",
			"دوم پطرسه 1:1",
			"دوم پطرسى 1:1",
			"دوم پطرسی 1:1",
			"دوم پطرصئ 1:1",
			"دوم پطرصا 1:1",
			"دوم پطرصس 1:1",
			"دوم پطرصه 1:1",
			"دوم پطرصى 1:1",
			"دوم پطرصی 1:1",
			"دومپطرسسئ 1:1",
			"دومپطرسسا 1:1",
			"دومپطرسسه 1:1",
			"دومپطرسسى 1:1",
			"دومپطرسسی 1:1",
			"دوپطرسساه 1:1",
			"۲ پطرسساه 1:1",
			"2 Patras 1:1",
			"2 Patris 1:1",
			"2 Patrus 1:1",
			"2 Peters 1:1",
			"2 پطرسسئ 1:1",
			"2 پطرسسا 1:1",
			"2 پطرسسه 1:1",
			"2 پطرسسى 1:1",
			"2 پطرسسی 1:1",
			"2Pataris 1:1",
			"2Patrasa 1:1",
			"2Patriss 1:1",
			"2ndPeter 1:1",
			"2پطرسساه 1:1",
			"Do peter 1:1",
			"DoPatras 1:1",
			"DoPatros 1:1",
			"DoPeters 1:1",
			"DoPetras 1:1",
			"DoPetros 1:1",
			"DoPetrus 1:1",
			"Dopatras 1:1",
			"Dopatris 1:1",
			"Dopatrus 1:1",
			"Dopeters 1:1",
			"DovomPet 1:1",
			"DovomPtr 1:1",
			"dovvompt 1:1",
			"دو پطرسئ 1:1",
			"دو پطرسا 1:1",
			"دو پطرسس 1:1",
			"دو پطرسه 1:1",
			"دو پطرسى 1:1",
			"دو پطرسی 1:1",
			"دو پطرصئ 1:1",
			"دو پطرصا 1:1",
			"دو پطرصس 1:1",
			"دو پطرصه 1:1",
			"دو پطرصى 1:1",
			"دو پطرصی 1:1",
			"دوم پترس 1:1",
			"دوم پطرس 1:1",
			"دوم پطرص 1:1",
			"دومپطرسئ 1:1",
			"دومپطرسا 1:1",
			"دومپطرسس 1:1",
			"دومپطرسه 1:1",
			"دومپطرسى 1:1",
			"دومپطرسی 1:1",
			"دومپطرصئ 1:1",
			"دومپطرصا 1:1",
			"دومپطرصس 1:1",
			"دومپطرصه 1:1",
			"دومپطرصى 1:1",
			"دومپطرصی 1:1",
			"دوپطرسسئ 1:1",
			"دوپطرسسا 1:1",
			"دوپطرسسه 1:1",
			"دوپطرسسى 1:1",
			"دوپطرسسی 1:1",
			"۲ پطرسسئ 1:1",
			"۲ پطرسسا 1:1",
			"۲ پطرسسه 1:1",
			"۲ پطرسسى 1:1",
			"۲ پطرسسی 1:1",
			"۲پطرسساه 1:1",
			"2 Peter 1:1",
			"2 پطرسئ 1:1",
			"2 پطرسا 1:1",
			"2 پطرسس 1:1",
			"2 پطرسه 1:1",
			"2 پطرسى 1:1",
			"2 پطرسی 1:1",
			"2 پطرصئ 1:1",
			"2 پطرصا 1:1",
			"2 پطرصس 1:1",
			"2 پطرصه 1:1",
			"2 پطرصى 1:1",
			"2 پطرصی 1:1",
			"2Patras 1:1",
			"2Patris 1:1",
			"2Patrus 1:1",
			"2Peters 1:1",
			"2پطرسسئ 1:1",
			"2پطرسسا 1:1",
			"2پطرسسه 1:1",
			"2پطرسسى 1:1",
			"2پطرسسی 1:1",
			"DoPeter 1:1",
			"DoPtrus 1:1",
			"Dopeter 1:1",
			"دو پطرس 1:1",
			"دو پطرص 1:1",
			"دومپطرس 1:1",
			"دومپطرص 1:1",
			"دوپطرسئ 1:1",
			"دوپطرسا 1:1",
			"دوپطرسس 1:1",
			"دوپطرسه 1:1",
			"دوپطرسى 1:1",
			"دوپطرسی 1:1",
			"دوپطرصئ 1:1",
			"دوپطرصا 1:1",
			"دوپطرصس 1:1",
			"دوپطرصه 1:1",
			"دوپطرصى 1:1",
			"دوپطرصی 1:1",
			"۲ پطرسئ 1:1",
			"۲ پطرسا 1:1",
			"۲ پطرسس 1:1",
			"۲ پطرسه 1:1",
			"۲ پطرسى 1:1",
			"۲ پطرسی 1:1",
			"۲ پطرصئ 1:1",
			"۲ پطرصا 1:1",
			"۲ پطرصس 1:1",
			"۲ پطرصه 1:1",
			"۲ پطرصى 1:1",
			"۲ پطرصی 1:1",
			"۲پطرسسئ 1:1",
			"۲پطرسسا 1:1",
			"۲پطرسسه 1:1",
			"۲پطرسسى 1:1",
			"۲پطرسسی 1:1",
			"2 پطرس 1:1",
			"2 پطرص 1:1",
			"2Peter 1:1",
			"2ptrus 1:1",
			"2پطرسئ 1:1",
			"2پطرسا 1:1",
			"2پطرسس 1:1",
			"2پطرسه 1:1",
			"2پطرسى 1:1",
			"2پطرسی 1:1",
			"2پطرصئ 1:1",
			"2پطرصا 1:1",
			"2پطرصس 1:1",
			"2پطرصه 1:1",
			"2پطرصى 1:1",
			"2پطرصی 1:1",
			"دومپتر 1:1",
			"دومپطر 1:1",
			"دوپطرس 1:1",
			"دوپطرص 1:1",
			"۲ پطرس 1:1",
			"۲ پطرص 1:1",
			"۲ptrus 1:1",
			"۲پطرسئ 1:1",
			"۲پطرسا 1:1",
			"۲پطرسس 1:1",
			"۲پطرسه 1:1",
			"۲پطرسى 1:1",
			"۲پطرسی 1:1",
			"۲پطرصئ 1:1",
			"۲پطرصا 1:1",
			"۲پطرصس 1:1",
			"۲پطرصه 1:1",
			"۲پطرصى 1:1",
			"۲پطرصی 1:1",
			"2پطرس 1:1",
			"2پطرص 1:1",
			"DoPet 1:1",
			"DoPtr 1:1",
			"دومپت 1:1",
			"دومپط 1:1",
			"۲پطرس 1:1",
			"۲پطرص 1:1",
			"2Pet 1:1",
			"2ptr 1:1",
			"2پطر 1:1",
			"۲ptr 1:1",
			"۲پتر 1:1",
			"۲پطر 1:1",
			"2pt 1:1",
			"2پت 1:1",
			"2پط 1:1",
			"۲pt 1:1",
			"۲پت 1:1",
			"۲پط 1:1",
			"۲پ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (fas)", () => {
		expect(p.parse("اول پترس‌نامه‌هاتان 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس‌نامه‌گی‌ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس‌نامه‌ی‌ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس‌نامه‌ی‌ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولین نامه به پترس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس‌نامه‌شان 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس‌نامه‌هات 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس‌نامه‌گان 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس‌نامه‌شان 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس‌نامه‌هات 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس‌نامه‌گان 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس‌نامه‌اش 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس‌نامه‌ای 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس‌نامه‌ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس‌نامه‌اش 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس‌نامه‌ای 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس‌نامه‌ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("درس‌های پترس اول 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("درس‌های پطرس اول 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس‌نامه‌ی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس‌نامه‌ی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("پندهای پترس اول 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval Patrissi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval patrissi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("رساله اول پترس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("رساله اول پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("فرمان اول پترس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("موعظه پترس اول 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval Pataris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval Patrasa 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval Patriss 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval pataris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval patrasa 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval patriss 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPatrissi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avvalpatrissi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس رسول 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس مقدس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس‌نامه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس مقدس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس‌نامه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("نامه اول پترس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("نامه اول پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("پیام اول پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("پیام پترس اول 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("کتاب اول پترس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("کتاب اول پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval Patras 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval Patris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval Patrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval Peters 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval patras 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval patris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval patrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval peters 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPataris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPatrasa 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPatriss 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPetrasi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPetrosi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avvalpataris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avvalpatrasa 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avvalpatriss 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yek patrissi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("avval petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترسی-ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترسی‌ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسی-ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسی‌ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avval peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPatras 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPatris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPatros 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPatrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPeters 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPetras 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPetros 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPetrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avvalpatras 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avvalpatris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avvalpatrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avvalpeters 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yek pataris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yek patrasa 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yek patriss 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yekpatrissi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس-ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس‌ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس-ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسساه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس‌ها 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Patrissi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPeter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Avvalpeter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yek patras 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yek patris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yek patrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yek peters 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("YekPetrasi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yekpataris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yekpatrasa 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yekpatriss 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پِطرُس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرسساه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولین پترس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرسساه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pataris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Patrasa 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Patriss 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرسساه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Patrissi 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1stPetros 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yek peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("YekPeters 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("YekPetras 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("YekPetros 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("YekPetrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yekpatras 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yekpatris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yekpatrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yekpeters 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرصئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرصا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرصس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرصه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرصى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرصی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرسسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرسسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرسسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرسسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرسسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرسسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرسسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرسسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرسسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرسسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرسساه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرسساه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Patras 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Patris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Patrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Peters 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرسسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرسسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرسسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرسسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرسسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pataris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Patrasa 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Patriss 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1stPeter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرسساه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("AvvalPtr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("YekPeter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Yekpeter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پترس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اول پطرص 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرسس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرصئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرصا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرصس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرصه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرصى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرصی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرسس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرصئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرصا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرصس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرصه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرصى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرصی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرسسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرسسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرسسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرسسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرسسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرسسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرسسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرسسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرسسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرسسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرسساه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرسس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرصئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرصا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرصس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرصه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرصى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرصی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Patras 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Patris 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Patrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Peters 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرسسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرسسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرسسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرسسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرسسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("avvalpt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطرص 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یک پطرص 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرسس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرصئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرصا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرصس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرصه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرصى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرصی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرسس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرصئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرصا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرصس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرصه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرصى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرصی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرسسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرسسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرسسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرسسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرسسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 پطرص 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1ptrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرسس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرصئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرصا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرصس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرصه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرصى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرصی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("YekPet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("YekPtr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپتر 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپطر 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("یکپطرص 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ پطرص 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ptrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرسئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرسا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرسس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرسه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرسى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرسی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرصئ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرصا 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرصس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرصه 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرصى 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرصی 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطرص 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپت 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("اولپط 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرس 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطرص 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1ptr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پطر 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱ptr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پتر 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پطر 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پت 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1پط 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پت 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پط 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("۱پ 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (fas)", () => {
		const samples = [
			"اول پترس‌نامه‌هاتان 1:1",
			"اول پطرس‌نامه‌گی‌ها 1:1",
			"اول پترس‌نامه‌ی‌ها 1:1",
			"اول پطرس‌نامه‌ی‌ها 1:1",
			"اولین نامه به پترس 1:1",
			"اول پترس‌نامه‌شان 1:1",
			"اول پترس‌نامه‌هات 1:1",
			"اول پترس‌نامه‌گان 1:1",
			"اول پطرس‌نامه‌شان 1:1",
			"اول پطرس‌نامه‌هات 1:1",
			"اول پطرس‌نامه‌گان 1:1",
			"اول پترس‌نامه‌اش 1:1",
			"اول پترس‌نامه‌ای 1:1",
			"اول پترس‌نامه‌ها 1:1",
			"اول پطرس‌نامه‌اش 1:1",
			"اول پطرس‌نامه‌ای 1:1",
			"اول پطرس‌نامه‌ها 1:1",
			"درس‌های پترس اول 1:1",
			"درس‌های پطرس اول 1:1",
			"اول پترس‌نامه‌ی 1:1",
			"اول پطرس‌نامه‌ی 1:1",
			"پندهای پترس اول 1:1",
			"Avval Patrissi 1:1",
			"Avval patrissi 1:1",
			"رساله اول پترس 1:1",
			"رساله اول پطرس 1:1",
			"فرمان اول پترس 1:1",
			"موعظه پترس اول 1:1",
			"Avval Pataris 1:1",
			"Avval Patrasa 1:1",
			"Avval Patriss 1:1",
			"Avval pataris 1:1",
			"Avval patrasa 1:1",
			"Avval patriss 1:1",
			"AvvalPatrissi 1:1",
			"Avvalpatrissi 1:1",
			"اول پترس رسول 1:1",
			"اول پترس مقدس 1:1",
			"اول پترس‌نامه 1:1",
			"اول پطرس مقدس 1:1",
			"اول پطرس‌نامه 1:1",
			"نامه اول پترس 1:1",
			"نامه اول پطرس 1:1",
			"پیام اول پطرس 1:1",
			"پیام پترس اول 1:1",
			"کتاب اول پترس 1:1",
			"کتاب اول پطرس 1:1",
			"Avval Patras 1:1",
			"Avval Patris 1:1",
			"Avval Patrus 1:1",
			"Avval Peters 1:1",
			"Avval patras 1:1",
			"Avval patris 1:1",
			"Avval patrus 1:1",
			"Avval peters 1:1",
			"AvvalPataris 1:1",
			"AvvalPatrasa 1:1",
			"AvvalPatriss 1:1",
			"AvvalPetrasi 1:1",
			"AvvalPetrosi 1:1",
			"Avvalpataris 1:1",
			"Avvalpatrasa 1:1",
			"Avvalpatriss 1:1",
			"Yek patrissi 1:1",
			"avval petrus 1:1",
			"اول پترسی-ها 1:1",
			"اول پترسی‌ها 1:1",
			"اول پطرسی-ها 1:1",
			"اول پطرسی‌ها 1:1",
			"Avval Peter 1:1",
			"Avval peter 1:1",
			"AvvalPatras 1:1",
			"AvvalPatris 1:1",
			"AvvalPatros 1:1",
			"AvvalPatrus 1:1",
			"AvvalPeters 1:1",
			"AvvalPetras 1:1",
			"AvvalPetros 1:1",
			"AvvalPetrus 1:1",
			"Avvalpatras 1:1",
			"Avvalpatris 1:1",
			"Avvalpatrus 1:1",
			"Avvalpeters 1:1",
			"Yek pataris 1:1",
			"Yek patrasa 1:1",
			"Yek patriss 1:1",
			"Yekpatrissi 1:1",
			"اول پترس-ها 1:1",
			"اول پترس‌ها 1:1",
			"اول پطرس-ها 1:1",
			"اول پطرسساه 1:1",
			"اول پطرس‌ها 1:1",
			"1 Patrissi 1:1",
			"AvvalPeter 1:1",
			"Avvalpeter 1:1",
			"Yek patras 1:1",
			"Yek patris 1:1",
			"Yek patrus 1:1",
			"Yek peters 1:1",
			"YekPetrasi 1:1",
			"Yekpataris 1:1",
			"Yekpatrasa 1:1",
			"Yekpatriss 1:1",
			"اول پطرسسئ 1:1",
			"اول پطرسسا 1:1",
			"اول پطرسسه 1:1",
			"اول پطرسسى 1:1",
			"اول پطرسسی 1:1",
			"اول پِطرُس 1:1",
			"اولپطرسساه 1:1",
			"اولین پترس 1:1",
			"یک پطرسساه 1:1",
			"1 Pataris 1:1",
			"1 Patrasa 1:1",
			"1 Patriss 1:1",
			"1 پطرسساه 1:1",
			"1Patrissi 1:1",
			"1stPetros 1:1",
			"Yek peter 1:1",
			"YekPeters 1:1",
			"YekPetras 1:1",
			"YekPetros 1:1",
			"YekPetrus 1:1",
			"Yekpatras 1:1",
			"Yekpatris 1:1",
			"Yekpatrus 1:1",
			"Yekpeters 1:1",
			"اول پترسی 1:1",
			"اول پطرسئ 1:1",
			"اول پطرسا 1:1",
			"اول پطرسس 1:1",
			"اول پطرسه 1:1",
			"اول پطرسى 1:1",
			"اول پطرسی 1:1",
			"اول پطرصئ 1:1",
			"اول پطرصا 1:1",
			"اول پطرصس 1:1",
			"اول پطرصه 1:1",
			"اول پطرصى 1:1",
			"اول پطرصی 1:1",
			"اولپطرسسئ 1:1",
			"اولپطرسسا 1:1",
			"اولپطرسسه 1:1",
			"اولپطرسسى 1:1",
			"اولپطرسسی 1:1",
			"یک پطرسسئ 1:1",
			"یک پطرسسا 1:1",
			"یک پطرسسه 1:1",
			"یک پطرسسى 1:1",
			"یک پطرسسی 1:1",
			"یکپطرسساه 1:1",
			"۱ پطرسساه 1:1",
			"1 Patras 1:1",
			"1 Patris 1:1",
			"1 Patrus 1:1",
			"1 Peters 1:1",
			"1 پطرسسئ 1:1",
			"1 پطرسسا 1:1",
			"1 پطرسسه 1:1",
			"1 پطرسسى 1:1",
			"1 پطرسسی 1:1",
			"1Pataris 1:1",
			"1Patrasa 1:1",
			"1Patriss 1:1",
			"1stPeter 1:1",
			"1پطرسساه 1:1",
			"AvvalPet 1:1",
			"AvvalPtr 1:1",
			"YekPeter 1:1",
			"Yekpeter 1:1",
			"اول پترس 1:1",
			"اول پطرس 1:1",
			"اول پطرص 1:1",
			"اولپطرسئ 1:1",
			"اولپطرسا 1:1",
			"اولپطرسس 1:1",
			"اولپطرسه 1:1",
			"اولپطرسى 1:1",
			"اولپطرسی 1:1",
			"اولپطرصئ 1:1",
			"اولپطرصا 1:1",
			"اولپطرصس 1:1",
			"اولپطرصه 1:1",
			"اولپطرصى 1:1",
			"اولپطرصی 1:1",
			"یک پطرسئ 1:1",
			"یک پطرسا 1:1",
			"یک پطرسس 1:1",
			"یک پطرسه 1:1",
			"یک پطرسى 1:1",
			"یک پطرسی 1:1",
			"یک پطرصئ 1:1",
			"یک پطرصا 1:1",
			"یک پطرصس 1:1",
			"یک پطرصه 1:1",
			"یک پطرصى 1:1",
			"یک پطرصی 1:1",
			"یکپطرسسئ 1:1",
			"یکپطرسسا 1:1",
			"یکپطرسسه 1:1",
			"یکپطرسسى 1:1",
			"یکپطرسسی 1:1",
			"۱ پطرسسئ 1:1",
			"۱ پطرسسا 1:1",
			"۱ پطرسسه 1:1",
			"۱ پطرسسى 1:1",
			"۱ پطرسسی 1:1",
			"۱پطرسساه 1:1",
			"1 Peter 1:1",
			"1 پطرسئ 1:1",
			"1 پطرسا 1:1",
			"1 پطرسس 1:1",
			"1 پطرسه 1:1",
			"1 پطرسى 1:1",
			"1 پطرسی 1:1",
			"1 پطرصئ 1:1",
			"1 پطرصا 1:1",
			"1 پطرصس 1:1",
			"1 پطرصه 1:1",
			"1 پطرصى 1:1",
			"1 پطرصی 1:1",
			"1Patras 1:1",
			"1Patris 1:1",
			"1Patrus 1:1",
			"1Peters 1:1",
			"1پطرسسئ 1:1",
			"1پطرسسا 1:1",
			"1پطرسسه 1:1",
			"1پطرسسى 1:1",
			"1پطرسسی 1:1",
			"avvalpt 1:1",
			"اولپطرس 1:1",
			"اولپطرص 1:1",
			"یک پطرس 1:1",
			"یک پطرص 1:1",
			"یکپطرسئ 1:1",
			"یکپطرسا 1:1",
			"یکپطرسس 1:1",
			"یکپطرسه 1:1",
			"یکپطرسى 1:1",
			"یکپطرسی 1:1",
			"یکپطرصئ 1:1",
			"یکپطرصا 1:1",
			"یکپطرصس 1:1",
			"یکپطرصه 1:1",
			"یکپطرصى 1:1",
			"یکپطرصی 1:1",
			"۱ پطرسئ 1:1",
			"۱ پطرسا 1:1",
			"۱ پطرسس 1:1",
			"۱ پطرسه 1:1",
			"۱ پطرسى 1:1",
			"۱ پطرسی 1:1",
			"۱ پطرصئ 1:1",
			"۱ پطرصا 1:1",
			"۱ پطرصس 1:1",
			"۱ پطرصه 1:1",
			"۱ پطرصى 1:1",
			"۱ پطرصی 1:1",
			"۱پطرسسئ 1:1",
			"۱پطرسسا 1:1",
			"۱پطرسسه 1:1",
			"۱پطرسسى 1:1",
			"۱پطرسسی 1:1",
			"1 پطرس 1:1",
			"1 پطرص 1:1",
			"1Peter 1:1",
			"1ptrus 1:1",
			"1پطرسئ 1:1",
			"1پطرسا 1:1",
			"1پطرسس 1:1",
			"1پطرسه 1:1",
			"1پطرسى 1:1",
			"1پطرسی 1:1",
			"1پطرصئ 1:1",
			"1پطرصا 1:1",
			"1پطرصس 1:1",
			"1پطرصه 1:1",
			"1پطرصى 1:1",
			"1پطرصی 1:1",
			"YekPet 1:1",
			"YekPtr 1:1",
			"اولپتر 1:1",
			"اولپطر 1:1",
			"یکپطرس 1:1",
			"یکپطرص 1:1",
			"۱ پطرس 1:1",
			"۱ پطرص 1:1",
			"۱ptrus 1:1",
			"۱پطرسئ 1:1",
			"۱پطرسا 1:1",
			"۱پطرسس 1:1",
			"۱پطرسه 1:1",
			"۱پطرسى 1:1",
			"۱پطرسی 1:1",
			"۱پطرصئ 1:1",
			"۱پطرصا 1:1",
			"۱پطرصس 1:1",
			"۱پطرصه 1:1",
			"۱پطرصى 1:1",
			"۱پطرصی 1:1",
			"1پطرس 1:1",
			"1پطرص 1:1",
			"اولپت 1:1",
			"اولپط 1:1",
			"۱پطرس 1:1",
			"۱پطرص 1:1",
			"1Pet 1:1",
			"1ptr 1:1",
			"1پطر 1:1",
			"۱ptr 1:1",
			"۱پتر 1:1",
			"۱پطر 1:1",
			"1pt 1:1",
			"1پت 1:1",
			"1پط 1:1",
			"۱pt 1:1",
			"۱پت 1:1",
			"۱پط 1:1",
			"۱پ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (fas)", () => {
		expect(p.parse("یهودا‌نامه‌گی‌ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذا‌نامه‌گی‌ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا‌نامه‌ی‌ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذا‌نامه‌ی‌ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا‌نامه‌شان 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا‌نامه‌هات 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا‌نامه‌گان 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذا‌نامه‌شان 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذا‌نامه‌هات 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذا‌نامه‌گان 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("درس‌های یهودا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("درس‌های یهوذا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا‌نامه‌ای 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا‌نامه‌ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذا‌نامه‌ای 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذا‌نامه‌ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا‌نامه‌ی 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("پندهای یهودا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("پندهای یهوذا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذا‌نامه‌ی 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yahoodaa-ye 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("رساله یهودا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("رساله یهوذا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("فرمان یهودا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("موعظه یهودا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("موعظه یهوذا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودای مقدس 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهوذای مقدس 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("نامه یهودا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("نامه یهوذا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا رسول 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا مقدس 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا‌نامه 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("پیام یهودا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("پیام یهوذا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("کتاب یهودا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("کتاب یهوذا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذا‌نامه 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودای-ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودای‌ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهود‌نامه 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذای-ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذای‌ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yaahudah 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yahoodaa 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yahoodah 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yahudaah 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yehoodaa 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yehoodah 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yehoodai 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yehoodeh 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yehoozda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yehudaah 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا-ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا‌ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهود‌نام 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذا-ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذا‌ها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهو‌نامه 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yaahuda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yahooda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yahudaa 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yahudah 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yahudai 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yehooda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yehudaa 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yehudah 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("yahūdān 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهوداها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوداءه 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذاها 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهو‌نام 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہوداءه 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yahuda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yehuda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("yahūdā 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودای 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوداء 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهودات 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوداه 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذای 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہوداء 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہودات 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہوداه 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("يهودا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهودآ 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهودا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهودة 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهودن 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوده 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهودى 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهودی 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہودآ 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہودا 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہودة 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہوده 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہودى 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یہودی 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jude 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("yahū 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("yūdā 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهود 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهوذ 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("yūd 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهذ 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("یهو 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (fas)", () => {
		const samples = [
			"یهودا‌نامه‌گی‌ها 1:1",
			"یهوذا‌نامه‌گی‌ها 1:1",
			"يهودا‌نامه‌ی‌ها 1:1",
			"یهوذا‌نامه‌ی‌ها 1:1",
			"يهودا‌نامه‌شان 1:1",
			"يهودا‌نامه‌هات 1:1",
			"يهودا‌نامه‌گان 1:1",
			"یهوذا‌نامه‌شان 1:1",
			"یهوذا‌نامه‌هات 1:1",
			"یهوذا‌نامه‌گان 1:1",
			"درس‌های یهودا 1:1",
			"درس‌های یهوذا 1:1",
			"يهودا‌نامه‌ای 1:1",
			"يهودا‌نامه‌ها 1:1",
			"یهوذا‌نامه‌ای 1:1",
			"یهوذا‌نامه‌ها 1:1",
			"يهودا‌نامه‌ی 1:1",
			"پندهای یهودا 1:1",
			"پندهای یهوذا 1:1",
			"یهوذا‌نامه‌ی 1:1",
			"Yahoodaa-ye 1:1",
			"رساله یهودا 1:1",
			"رساله یهوذا 1:1",
			"فرمان یهودا 1:1",
			"موعظه یهودا 1:1",
			"موعظه یهوذا 1:1",
			"يهودای مقدس 1:1",
			"يهوذای مقدس 1:1",
			"نامه یهودا 1:1",
			"نامه یهوذا 1:1",
			"يهودا رسول 1:1",
			"يهودا مقدس 1:1",
			"يهودا‌نامه 1:1",
			"پیام یهودا 1:1",
			"پیام یهوذا 1:1",
			"کتاب یهودا 1:1",
			"کتاب یهوذا 1:1",
			"یهوذا‌نامه 1:1",
			"يهودای-ها 1:1",
			"يهودای‌ها 1:1",
			"یهود‌نامه 1:1",
			"یهوذای-ها 1:1",
			"یهوذای‌ها 1:1",
			"Yaahudah 1:1",
			"Yahoodaa 1:1",
			"Yahoodah 1:1",
			"Yahudaah 1:1",
			"Yehoodaa 1:1",
			"Yehoodah 1:1",
			"Yehoodai 1:1",
			"Yehoodeh 1:1",
			"Yehoozda 1:1",
			"Yehudaah 1:1",
			"يهودا-ها 1:1",
			"يهودا‌ها 1:1",
			"یهود‌نام 1:1",
			"یهوذا-ها 1:1",
			"یهوذا‌ها 1:1",
			"یهو‌نامه 1:1",
			"Yaahuda 1:1",
			"Yahooda 1:1",
			"Yahudaa 1:1",
			"Yahudah 1:1",
			"Yahudai 1:1",
			"Yehooda 1:1",
			"Yehudaa 1:1",
			"Yehudah 1:1",
			"yahūdān 1:1",
			"يهوداها 1:1",
			"یهوداءه 1:1",
			"یهوذاها 1:1",
			"یهو‌نام 1:1",
			"یہوداءه 1:1",
			"Yahuda 1:1",
			"Yehuda 1:1",
			"yahūdā 1:1",
			"يهودای 1:1",
			"یهوداء 1:1",
			"یهودات 1:1",
			"یهوداه 1:1",
			"یهوذای 1:1",
			"یہوداء 1:1",
			"یہودات 1:1",
			"یہوداه 1:1",
			"يهودا 1:1",
			"یهودآ 1:1",
			"یهودا 1:1",
			"یهودة 1:1",
			"یهودن 1:1",
			"یهوده 1:1",
			"یهودى 1:1",
			"یهودی 1:1",
			"یهوذا 1:1",
			"یہودآ 1:1",
			"یہودا 1:1",
			"یہودة 1:1",
			"یہوده 1:1",
			"یہودى 1:1",
			"یہودی 1:1",
			"Jude 1:1",
			"yahū 1:1",
			"yūdā 1:1",
			"یهود 1:1",
			"یهوذ 1:1",
			"yūd 1:1",
			"یهذ 1:1",
			"یهو 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Tob (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (fas)", () => {
		expect(p.parse("Tobit 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tob 1:1").osis()).toEqual("Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (fas)", () => {
		const samples = [
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jdt (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (fas)", () => {
		expect(p.parse("Judith 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Jdt 1:1").osis()).toEqual("Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (fas)", () => {
		const samples = [
			"Judith 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bar (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (fas)", () => {
		expect(p.parse("Baruch 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Bar 1:1").osis()).toEqual("Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (fas)", () => {
		const samples = [
			"Baruch 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sus (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (fas)", () => {
		expect(p.parse("Susannah 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Sus 1:1").osis()).toEqual("Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (fas)", () => {
		const samples = [
			"Susannah 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Macc (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (fas)", () => {
		expect(p.parse("2 Maccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2Macc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Mc 1:1").osis()).toEqual("2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (fas)", () => {
		const samples = [
			"2 Maccabees 1:1",
			"2 Macc 1:1",
			"2Macc 1:1",
			"2 Mc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3Macc (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (fas)", () => {
		expect(p.parse("3 Maccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3Macc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Mc 1:1").osis()).toEqual("3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (fas)", () => {
		const samples = [
			"3 Maccabees 1:1",
			"3 Macc 1:1",
			"3Macc 1:1",
			"3 Mc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 4Macc (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (fas)", () => {
		expect(p.parse("4 Maccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4Macc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Mc 1:1").osis()).toEqual("4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (fas)", () => {
		const samples = [
			"4 Maccabees 1:1",
			"4 Macc 1:1",
			"4Macc 1:1",
			"4 Mc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Macc (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (fas)", () => {
		expect(p.parse("1 Maccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1Macc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Mc 1:1").osis()).toEqual("1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (fas)", () => {
		const samples = [
			"1 Maccabees 1:1",
			"1 Macc 1:1",
			"1Macc 1:1",
			"1 Mc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle ranges (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (fas)", () => {
		expect(p.parse("Titus 1:1 تا 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Matt 1تا2").osis()).toEqual("Matt.1-Matt.2");
		expect(p.parse("Phlm 2 تا 3").osis()).toEqual("Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (fas)", () => {
		expect(p.parse("Titus 1:1, باب 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 باب 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, ابواب 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 ابواب 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, فصل 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 فصل 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, فصول 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 فصول 6").osis()).toEqual("Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (fas)", () => {
		expect(p.parse("Exod 1:1 آیت 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm آیت 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 آیات 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm آیات 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 آیه 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm آیه 6").osis()).toEqual("Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (fas)", () => {
		expect(p.parse("Exod 1:1 ، 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 ، 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 ؛ 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 ؛ 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 ۔ 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 ۔ 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (fas)", () => {
		expect(p.parse("Ps 3 title, 4:2, 5:title").osis()).toEqual("Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (fas)", () => {
		expect(p.parse("Rev 3ff, 4:2ff").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (fas)", () => {
		expect(p.parse("Lev 1 (ERV)").osis_and_translations()).toEqual([["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (fas)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Avval Yoohanaah تا Sevom Yoohanaah").osis()).toEqual("1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (fas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (fas)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("—Matt—").osis()).toEqual("Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("“Matt 1:1”").osis()).toEqual("Matt.1.1");
	});
});
