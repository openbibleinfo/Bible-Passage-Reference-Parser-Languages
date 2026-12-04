"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ium.js";

describe("Localized book Gen (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ium)", () => {
		expect(p.parse("ທິນ ເຕີ່ຍ ໂຕ້ວ 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Tin Deic Douh 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Tin teig trub 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("ทิน เต่ย โต้ว 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ium)", () => {
		const samples = [
			"ທິນ ເຕີ່ຍ ໂຕ້ວ 1:1",
			"Tin Deic Douh 1:1",
			"Tin teig trub 1:1",
			"ทิน เต่ย โต้ว 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ium)", () => {
		expect(p.parse("Cuotv I^yipv 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Zwrtq i-yipq 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("ທສວດ ອີ​ຢິ໊ບ 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("ธ้วด อี​ยิบ 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("ທສວດ ອີຢິ໊ບ 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("ธ้วด อียิบ 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ium)", () => {
		const samples = [
			"Cuotv I^yipv 1:1",
			"Zwrtq i-yipq 1:1",
			"ທສວດ ອີ​ຢິ໊ບ 1:1",
			"ธ้วด อี​ยิบ 1:1",
			"ທສວດ ອີຢິ໊ບ 1:1",
			"ธ้วด อียิบ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ium)", () => {
		expect(p.parse("le-wi 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("เล​วี 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("ເລ​ວີ 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lewi 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("เลวี 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("ເລວີ 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ium)", () => {
		const samples = [
			"le-wi 1:1",
			"เล​วี 1:1",
			"ເລ​ວີ 1:1",
			"Lewi 1:1",
			"เลวี 1:1",
			"ເລວີ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ium)", () => {
		expect(p.parse("saauq myenb 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Saauv Mienh 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("ซ้าว เมี่ยน 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("ຊ້າວ ມ່ຽນ 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (ium)", () => {
		const samples = [
			"saauq myenb 1:1",
			"Saauv Mienh 1:1",
			"ซ้าว เมี่ยน 1:1",
			"ຊ້າວ ມ່ຽນ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ium)", () => {
		expect(p.parse("Naanc Zingh Nzung 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("ໜ່ານ ຕສີ້ງ ດສູງ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("naang zivb Ruv 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("หน่าน ฒี่ง ฑูง 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ium)", () => {
		const samples = [
			"Naanc Zingh Nzung 1:1",
			"ໜ່ານ ຕສີ້ງ ດສູງ 1:1",
			"naang zivb Ruv 1:1",
			"หน่าน ฒี่ง ฑูง 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ium)", () => {
		expect(p.parse("Laauc Yaangh 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("laaug yaavb 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("หล่าว ย่าง 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("ຫລ່າວ ຢ້າງ 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ium)", () => {
		const samples = [
			"Laauc Yaangh 1:1",
			"laaug yaavb 1:1",
			"หล่าว ย่าง 1:1",
			"ຫລ່າວ ຢ້າງ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ium)", () => {
		expect(p.parse("Nzamc Leiz-Latc 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("หฑั่ม เล์ย-หลัด 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("ດສ່ຳ ເລີ໌ຍ-ຫລັດ 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Ramg leib latg 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ium)", () => {
		const samples = [
			"Nzamc Leiz-Latc 1:1",
			"หฑั่ม เล์ย-หลัด 1:1",
			"ດສ່ຳ ເລີ໌ຍ-ຫລັດ 1:1",
			"Ramg leib latg 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ium)", () => {
		expect(p.parse("yo-su-waa 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yo^su^waa 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("โย​ซู​วา 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("ໂຢ​ຊູ​ວາ 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("โยซูวา 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("ໂຢຊູວາ 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ium)", () => {
		const samples = [
			"yo-su-waa 1:1",
			"Yo^su^waa 1:1",
			"โย​ซู​วา 1:1",
			"ໂຢ​ຊູ​ວາ 1:1",
			"โยซูวา 1:1",
			"ໂຢຊູວາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ium)", () => {
		expect(p.parse("Domh Jien 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("tomb Jyen 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("ต้ม เจียน 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("ຕົ້ມ ຈຽນ 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ium)", () => {
		const samples = [
			"Domh Jien 1:1",
			"tomb Jyen 1:1",
			"ต้ม เจียน 1:1",
			"ຕົ້ມ ຈຽນ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ium)", () => {
		expect(p.parse("lu-Te 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Lu^te 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("ลู​เท 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("ລູ​ເທ 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("ลูเท 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("ລູເທ 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ium)", () => {
		const samples = [
			"lu-Te 1:1",
			"Lu^te 1:1",
			"ลู​เท 1:1",
			"ລູ​ເທ 1:1",
			"ลูเท 1:1",
			"ລູເທ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ium)", () => {
		expect(p.parse("i-saa-yaa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("I^saa^yaa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("อิ​สะ​ยา 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("ອິ​ສະ​ຢາ 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("อิสะยา 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("ອິສະຢາ 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ium)", () => {
		const samples = [
			"i-saa-yaa 1:1",
			"I^saa^yaa 1:1",
			"อิ​สะ​ยา 1:1",
			"ອິ​ສະ​ຢາ 1:1",
			"อิสะยา 1:1",
			"ອິສະຢາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ium)", () => {
		expect(p.parse("1 saa-mu-en 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Saa^mu^en 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 ซา​มู​เอน 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 ຊາ​ມູ​ເອນ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 ซามูเอน 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 ຊາມູເອນ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. saa-mu-en 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Saa^mu^en 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. ซา​มู​เอน 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. ຊາ​ມູ​ເອນ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. ซามูเอน 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. ຊາມູເອນ 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ium)", () => {
		const samples = [
			"1 saa-mu-en 1:1",
			"1 Saa^mu^en 1:1",
			"1 ซา​มู​เอน 1:1",
			"1 ຊາ​ມູ​ເອນ 1:1",
			"1 ซามูเอน 1:1",
			"1 ຊາມູເອນ 1:1",
			"1. saa-mu-en 1:1",
			"1. Saa^mu^en 1:1",
			"1. ซา​มู​เอน 1:1",
			"1. ຊາ​ມູ​ເອນ 1:1",
			"1. ซามูเอน 1:1",
			"1. ຊາມູເອນ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ium)", () => {
		expect(p.parse("2 saa-mu-en 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Saa^mu^en 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 ซา​มู​เอน 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 ຊາ​ມູ​ເອນ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 ซามูเอน 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 ຊາມູເອນ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. saa-mu-en 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Saa^mu^en 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. ซา​มู​เอน 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. ຊາ​ມູ​ເອນ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. ซามูเอน 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. ຊາມູເອນ 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ium)", () => {
		const samples = [
			"2 saa-mu-en 1:1",
			"2 Saa^mu^en 1:1",
			"2 ซา​มู​เอน 1:1",
			"2 ຊາ​ມູ​ເອນ 1:1",
			"2 ซามูเอน 1:1",
			"2 ຊາມູເອນ 1:1",
			"2. saa-mu-en 1:1",
			"2. Saa^mu^en 1:1",
			"2. ซา​มู​เอน 1:1",
			"2. ຊາ​ມູ​ເອນ 1:1",
			"2. ซามูเอน 1:1",
			"2. ຊາມູເອນ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ium)", () => {
		expect(p.parse("1 Hungh Douh 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 huvb trub 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 ฮู่ง โต้ว 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 ຮູ່ງ ໂຕ້ວ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Hungh Douh 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. huvb trub 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. ฮู่ง โต้ว 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. ຮູ່ງ ໂຕ້ວ 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ium)", () => {
		const samples = [
			"1 Hungh Douh 1:1",
			"1 huvb trub 1:1",
			"1 ฮู่ง โต้ว 1:1",
			"1 ຮູ່ງ ໂຕ້ວ 1:1",
			"1. Hungh Douh 1:1",
			"1. huvb trub 1:1",
			"1. ฮู่ง โต้ว 1:1",
			"1. ຮູ່ງ ໂຕ້ວ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ium)", () => {
		expect(p.parse("2 Hungh Douh 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 huvb trub 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 ฮู่ง โต้ว 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 ຮູ່ງ ໂຕ້ວ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Hungh Douh 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. huvb trub 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. ฮู่ง โต้ว 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. ຮູ່ງ ໂຕ້ວ 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ium)", () => {
		const samples = [
			"2 Hungh Douh 1:1",
			"2 huvb trub 1:1",
			"2 ฮู่ง โต้ว 1:1",
			"2 ຮູ່ງ ໂຕ້ວ 1:1",
			"2. Hungh Douh 1:1",
			"2. huvb trub 1:1",
			"2. ฮู่ง โต้ว 1:1",
			"2. ຮູ່ງ ໂຕ້ວ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ium)", () => {
		expect(p.parse("1 ຕສຸ້ນ ຕ່ອຍ ໂຕ້ວ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 zunb txig trub 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Zunh Doic Douh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 ฒุ่น ต่อย โต้ว 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. ຕສຸ້ນ ຕ່ອຍ ໂຕ້ວ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. zunb txig trub 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Zunh Doic Douh 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. ฒุ่น ต่อย โต้ว 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ium)", () => {
		const samples = [
			"1 ຕສຸ້ນ ຕ່ອຍ ໂຕ້ວ 1:1",
			"1 zunb txig trub 1:1",
			"1 Zunh Doic Douh 1:1",
			"1 ฒุ่น ต่อย โต้ว 1:1",
			"1. ຕສຸ້ນ ຕ່ອຍ ໂຕ້ວ 1:1",
			"1. zunb txig trub 1:1",
			"1. Zunh Doic Douh 1:1",
			"1. ฒุ่น ต่อย โต้ว 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ium)", () => {
		expect(p.parse("2 ຕສຸ້ນ ຕ່ອຍ ໂຕ້ວ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 zunb txig trub 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Zunh Doic Douh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 ฒุ่น ต่อย โต้ว 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. ຕສຸ້ນ ຕ່ອຍ ໂຕ້ວ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. zunb txig trub 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Zunh Doic Douh 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. ฒุ่น ต่อย โต้ว 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ium)", () => {
		const samples = [
			"2 ຕສຸ້ນ ຕ່ອຍ ໂຕ້ວ 1:1",
			"2 zunb txig trub 1:1",
			"2 Zunh Doic Douh 1:1",
			"2 ฒุ่น ต่อย โต้ว 1:1",
			"2. ຕສຸ້ນ ຕ່ອຍ ໂຕ້ວ 1:1",
			"2. zunb txig trub 1:1",
			"2. Zunh Doic Douh 1:1",
			"2. ฒุ่น ต่อย โต้ว 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ium)", () => {
		expect(p.parse("e-saa-laa 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("E^saa^laa 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("เอ​สะ​ลา 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("ເອ​ສະ​ລາ 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("เอสะลา 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("ເອສະລາ 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ium)", () => {
		const samples = [
			"e-saa-laa 1:1",
			"E^saa^laa 1:1",
			"เอ​สะ​ลา 1:1",
			"ເອ​ສະ​ລາ 1:1",
			"เอสะลา 1:1",
			"ເອສະລາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ium)", () => {
		expect(p.parse("ne-haa-mi 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Ne^haa^mi 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("เน​หะ​มี 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("ເນ​ຫະ​ມີ 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("เนหะมี 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("ເນຫະມີ 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ium)", () => {
		const samples = [
			"ne-haa-mi 1:1",
			"Ne^haa^mi 1:1",
			"เน​หะ​มี 1:1",
			"ເນ​ຫະ​ມີ 1:1",
			"เนหะมี 1:1",
			"ເນຫະມີ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ium)", () => {
		expect(p.parse("เอ​เซ​เท 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("ເອ​ເຊ​ເທ 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("e-se-Te 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("E^se^te 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("เอเซเท 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("ເອເຊເທ 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ium)", () => {
		const samples = [
			"เอ​เซ​เท 1:1",
			"ເອ​ເຊ​ເທ 1:1",
			"e-se-Te 1:1",
			"E^se^te 1:1",
			"เอเซเท 1:1",
			"ເອເຊເທ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ium)", () => {
		expect(p.parse("yopq 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Yopv 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("โย้บ 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("ໂຢ໊ບ 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (ium)", () => {
		const samples = [
			"yopq 1:1",
			"Yopv 1:1",
			"โย้บ 1:1",
			"ໂຢ໊ບ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ium)", () => {
		expect(p.parse("Singx Nzung 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("sivj Ruv 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("ສີງ ດສູງ 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("สีง ฑูง 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ium)", () => {
		const samples = [
			"Singx Nzung 1:1",
			"sivj Ruv 1:1",
			"ສີງ ດສູງ 1:1",
			"สีง ฑูง 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ium)", () => {
		expect(p.parse("Cong-Mengh Waac 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Zovb mevb waag 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("ທສົງ-ເມ່ງ ຫວ່າ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("ธง-เม่ง หว่า 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ium)", () => {
		const samples = [
			"Cong-Mengh Waac 1:1",
			"Zovb mevb waag 1:1",
			"ທສົງ-ເມ່ງ ຫວ່າ 1:1",
			"ธง-เม่ง หว่า 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ium)", () => {
		expect(p.parse("Gorngv Seix Zaangc 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("ກ໊ອງ ເສີຍ ຕສັ່ງ 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("kxvq seij zavg 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("ก๊อง เสย หฒั่ง 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ium)", () => {
		const samples = [
			"Gorngv Seix Zaangc 1:1",
			"ກ໊ອງ ເສີຍ ຕສັ່ງ 1:1",
			"kxvq seij zavg 1:1",
			"ก๊อง เสย หฒั่ง 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ium)", () => {
		expect(p.parse("Saa^lo^morn Nyei Nzung 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("ຊາ​ໂລ​ມອນ ເຍີຍ ດສູງ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("saa-lo-mxn Eei Ruv 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("ซา​โล​มอน เญย ฑูง 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("ຊາໂລມອນ ເຍີຍ ດສູງ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("ซาโลมอน เญย ฑูง 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (ium)", () => {
		const samples = [
			"Saa^lo^morn Nyei Nzung 1:1",
			"ຊາ​ໂລ​ມອນ ເຍີຍ ດສູງ 1:1",
			"saa-lo-mxn Eei Ruv 1:1",
			"ซา​โล​มอน เญย ฑูง 1:1",
			"ຊາໂລມອນ ເຍີຍ ດສູງ 1:1",
			"ซาโลมอน เญย ฑูง 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ium)", () => {
		expect(p.parse("ye-le-mi 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ye^le^mi 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("เย​เล​มี 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ເຢ​ເລ​ມີ 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("เยเลมี 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("ເຢເລມີ 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ium)", () => {
		const samples = [
			"ye-le-mi 1:1",
			"Ye^le^mi 1:1",
			"เย​เล​มี 1:1",
			"ເຢ​ເລ​ມີ 1:1",
			"เยเลมี 1:1",
			"ເຢເລມີ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ium)", () => {
		expect(p.parse("e-sej-Ken 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("เอ​เส​เคน 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("ເອ​ເສ​ເຄນ 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("E^se^ken 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("เอเสเคน 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("ເອເສເຄນ 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ium)", () => {
		const samples = [
			"e-sej-Ken 1:1",
			"เอ​เส​เคน 1:1",
			"ເອ​ເສ​ເຄນ 1:1",
			"E^se^ken 1:1",
			"เอเสเคน 1:1",
			"ເອເສເຄນ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ium)", () => {
		expect(p.parse("Ndaa^ni^en 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Daa-ni-en 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("ดา​นี​เอน 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("ດາ​ນີ​ເອນ 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("ดานีเอน 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("ດານີເອນ 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ium)", () => {
		const samples = [
			"Ndaa^ni^en 1:1",
			"Daa-ni-en 1:1",
			"ดา​นี​เอน 1:1",
			"ດາ​ນີ​ເອນ 1:1",
			"ดานีเอน 1:1",
			"ດານີເອນ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ium)", () => {
		expect(p.parse("ho-se-yaa 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Ho^se^yaa 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("โฮ​เซ​ยา 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("ໂຮ​ເຊ​ຢາ 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("โฮเซยา 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("ໂຮເຊຢາ 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ium)", () => {
		const samples = [
			"ho-se-yaa 1:1",
			"Ho^se^yaa 1:1",
			"โฮ​เซ​ยา 1:1",
			"ໂຮ​ເຊ​ຢາ 1:1",
			"โฮเซยา 1:1",
			"ໂຮເຊຢາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ium)", () => {
		expect(p.parse("โย​เอน 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("ໂຢ​ເອນ 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("yo-en 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yo^en 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("โยเอน 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("ໂຢເອນ 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ium)", () => {
		const samples = [
			"โย​เอน 1:1",
			"ໂຢ​ເອນ 1:1",
			"yo-en 1:1",
			"Yo^en 1:1",
			"โยเอน 1:1",
			"ໂຢເອນ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ium)", () => {
		expect(p.parse("aa-motq 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("อา​โม้ด 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Aamotv 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("อาโม้ด 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("ອາ​ມົດ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("ອາມົດ 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ium)", () => {
		const samples = [
			"aa-motq 1:1",
			"อา​โม้ด 1:1",
			"Aamotv 1:1",
			"อาโม้ด 1:1",
			"ອາ​ມົດ 1:1",
			"ອາມົດ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ium)", () => {
		expect(p.parse("O^mbaa^ndi 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("o-Baa-Di 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("โอ​บา​ดี 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("ໂອ​ບາ​ດີ 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("โอบาดี 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("ໂອບາດີ 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ium)", () => {
		const samples = [
			"O^mbaa^ndi 1:1",
			"o-Baa-Di 1:1",
			"โอ​บา​ดี 1:1",
			"ໂອ​ບາ​ດີ 1:1",
			"โอบาดี 1:1",
			"ໂອບາດີ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ium)", () => {
		expect(p.parse("yo-naa 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yonaa 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("โย​นา 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("ໂຢ​ນາ 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("โยนา 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("ໂຢນາ 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ium)", () => {
		const samples = [
			"yo-naa 1:1",
			"Yonaa 1:1",
			"โย​นา 1:1",
			"ໂຢ​ນາ 1:1",
			"โยนา 1:1",
			"ໂຢນາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ium)", () => {
		expect(p.parse("mi-Kaa 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mikaa 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("มี​คา 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("ມີ​ຄາ 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("มีคา 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("ມີຄາ 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ium)", () => {
		const samples = [
			"mi-Kaa 1:1",
			"Mikaa 1:1",
			"มี​คา 1:1",
			"ມີ​ຄາ 1:1",
			"มีคา 1:1",
			"ມີຄາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ium)", () => {
		expect(p.parse("naa-hum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Naa^hum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("นา​ฮูม 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ນາ​ຮູມ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("นาฮูม 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("ນາຮູມ 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ium)", () => {
		const samples = [
			"naa-hum 1:1",
			"Naa^hum 1:1",
			"นา​ฮูม 1:1",
			"ນາ​ຮູມ 1:1",
			"นาฮูม 1:1",
			"ນາຮູມ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ium)", () => {
		expect(p.parse("Haa^mbaa^gukc 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("haa-Baa-kukg 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("ฮา​บา​กุก 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("ຮາ​ບາ​ກຸກ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("ฮาบากุก 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("ຮາບາກຸກ 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ium)", () => {
		const samples = [
			"Haa^mbaa^gukc 1:1",
			"haa-Baa-kukg 1:1",
			"ฮา​บา​กุก 1:1",
			"ຮາ​ບາ​ກຸກ 1:1",
			"ฮาบากุก 1:1",
			"ຮາບາກຸກ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ium)", () => {
		expect(p.parse("sej-fan-yaa 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Se^fan^yaa 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("เส​ฟัน​ยา 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ເສ​ຟັນ​ຢາ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("เสฟันยา 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("ເສຟັນຢາ 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ium)", () => {
		const samples = [
			"sej-fan-yaa 1:1",
			"Se^fan^yaa 1:1",
			"เส​ฟัน​ยา 1:1",
			"ເສ​ຟັນ​ຢາ 1:1",
			"เสฟันยา 1:1",
			"ເສຟັນຢາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ium)", () => {
		expect(p.parse("hakq-kai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hakv^gai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("ฮัก​ไก 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("ຮັກ​ໄກ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("ฮักไก 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("ຮັກໄກ 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ium)", () => {
		const samples = [
			"hakq-kai 1:1",
			"Hakv^gai 1:1",
			"ฮัก​ไก 1:1",
			"ຮັກ​ໄກ 1:1",
			"ฮักไก 1:1",
			"ຮັກໄກ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ium)", () => {
		expect(p.parse("sej-Kaa-li-yaa 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Se^kaa^li^yaa 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("เส​คา​ลิ​ยา 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("ເສ​ຄາ​ລິ​ຢາ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("เสคาลิยา 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("ເສຄາລິຢາ 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ium)", () => {
		const samples = [
			"sej-Kaa-li-yaa 1:1",
			"Se^kaa^li^yaa 1:1",
			"เส​คา​ลิ​ยา 1:1",
			"ເສ​ຄາ​ລິ​ຢາ 1:1",
			"เสคาลิยา 1:1",
			"ເສຄາລິຢາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ium)", () => {
		expect(p.parse("maa-laa-Ki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Maa^laa^ki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("มา​ลา​คี 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("ມາ​ລາ​ຄີ 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("มาลาคี 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("ມາລາຄີ 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ium)", () => {
		const samples = [
			"maa-laa-Ki 1:1",
			"Maa^laa^ki 1:1",
			"มา​ลา​คี 1:1",
			"ມາ​ລາ​ຄີ 1:1",
			"มาลาคี 1:1",
			"ມາລາຄີ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ium)", () => {
		expect(p.parse("matq-Taai 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matv^taai 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("มัด​ทาย 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("ມັດ​ທາຍ 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("มัดทาย 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("ມັດທາຍ 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ium)", () => {
		const samples = [
			"matq-Taai 1:1",
			"Matv^taai 1:1",
			"มัด​ทาย 1:1",
			"ມັດ​ທາຍ 1:1",
			"มัดทาย 1:1",
			"ມັດທາຍ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ium)", () => {
		expect(p.parse("maa-Ko 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Maako 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("มา​โค 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("ມາ​ໂຄ 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("มาโค 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("ມາໂຄ 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ium)", () => {
		const samples = [
			"maa-Ko 1:1",
			"Maako 1:1",
			"มา​โค 1:1",
			"ມາ​ໂຄ 1:1",
			"มาโค 1:1",
			"ມາໂຄ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ium)", () => {
		expect(p.parse("lu-kaa 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lugaa 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("ลู​กา 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("ລູ​ກາ 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("ลูกา 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("ລູກາ 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ium)", () => {
		const samples = [
			"lu-kaa 1:1",
			"Lugaa 1:1",
			"ลู​กา 1:1",
			"ລູ​ກາ 1:1",
			"ลูกา 1:1",
			"ລູກາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ium)", () => {
		expect(p.parse("1 yo-han 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yo^han 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 โย​ฮัน 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 ໂຢ​ຮັນ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 โยฮัน 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 ໂຢຮັນ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. yo-han 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yo^han 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. โย​ฮัน 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. ໂຢ​ຮັນ 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. โยฮัน 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. ໂຢຮັນ 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ium)", () => {
		const samples = [
			"1 yo-han 1:1",
			"1 Yo^han 1:1",
			"1 โย​ฮัน 1:1",
			"1 ໂຢ​ຮັນ 1:1",
			"1 โยฮัน 1:1",
			"1 ໂຢຮັນ 1:1",
			"1. yo-han 1:1",
			"1. Yo^han 1:1",
			"1. โย​ฮัน 1:1",
			"1. ໂຢ​ຮັນ 1:1",
			"1. โยฮัน 1:1",
			"1. ໂຢຮັນ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ium)", () => {
		expect(p.parse("2 yo-han 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yo^han 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 โย​ฮัน 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 ໂຢ​ຮັນ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 โยฮัน 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 ໂຢຮັນ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. yo-han 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yo^han 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. โย​ฮัน 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. ໂຢ​ຮັນ 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. โยฮัน 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. ໂຢຮັນ 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ium)", () => {
		const samples = [
			"2 yo-han 1:1",
			"2 Yo^han 1:1",
			"2 โย​ฮัน 1:1",
			"2 ໂຢ​ຮັນ 1:1",
			"2 โยฮัน 1:1",
			"2 ໂຢຮັນ 1:1",
			"2. yo-han 1:1",
			"2. Yo^han 1:1",
			"2. โย​ฮัน 1:1",
			"2. ໂຢ​ຮັນ 1:1",
			"2. โยฮัน 1:1",
			"2. ໂຢຮັນ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ium)", () => {
		expect(p.parse("3 yo-han 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yo^han 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 โย​ฮัน 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 ໂຢ​ຮັນ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 โยฮัน 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 ໂຢຮັນ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. yo-han 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Yo^han 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. โย​ฮัน 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. ໂຢ​ຮັນ 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. โยฮัน 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. ໂຢຮັນ 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ium)", () => {
		const samples = [
			"3 yo-han 1:1",
			"3 Yo^han 1:1",
			"3 โย​ฮัน 1:1",
			"3 ໂຢ​ຮັນ 1:1",
			"3 โยฮัน 1:1",
			"3 ໂຢຮັນ 1:1",
			"3. yo-han 1:1",
			"3. Yo^han 1:1",
			"3. โย​ฮัน 1:1",
			"3. ໂຢ​ຮັນ 1:1",
			"3. โยฮัน 1:1",
			"3. ໂຢຮັນ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ium)", () => {
		expect(p.parse("yo-han 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yo^han 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("โย​ฮัน 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("ໂຢ​ຮັນ 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("โยฮัน 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("ໂຢຮັນ 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (ium)", () => {
		const samples = [
			"yo-han 1:1",
			"Yo^han 1:1",
			"โย​ฮัน 1:1",
			"ໂຢ​ຮັນ 1:1",
			"โยฮัน 1:1",
			"ໂຢຮັນ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ium)", () => {
		expect(p.parse("Gong-Zoh 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("kovb zob 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("ກົງ-ໂຕສ້ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("กง-โฒ่ 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ium)", () => {
		const samples = [
			"Gong-Zoh 1:1",
			"kovb zob 1:1",
			"ກົງ-ໂຕສ້ 1:1",
			"กง-โฒ่ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ium)", () => {
		expect(p.parse("lo-maa 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Lomaa 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("โล​มา 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("ໂລ​ມາ 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("โลมา 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("ໂລມາ 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ium)", () => {
		const samples = [
			"lo-maa 1:1",
			"Lomaa 1:1",
			"โล​มา 1:1",
			"ໂລ​ມາ 1:1",
			"โลมา 1:1",
			"ໂລມາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ium)", () => {
		expect(p.parse("1 Ko-lin-To 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Ko^lin^to 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 โค​ลิน​โท 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 ໂຄ​ລິນ​ໂທ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 โคลินโท 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 ໂຄລິນໂທ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Ko-lin-To 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Ko^lin^to 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. โค​ลิน​โท 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. ໂຄ​ລິນ​ໂທ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. โคลินโท 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. ໂຄລິນໂທ 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ium)", () => {
		const samples = [
			"1 Ko-lin-To 1:1",
			"1 Ko^lin^to 1:1",
			"1 โค​ลิน​โท 1:1",
			"1 ໂຄ​ລິນ​ໂທ 1:1",
			"1 โคลินโท 1:1",
			"1 ໂຄລິນໂທ 1:1",
			"1. Ko-lin-To 1:1",
			"1. Ko^lin^to 1:1",
			"1. โค​ลิน​โท 1:1",
			"1. ໂຄ​ລິນ​ໂທ 1:1",
			"1. โคลินโท 1:1",
			"1. ໂຄລິນໂທ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ium)", () => {
		expect(p.parse("2 Ko-lin-To 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Ko^lin^to 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 โค​ลิน​โท 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 ໂຄ​ລິນ​ໂທ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 โคลินโท 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 ໂຄລິນໂທ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Ko-lin-To 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Ko^lin^to 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. โค​ลิน​โท 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. ໂຄ​ລິນ​ໂທ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. โคลินโท 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. ໂຄລິນໂທ 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ium)", () => {
		const samples = [
			"2 Ko-lin-To 1:1",
			"2 Ko^lin^to 1:1",
			"2 โค​ลิน​โท 1:1",
			"2 ໂຄ​ລິນ​ໂທ 1:1",
			"2 โคลินโท 1:1",
			"2 ໂຄລິນໂທ 1:1",
			"2. Ko-lin-To 1:1",
			"2. Ko^lin^to 1:1",
			"2. โค​ลิน​โท 1:1",
			"2. ໂຄ​ລິນ​ໂທ 1:1",
			"2. โคลินโท 1:1",
			"2. ໂຄລິນໂທ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ium)", () => {
		expect(p.parse("Ko-lo-sij 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Ko^lo^si 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("โค​โล​สี 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("ໂຄ​ໂລ​ສີ 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("โคโลสี 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("ໂຄໂລສີ 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (ium)", () => {
		const samples = [
			"Ko-lo-sij 1:1",
			"Ko^lo^si 1:1",
			"โค​โล​สี 1:1",
			"ໂຄ​ໂລ​ສີ 1:1",
			"โคโลสี 1:1",
			"ໂຄໂລສີ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ium)", () => {
		expect(p.parse("Gaa^laa^tie 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("kaa-laa-Tia 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("กา​ลา​เทีย 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("ກາ​ລາ​ເທຍ 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("กาลาเทีย 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("ກາລາເທຍ 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ium)", () => {
		const samples = [
			"Gaa^laa^tie 1:1",
			"kaa-laa-Tia 1:1",
			"กา​ลา​เทีย 1:1",
			"ກາ​ລາ​ເທຍ 1:1",
			"กาลาเทีย 1:1",
			"ກາລາເທຍ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ium)", () => {
		expect(p.parse("เอ​เฟ​โซ 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("ເອ​ເຟ​ໂຊ 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("e-fe-so 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("E^fe^so 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("เอเฟโซ 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("ເອເຟໂຊ 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ium)", () => {
		const samples = [
			"เอ​เฟ​โซ 1:1",
			"ເອ​ເຟ​ໂຊ 1:1",
			"e-fe-so 1:1",
			"E^fe^so 1:1",
			"เอเฟโซ 1:1",
			"ເອເຟໂຊ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ium)", () => {
		expect(p.parse("fi-lipq-Pxi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fi^lipv^poi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("ฟี​ลิบ​พอย 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("ຟີ​ລິບ​ພອຍ 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("ฟีลิบพอย 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("ຟີລິບພອຍ 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ium)", () => {
		const samples = [
			"fi-lipq-Pxi 1:1",
			"Fi^lipv^poi 1:1",
			"ฟี​ลิบ​พอย 1:1",
			"ຟີ​ລິບ​ພອຍ 1:1",
			"ฟีลิบพอย 1:1",
			"ຟີລິບພອຍ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ium)", () => {
		expect(p.parse("1 Te-saa-lo-ni-kaa 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Te^saa^lo^ni^gaa 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 เท​สะ​โล​นิ​กา 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 ເທ​ສະ​ໂລ​ນິ​ກາ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 เทสะโลนิกา 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 ເທສະໂລນິກາ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Te-saa-lo-ni-kaa 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Te^saa^lo^ni^gaa 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. เท​สะ​โล​นิ​กา 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. ເທ​ສະ​ໂລ​ນິ​ກາ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. เทสะโลนิกา 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. ເທສະໂລນິກາ 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ium)", () => {
		const samples = [
			"1 Te-saa-lo-ni-kaa 1:1",
			"1 Te^saa^lo^ni^gaa 1:1",
			"1 เท​สะ​โล​นิ​กา 1:1",
			"1 ເທ​ສະ​ໂລ​ນິ​ກາ 1:1",
			"1 เทสะโลนิกา 1:1",
			"1 ເທສະໂລນິກາ 1:1",
			"1. Te-saa-lo-ni-kaa 1:1",
			"1. Te^saa^lo^ni^gaa 1:1",
			"1. เท​สะ​โล​นิ​กา 1:1",
			"1. ເທ​ສະ​ໂລ​ນິ​ກາ 1:1",
			"1. เทสะโลนิกา 1:1",
			"1. ເທສະໂລນິກາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ium)", () => {
		expect(p.parse("2 Te-saa-lo-ni-kaa 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Te^saa^lo^ni^gaa 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 เท​สะ​โล​นิ​กา 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 ເທ​ສະ​ໂລ​ນິ​ກາ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 เทสะโลนิกา 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 ເທສະໂລນິກາ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Te-saa-lo-ni-kaa 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Te^saa^lo^ni^gaa 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. เท​สะ​โล​นิ​กา 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. ເທ​ສະ​ໂລ​ນິ​ກາ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. เทสะโลนิกา 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. ເທສະໂລນິກາ 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ium)", () => {
		const samples = [
			"2 Te-saa-lo-ni-kaa 1:1",
			"2 Te^saa^lo^ni^gaa 1:1",
			"2 เท​สะ​โล​นิ​กา 1:1",
			"2 ເທ​ສະ​ໂລ​ນິ​ກາ 1:1",
			"2 เทสะโลนิกา 1:1",
			"2 ເທສະໂລນິກາ 1:1",
			"2. Te-saa-lo-ni-kaa 1:1",
			"2. Te^saa^lo^ni^gaa 1:1",
			"2. เท​สะ​โล​นิ​กา 1:1",
			"2. ເທ​ສະ​ໂລ​ນິ​ກາ 1:1",
			"2. เทสะโลนิกา 1:1",
			"2. ເທສະໂລນິກາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ium)", () => {
		expect(p.parse("1 Ti-mo-Tai 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Ti^mo^tai 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 ทิ​โม​ไท 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 ທິ​ໂມ​ໄທ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 ทิโมไท 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 ທິໂມໄທ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Ti-mo-Tai 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Ti^mo^tai 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. ทิ​โม​ไท 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. ທິ​ໂມ​ໄທ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. ทิโมไท 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. ທິໂມໄທ 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ium)", () => {
		const samples = [
			"1 Ti-mo-Tai 1:1",
			"1 Ti^mo^tai 1:1",
			"1 ทิ​โม​ไท 1:1",
			"1 ທິ​ໂມ​ໄທ 1:1",
			"1 ทิโมไท 1:1",
			"1 ທິໂມໄທ 1:1",
			"1. Ti-mo-Tai 1:1",
			"1. Ti^mo^tai 1:1",
			"1. ทิ​โม​ไท 1:1",
			"1. ທິ​ໂມ​ໄທ 1:1",
			"1. ทิโมไท 1:1",
			"1. ທິໂມໄທ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ium)", () => {
		expect(p.parse("2 Ti-mo-Tai 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Ti^mo^tai 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 ทิ​โม​ไท 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 ທິ​ໂມ​ໄທ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 ทิโมไท 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 ທິໂມໄທ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Ti-mo-Tai 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Ti^mo^tai 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. ทิ​โม​ไท 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. ທິ​ໂມ​ໄທ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. ทิโมไท 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. ທິໂມໄທ 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ium)", () => {
		const samples = [
			"2 Ti-mo-Tai 1:1",
			"2 Ti^mo^tai 1:1",
			"2 ทิ​โม​ไท 1:1",
			"2 ທິ​ໂມ​ໄທ 1:1",
			"2 ทิโมไท 1:1",
			"2 ທິໂມໄທ 1:1",
			"2. Ti-mo-Tai 1:1",
			"2. Ti^mo^tai 1:1",
			"2. ทิ​โม​ไท 1:1",
			"2. ທິ​ໂມ​ໄທ 1:1",
			"2. ทิโมไท 1:1",
			"2. ທິໂມໄທ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ium)", () => {
		expect(p.parse("Ti-tatg 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tidatc 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("ทิ​ตัด 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("ທິ​ຕັດ 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("ทิตัด 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("ທິຕັດ 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ium)", () => {
		const samples = [
			"Ti-tatg 1:1",
			"Tidatc 1:1",
			"ทิ​ตัด 1:1",
			"ທິ​ຕັດ 1:1",
			"ทิตัด 1:1",
			"ທິຕັດ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ium)", () => {
		expect(p.parse("fi-le-mon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fi^le^mon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("ฟี​เล​โมน 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("ຟີ​ເລ​ມົນ 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("ฟีเลโมน 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("ຟີເລມົນ 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ium)", () => {
		const samples = [
			"fi-le-mon 1:1",
			"Fi^le^mon 1:1",
			"ฟี​เล​โมน 1:1",
			"ຟີ​ເລ​ມົນ 1:1",
			"ฟีเลโมน 1:1",
			"ຟີເລມົນ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ium)", () => {
		expect(p.parse("hipq-lu 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hipv^lu 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ฮิบ​ลู 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ຮິບ​ລູ 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ฮิบลู 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ຮິບລູ 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ium)", () => {
		const samples = [
			"hipq-lu 1:1",
			"Hipv^lu 1:1",
			"ฮิบ​ลู 1:1",
			"ຮິບ​ລູ 1:1",
			"ฮิบลู 1:1",
			"ຮິບລູ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ium)", () => {
		expect(p.parse("yaa-kxpg 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yaagorpc 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ยา​กอบ 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ຢາ​ກອບ 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ยากอบ 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("ຢາກອບ 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ium)", () => {
		const samples = [
			"yaa-kxpg 1:1",
			"Yaagorpc 1:1",
			"ยา​กอบ 1:1",
			"ຢາ​ກອບ 1:1",
			"ยากอบ 1:1",
			"ຢາກອບ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ium)", () => {
		expect(p.parse("1 pi-te 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 ปี​เต 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 ປີ​ເຕ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Bide 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 ปีเต 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 ປີເຕ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. pi-te 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. ปี​เต 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. ປີ​ເຕ 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Bide 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. ปีเต 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. ປີເຕ 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ium)", () => {
		const samples = [
			"1 pi-te 1:1",
			"1 ปี​เต 1:1",
			"1 ປີ​ເຕ 1:1",
			"1 Bide 1:1",
			"1 ปีเต 1:1",
			"1 ປີເຕ 1:1",
			"1. pi-te 1:1",
			"1. ปี​เต 1:1",
			"1. ປີ​ເຕ 1:1",
			"1. Bide 1:1",
			"1. ปีเต 1:1",
			"1. ປີເຕ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ium)", () => {
		expect(p.parse("2 pi-te 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 ปี​เต 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 ປີ​ເຕ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Bide 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 ปีเต 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 ປີເຕ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. pi-te 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. ปี​เต 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. ປີ​ເຕ 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Bide 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. ปีเต 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. ປີເຕ 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ium)", () => {
		const samples = [
			"2 pi-te 1:1",
			"2 ปี​เต 1:1",
			"2 ປີ​ເຕ 1:1",
			"2 Bide 1:1",
			"2 ปีเต 1:1",
			"2 ປີເຕ 1:1",
			"2. pi-te 1:1",
			"2. ปี​เต 1:1",
			"2. ປີ​ເຕ 1:1",
			"2. Bide 1:1",
			"2. ปีเต 1:1",
			"2. ປີເຕ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ium)", () => {
		expect(p.parse("Yiu^ndaa 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("yiu-Daa 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("ยิว​ดา 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("ຢິວ​ດາ 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("ยิวดา 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("ຢິວດາ 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ium)", () => {
		const samples = [
			"Yiu^ndaa 1:1",
			"yiu-Daa 1:1",
			"ยิว​ดา 1:1",
			"ຢິວ​ດາ 1:1",
			"ยิวดา 1:1",
			"ຢິວດາ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (ium)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ium)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 yo-han - 3 yo-han").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 yo-han – 3 yo-han").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1 yo-han — 3 yo-han").osis()).toEqual("1John.1-3John.1");
	});
});
