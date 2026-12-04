"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ben.js";

describe("Localized book Gen (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ben)", () => {
		expect(p.parse("আদি পুস্তক 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("আদিপুস্তক 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("পয়দায়েশ 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("পয়দা 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("আদি 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ben)", () => {
		const samples = [
			"আদি পুস্তক 1:1",
			"আদিপুস্তক 1:1",
			"পয়দায়েশ 1:1",
			"পয়দা 1:1",
			"আদি 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ben)", () => {
		expect(p.parse("যাত্রা পুস্তক 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("যাত্রাপুস্তক 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("যাত্রা 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("হিজরত 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("হিজ 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ben)", () => {
		const samples = [
			"যাত্রা পুস্তক 1:1",
			"যাত্রাপুস্তক 1:1",
			"যাত্রা 1:1",
			"হিজরত 1:1",
			"হিজ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ben)", () => {
		expect(p.parse("লেবীয় পুন্তক। 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("লেবীয় পুস্তক 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("লেবীয় 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("লেবী 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ben)", () => {
		const samples = [
			"লেবীয় পুন্তক। 1:1",
			"লেবীয় পুস্তক 1:1",
			"লেবীয় 1:1",
			"লেবী 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ben)", () => {
		expect(p.parse("গণনা পুস্তক 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("গণনাপুস্তক। 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("গণনাপুস্তক 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("শুমারী 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("গণনা 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("গণ 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (ben)", () => {
		const samples = [
			"গণনা পুস্তক 1:1",
			"গণনাপুস্তক। 1:1",
			"গণনাপুস্তক 1:1",
			"শুমারী 1:1",
			"গণনা 1:1",
			"গণ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ben)", () => {
		expect(p.parse("যিরমিয়ের বিলাপ। 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("যিরমিয়র বিলাপ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("বিলাপ গীতি 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("বিলাপ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("বিলা 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("মাতম 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ben)", () => {
		const samples = [
			"যিরমিয়ের বিলাপ। 1:1",
			"যিরমিয়র বিলাপ 1:1",
			"বিলাপ গীতি 1:1",
			"বিলাপ 1:1",
			"বিলা 1:1",
			"মাতম 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ben)", () => {
		expect(p.parse("প্রকাশিত বাক্য। 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("প্রকাশিত কালাম 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("প্রকাশিত বাক্য 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("প্রকাশিত 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("প্র.বা. 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("প্রকাশ 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("প্রকা 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ben)", () => {
		const samples = [
			"প্রকাশিত বাক্য। 1:1",
			"প্রকাশিত কালাম 1:1",
			"প্রকাশিত বাক্য 1:1",
			"প্রকাশিত 1:1",
			"প্র.বা. 1:1",
			"প্রকাশ 1:1",
			"প্রকা 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ben)", () => {
		expect(p.parse("যিহোশূয়ের পুস্তক। 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("যিহোশূয়ের পুস্তক 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("যিহোশূয় 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("ইউসা 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("যিহো 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ben)", () => {
		const samples = [
			"যিহোশূয়ের পুস্তক। 1:1",
			"যিহোশূয়ের পুস্তক 1:1",
			"যিহোশূয় 1:1",
			"ইউসা 1:1",
			"যিহো 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ben)", () => {
		expect(p.parse("বিচারপতি ও জননায়কদের বিবরণ 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("বিচারকর্ত্তৃগণের বিবরণ। 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("বিচারকর্ত্তৃগণের বিবরণ 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("বিচারকর্ত্তৃগণে 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("বিচারকর্ত্তৃগণ 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("বিচারকর্তৃগণ 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("কাজীগণ 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("বিচারক 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("বিচার 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("কাজী 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("বিচা 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ben)", () => {
		const samples = [
			"বিচারপতি ও জননায়কদের বিবরণ 1:1",
			"বিচারকর্ত্তৃগণের বিবরণ। 1:1",
			"বিচারকর্ত্তৃগণের বিবরণ 1:1",
			"বিচারকর্ত্তৃগণে 1:1",
			"বিচারকর্ত্তৃগণ 1:1",
			"বিচারকর্তৃগণ 1:1",
			"কাজীগণ 1:1",
			"বিচারক 1:1",
			"বিচার 1:1",
			"কাজী 1:1",
			"বিচা 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ben)", () => {
		expect(p.parse("রূতের বিবরণ। 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("রূথের কাহিনী 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("রূতের বিবরণ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("রূতে 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("রূত 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("রূথ 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ben)", () => {
		const samples = [
			"রূতের বিবরণ। 1:1",
			"রূথের কাহিনী 1:1",
			"রূতের বিবরণ 1:1",
			"রূতে 1:1",
			"রূত 1:1",
			"রূথ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ben)", () => {
		expect(p.parse("যিশাইয় ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("যিশাইয় ভাববাদীর পুস্তক 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("ইশাইয়া 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("যিশাইয় 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("যিশা 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("ইশা 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("যিশ 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ben)", () => {
		const samples = [
			"যিশাইয় ভাববাদীর পুস্তক। 1:1",
			"যিশাইয় ভাববাদীর পুস্তক 1:1",
			"ইশাইয়া 1:1",
			"যিশাইয় 1:1",
			"যিশা 1:1",
			"ইশা 1:1",
			"যিশ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ben)", () => {
		expect(p.parse("1 শমূয়েলে। 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 শমুয়েলে 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 শামুয়েল 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 শমূয়েল 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 শামু 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 শমু 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 শমূ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. শমূয়েলে। 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. শমুয়েলে 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. শামুয়েল 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. শমূয়েল 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. শামু 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. শমু 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. শমূ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১ শমূয়েলে। 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১ শমুয়েলে 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১ শামুয়েল 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১ শমূয়েল 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১ শামু 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১ শমু 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১ শমূ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১. শমূয়েলে। 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১. শমুয়েলে 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১. শামুয়েল 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১. শমূয়েল 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১. শামু 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১. শমু 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("১. শমূ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("শমূয়েলের প্রথম পুস্তক 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1শমূ 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ben)", () => {
		const samples = [
			"1 শমূয়েলে। 1:1",
			"1 শমুয়েলে 1:1",
			"1 শামুয়েল 1:1",
			"1 শমূয়েল 1:1",
			"1 শামু 1:1",
			"1 শমু 1:1",
			"1 শমূ 1:1",
			"1. শমূয়েলে। 1:1",
			"1. শমুয়েলে 1:1",
			"1. শামুয়েল 1:1",
			"1. শমূয়েল 1:1",
			"1. শামু 1:1",
			"1. শমু 1:1",
			"1. শমূ 1:1",
			"১ শমূয়েলে। 1:1",
			"১ শমুয়েলে 1:1",
			"১ শামুয়েল 1:1",
			"১ শমূয়েল 1:1",
			"১ শামু 1:1",
			"১ শমু 1:1",
			"১ শমূ 1:1",
			"১. শমূয়েলে। 1:1",
			"১. শমুয়েলে 1:1",
			"১. শামুয়েল 1:1",
			"১. শমূয়েল 1:1",
			"১. শামু 1:1",
			"১. শমু 1:1",
			"১. শমূ 1:1",
			"শমূয়েলের প্রথম পুস্তক 1:1",
			"1শমূ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ben)", () => {
		expect(p.parse("2 শমূয়েলে। 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 শমুয়েলে 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 শামুয়েল 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 শমূয়েল 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 শামু 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 শমু 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 শমূ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. শমূয়েলে। 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. শমুয়েলে 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. শামুয়েল 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. শমূয়েল 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. শামু 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. শমু 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. শমূ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২ শমূয়েলে। 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২ শমুয়েলে 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২ শামুয়েল 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২ শমূয়েল 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২ শামু 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২ শমু 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২ শমূ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২. শমূয়েলে। 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২. শমুয়েলে 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২. শামুয়েল 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২. শমূয়েল 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২. শামু 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২. শমু 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("২. শমূ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("শমূয়েলের দ্বিতীয় পুস্তক 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2শমূ 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ben)", () => {
		const samples = [
			"2 শমূয়েলে। 1:1",
			"2 শমুয়েলে 1:1",
			"2 শামুয়েল 1:1",
			"2 শমূয়েল 1:1",
			"2 শামু 1:1",
			"2 শমু 1:1",
			"2 শমূ 1:1",
			"2. শমূয়েলে। 1:1",
			"2. শমুয়েলে 1:1",
			"2. শামুয়েল 1:1",
			"2. শমূয়েল 1:1",
			"2. শামু 1:1",
			"2. শমু 1:1",
			"2. শমূ 1:1",
			"২ শমূয়েলে। 1:1",
			"২ শমুয়েলে 1:1",
			"২ শামুয়েল 1:1",
			"২ শমূয়েল 1:1",
			"২ শামু 1:1",
			"২ শমু 1:1",
			"২ শমূ 1:1",
			"২. শমূয়েলে। 1:1",
			"২. শমুয়েলে 1:1",
			"২. শামুয়েল 1:1",
			"২. শমূয়েল 1:1",
			"২. শামু 1:1",
			"২. শমু 1:1",
			"২. শমূ 1:1",
			"শমূয়েলের দ্বিতীয় পুস্তক 1:1",
			"2শমূ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ben)", () => {
		expect(p.parse("1 বাদশাহ্‌নামা 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 বাদশাহ্‌ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 রাজাবলি। 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 রাজাবলি 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 রাজা 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. বাদশাহ্‌নামা 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. বাদশাহ্‌ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. রাজাবলি। 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. রাজাবলি 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. রাজা 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("১ বাদশাহ্‌নামা 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("১ বাদশাহ্‌ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("১ রাজাবলি। 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("১ রাজাবলি 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("১ রাজা 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("১. বাদশাহ্‌নামা 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("১. বাদশাহ্‌ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("১. রাজাবলি। 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("১. রাজাবলি 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("১. রাজা 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("রাজাবলির প্রথম খণ্ড 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1রাজা 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ben)", () => {
		const samples = [
			"1 বাদশাহ্‌নামা 1:1",
			"1 বাদশাহ্‌ 1:1",
			"1 রাজাবলি। 1:1",
			"1 রাজাবলি 1:1",
			"1 রাজা 1:1",
			"1. বাদশাহ্‌নামা 1:1",
			"1. বাদশাহ্‌ 1:1",
			"1. রাজাবলি। 1:1",
			"1. রাজাবলি 1:1",
			"1. রাজা 1:1",
			"১ বাদশাহ্‌নামা 1:1",
			"১ বাদশাহ্‌ 1:1",
			"১ রাজাবলি। 1:1",
			"১ রাজাবলি 1:1",
			"১ রাজা 1:1",
			"১. বাদশাহ্‌নামা 1:1",
			"১. বাদশাহ্‌ 1:1",
			"১. রাজাবলি। 1:1",
			"১. রাজাবলি 1:1",
			"১. রাজা 1:1",
			"রাজাবলির প্রথম খণ্ড 1:1",
			"1রাজা 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ben)", () => {
		expect(p.parse("2 বাদশাহ্‌নামা 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 বাদশাহ্‌ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 রাজাবলি। 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 রাজাবলি 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 রাজা 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. বাদশাহ্‌নামা 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. বাদশাহ্‌ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. রাজাবলি। 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. রাজাবলি 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. রাজা 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("২ বাদশাহ্‌নামা 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("২ বাদশাহ্‌ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("২ রাজাবলি। 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("২ রাজাবলি 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("২ রাজা 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("২. বাদশাহ্‌নামা 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("২. বাদশাহ্‌ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("২. রাজাবলি। 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("২. রাজাবলি 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("২. রাজা 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("রাজাবলির দ্বিতীয় খণ্ড 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2রাজা 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ben)", () => {
		const samples = [
			"2 বাদশাহ্‌নামা 1:1",
			"2 বাদশাহ্‌ 1:1",
			"2 রাজাবলি। 1:1",
			"2 রাজাবলি 1:1",
			"2 রাজা 1:1",
			"2. বাদশাহ্‌নামা 1:1",
			"2. বাদশাহ্‌ 1:1",
			"2. রাজাবলি। 1:1",
			"2. রাজাবলি 1:1",
			"2. রাজা 1:1",
			"২ বাদশাহ্‌নামা 1:1",
			"২ বাদশাহ্‌ 1:1",
			"২ রাজাবলি। 1:1",
			"২ রাজাবলি 1:1",
			"২ রাজা 1:1",
			"২. বাদশাহ্‌নামা 1:1",
			"২. বাদশাহ্‌ 1:1",
			"২. রাজাবলি। 1:1",
			"২. রাজাবলি 1:1",
			"২. রাজা 1:1",
			"রাজাবলির দ্বিতীয় খণ্ড 1:1",
			"2রাজা 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ben)", () => {
		expect(p.parse("1 খান্দাননামা 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 খান্দান‌ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 বংশাবলি। 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 বংশাবলি 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 বংশা 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 বংশ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. খান্দাননামা 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. খান্দান‌ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. বংশাবলি। 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. বংশাবলি 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. বংশা 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. বংশ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("১ খান্দাননামা 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("১ খান্দান‌ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("১ বংশাবলি। 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("১ বংশাবলি 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("১ বংশা 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("১ বংশ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("১. খান্দাননামা 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("১. খান্দান‌ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("১. বংশাবলি। 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("১. বংশাবলি 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("১. বংশা 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("১. বংশ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("বংশাবলির প্রথম খণ্ড 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1বংশা 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1বংশ 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ben)", () => {
		const samples = [
			"1 খান্দাননামা 1:1",
			"1 খান্দান‌ 1:1",
			"1 বংশাবলি। 1:1",
			"1 বংশাবলি 1:1",
			"1 বংশা 1:1",
			"1 বংশ 1:1",
			"1. খান্দাননামা 1:1",
			"1. খান্দান‌ 1:1",
			"1. বংশাবলি। 1:1",
			"1. বংশাবলি 1:1",
			"1. বংশা 1:1",
			"1. বংশ 1:1",
			"১ খান্দাননামা 1:1",
			"১ খান্দান‌ 1:1",
			"১ বংশাবলি। 1:1",
			"১ বংশাবলি 1:1",
			"১ বংশা 1:1",
			"১ বংশ 1:1",
			"১. খান্দাননামা 1:1",
			"১. খান্দান‌ 1:1",
			"১. বংশাবলি। 1:1",
			"১. বংশাবলি 1:1",
			"১. বংশা 1:1",
			"১. বংশ 1:1",
			"বংশাবলির প্রথম খণ্ড 1:1",
			"1বংশা 1:1",
			"1বংশ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ben)", () => {
		expect(p.parse("2 খান্দাননামা 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 খান্দান‌ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 বংশাবলি। 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 বংশাবলি 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 বংশা 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 বংশ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. খান্দাননামা 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. খান্দান‌ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. বংশাবলি। 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. বংশাবলি 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. বংশা 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. বংশ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("২ খান্দাননামা 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("২ খান্দান‌ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("২ বংশাবলি। 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("২ বংশাবলি 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("২ বংশা 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("২ বংশ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("২. খান্দাননামা 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("২. খান্দান‌ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("২. বংশাবলি। 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("২. বংশাবলি 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("২. বংশা 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("২. বংশ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("বংশাবলির দ্বিতীয় খণ্ড 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2বংশা 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2বংশ 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ben)", () => {
		const samples = [
			"2 খান্দাননামা 1:1",
			"2 খান্দান‌ 1:1",
			"2 বংশাবলি। 1:1",
			"2 বংশাবলি 1:1",
			"2 বংশা 1:1",
			"2 বংশ 1:1",
			"2. খান্দাননামা 1:1",
			"2. খান্দান‌ 1:1",
			"2. বংশাবলি। 1:1",
			"2. বংশাবলি 1:1",
			"2. বংশা 1:1",
			"2. বংশ 1:1",
			"২ খান্দাননামা 1:1",
			"২ খান্দান‌ 1:1",
			"২ বংশাবলি। 1:1",
			"২ বংশাবলি 1:1",
			"২ বংশা 1:1",
			"২ বংশ 1:1",
			"২. খান্দাননামা 1:1",
			"২. খান্দান‌ 1:1",
			"২. বংশাবলি। 1:1",
			"২. বংশাবলি 1:1",
			"২. বংশা 1:1",
			"২. বংশ 1:1",
			"বংশাবলির দ্বিতীয় খণ্ড 1:1",
			"2বংশা 1:1",
			"2বংশ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ben)", () => {
		expect(p.parse("উযায়ের 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("ইষ্রা। 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("ইষ্রা 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ben)", () => {
		const samples = [
			"উযায়ের 1:1",
			"ইষ্রা। 1:1",
			"ইষ্রা 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ben)", () => {
		expect(p.parse("নহিমিয়ের পুস্তক। 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("নহিমিয়র পুস্তক 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("নহিমিয়া 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("নহিমিয়ে 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("নহিমিয় 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("নহি 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ben)", () => {
		const samples = [
			"নহিমিয়ের পুস্তক। 1:1",
			"নহিমিয়র পুস্তক 1:1",
			"নহিমিয়া 1:1",
			"নহিমিয়ে 1:1",
			"নহিমিয় 1:1",
			"নহি 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ben)", () => {
		expect(p.parse("ইষ্টেরের বিবরণ। 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("ইষ্টেরের বিবরণ 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("ইষ্টের 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("ইষ্টে 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("ইষ্ট 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ben)", () => {
		const samples = [
			"ইষ্টেরের বিবরণ। 1:1",
			"ইষ্টেরের বিবরণ 1:1",
			"ইষ্টের 1:1",
			"ইষ্টে 1:1",
			"ইষ্ট 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ben)", () => {
		expect(p.parse("ইয়োবের বিবরণ। 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ইয়োবের বিবরণ 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("আইয়ুব 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ইয়োবে 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ইয়োব 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("আইউব 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ইয়ো 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (ben)", () => {
		const samples = [
			"ইয়োবের বিবরণ। 1:1",
			"ইয়োবের বিবরণ 1:1",
			"আইয়ুব 1:1",
			"ইয়োবে 1:1",
			"ইয়োব 1:1",
			"আইউব 1:1",
			"ইয়ো 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ben)", () => {
		expect(p.parse("গীতসংহিতা । 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("গীতসংহিতা 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("জবুর শরীফ 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("জবুর 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("গীত 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ben)", () => {
		const samples = [
			"গীতসংহিতা । 1:1",
			"গীতসংহিতা 1:1",
			"জবুর শরীফ 1:1",
			"জবুর 1:1",
			"গীত 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ben)", () => {
		expect(p.parse("হিতোপদেশ। 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("হিতোপদেশ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("মেসাল 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("হিতোপ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("হিতো 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("হিত 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ben)", () => {
		const samples = [
			"হিতোপদেশ। 1:1",
			"হিতোপদেশ 1:1",
			"মেসাল 1:1",
			"হিতোপ 1:1",
			"হিতো 1:1",
			"হিত 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ben)", () => {
		expect(p.parse("হেদায়েতকারী 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("উপদেশক। 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("উপদেশক 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("উপ 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ben)", () => {
		const samples = [
			"হেদায়েতকারী 1:1",
			"উপদেশক। 1:1",
			"উপদেশক 1:1",
			"উপ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ben)", () => {
		expect(p.parse("সোলায়মানের শীর 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("শলোমনের পরমগীত 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("সোলায়মান 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("পরমগীত। 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("পরমগীত 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("পরম 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("পর 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (ben)", () => {
		const samples = [
			"সোলায়মানের শীর 1:1",
			"শলোমনের পরমগীত 1:1",
			"সোলায়মান 1:1",
			"পরমগীত। 1:1",
			"পরমগীত 1:1",
			"পরম 1:1",
			"পর 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ben)", () => {
		expect(p.parse("যিরমিয় ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("যিরমিয় ভাববাদীর পুস্তক 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ইয়ারমিয়া 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("যিরমিয় 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ইয়ার 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("যির 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ben)", () => {
		const samples = [
			"যিরমিয় ভাববাদীর পুস্তক। 1:1",
			"যিরমিয় ভাববাদীর পুস্তক 1:1",
			"ইয়ারমিয়া 1:1",
			"যিরমিয় 1:1",
			"ইয়ার 1:1",
			"যির 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ben)", () => {
		expect(p.parse("যিহিষ্কেল ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("যিহিষ্কেল ভাববাদীর পুস্তক 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("যিহিষ্কেল 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("যিহিস্কেল 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("ইহিস্কেল 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("যিহি 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("ইহি 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ben)", () => {
		const samples = [
			"যিহিষ্কেল ভাববাদীর পুস্তক। 1:1",
			"যিহিষ্কেল ভাববাদীর পুস্তক 1:1",
			"যিহিষ্কেল 1:1",
			"যিহিস্কেল 1:1",
			"ইহিস্কেল 1:1",
			"যিহি 1:1",
			"ইহি 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ben)", () => {
		expect(p.parse("দানিয়েলের পুস্তক। 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("দানিয়েলের পুস্তক 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("দানিয়াল 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("দানিয়েল 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("দানি 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ben)", () => {
		const samples = [
			"দানিয়েলের পুস্তক। 1:1",
			"দানিয়েলের পুস্তক 1:1",
			"দানিয়াল 1:1",
			"দানিয়েল 1:1",
			"দানি 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ben)", () => {
		expect(p.parse("হোশেয় ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("হোশেয় ভাববাদীর পুস্তক 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("হোসিয়া 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("হোশেয় 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("হোশে 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ben)", () => {
		const samples = [
			"হোশেয় ভাববাদীর পুস্তক। 1:1",
			"হোশেয় ভাববাদীর পুস্তক 1:1",
			"হোসিয়া 1:1",
			"হোশেয় 1:1",
			"হোশে 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ben)", () => {
		expect(p.parse("যোয়েল ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("যোয়েল ভাববাদীর পুস্তক 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("যোয়েল 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("যোয়ে 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ben)", () => {
		const samples = [
			"যোয়েল ভাববাদীর পুস্তক। 1:1",
			"যোয়েল ভাববাদীর পুস্তক 1:1",
			"যোয়েল 1:1",
			"যোয়ে 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ben)", () => {
		expect(p.parse("আমোষ ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("আমোষ ভাববাদীর পুস্তক 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("আমোজ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("আমোষ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("আমোস 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("আমো 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ben)", () => {
		const samples = [
			"আমোষ ভাববাদীর পুস্তক। 1:1",
			"আমোষ ভাববাদীর পুস্তক 1:1",
			"আমোজ 1:1",
			"আমোষ 1:1",
			"আমোস 1:1",
			"আমো 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ben)", () => {
		expect(p.parse("ওবদিয় ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("ওবদিয় ভাববাদীর পুস্তক 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("ওবদিয় 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("ওব 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ben)", () => {
		const samples = [
			"ওবদিয় ভাববাদীর পুস্তক। 1:1",
			"ওবদিয় ভাববাদীর পুস্তক 1:1",
			"ওবদিয় 1:1",
			"ওব 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ben)", () => {
		expect(p.parse("যোনা ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("যোনা ভাববাদীর পুস্তক 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("ইউনুস 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("যোনা 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ben)", () => {
		const samples = [
			"যোনা ভাববাদীর পুস্তক। 1:1",
			"যোনা ভাববাদীর পুস্তক 1:1",
			"ইউনুস 1:1",
			"যোনা 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ben)", () => {
		expect(p.parse("মীখা ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("মীখা ভাববাদীর পুস্তক 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("মিকাহ্‌ 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("মিকাহ্ 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("মীখা 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ben)", () => {
		const samples = [
			"মীখা ভাববাদীর পুস্তক। 1:1",
			"মীখা ভাববাদীর পুস্তক 1:1",
			"মিকাহ্‌ 1:1",
			"মিকাহ্ 1:1",
			"মীখা 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ben)", () => {
		expect(p.parse("নহূম ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("নহূম ভাববাদীর পুস্তক 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("নাহূম 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("নহুম 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("নহূম 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("নহূ 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ben)", () => {
		const samples = [
			"নহূম ভাববাদীর পুস্তক। 1:1",
			"নহূম ভাববাদীর পুস্তক 1:1",
			"নাহূম 1:1",
			"নহুম 1:1",
			"নহূম 1:1",
			"নহূ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ben)", () => {
		expect(p.parse("হবক্‌কূক ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("হবক‌্কূক ভাববাদীর পুস্তক 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("হাবাক্কুক 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("হবক্‌কুক 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("হবক্‌কূক 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("হবক‌্কূক 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("হবককূক 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("হবক্‌ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("হবক্ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("হবক 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("হব 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ben)", () => {
		const samples = [
			"হবক্‌কূক ভাববাদীর পুস্তক। 1:1",
			"হবক‌্কূক ভাববাদীর পুস্তক 1:1",
			"হাবাক্কুক 1:1",
			"হবক্‌কুক 1:1",
			"হবক্‌কূক 1:1",
			"হবক‌্কূক 1:1",
			"হবককূক 1:1",
			"হবক্‌ 1:1",
			"হবক্ 1:1",
			"হবক 1:1",
			"হব 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ben)", () => {
		expect(p.parse("সফনিয় ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("সফনিয় ভাববাদীর পুস্তক 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("সফনিয় 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("সফ 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ben)", () => {
		const samples = [
			"সফনিয় ভাববাদীর পুস্তক। 1:1",
			"সফনিয় ভাববাদীর পুস্তক 1:1",
			"সফনিয় 1:1",
			"সফ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ben)", () => {
		expect(p.parse("হগয় ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("হগয় ভাববাদীর পুস্তক 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("হগয় 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("হগ 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ben)", () => {
		const samples = [
			"হগয় ভাববাদীর পুস্তক। 1:1",
			"হগয় ভাববাদীর পুস্তক 1:1",
			"হগয় 1:1",
			"হগ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ben)", () => {
		expect(p.parse("সখরিয় ভাববাদীর পুস্তক 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("জাকারিয়া 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("সখরিয়। 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("সখরিয় 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("জাকা 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("সখ 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ben)", () => {
		const samples = [
			"সখরিয় ভাববাদীর পুস্তক 1:1",
			"জাকারিয়া 1:1",
			"সখরিয়। 1:1",
			"সখরিয় 1:1",
			"জাকা 1:1",
			"সখ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ben)", () => {
		expect(p.parse("মালাখি ভাববাদীর পুস্তক। 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("মালাখি ভাববাদীর পুস্তক 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("মালাখি 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("মালা 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("মাল 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ben)", () => {
		const samples = [
			"মালাখি ভাববাদীর পুস্তক। 1:1",
			"মালাখি ভাববাদীর পুস্তক 1:1",
			"মালাখি 1:1",
			"মালা 1:1",
			"মাল 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ben)", () => {
		expect(p.parse("মথিলিখিত সুসমাচার 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("মথি। 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("মথি 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ben)", () => {
		const samples = [
			"মথিলিখিত সুসমাচার 1:1",
			"মথি। 1:1",
			"মথি 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ben)", () => {
		expect(p.parse("Márk-Likhita Susamácár 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("মার্কলিখিত সুসমাচার 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("মার্ক। 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("মার্ক 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Már 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ben)", () => {
		const samples = [
			"Márk-Likhita Susamácár 1:1",
			"মার্কলিখিত সুসমাচার 1:1",
			"মার্ক। 1:1",
			"মার্ক 1:1",
			"Már 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ben)", () => {
		expect(p.parse("লূকলিখিত সুসমাচার 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("লুক। 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("লুক 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("লূক 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ben)", () => {
		const samples = [
			"লূকলিখিত সুসমাচার 1:1",
			"লুক। 1:1",
			"Luk 1:1",
			"লুক 1:1",
			"লূক 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ben)", () => {
		expect(p.parse("যোহনের প্রথম পত্র 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1যোহ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 ইউহোন্না 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 যোহন। 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 যোহন 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 যোহ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 ইউ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. ইউহোন্না 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. যোহন। 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. যোহন 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. যোহ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. ইউ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("১ ইউহোন্না 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("১ যোহন। 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("১ যোহন 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("১ যোহ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("১ ইউ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("১. ইউহোন্না 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("১. যোহন। 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("১. যোহন 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("১. যোহ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("১. ইউ 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ben)", () => {
		const samples = [
			"যোহনের প্রথম পত্র 1:1",
			"1যোহ 1:1",
			"1 ইউহোন্না 1:1",
			"1 যোহন। 1:1",
			"1 যোহন 1:1",
			"1 যোহ 1:1",
			"1 ইউ 1:1",
			"1. ইউহোন্না 1:1",
			"1. যোহন। 1:1",
			"1. যোহন 1:1",
			"1. যোহ 1:1",
			"1. ইউ 1:1",
			"১ ইউহোন্না 1:1",
			"১ যোহন। 1:1",
			"১ যোহন 1:1",
			"১ যোহ 1:1",
			"১ ইউ 1:1",
			"১. ইউহোন্না 1:1",
			"১. যোহন। 1:1",
			"১. যোহন 1:1",
			"১. যোহ 1:1",
			"১. ইউ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ben)", () => {
		expect(p.parse("যোহনের দ্বিতীয় পত্র 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2যোহ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 ইউহোন্না 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 যোহন। 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 যোহন 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 যোহ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 ইউ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. ইউহোন্না 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. যোহন। 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. যোহন 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. যোহ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. ইউ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("২ ইউহোন্না 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("২ যোহন। 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("২ যোহন 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("২ যোহ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("২ ইউ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("২. ইউহোন্না 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("২. যোহন। 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("২. যোহন 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("২. যোহ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("২. ইউ 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ben)", () => {
		const samples = [
			"যোহনের দ্বিতীয় পত্র 1:1",
			"2যোহ 1:1",
			"2 ইউহোন্না 1:1",
			"2 যোহন। 1:1",
			"2 যোহন 1:1",
			"2 যোহ 1:1",
			"2 ইউ 1:1",
			"2. ইউহোন্না 1:1",
			"2. যোহন। 1:1",
			"2. যোহন 1:1",
			"2. যোহ 1:1",
			"2. ইউ 1:1",
			"২ ইউহোন্না 1:1",
			"২ যোহন। 1:1",
			"২ যোহন 1:1",
			"২ যোহ 1:1",
			"২ ইউ 1:1",
			"২. ইউহোন্না 1:1",
			"২. যোহন। 1:1",
			"২. যোহন 1:1",
			"২. যোহ 1:1",
			"২. ইউ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ben)", () => {
		expect(p.parse("যোহনের তৃতীয় পত্র 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("৩ ইউহোন্না 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 যোহন। 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 যোহন 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("৩ যোহন 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("৩ যোহ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("৩ ইউ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3যোহ 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ben)", () => {
		const samples = [
			"যোহনের তৃতীয় পত্র 1:1",
			"৩ ইউহোন্না 1:1",
			"3 যোহন। 1:1",
			"3 যোহন 1:1",
			"৩ যোহন 1:1",
			"৩ যোহ 1:1",
			"৩ ইউ 1:1",
			"3যোহ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ben)", () => {
		expect(p.parse("যোহনলিখিত সুসমাচার 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("ইউহোন্না 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("যোহন। 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("যোহন 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("যোহ 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("ইউ 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("যো 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (ben)", () => {
		const samples = [
			"যোহনলিখিত সুসমাচার 1:1",
			"ইউহোন্না 1:1",
			"যোহন। 1:1",
			"যোহন 1:1",
			"যোহ 1:1",
			"ইউ 1:1",
			"যো 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ben)", () => {
		expect(p.parse("প্রেরিতদের কার্য্য-বিবরণ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("প্রেরিতদের কার্য্য 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("প্রেরিত্‌ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("প্রেরিত। 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("প্রেরিত 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("প্রেরি 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ben)", () => {
		const samples = [
			"প্রেরিতদের কার্য্য-বিবরণ 1:1",
			"প্রেরিতদের কার্য্য 1:1",
			"প্রেরিত্‌ 1:1",
			"প্রেরিত। 1:1",
			"প্রেরিত 1:1",
			"প্রেরি 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ben)", () => {
		expect(p.parse("রোমীয়দের প্রতি পত্র 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("রোমীয়। 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("রোমীয় 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("রোমী 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("রোম 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ben)", () => {
		const samples = [
			"রোমীয়দের প্রতি পত্র 1:1",
			"রোমীয়। 1:1",
			"রোমীয় 1:1",
			"রোমী 1:1",
			"রোম 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ben)", () => {
		expect(p.parse("1 করিন্থীয়। 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 করিন্থীয় 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 করি 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 কর 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. করিন্থীয়। 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. করিন্থীয় 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. করি 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. কর 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("১ করিন্থীয়। 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("১ করিন্থীয় 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("১ করি 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("১ কর 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("১. করিন্থীয়। 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("১. করিন্থীয় 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("১. করি 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("১. কর 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("করিন্থীয়দের প্রতি প্রথম পত্র 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1করি 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ben)", () => {
		const samples = [
			"1 করিন্থীয়। 1:1",
			"1 করিন্থীয় 1:1",
			"1 করি 1:1",
			"1 কর 1:1",
			"1. করিন্থীয়। 1:1",
			"1. করিন্থীয় 1:1",
			"1. করি 1:1",
			"1. কর 1:1",
			"১ করিন্থীয়। 1:1",
			"১ করিন্থীয় 1:1",
			"১ করি 1:1",
			"১ কর 1:1",
			"১. করিন্থীয়। 1:1",
			"১. করিন্থীয় 1:1",
			"১. করি 1:1",
			"১. কর 1:1",
			"করিন্থীয়দের প্রতি প্রথম পত্র 1:1",
			"1করি 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ben)", () => {
		expect(p.parse("2 করিন্থীয়। 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 করিন্থীয় 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 করি 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 কর 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. করিন্থীয়। 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. করিন্থীয় 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. করি 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. কর 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("২ করিন্থীয়। 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("২ করিন্থীয় 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("২ করি 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("২ কর 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("২. করিন্থীয়। 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("২. করিন্থীয় 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("২. করি 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("২. কর 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("করিন্থীয়দের প্রতি দ্বিতীয় পত্র 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2করি 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("২করি 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ben)", () => {
		const samples = [
			"2 করিন্থীয়। 1:1",
			"2 করিন্থীয় 1:1",
			"2 করি 1:1",
			"2 কর 1:1",
			"2. করিন্থীয়। 1:1",
			"2. করিন্থীয় 1:1",
			"2. করি 1:1",
			"2. কর 1:1",
			"২ করিন্থীয়। 1:1",
			"২ করিন্থীয় 1:1",
			"২ করি 1:1",
			"২ কর 1:1",
			"২. করিন্থীয়। 1:1",
			"২. করিন্থীয় 1:1",
			"২. করি 1:1",
			"২. কর 1:1",
			"করিন্থীয়দের প্রতি দ্বিতীয় পত্র 1:1",
			"2করি 1:1",
			"২করি 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ben)", () => {
		expect(p.parse("কলসীয়দের প্রতি পত্র 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("কলসীয়। 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("কলসীয় 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("কল 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (ben)", () => {
		const samples = [
			"কলসীয়দের প্রতি পত্র 1:1",
			"কলসীয়। 1:1",
			"কলসীয় 1:1",
			"কল 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ben)", () => {
		expect(p.parse("গালাতীয়দের প্রতি পত্র 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("গালাতীয়। 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("গালাতীয় 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("গালা 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ben)", () => {
		const samples = [
			"গালাতীয়দের প্রতি পত্র 1:1",
			"গালাতীয়। 1:1",
			"গালাতীয় 1:1",
			"গালা 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ben)", () => {
		expect(p.parse("ইফিষীয়দের প্রতি পত্র 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("ইফিষীয়। 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("ইফিষীয় 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("ইফিসীয় 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("ইফি 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ben)", () => {
		const samples = [
			"ইফিষীয়দের প্রতি পত্র 1:1",
			"ইফিষীয়। 1:1",
			"ইফিষীয় 1:1",
			"ইফিসীয় 1:1",
			"ইফি 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ben)", () => {
		expect(p.parse("ফিলিপীয়দের প্রতি পত্র 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("ফিলিপীয়। 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("ফিলিপীয় 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("ফিলি 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ben)", () => {
		const samples = [
			"ফিলিপীয়দের প্রতি পত্র 1:1",
			"ফিলিপীয়। 1:1",
			"ফিলিপীয় 1:1",
			"ফিলি 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ben)", () => {
		expect(p.parse("1 থিষলনীকীয়। 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 থিষলনিকীয় 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 থিষলনীকীয় 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 থিষ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. থিষলনীকীয়। 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. থিষলনিকীয় 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. থিষলনীকীয় 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. থিষ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("১ থিষলনীকীয়। 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("১ থিষলনিকীয় 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("১ থিষলনীকীয় 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("১ থিষ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("১. থিষলনীকীয়। 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("১. থিষলনিকীয় 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("১. থিষলনীকীয় 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("১. থিষ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("থিষলনীকীয়দের প্রতি প্রথম পত্র 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1থিষ 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ben)", () => {
		const samples = [
			"1 থিষলনীকীয়। 1:1",
			"1 থিষলনিকীয় 1:1",
			"1 থিষলনীকীয় 1:1",
			"1 থিষ 1:1",
			"1. থিষলনীকীয়। 1:1",
			"1. থিষলনিকীয় 1:1",
			"1. থিষলনীকীয় 1:1",
			"1. থিষ 1:1",
			"১ থিষলনীকীয়। 1:1",
			"১ থিষলনিকীয় 1:1",
			"১ থিষলনীকীয় 1:1",
			"১ থিষ 1:1",
			"১. থিষলনীকীয়। 1:1",
			"১. থিষলনিকীয় 1:1",
			"১. থিষলনীকীয় 1:1",
			"১. থিষ 1:1",
			"থিষলনীকীয়দের প্রতি প্রথম পত্র 1:1",
			"1থিষ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ben)", () => {
		expect(p.parse("2 থিষলনীকীয়। 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 থিষলনিকীয় 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 থিষলনীকীয় 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 থিষ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. থিষলনীকীয়। 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. থিষলনিকীয় 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. থিষলনীকীয় 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. থিষ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("২ থিষলনীকীয়। 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("২ থিষলনিকীয় 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("২ থিষলনীকীয় 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("২ থিষ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("২. থিষলনীকীয়। 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("২. থিষলনিকীয় 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("২. থিষলনীকীয় 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("২. থিষ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("থিষলনীকীয়দের প্রতি দ্বিতীয় পত্র 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2থিষ 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ben)", () => {
		const samples = [
			"2 থিষলনীকীয়। 1:1",
			"2 থিষলনিকীয় 1:1",
			"2 থিষলনীকীয় 1:1",
			"2 থিষ 1:1",
			"2. থিষলনীকীয়। 1:1",
			"2. থিষলনিকীয় 1:1",
			"2. থিষলনীকীয় 1:1",
			"2. থিষ 1:1",
			"২ থিষলনীকীয়। 1:1",
			"২ থিষলনিকীয় 1:1",
			"২ থিষলনীকীয় 1:1",
			"২ থিষ 1:1",
			"২. থিষলনীকীয়। 1:1",
			"২. থিষলনিকীয় 1:1",
			"২. থিষলনীকীয় 1:1",
			"২. থিষ 1:1",
			"থিষলনীকীয়দের প্রতি দ্বিতীয় পত্র 1:1",
			"2থিষ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ben)", () => {
		expect(p.parse("1 তীমথিয়ে। 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 তীমথিয় 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 তিমথির 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 তিমথি 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 তিম 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 তীম 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. তীমথিয়ে। 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. তীমথিয় 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. তিমথির 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. তিমথি 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. তিম 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. তীম 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("১ তীমথিয়ে। 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("১ তীমথিয় 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("১ তিমথির 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("১ তিমথি 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("১ তিম 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("১ তীম 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("১. তীমথিয়ে। 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("১. তীমথিয় 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("১. তিমথির 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("১. তিমথি 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("১. তিম 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("১. তীম 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("তীমথিয়ের প্রতি প্রথম পত্র 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1তিম 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1তীম 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ben)", () => {
		const samples = [
			"1 তীমথিয়ে। 1:1",
			"1 তীমথিয় 1:1",
			"1 তিমথির 1:1",
			"1 তিমথি 1:1",
			"1 তিম 1:1",
			"1 তীম 1:1",
			"1. তীমথিয়ে। 1:1",
			"1. তীমথিয় 1:1",
			"1. তিমথির 1:1",
			"1. তিমথি 1:1",
			"1. তিম 1:1",
			"1. তীম 1:1",
			"১ তীমথিয়ে। 1:1",
			"১ তীমথিয় 1:1",
			"১ তিমথির 1:1",
			"১ তিমথি 1:1",
			"১ তিম 1:1",
			"১ তীম 1:1",
			"১. তীমথিয়ে। 1:1",
			"১. তীমথিয় 1:1",
			"১. তিমথির 1:1",
			"১. তিমথি 1:1",
			"১. তিম 1:1",
			"১. তীম 1:1",
			"তীমথিয়ের প্রতি প্রথম পত্র 1:1",
			"1তিম 1:1",
			"1তীম 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ben)", () => {
		expect(p.parse("2 তীমথিয়ে। 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 তীমথিয় 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 তিমথির 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 তিমথি 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 তিম 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 তীম 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. তীমথিয়ে। 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. তীমথিয় 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. তিমথির 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. তিমথি 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. তিম 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. তীম 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("২ তীমথিয়ে। 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("২ তীমথিয় 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("২ তিমথির 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("২ তিমথি 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("২ তিম 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("২ তীম 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("২. তীমথিয়ে। 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("২. তীমথিয় 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("২. তিমথির 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("২. তিমথি 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("২. তিম 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("২. তীম 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("তীমথিয়ের প্রতি দ্বিতীয় পত্র 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2তিম 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2তীম 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ben)", () => {
		const samples = [
			"2 তীমথিয়ে। 1:1",
			"2 তীমথিয় 1:1",
			"2 তিমথির 1:1",
			"2 তিমথি 1:1",
			"2 তিম 1:1",
			"2 তীম 1:1",
			"2. তীমথিয়ে। 1:1",
			"2. তীমথিয় 1:1",
			"2. তিমথির 1:1",
			"2. তিমথি 1:1",
			"2. তিম 1:1",
			"2. তীম 1:1",
			"২ তীমথিয়ে। 1:1",
			"২ তীমথিয় 1:1",
			"২ তিমথির 1:1",
			"২ তিমথি 1:1",
			"২ তিম 1:1",
			"২ তীম 1:1",
			"২. তীমথিয়ে। 1:1",
			"২. তীমথিয় 1:1",
			"২. তিমথির 1:1",
			"২. তিমথি 1:1",
			"২. তিম 1:1",
			"২. তীম 1:1",
			"তীমথিয়ের প্রতি দ্বিতীয় পত্র 1:1",
			"2তিম 1:1",
			"2তীম 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ben)", () => {
		expect(p.parse("তীতের প্রতি পত্র 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("তীতের 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("তীত। 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("তীত 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ben)", () => {
		const samples = [
			"তীতের প্রতি পত্র 1:1",
			"তীতের 1:1",
			"তীত। 1:1",
			"তীত 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ben)", () => {
		expect(p.parse("ফিলীমনের প্রতি পত্র 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("ফিলীমনে। 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("ফিলীমনের 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("ফিলীমনে 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("ফিলীমন 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("ফিলী 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ben)", () => {
		const samples = [
			"ফিলীমনের প্রতি পত্র 1:1",
			"ফিলীমনে। 1:1",
			"ফিলীমনের 1:1",
			"ফিলীমনে 1:1",
			"ফিলীমন 1:1",
			"ফিলী 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ben)", () => {
		expect(p.parse("ইব্রীয়দের প্রতি পত্র 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ইব্রীয়। 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ইব্রীয় 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ইবরানী 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("হিব্রু 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ইব্রী 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ben)", () => {
		const samples = [
			"ইব্রীয়দের প্রতি পত্র 1:1",
			"ইব্রীয়। 1:1",
			"ইব্রীয় 1:1",
			"ইবরানী 1:1",
			"হিব্রু 1:1",
			"ইব্রী 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ben)", () => {
		expect(p.parse("যাকোবের পত্র 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ইয়াকুব 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("যাকোবে। 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("যাকোবে 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("যাকোব 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("যাকো 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ben)", () => {
		const samples = [
			"যাকোবের পত্র 1:1",
			"ইয়াকুব 1:1",
			"যাকোবে। 1:1",
			"যাকোবে 1:1",
			"যাকোব 1:1",
			"যাকো 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ben)", () => {
		expect(p.parse("1 পিতর। 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 পিতর 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. পিতর। 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. পিতর 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("১ পিতর। 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("১ পিতর 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("১. পিতর। 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("১. পিতর 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("পিতরের প্রথম পত্র 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1পিত 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ben)", () => {
		const samples = [
			"1 পিতর। 1:1",
			"1 পিতর 1:1",
			"1. পিতর। 1:1",
			"1. পিতর 1:1",
			"১ পিতর। 1:1",
			"১ পিতর 1:1",
			"১. পিতর। 1:1",
			"১. পিতর 1:1",
			"পিতরের প্রথম পত্র 1:1",
			"1পিত 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ben)", () => {
		expect(p.parse("2 পিতর। 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 পিতর 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. পিতর। 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. পিতর 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("২ পিতর। 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("২ পিতর 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("২. পিতর। 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("২. পিতর 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("পিতরের দ্বিতীয় পত্র 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2পিত 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ben)", () => {
		const samples = [
			"2 পিতর। 1:1",
			"2 পিতর 1:1",
			"2. পিতর। 1:1",
			"2. পিতর 1:1",
			"২ পিতর। 1:1",
			"২ পিতর 1:1",
			"২. পিতর। 1:1",
			"২. পিতর 1:1",
			"পিতরের দ্বিতীয় পত্র 1:1",
			"2পিত 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ben)", () => {
		expect(p.parse("দ্বিতীয় বিবরণ। 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("দ্বিতীয় বিবরণ 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("দ্বি. বি. 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("দ্বি:বি: 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("দ্বি.বি. 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("দ্বিতীয় 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("দ্বি বি 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("দ্বিতী 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ben)", () => {
		const samples = [
			"দ্বিতীয় বিবরণ। 1:1",
			"দ্বিতীয় বিবরণ 1:1",
			"দ্বি. বি. 1:1",
			"দ্বি:বি: 1:1",
			"দ্বি.বি. 1:1",
			"দ্বিতীয় 1:1",
			"দ্বি বি 1:1",
			"দ্বিতী 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ben)", () => {
		expect(p.parse("যিহূদার পত্র 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("যিহূদা। 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("যিহুদা 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("যিহূদা 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("এহুদা 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("যিহূ 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ben)", () => {
		const samples = [
			"যিহূদার পত্র 1:1",
			"যিহূদা। 1:1",
			"যিহুদা 1:1",
			"যিহূদা 1:1",
			"এহুদা 1:1",
			"যিহূ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (ben)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ben)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("যোহনের প্রথম পত্র - যোহনের তৃতীয় পত্র").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("যোহনের প্রথম পত্র – যোহনের তৃতীয় পত্র").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("যোহনের প্রথম পত্র — যোহনের তৃতীয় পত্র").osis()).toEqual("1John.1-3John.1");
	});
});
