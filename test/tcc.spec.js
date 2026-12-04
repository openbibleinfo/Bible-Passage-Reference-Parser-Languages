"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tcc.js";

describe("Localized book Gen (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tcc)", () => {
		expect(p.parse("Giing'eeta 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gin 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tcc)", () => {
		const samples = [
			"Giing'eeta 1:1",
			"Gin 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tcc)", () => {
		expect(p.parse("Riteayda 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Rit 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tcc)", () => {
		const samples = [
			"Riteayda 1:1",
			"Rit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tcc)", () => {
		expect(p.parse("Ng'asheega Lawi 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lawi 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tcc)", () => {
		const samples = [
			"Ng'asheega Lawi 1:1",
			"Lawi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tcc)", () => {
		expect(p.parse("Iitooda 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Iit 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (tcc)", () => {
		const samples = [
			"Iitooda 1:1",
			"Iit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tcc)", () => {
		expect(p.parse("Heareega 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Hea 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tcc)", () => {
		const samples = [
			"Heareega 1:1",
			"Hea 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tcc)", () => {
		expect(p.parse("Giidaheachta 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Giidaheechta 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Giid 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Gid 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tcc)", () => {
		const samples = [
			"Giidaheachta 1:1",
			"Giidaheechta 1:1",
			"Giid 1:1",
			"Gid 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tcc)", () => {
		expect(p.parse("Giipkeata Diigheanda 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Gip 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tcc)", () => {
		const samples = [
			"Giipkeata Diigheanda 1:1",
			"Gip 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tcc)", () => {
		expect(p.parse("Yoshuwa 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yos 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tcc)", () => {
		const samples = [
			"Yoshuwa 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tcc)", () => {
		expect(p.parse("Fuga Laja Girgweaguutka 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Fug 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tcc)", () => {
		const samples = [
			"Fuga Laja Girgweaguutka 1:1",
			"Fug 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tcc)", () => {
		expect(p.parse("Ruti 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rut 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tcc)", () => {
		const samples = [
			"Ruti 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tcc)", () => {
		expect(p.parse("Isaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isa 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tcc)", () => {
		const samples = [
			"Isaya 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tcc)", () => {
		expect(p.parse("1 Samweli 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samweli 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sam 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tcc)", () => {
		const samples = [
			"1 Samweli 1:1",
			"1 Sam 1:1",
			"1. Samweli 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tcc)", () => {
		expect(p.parse("2 Samweli 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samweli 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sam 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tcc)", () => {
		const samples = [
			"2 Samweli 1:1",
			"2 Sam 1:1",
			"2. Samweli 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tcc)", () => {
		expect(p.parse("1 Sugoodiga 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Sug 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Sugoodiga 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Sug 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tcc)", () => {
		const samples = [
			"1 Sugoodiga 1:1",
			"1 Sug 1:1",
			"1. Sugoodiga 1:1",
			"1. Sug 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tcc)", () => {
		expect(p.parse("2 Sugoodiga 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Sug 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Sugoodiga 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Sug 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tcc)", () => {
		const samples = [
			"2 Sugoodiga 1:1",
			"2 Sug 1:1",
			"2. Sugoodiga 1:1",
			"2. Sug 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tcc)", () => {
		expect(p.parse("1 Damanyoojiga 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Dam 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Damanyoojiga 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Dam 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tcc)", () => {
		const samples = [
			"1 Damanyoojiga 1:1",
			"1 Dam 1:1",
			"1. Damanyoojiga 1:1",
			"1. Dam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tcc)", () => {
		expect(p.parse("2 Damanyoojiga 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Dam 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Damanyoojiga 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Dam 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tcc)", () => {
		const samples = [
			"2 Damanyoojiga 1:1",
			"2 Dam 1:1",
			"2. Damanyoojiga 1:1",
			"2. Dam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tcc)", () => {
		expect(p.parse("Esra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Esr 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tcc)", () => {
		const samples = [
			"Esra 1:1",
			"Esr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tcc)", () => {
		expect(p.parse("Nehemiya 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Neh 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tcc)", () => {
		const samples = [
			"Nehemiya 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tcc)", () => {
		expect(p.parse("Esta 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Est 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tcc)", () => {
		const samples = [
			"Esta 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tcc)", () => {
		expect(p.parse("Ayubu 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Ayu 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (tcc)", () => {
		const samples = [
			"Ayubu 1:1",
			"Ayu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tcc)", () => {
		expect(p.parse("Nyiigheega 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Nyi 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tcc)", () => {
		const samples = [
			"Nyiigheega 1:1",
			"Nyi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tcc)", () => {
		expect(p.parse("Ghwasiildeanga 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Ghwa 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tcc)", () => {
		const samples = [
			"Ghwasiildeanga 1:1",
			"Ghwa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tcc)", () => {
		expect(p.parse("Reekusiinda 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ree 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tcc)", () => {
		const samples = [
			"Reekusiinda 1:1",
			"Ree 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tcc)", () => {
		expect(p.parse("Sarmeeda Sulemani 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Sar 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (tcc)", () => {
		const samples = [
			"Sarmeeda Sulemani 1:1",
			"Sar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tcc)", () => {
		expect(p.parse("Yeremiya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yer 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tcc)", () => {
		const samples = [
			"Yeremiya 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tcc)", () => {
		expect(p.parse("Esekieli 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ese 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tcc)", () => {
		const samples = [
			"Esekieli 1:1",
			"Ese 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tcc)", () => {
		expect(p.parse("Danieli 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dan 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tcc)", () => {
		const samples = [
			"Danieli 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tcc)", () => {
		expect(p.parse("Hoseya 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hos 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tcc)", () => {
		const samples = [
			"Hoseya 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tcc)", () => {
		expect(p.parse("Yoeli 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoe 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tcc)", () => {
		const samples = [
			"Yoeli 1:1",
			"Yoe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tcc)", () => {
		expect(p.parse("Amosi 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amo 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tcc)", () => {
		const samples = [
			"Amosi 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tcc)", () => {
		expect(p.parse("Obadiya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oba 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tcc)", () => {
		const samples = [
			"Obadiya 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tcc)", () => {
		expect(p.parse("Yona 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yon 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tcc)", () => {
		const samples = [
			"Yona 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tcc)", () => {
		expect(p.parse("Mika 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("MiK 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tcc)", () => {
		const samples = [
			"Mika 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tcc)", () => {
		expect(p.parse("Nahumu 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tcc)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tcc)", () => {
		expect(p.parse("Habakuki 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hab 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tcc)", () => {
		const samples = [
			"Habakuki 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tcc)", () => {
		expect(p.parse("Sefaniya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Sef 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tcc)", () => {
		const samples = [
			"Sefaniya 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tcc)", () => {
		expect(p.parse("Hagayi 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tcc)", () => {
		const samples = [
			"Hagayi 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tcc)", () => {
		expect(p.parse("Sakariya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Sak 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tcc)", () => {
		const samples = [
			"Sakariya 1:1",
			"Sak 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tcc)", () => {
		expect(p.parse("Malaki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tcc)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tcc)", () => {
		expect(p.parse("Mattayo 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matayo 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tcc)", () => {
		const samples = [
			"Mattayo 1:1",
			"Matayo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tcc)", () => {
		expect(p.parse("Marko 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mar 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tcc)", () => {
		const samples = [
			"Marko 1:1",
			"Mark 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tcc)", () => {
		expect(p.parse("Lukka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luk 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tcc)", () => {
		const samples = [
			"Lukka 1:1",
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tcc)", () => {
		expect(p.parse("1Yoh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yohaana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yoh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yohaana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yohana 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yoh 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tcc)", () => {
		const samples = [
			"1Yoh 1:1",
			"1 Yohaana 1:1",
			"1 Yohana 1:1",
			"1 Yoh 1:1",
			"1. Yohaana 1:1",
			"1. Yohana 1:1",
			"1. Yoh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tcc)", () => {
		expect(p.parse("2Yoh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yohaana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yoh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yohaana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yohana 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yoh 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tcc)", () => {
		const samples = [
			"2Yoh 1:1",
			"2 Yohaana 1:1",
			"2 Yohana 1:1",
			"2 Yoh 1:1",
			"2. Yohaana 1:1",
			"2. Yohana 1:1",
			"2. Yoh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tcc)", () => {
		expect(p.parse("3 Yohaana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yohana 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yoh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yoh 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tcc)", () => {
		const samples = [
			"3 Yohaana 1:1",
			"3 Yohana 1:1",
			"3 Yoh 1:1",
			"3Yoh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tcc)", () => {
		expect(p.parse("Yohaana 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yohana 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yoh 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (tcc)", () => {
		const samples = [
			"Yohaana 1:1",
			"Yohana 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tcc)", () => {
		expect(p.parse("Gadiyeeda Giijasoodiga 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Gadi 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Gad 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tcc)", () => {
		const samples = [
			"Gadiyeeda Giijasoodiga 1:1",
			"Gadi 1:1",
			"Gad 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tcc)", () => {
		expect(p.parse("Ruumi 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rumi 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Ruum 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rum 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tcc)", () => {
		const samples = [
			"Ruumi 1:1",
			"Rumi 1:1",
			"Ruum 1:1",
			"Rum 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tcc)", () => {
		expect(p.parse("1 Goriinto 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Gorinto 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Gor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Goriinto 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Gorinto 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Gor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Gor 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tcc)", () => {
		const samples = [
			"1 Goriinto 1:1",
			"1 Gorinto 1:1",
			"1 Gor 1:1",
			"1. Goriinto 1:1",
			"1. Gorinto 1:1",
			"1. Gor 1:1",
			"1Gor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tcc)", () => {
		expect(p.parse("2 Goriinto 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Gorinto 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Gor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Goriinto 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Gorinto 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Gor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Gor 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tcc)", () => {
		const samples = [
			"2 Goriinto 1:1",
			"2 Gorinto 1:1",
			"2 Gor 1:1",
			"2. Goriinto 1:1",
			"2. Gorinto 1:1",
			"2. Gor 1:1",
			"2Gor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tcc)", () => {
		expect(p.parse("Golosaayi 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Golosayi 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Gol 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (tcc)", () => {
		const samples = [
			"Golosaayi 1:1",
			"Golosayi 1:1",
			"Gol 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tcc)", () => {
		expect(p.parse("Galattiya 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiya 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tcc)", () => {
		const samples = [
			"Galattiya 1:1",
			"Galatiya 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tcc)", () => {
		expect(p.parse("Efeeso 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efeso 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efe 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tcc)", () => {
		const samples = [
			"Efeeso 1:1",
			"Efeso 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tcc)", () => {
		expect(p.parse("Filippi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filp 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fil 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tcc)", () => {
		const samples = [
			"Filippi 1:1",
			"Filipi 1:1",
			"Filp 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tcc)", () => {
		expect(p.parse("1 Desaloniikke 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Desalonike 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Des 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Desaloniikke 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Desalonike 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Des 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Des 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tcc)", () => {
		const samples = [
			"1 Desaloniikke 1:1",
			"1 Desalonike 1:1",
			"1 Des 1:1",
			"1. Desaloniikke 1:1",
			"1. Desalonike 1:1",
			"1. Des 1:1",
			"1Des 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tcc)", () => {
		expect(p.parse("2 Desaloniikke 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Desalonike 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Des 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Desaloniikke 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Desalonike 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Des 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Des 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tcc)", () => {
		const samples = [
			"2 Desaloniikke 1:1",
			"2 Desalonike 1:1",
			"2 Des 1:1",
			"2. Desaloniikke 1:1",
			"2. Desalonike 1:1",
			"2. Des 1:1",
			"2Des 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tcc)", () => {
		expect(p.parse("1 Dimotteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Dimoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Dim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Dimotteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Dimoteo 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Dim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Dim 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tcc)", () => {
		const samples = [
			"1 Dimotteo 1:1",
			"1 Dimoteo 1:1",
			"1 Dim 1:1",
			"1. Dimotteo 1:1",
			"1. Dimoteo 1:1",
			"1. Dim 1:1",
			"1Dim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tcc)", () => {
		expect(p.parse("2 Dimoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Dim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Dimoteo 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Dim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Dim 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tcc)", () => {
		const samples = [
			"2 Dimoteo 1:1",
			"2 Dim 1:1",
			"2. Dimoteo 1:1",
			"2. Dim 1:1",
			"2Dim 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tcc)", () => {
		expect(p.parse("Ditto 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Dito 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Dit 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tcc)", () => {
		const samples = [
			"Ditto 1:1",
			"Dito 1:1",
			"Dit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tcc)", () => {
		expect(p.parse("Filimoni 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimoon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("File 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Film 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tcc)", () => {
		const samples = [
			"Filimoni 1:1",
			"Filimoon 1:1",
			"File 1:1",
			"Film 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tcc)", () => {
		expect(p.parse("Ebraniya 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Ebr 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tcc)", () => {
		const samples = [
			"Ebraniya 1:1",
			"Ebr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tcc)", () => {
		expect(p.parse("Yakkobo 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yakobo 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yak 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tcc)", () => {
		const samples = [
			"Yakkobo 1:1",
			"Yakobo 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tcc)", () => {
		expect(p.parse("1 Betaro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Betro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Bet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Betaro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Betro 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Bet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Bet 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tcc)", () => {
		const samples = [
			"1 Betaro 1:1",
			"1 Betro 1:1",
			"1 Bet 1:1",
			"1. Betaro 1:1",
			"1. Betro 1:1",
			"1. Bet 1:1",
			"1Bet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tcc)", () => {
		expect(p.parse("2 Betaro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Betro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Bet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Betaro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Betro 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Bet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Bet 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tcc)", () => {
		const samples = [
			"2 Betaro 1:1",
			"2 Betro 1:1",
			"2 Bet 1:1",
			"2. Betaro 1:1",
			"2. Betro 1:1",
			"2. Bet 1:1",
			"2Bet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tcc)", () => {
		expect(p.parse("Yuuda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yuda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yud 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tcc)", () => {
		const samples = [
			"Yuuda 1:1",
			"Yuda 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (tcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tcc)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Yoh - 3 Yohaana").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Yoh – 3 Yohaana").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Yoh — 3 Yohaana").osis()).toEqual("1John.1-3John.1");
	});
});
