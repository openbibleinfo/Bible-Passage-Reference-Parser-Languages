"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hun.js";

describe("Localized book Gen (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hun)", () => {
		expect(p.parse("Első Mózes 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Első. Mózes 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1 Mózes 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1. Mózes 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("I Mózes 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("I. Mózes 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Teremtés 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Mózes I 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1 Móz 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("1 Mz 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gen 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Ter 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hun)", () => {
		const samples = [
			"Első Mózes 1:1",
			"Első. Mózes 1:1",
			"1 Mózes 1:1",
			"1. Mózes 1:1",
			"I Mózes 1:1",
			"I. Mózes 1:1",
			"Teremtés 1:1",
			"Mózes I 1:1",
			"1 Móz 1:1",
			"1 Mz 1:1",
			"Gen 1:1",
			"Ter 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hun)", () => {
		expect(p.parse("Második Mózes 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Második. Mózes 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2 Mózes 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2. Mózes 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("II Mózes 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("II. Mózes 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Kivonulás 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mózes II 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2 Móz 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("2 Mz 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exod 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Kiv 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hun)", () => {
		const samples = [
			"Második Mózes 1:1",
			"Második. Mózes 1:1",
			"2 Mózes 1:1",
			"2. Mózes 1:1",
			"II Mózes 1:1",
			"II. Mózes 1:1",
			"Kivonulás 1:1",
			"Mózes II 1:1",
			"2 Móz 1:1",
			"2 Mz 1:1",
			"Exod 1:1",
			"Kiv 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hun)", () => {
		expect(p.parse("Harmadik Mózes 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Harmadik. Mózes 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3 Mózes 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3. Mózes 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("III Mózes 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("III. Mózes 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Mózes III 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Leviták 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3 Móz 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("3 Mz 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lev 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hun)", () => {
		const samples = [
			"Harmadik Mózes 1:1",
			"Harmadik. Mózes 1:1",
			"3 Mózes 1:1",
			"3. Mózes 1:1",
			"III Mózes 1:1",
			"III. Mózes 1:1",
			"Mózes III 1:1",
			"Leviták 1:1",
			"3 Móz 1:1",
			"3 Mz 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hun)", () => {
		expect(p.parse("4 Mózes 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4. Mózes 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("IV Mózes 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("IV. Mózes 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Mózes IV 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Számok 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4 Móz 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("4 Mz 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Szám 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Num 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (hun)", () => {
		const samples = [
			"4 Mózes 1:1",
			"4. Mózes 1:1",
			"IV Mózes 1:1",
			"IV. Mózes 1:1",
			"Mózes IV 1:1",
			"Számok 1:1",
			"4 Móz 1:1",
			"4 Mz 1:1",
			"Szám 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bel (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (hun)", () => {
		expect(p.parse("Baál és a sárkány 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bél és a sárkány 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bél 1:1").osis()).toEqual("Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (hun)", () => {
		const samples = [
			"Baál és a sárkány 1:1",
			"Bél és a sárkány 1:1",
			"Bel 1:1",
			"Bél 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Wis (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (hun)", () => {
		expect(p.parse("Salamon bölcsessége 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Bölcsesség 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Bölcs 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wis 1:1").osis()).toEqual("Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (hun)", () => {
		const samples = [
			"Salamon bölcsessége 1:1",
			"Bölcsesség 1:1",
			"Bölcs 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hun)", () => {
		expect(p.parse("Jeremiás siralmai 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Jeremiás sir 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Siralmak 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Siralm 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Siral 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lam 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hun)", () => {
		const samples = [
			"Jeremiás siralmai 1:1",
			"Jeremiás sir 1:1",
			"Siralmak 1:1",
			"Siralm 1:1",
			"Siral 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sir (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (hun)", () => {
		expect(p.parse("Sirák bölcsessége 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Ecclesiasticus 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sirák fia 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sir 1:1").osis()).toEqual("Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (hun)", () => {
		const samples = [
			"Sirák bölcsessége 1:1",
			"Ecclesiasticus 1:1",
			"Sirák fia 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book EpJer (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (hun)", () => {
		expect(p.parse("Jeremiás levele 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("EpJer 1:1").osis()).toEqual("EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (hun)", () => {
		const samples = [
			"Jeremiás levele 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hun)", () => {
		expect(p.parse("János jelenései 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Apokalipszis 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Jelenések 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Jel 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Rev 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hun)", () => {
		const samples = [
			"János jelenései 1:1",
			"Apokalipszis 1:1",
			"Jelenések 1:1",
			"Jel 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrMan (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (hun)", () => {
		expect(p.parse("Manassé imádsága 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manassze imája 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("PrMan 1:1").osis()).toEqual("PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (hun)", () => {
		const samples = [
			"Manassé imádsága 1:1",
			"Manassze imája 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hun)", () => {
		expect(p.parse("Második törvénykönyv 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Mózes ötödik könyve 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5 Mózes 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Mózes V 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5 Móz 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("MTörv 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("5 Mz 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deut 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hun)", () => {
		const samples = [
			"Második törvénykönyv 1:1",
			"Mózes ötödik könyve 1:1",
			"5 Mózes 1:1",
			"Mózes V 1:1",
			"5 Móz 1:1",
			"MTörv 1:1",
			"5 Mz 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hun)", () => {
		expect(p.parse("Józsué 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Josh 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Józs 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hun)", () => {
		const samples = [
			"Józsué 1:1",
			"Josh 1:1",
			"Józs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hun)", () => {
		expect(p.parse("Bírák 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Judg 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Bír 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hun)", () => {
		const samples = [
			"Bírák 1:1",
			"Judg 1:1",
			"Bír 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hun)", () => {
		expect(p.parse("Ruth 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rut 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hun)", () => {
		const samples = [
			"Ruth 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Esd (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (hun)", () => {
		expect(p.parse("Első Ezdrás 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Első. Ezdrás 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Ezdrás 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Ezdrás 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I Ezdrás 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I. Ezdrás 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Ezdrás I 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Ezd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Első Ezd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Első. Ezd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Ezd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I Ezd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I. Ezd 1:1").osis()).toEqual("1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (hun)", () => {
		const samples = [
			"Első Ezdrás 1:1",
			"Első. Ezdrás 1:1",
			"1 Ezdrás 1:1",
			"1. Ezdrás 1:1",
			"I Ezdrás 1:1",
			"I. Ezdrás 1:1",
			"Ezdrás I 1:1",
			"1 Ezd 1:1",
			"1Esd 1:1",
			"Első Ezd 1:1",
			"Első. Ezd 1:1",
			"1. Ezd 1:1",
			"I Ezd 1:1",
			"I. Ezd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Esd (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (hun)", () => {
		expect(p.parse("Második Ezdrás 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Második. Ezdrás 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Ezdrás 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Ezdrás 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II Ezdrás 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II. Ezdrás 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Ezdrás II 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Ezd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Második Ezd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Második. Ezd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Ezd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II Ezd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II. Ezd 1:1").osis()).toEqual("2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (hun)", () => {
		const samples = [
			"Második Ezdrás 1:1",
			"Második. Ezdrás 1:1",
			"2 Ezdrás 1:1",
			"2. Ezdrás 1:1",
			"II Ezdrás 1:1",
			"II. Ezdrás 1:1",
			"Ezdrás II 1:1",
			"2 Ezd 1:1",
			"2Esd 1:1",
			"Második Ezd 1:1",
			"Második. Ezd 1:1",
			"2. Ezd 1:1",
			"II Ezd 1:1",
			"II. Ezd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hun)", () => {
		expect(p.parse("Ezd 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezsdrás 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezsd 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hun)", () => {
		const samples = [
			"Ezd 1:1",
			"Ezsdrás 1:1",
			"Ezra 1:1",
			"Ezsd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hun)", () => {
		expect(p.parse("Ézsaiás 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Izajás 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ésaiás 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ézs 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Iz 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hun)", () => {
		const samples = [
			"Ézsaiás 1:1",
			"Izajás 1:1",
			"Ésaiás 1:1",
			"Isa 1:1",
			"Ézs 1:1",
			"Iz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hun)", () => {
		expect(p.parse("Első Sámuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Első Sám 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Első. Sámuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Első. Sám 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sámuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sám 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sámuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sám 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Sámuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Sám 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Sámuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Sám 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Sámuel I 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Sam 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hun)", () => {
		const samples = [
			"Első Sámuel 1:1",
			"Első Sám 1:1",
			"Első. Sámuel 1:1",
			"Első. Sám 1:1",
			"1 Sámuel 1:1",
			"1 Sám 1:1",
			"1. Sámuel 1:1",
			"1. Sám 1:1",
			"I Sámuel 1:1",
			"I Sám 1:1",
			"I. Sámuel 1:1",
			"I. Sám 1:1",
			"Sámuel I 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hun)", () => {
		expect(p.parse("Második Sámuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Második Sám 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Második. Sámuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Második. Sám 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sámuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sám 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sámuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sám 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Sámuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Sám 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Sámuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Sám 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Sámuel II 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Sam 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hun)", () => {
		const samples = [
			"Második Sámuel 1:1",
			"Második Sám 1:1",
			"Második. Sámuel 1:1",
			"Második. Sám 1:1",
			"2 Sámuel 1:1",
			"2 Sám 1:1",
			"2. Sámuel 1:1",
			"2. Sám 1:1",
			"II Sámuel 1:1",
			"II Sám 1:1",
			"II. Sámuel 1:1",
			"II. Sám 1:1",
			"Sámuel II 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hun)", () => {
		expect(p.parse("Első Királyok 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Első Kir 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Első. Királyok 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Első. Kir 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Királyok 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kir 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Királyok 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kir 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Királyok 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kir 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Királyok 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kir 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Királyok I 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Kgs 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hun)", () => {
		const samples = [
			"Első Királyok 1:1",
			"Első Kir 1:1",
			"Első. Királyok 1:1",
			"Első. Kir 1:1",
			"1 Királyok 1:1",
			"1 Kir 1:1",
			"1. Királyok 1:1",
			"1. Kir 1:1",
			"I Királyok 1:1",
			"I Kir 1:1",
			"I. Királyok 1:1",
			"I. Kir 1:1",
			"Királyok I 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hun)", () => {
		expect(p.parse("Második Királyok 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Második Kir 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Második. Királyok 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Második. Kir 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Királyok 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kir 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Királyok 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kir 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Királyok 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kir 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Királyok 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kir 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Királyok II 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Kgs 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hun)", () => {
		const samples = [
			"Második Királyok 1:1",
			"Második Kir 1:1",
			"Második. Királyok 1:1",
			"Második. Kir 1:1",
			"2 Királyok 1:1",
			"2 Kir 1:1",
			"2. Királyok 1:1",
			"2. Kir 1:1",
			"II Királyok 1:1",
			"II Kir 1:1",
			"II. Királyok 1:1",
			"II. Kir 1:1",
			"Királyok II 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hun)", () => {
		expect(p.parse("Első Krónika 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Első Krón 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Első. Krónika 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Első. Krón 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Krónika 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Krón 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Krónika 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Krón 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Krónika 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Krón 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Krónika 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Krón 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Krónikák I 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Chr 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hun)", () => {
		const samples = [
			"Első Krónika 1:1",
			"Első Krón 1:1",
			"Első. Krónika 1:1",
			"Első. Krón 1:1",
			"1 Krónika 1:1",
			"1 Krón 1:1",
			"1. Krónika 1:1",
			"1. Krón 1:1",
			"I Krónika 1:1",
			"I Krón 1:1",
			"I. Krónika 1:1",
			"I. Krón 1:1",
			"Krónikák I 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hun)", () => {
		expect(p.parse("Második Krónika 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Második Krón 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Második. Krónika 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Második. Krón 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Krónika 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Krón 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Krónika 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Krón 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Krónika 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Krón 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Krónika 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Krón 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Krónikák II 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Chr 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hun)", () => {
		const samples = [
			"Második Krónika 1:1",
			"Második Krón 1:1",
			"Második. Krónika 1:1",
			"Második. Krón 1:1",
			"2 Krónika 1:1",
			"2 Krón 1:1",
			"2. Krónika 1:1",
			"2. Krón 1:1",
			"II Krónika 1:1",
			"II Krón 1:1",
			"II. Krónika 1:1",
			"II. Krón 1:1",
			"Krónikák II 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hun)", () => {
		expect(p.parse("Nehemiás 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Neh 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hun)", () => {
		const samples = [
			"Nehemiás 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book GkEsth (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (hun)", () => {
		expect(p.parse("Eszter könyvének kiegészítése 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("GkEsth 1:1").osis()).toEqual("GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (hun)", () => {
		const samples = [
			"Eszter könyvének kiegészítése 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hun)", () => {
		expect(p.parse("Eszter 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esth 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Eszt 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hun)", () => {
		const samples = [
			"Eszter 1:1",
			"Esth 1:1",
			"Eszt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hun)", () => {
		expect(p.parse("Job 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Jób 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (hun)", () => {
		const samples = [
			"Job 1:1",
			"Jób 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hun)", () => {
		expect(p.parse("Zsoltárok 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Zsolt 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ps 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hun)", () => {
		const samples = [
			"Zsoltárok 1:1",
			"Zsolt 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrAzar (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (hun)", () => {
		expect(p.parse("Azáriás imádsága 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azáriás imája 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("PrAzar 1:1").osis()).toEqual("PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (hun)", () => {
		const samples = [
			"Azáriás imádsága 1:1",
			"Azáriás imája 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hun)", () => {
		expect(p.parse("Példabeszédek 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prov 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Péld 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hun)", () => {
		const samples = [
			"Példabeszédek 1:1",
			"Prov 1:1",
			"Péld 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hun)", () => {
		expect(p.parse("Prédikátor 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eccl 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Préd 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hun)", () => {
		const samples = [
			"Prédikátor 1:1",
			"Eccl 1:1",
			"Préd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book SgThree (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (hun)", () => {
		expect(p.parse("Három fiatalember éneke 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("SgThree 1:1").osis()).toEqual("SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (hun)", () => {
		const samples = [
			"Három fiatalember éneke 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hun)", () => {
		expect(p.parse("Salamon éneke 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Énekek éneke 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Én 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (hun)", () => {
		const samples = [
			"Salamon éneke 1:1",
			"Énekek éneke 1:1",
			"Song 1:1",
			"Én 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hun)", () => {
		expect(p.parse("Jeremiás 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jer 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hun)", () => {
		const samples = [
			"Jeremiás 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hun)", () => {
		expect(p.parse("Ezékiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezek 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ez 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hun)", () => {
		const samples = [
			"Ezékiel 1:1",
			"Ezek 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hun)", () => {
		expect(p.parse("Dániel 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dan 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dán 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hun)", () => {
		const samples = [
			"Dániel 1:1",
			"Dan 1:1",
			"Dán 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hun)", () => {
		expect(p.parse("Hóseás 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Ozeás 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hos 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hós 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Oz 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hun)", () => {
		const samples = [
			"Hóseás 1:1",
			"Ozeás 1:1",
			"Hos 1:1",
			"Hós 1:1",
			"Oz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hun)", () => {
		expect(p.parse("Joel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Jóel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Jóél 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Jo 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hun)", () => {
		const samples = [
			"Joel 1:1",
			"Jóel 1:1",
			"Jóél 1:1",
			"Jo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hun)", () => {
		expect(p.parse("Ámosz 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Ámos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Ámós 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Ám 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hun)", () => {
		const samples = [
			"Ámosz 1:1",
			"Amos 1:1",
			"Ámos 1:1",
			"Ámós 1:1",
			"Ám 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hun)", () => {
		expect(p.parse("Abdiás 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obad 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Abd 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hun)", () => {
		const samples = [
			"Abdiás 1:1",
			"Obad 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hun)", () => {
		expect(p.parse("Jonah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jónás 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jón 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hun)", () => {
		const samples = [
			"Jonah 1:1",
			"Jónás 1:1",
			"Jón 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hun)", () => {
		expect(p.parse("Mikeás 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mic 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mik 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hun)", () => {
		const samples = [
			"Mikeás 1:1",
			"Mic 1:1",
			"Mik 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hun)", () => {
		expect(p.parse("Náhum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Náh 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hun)", () => {
		const samples = [
			"Náhum 1:1",
			"Nah 1:1",
			"Náh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hun)", () => {
		expect(p.parse("Habakkuk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakuk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hab 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hun)", () => {
		const samples = [
			"Habakkuk 1:1",
			"Habakuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hun)", () => {
		expect(p.parse("Szefaniás 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Szofoniás 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Sofoniás 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zofóniás 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Szof 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zeph 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hun)", () => {
		const samples = [
			"Szefaniás 1:1",
			"Szofoniás 1:1",
			"Sofoniás 1:1",
			"Zofóniás 1:1",
			"Szof 1:1",
			"Zeph 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hun)", () => {
		expect(p.parse("Haggeus 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Aggeus 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Ag 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hun)", () => {
		const samples = [
			"Haggeus 1:1",
			"Aggeus 1:1",
			"Haggai 1:1",
			"Hag 1:1",
			"Ag 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hun)", () => {
		expect(p.parse("Zakariás 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zech 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zak 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hun)", () => {
		const samples = [
			"Zakariás 1:1",
			"Zech 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hun)", () => {
		expect(p.parse("Malakiás 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hun)", () => {
		const samples = [
			"Malakiás 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hun)", () => {
		expect(p.parse("Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Máté 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mt 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hun)", () => {
		const samples = [
			"Matt 1:1",
			"Máté 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hun)", () => {
		expect(p.parse("Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Márk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mk 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hun)", () => {
		const samples = [
			"Mark 1:1",
			"Márk 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hun)", () => {
		expect(p.parse("Lukács 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lk 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hun)", () => {
		const samples = [
			"Lukács 1:1",
			"Luke 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hun)", () => {
		expect(p.parse("János I 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 János 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Első János 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Első Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Első. János 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Első. Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. János 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I János 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. János 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jn 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hun)", () => {
		const samples = [
			"János I 1:1",
			"1 János 1:1",
			"1John 1:1",
			"1 Jn 1:1",
			"Első János 1:1",
			"Első Jn 1:1",
			"Első. János 1:1",
			"Első. Jn 1:1",
			"1. János 1:1",
			"1. Jn 1:1",
			"I János 1:1",
			"I Jn 1:1",
			"I. János 1:1",
			"I. Jn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hun)", () => {
		expect(p.parse("János II 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 János 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Második János 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Második Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Második. János 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Második. Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. János 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II János 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. János 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jn 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hun)", () => {
		const samples = [
			"János II 1:1",
			"2 János 1:1",
			"2John 1:1",
			"2 Jn 1:1",
			"Második János 1:1",
			"Második Jn 1:1",
			"Második. János 1:1",
			"Második. Jn 1:1",
			"2. János 1:1",
			"2. Jn 1:1",
			"II János 1:1",
			"II Jn 1:1",
			"II. János 1:1",
			"II. Jn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hun)", () => {
		expect(p.parse("János III 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 János 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Harmadik János 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Harmadik Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Harmadik. János 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Harmadik. Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. János 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III János 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. János 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Jn 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hun)", () => {
		const samples = [
			"János III 1:1",
			"3 János 1:1",
			"3John 1:1",
			"3 Jn 1:1",
			"Harmadik János 1:1",
			"Harmadik Jn 1:1",
			"Harmadik. János 1:1",
			"Harmadik. Jn 1:1",
			"3. János 1:1",
			"3. Jn 1:1",
			"III János 1:1",
			"III Jn 1:1",
			"III. János 1:1",
			"III. Jn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hun)", () => {
		expect(p.parse("János 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("John 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (hun)", () => {
		const samples = [
			"János 1:1",
			"Jn 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hun)", () => {
		expect(p.parse("Az apostolok cselekedetei 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Apostolok cselekedetei 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Cselekedetek 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Apostolok 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Az ApCsel 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Ap. Csel 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Ap Csel 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("ApCsel 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Acts 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hun)", () => {
		const samples = [
			"Az apostolok cselekedetei 1:1",
			"Apostolok cselekedetei 1:1",
			"Cselekedetek 1:1",
			"Apostolok 1:1",
			"Az ApCsel 1:1",
			"Ap. Csel 1:1",
			"Ap Csel 1:1",
			"ApCsel 1:1",
			"Acts 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hun)", () => {
		expect(p.parse("Rómaiakhoz 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Róma 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Róm 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hun)", () => {
		const samples = [
			"Rómaiakhoz 1:1",
			"Róma 1:1",
			"Rom 1:1",
			"Róm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hun)", () => {
		expect(p.parse("Első Korinthusiakhoz 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Első Korinthus 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Első Korintusi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Első Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Első. Korinthusiakhoz 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Első. Korinthus 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Első. Korintusi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Első. Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korinthusiakhoz 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korinthus 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korintusi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korinthusiakhoz 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korinthus 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korintusi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korinthusiakhoz 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korinthus 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korintusi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korinthusiakhoz 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korinthus 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korintusi 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Cor 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hun)", () => {
		const samples = [
			"Első Korinthusiakhoz 1:1",
			"Első Korinthus 1:1",
			"Első Korintusi 1:1",
			"Első Kor 1:1",
			"Első. Korinthusiakhoz 1:1",
			"Első. Korinthus 1:1",
			"Első. Korintusi 1:1",
			"Első. Kor 1:1",
			"1 Korinthusiakhoz 1:1",
			"1 Korinthus 1:1",
			"1 Korintusi 1:1",
			"1 Kor 1:1",
			"1. Korinthusiakhoz 1:1",
			"1. Korinthus 1:1",
			"1. Korintusi 1:1",
			"1. Kor 1:1",
			"I Korinthusiakhoz 1:1",
			"I Korinthus 1:1",
			"I Korintusi 1:1",
			"I Kor 1:1",
			"I. Korinthusiakhoz 1:1",
			"I. Korinthus 1:1",
			"I. Korintusi 1:1",
			"I. Kor 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hun)", () => {
		expect(p.parse("Második Korinthusiakhoz 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Második Korinthus 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Második Korintusi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Második Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Második. Korinthusiakhoz 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Második. Korinthus 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Második. Korintusi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Második. Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korinthusiakhoz 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korinthus 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korintusi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korinthusiakhoz 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korinthus 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korintusi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korinthusiakhoz 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korinthus 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korintusi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korinthusiakhoz 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korinthus 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korintusi 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Cor 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hun)", () => {
		const samples = [
			"Második Korinthusiakhoz 1:1",
			"Második Korinthus 1:1",
			"Második Korintusi 1:1",
			"Második Kor 1:1",
			"Második. Korinthusiakhoz 1:1",
			"Második. Korinthus 1:1",
			"Második. Korintusi 1:1",
			"Második. Kor 1:1",
			"2 Korinthusiakhoz 1:1",
			"2 Korinthus 1:1",
			"2 Korintusi 1:1",
			"2 Kor 1:1",
			"2. Korinthusiakhoz 1:1",
			"2. Korinthus 1:1",
			"2. Korintusi 1:1",
			"2. Kor 1:1",
			"II Korinthusiakhoz 1:1",
			"II Korinthus 1:1",
			"II Korintusi 1:1",
			"II Kor 1:1",
			"II. Korinthusiakhoz 1:1",
			"II. Korinthus 1:1",
			"II. Korintusi 1:1",
			"II. Kor 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hun)", () => {
		expect(p.parse("Galatákhoz 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galata 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hun)", () => {
		const samples = [
			"Galatákhoz 1:1",
			"Galata 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hun)", () => {
		expect(p.parse("Epheszosziakhoz 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efezusiakhoz 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efézusiakhoz 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efezus 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eph 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ef 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hun)", () => {
		const samples = [
			"Epheszosziakhoz 1:1",
			"Efezusiakhoz 1:1",
			"Efézusiakhoz 1:1",
			"Efezus 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hun)", () => {
		expect(p.parse("Philippibeliekhez 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filippiekhez 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Flippiekhez 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filippi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phil 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fil 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hun)", () => {
		const samples = [
			"Philippibeliekhez 1:1",
			"Filippiekhez 1:1",
			"Flippiekhez 1:1",
			"Filippi 1:1",
			"Phil 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hun)", () => {
		expect(p.parse("Kolosszébeliekhez 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolosszeieknek 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolosséiakhoz 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolossé 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Col 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kol 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (hun)", () => {
		const samples = [
			"Kolosszébeliekhez 1:1",
			"Kolosszeieknek 1:1",
			"Kolosséiakhoz 1:1",
			"Kolossé 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hun)", () => {
		expect(p.parse("Első Thesszalonikaiakhoz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Első Tesszalonikaiakhoz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Első Thesszalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Első Tesszalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Első Thessz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Első Tessz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Első. Thesszalonikaiakhoz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Első. Tesszalonikaiakhoz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Első. Thesszalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Első. Tesszalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Első. Thessz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Első. Tessz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesszalonikaiakhoz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tesszalonikaiakhoz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesszalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tesszalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tessz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesszalonikaiakhoz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tesszalonikaiakhoz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesszalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tesszalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tessz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesszalonikaiakhoz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Tesszalonikaiakhoz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesszalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Tesszalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Tessz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesszalonikaiakhoz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Tesszalonikaiakhoz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesszalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Tesszalonika 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Tessz 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thess 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hun)", () => {
		const samples = [
			"Első Thesszalonikaiakhoz 1:1",
			"Első Tesszalonikaiakhoz 1:1",
			"Első Thesszalonika 1:1",
			"Első Tesszalonika 1:1",
			"Első Thessz 1:1",
			"Első Tessz 1:1",
			"Első. Thesszalonikaiakhoz 1:1",
			"Első. Tesszalonikaiakhoz 1:1",
			"Első. Thesszalonika 1:1",
			"Első. Tesszalonika 1:1",
			"Első. Thessz 1:1",
			"Első. Tessz 1:1",
			"1 Thesszalonikaiakhoz 1:1",
			"1 Tesszalonikaiakhoz 1:1",
			"1 Thesszalonika 1:1",
			"1 Tesszalonika 1:1",
			"1 Thessz 1:1",
			"1 Tessz 1:1",
			"1. Thesszalonikaiakhoz 1:1",
			"1. Tesszalonikaiakhoz 1:1",
			"1. Thesszalonika 1:1",
			"1. Tesszalonika 1:1",
			"1. Thessz 1:1",
			"1. Tessz 1:1",
			"I Thesszalonikaiakhoz 1:1",
			"I Tesszalonikaiakhoz 1:1",
			"I Thesszalonika 1:1",
			"I Tesszalonika 1:1",
			"I Thessz 1:1",
			"I Tessz 1:1",
			"I. Thesszalonikaiakhoz 1:1",
			"I. Tesszalonikaiakhoz 1:1",
			"I. Thesszalonika 1:1",
			"I. Tesszalonika 1:1",
			"I. Thessz 1:1",
			"I. Tessz 1:1",
			"1Thess 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hun)", () => {
		expect(p.parse("Második Thesszalonikaiakhoz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Második Tesszalonikaiakhoz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Második Thesszalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Második Tesszalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Második Thessz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Második Tessz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Második. Thesszalonikaiakhoz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Második. Tesszalonikaiakhoz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Második. Thesszalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Második. Tesszalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Második. Thessz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Második. Tessz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesszalonikaiakhoz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tesszalonikaiakhoz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesszalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tesszalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tessz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesszalonikaiakhoz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tesszalonikaiakhoz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesszalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tesszalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tessz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesszalonikaiakhoz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Tesszalonikaiakhoz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesszalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Tesszalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Tessz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesszalonikaiakhoz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Tesszalonikaiakhoz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesszalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Tesszalonika 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Tessz 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thess 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hun)", () => {
		const samples = [
			"Második Thesszalonikaiakhoz 1:1",
			"Második Tesszalonikaiakhoz 1:1",
			"Második Thesszalonika 1:1",
			"Második Tesszalonika 1:1",
			"Második Thessz 1:1",
			"Második Tessz 1:1",
			"Második. Thesszalonikaiakhoz 1:1",
			"Második. Tesszalonikaiakhoz 1:1",
			"Második. Thesszalonika 1:1",
			"Második. Tesszalonika 1:1",
			"Második. Thessz 1:1",
			"Második. Tessz 1:1",
			"2 Thesszalonikaiakhoz 1:1",
			"2 Tesszalonikaiakhoz 1:1",
			"2 Thesszalonika 1:1",
			"2 Tesszalonika 1:1",
			"2 Thessz 1:1",
			"2 Tessz 1:1",
			"2. Thesszalonikaiakhoz 1:1",
			"2. Tesszalonikaiakhoz 1:1",
			"2. Thesszalonika 1:1",
			"2. Tesszalonika 1:1",
			"2. Thessz 1:1",
			"2. Tessz 1:1",
			"II Thesszalonikaiakhoz 1:1",
			"II Tesszalonikaiakhoz 1:1",
			"II Thesszalonika 1:1",
			"II Tesszalonika 1:1",
			"II Thessz 1:1",
			"II Tessz 1:1",
			"II. Thesszalonikaiakhoz 1:1",
			"II. Tesszalonikaiakhoz 1:1",
			"II. Thesszalonika 1:1",
			"II. Tesszalonika 1:1",
			"II. Thessz 1:1",
			"II. Tessz 1:1",
			"2Thess 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hun)", () => {
		expect(p.parse("Első Timóteushoz 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Első Timóteusnak 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Első Timótheosz 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Első Timóteus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Első Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Első. Timóteushoz 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Első. Timóteusnak 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Első. Timótheosz 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Első. Timóteus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Első. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timóteushoz 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timóteusnak 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timótheosz 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timóteus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timóteushoz 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timóteusnak 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timótheosz 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timóteus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timóteushoz 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timóteusnak 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timótheosz 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timóteus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timóteushoz 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timóteusnak 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timótheosz 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timóteus 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Tim 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hun)", () => {
		const samples = [
			"Első Timóteushoz 1:1",
			"Első Timóteusnak 1:1",
			"Első Timótheosz 1:1",
			"Első Timóteus 1:1",
			"Első Tim 1:1",
			"Első. Timóteushoz 1:1",
			"Első. Timóteusnak 1:1",
			"Első. Timótheosz 1:1",
			"Első. Timóteus 1:1",
			"Első. Tim 1:1",
			"1 Timóteushoz 1:1",
			"1 Timóteusnak 1:1",
			"1 Timótheosz 1:1",
			"1 Timóteus 1:1",
			"1 Tim 1:1",
			"1. Timóteushoz 1:1",
			"1. Timóteusnak 1:1",
			"1. Timótheosz 1:1",
			"1. Timóteus 1:1",
			"1. Tim 1:1",
			"I Timóteushoz 1:1",
			"I Timóteusnak 1:1",
			"I Timótheosz 1:1",
			"I Timóteus 1:1",
			"I Tim 1:1",
			"I. Timóteushoz 1:1",
			"I. Timóteusnak 1:1",
			"I. Timótheosz 1:1",
			"I. Timóteus 1:1",
			"I. Tim 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hun)", () => {
		expect(p.parse("Második Timóteushoz 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Második Timóteusnak 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Második Timótheosz 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Második Timóteus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Második Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Második. Timóteushoz 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Második. Timóteusnak 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Második. Timótheosz 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Második. Timóteus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Második. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timóteushoz 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timóteusnak 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timótheosz 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timóteus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timóteushoz 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timóteusnak 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timótheosz 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timóteus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timóteushoz 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timóteusnak 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timótheosz 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timóteus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timóteushoz 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timóteusnak 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timótheosz 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timóteus 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tim 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hun)", () => {
		const samples = [
			"Második Timóteushoz 1:1",
			"Második Timóteusnak 1:1",
			"Második Timótheosz 1:1",
			"Második Timóteus 1:1",
			"Második Tim 1:1",
			"Második. Timóteushoz 1:1",
			"Második. Timóteusnak 1:1",
			"Második. Timótheosz 1:1",
			"Második. Timóteus 1:1",
			"Második. Tim 1:1",
			"2 Timóteushoz 1:1",
			"2 Timóteusnak 1:1",
			"2 Timótheosz 1:1",
			"2 Timóteus 1:1",
			"2 Tim 1:1",
			"2. Timóteushoz 1:1",
			"2. Timóteusnak 1:1",
			"2. Timótheosz 1:1",
			"2. Timóteus 1:1",
			"2. Tim 1:1",
			"II Timóteushoz 1:1",
			"II Timóteusnak 1:1",
			"II Timótheosz 1:1",
			"II Timóteus 1:1",
			"II Tim 1:1",
			"II. Timóteushoz 1:1",
			"II. Timóteusnak 1:1",
			"II. Timótheosz 1:1",
			"II. Timóteus 1:1",
			"II. Tim 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hun)", () => {
		expect(p.parse("Tituszhoz 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titushoz 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titusz 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tit 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hun)", () => {
		const samples = [
			"Tituszhoz 1:1",
			"Titushoz 1:1",
			"Titusz 1:1",
			"Titus 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hun)", () => {
		expect(p.parse("Philemonhoz 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filemonhoz 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filemon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filem 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phlm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hun)", () => {
		const samples = [
			"Philemonhoz 1:1",
			"Filemonhoz 1:1",
			"Filemon 1:1",
			"Filem 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hun)", () => {
		expect(p.parse("Zsidókhoz írt levél 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Héber levél 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Zsidókhoz 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Zsidók 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Zsid 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heb 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hun)", () => {
		const samples = [
			"Zsidókhoz írt levél 1:1",
			"Héber levél 1:1",
			"Zsidókhoz 1:1",
			"Zsidók 1:1",
			"Zsid 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hun)", () => {
		expect(p.parse("Jakab 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jak 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jas 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hun)", () => {
		const samples = [
			"Jakab 1:1",
			"Jak 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hun)", () => {
		expect(p.parse("Első Péter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Első Pét 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Első. Péter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Első. Pét 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Péter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pét 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Péter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pét 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Péter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Pét 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Péter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Pét 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pet 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hun)", () => {
		const samples = [
			"Első Péter 1:1",
			"Első Pét 1:1",
			"Első. Péter 1:1",
			"Első. Pét 1:1",
			"1 Péter 1:1",
			"1 Pét 1:1",
			"1. Péter 1:1",
			"1. Pét 1:1",
			"I Péter 1:1",
			"I Pét 1:1",
			"I. Péter 1:1",
			"I. Pét 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hun)", () => {
		expect(p.parse("Második Péter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Második Pét 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Második. Péter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Második. Pét 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Péter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pét 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Péter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pét 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Péter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pét 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Péter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pét 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pet 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hun)", () => {
		const samples = [
			"Második Péter 1:1",
			"Második Pét 1:1",
			"Második. Péter 1:1",
			"Második. Pét 1:1",
			"2 Péter 1:1",
			"2 Pét 1:1",
			"2. Péter 1:1",
			"2. Pét 1:1",
			"II Péter 1:1",
			"II Pét 1:1",
			"II. Péter 1:1",
			"II. Pét 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hun)", () => {
		expect(p.parse("Júdás 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jude 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Júd 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hun)", () => {
		const samples = [
			"Júdás 1:1",
			"Jude 1:1",
			"Júd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Tob (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (hun)", () => {
		expect(p.parse("Tóbiás 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tob 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tób 1:1").osis()).toEqual("Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (hun)", () => {
		const samples = [
			"Tóbiás 1:1",
			"Tob 1:1",
			"Tób 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jdt (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (hun)", () => {
		expect(p.parse("Judit 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Jdt 1:1").osis()).toEqual("Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (hun)", () => {
		const samples = [
			"Judit 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bar (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (hun)", () => {
		expect(p.parse("Báruk 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Bar 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Bár 1:1").osis()).toEqual("Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (hun)", () => {
		const samples = [
			"Báruk 1:1",
			"Bar 1:1",
			"Bár 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sus (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (hun)", () => {
		expect(p.parse("Zsuzsanna és a vének 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Zsuzsanna 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Zsuzs 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Zsuz 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Sus 1:1").osis()).toEqual("Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (hun)", () => {
		const samples = [
			"Zsuzsanna és a vének 1:1",
			"Zsuzsanna 1:1",
			"Zsuzs 1:1",
			"Zsuz 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Macc (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (hun)", () => {
		expect(p.parse("Első Makkabeusok 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Első Mak 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Első. Makkabeusok 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Első. Mak 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Makkabeusok 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Mak 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Makkabeusok 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Mak 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Makkabeusok 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Mak 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Makkabeusok 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Mak 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Makkabeusok I 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1Macc 1:1").osis()).toEqual("1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (hun)", () => {
		const samples = [
			"Első Makkabeusok 1:1",
			"Első Mak 1:1",
			"Első. Makkabeusok 1:1",
			"Első. Mak 1:1",
			"1 Makkabeusok 1:1",
			"1 Mak 1:1",
			"1. Makkabeusok 1:1",
			"1. Mak 1:1",
			"I Makkabeusok 1:1",
			"I Mak 1:1",
			"I. Makkabeusok 1:1",
			"I. Mak 1:1",
			"Makkabeusok I 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Macc (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (hun)", () => {
		expect(p.parse("Második Makkabeusok 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Második Mak 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Második. Makkabeusok 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Második. Mak 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Makkabeusok 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Mak 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Makkabeusok 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Mak 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Makkabeusok 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Mak 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Makkabeusok 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Mak 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Makkabeusok II 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2Macc 1:1").osis()).toEqual("2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (hun)", () => {
		const samples = [
			"Második Makkabeusok 1:1",
			"Második Mak 1:1",
			"Második. Makkabeusok 1:1",
			"Második. Mak 1:1",
			"2 Makkabeusok 1:1",
			"2 Mak 1:1",
			"2. Makkabeusok 1:1",
			"2. Mak 1:1",
			"II Makkabeusok 1:1",
			"II Mak 1:1",
			"II. Makkabeusok 1:1",
			"II. Mak 1:1",
			"Makkabeusok II 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3Macc (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (hun)", () => {
		expect(p.parse("Harmadik Makkabeusok 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Harmadik Mak 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Harmadik. Makkabeusok 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Harmadik. Mak 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Makkabeusok 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Mak 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Makkabeusok 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Mak 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Makkabeusok 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Mak 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Makkabeusok 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Mak 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Makkabeusok III 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3Macc 1:1").osis()).toEqual("3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (hun)", () => {
		const samples = [
			"Harmadik Makkabeusok 1:1",
			"Harmadik Mak 1:1",
			"Harmadik. Makkabeusok 1:1",
			"Harmadik. Mak 1:1",
			"3 Makkabeusok 1:1",
			"3 Mak 1:1",
			"3. Makkabeusok 1:1",
			"3. Mak 1:1",
			"III Makkabeusok 1:1",
			"III Mak 1:1",
			"III. Makkabeusok 1:1",
			"III. Mak 1:1",
			"Makkabeusok III 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 4Macc (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (hun)", () => {
		expect(p.parse("4 Makkabeusok 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Mak 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Makkabeusok 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Mak 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Makkabeusok 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Mak 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Makkabeusok 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Mak 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Makkabeusok IV 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4Macc 1:1").osis()).toEqual("4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (hun)", () => {
		const samples = [
			"4 Makkabeusok 1:1",
			"4 Mak 1:1",
			"4. Makkabeusok 1:1",
			"4. Mak 1:1",
			"IV Makkabeusok 1:1",
			"IV Mak 1:1",
			"IV. Makkabeusok 1:1",
			"IV. Mak 1:1",
			"Makkabeusok IV 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle ranges (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (hun)", () => {
		expect(p.parse("Titus 1:1 köv 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Matt 1köv2").osis()).toEqual("Matt.1-Matt.2");
		expect(p.parse("Phlm 2 köv 3").osis()).toEqual("Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (hun)", () => {
		expect(p.parse("Titus 1:1, fejezetében 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 fejezetében 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, fejezet 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 fejezet 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, fej. 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 fej. 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, fej 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 fej 6").osis()).toEqual("Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (hun)", () => {
		expect(p.parse("Exod 1:1 versekre 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm versekre 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 versek 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm versek 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 vers. 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm vers. 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 vers 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm vers 6").osis()).toEqual("Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (hun)", () => {
		expect(p.parse("Exod 1:1 és 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 és 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 vö 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 vö 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 vagy 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 vagy 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (hun)", () => {
		expect(p.parse("Ps 3 cím, 4:2, 5:cím").osis()).toEqual("Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (hun)", () => {
		expect(p.parse("Rev 3kk, 4:2kk").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (hun)", () => {
		expect(p.parse("Lev 1 (KAR)").osis_and_translations()).toEqual([["Lev.1","KAR"]]);
		expect(p.parse("Lev 1 (ERV)").osis_and_translations()).toEqual([["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hun)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("János I köv János III").osis()).toEqual("1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (hun)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("—Matt—").osis()).toEqual("Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("“Matt 1:1”").osis()).toEqual("Matt.1.1");
	});
});
describe("Custom tests (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should not read a verse number as the start of the next book's name", () => {
		expect(p.parse("Mózes I 1:1 Mózes I 2:2").osis()).toEqual("Gen.1.1,Gen.2.2");
	});
});
