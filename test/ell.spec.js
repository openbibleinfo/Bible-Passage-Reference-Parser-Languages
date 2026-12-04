"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ell.js";

describe("Localized book Gen (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ell)", () => {
		expect(p.parse("Γενεσισ 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Γεν 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ell)", () => {
		const samples = [
			"Γενεσισ 1:1",
			"Γεν 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ell)", () => {
		expect(p.parse("Εξοδοσ 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Εξ 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ell)", () => {
		const samples = [
			"Εξοδοσ 1:1",
			"Εξ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ell)", () => {
		expect(p.parse("Λευιτικον 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Λευ 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ell)", () => {
		const samples = [
			"Λευιτικον 1:1",
			"Λευ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ell)", () => {
		expect(p.parse("Αριθμοι 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Αρ 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (ell)", () => {
		const samples = [
			"Αριθμοι 1:1",
			"Αρ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sir (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (ell)", () => {
		expect(p.parse("Σοφια Σειραχ 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Σειρ 1:1").osis()).toEqual("Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (ell)", () => {
		const samples = [
			"Σοφια Σειραχ 1:1",
			"Σειρ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Wis (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (ell)", () => {
		expect(p.parse("Σοφια Σολομωντοσ 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Σολ 1:1").osis()).toEqual("Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (ell)", () => {
		const samples = [
			"Σοφια Σολομωντοσ 1:1",
			"Σολ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ell)", () => {
		expect(p.parse("Θρηνοι 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Θρ 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ell)", () => {
		const samples = [
			"Θρηνοι 1:1",
			"Θρ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book EpJer (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (ell)", () => {
		expect(p.parse("Επιστολη Ιερεμιου 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("ΕπΙ 1:1").osis()).toEqual("EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (ell)", () => {
		const samples = [
			"Επιστολη Ιερεμιου 1:1",
			"ΕπΙ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ell)", () => {
		expect(p.parse("Αποκαλυψη Του Ιωαννου 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Αποκαλυψισ Ιωαννου 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Αποκαλυψη Ιωαννου 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Απ 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ell)", () => {
		const samples = [
			"Αποκαλυψη Του Ιωαννου 1:1",
			"Αποκαλυψισ Ιωαννου 1:1",
			"Αποκαλυψη Ιωαννου 1:1",
			"Απ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ell)", () => {
		expect(p.parse("Δευτερονομιον 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Δτ 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ell)", () => {
		const samples = [
			"Δευτερονομιον 1:1",
			"Δτ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ell)", () => {
		expect(p.parse("Ιησουσ Του Ναυη 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Ιησ 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ell)", () => {
		const samples = [
			"Ιησουσ Του Ναυη 1:1",
			"Ιησ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ell)", () => {
		expect(p.parse("Κριται 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Κρ 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ell)", () => {
		const samples = [
			"Κριται 1:1",
			"Κρ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ell)", () => {
		expect(p.parse("Ρουθ 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ell)", () => {
		const samples = [
			"Ρουθ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ell)", () => {
		expect(p.parse("Ησαϊασ 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ησ 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ell)", () => {
		const samples = [
			"Ησαϊασ 1:1",
			"Ησ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ell)", () => {
		expect(p.parse("Α΄ Σαμουηλ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Α΄ Σαμ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Α΄. Σαμουηλ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Α΄. Σαμ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Πρωτη Σαμουηλ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Πρωτη Σαμ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Πρωτη. Σαμουηλ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Πρωτη. Σαμ 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Βασιλειων Α΄ 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ell)", () => {
		const samples = [
			"Α΄ Σαμουηλ 1:1",
			"Α΄ Σαμ 1:1",
			"Α΄. Σαμουηλ 1:1",
			"Α΄. Σαμ 1:1",
			"Πρωτη Σαμουηλ 1:1",
			"Πρωτη Σαμ 1:1",
			"Πρωτη. Σαμουηλ 1:1",
			"Πρωτη. Σαμ 1:1",
			"Βασιλειων Α΄ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ell)", () => {
		expect(p.parse("Α΄ Βασιλεων 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Α΄ Βασ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Α΄. Βασιλεων 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Α΄. Βασ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Πρωτη Βασιλεων 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Πρωτη Βασ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Πρωτη. Βασιλεων 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Πρωτη. Βασ 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Ή Βασιλειων Γ΄ 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ell)", () => {
		const samples = [
			"Α΄ Βασιλεων 1:1",
			"Α΄ Βασ 1:1",
			"Α΄. Βασιλεων 1:1",
			"Α΄. Βασ 1:1",
			"Πρωτη Βασιλεων 1:1",
			"Πρωτη Βασ 1:1",
			"Πρωτη. Βασιλεων 1:1",
			"Πρωτη. Βασ 1:1",
			"Ή Βασιλειων Γ΄ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ell)", () => {
		expect(p.parse("Β΄ Βασιλεων 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Β΄ Βασ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Β΄ Δ΄ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Β΄. Βασιλεων 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Β΄. Βασ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Β΄. Δ΄ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Βασιλειων Βασιλεων 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Βασιλειων Βασ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Βασιλειων Δ΄ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Βασιλειων. Βασιλεων 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Βασιλειων. Βασ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Βασιλειων. Δ΄ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Δευτερη Βασιλεων 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Δευτερη Βασ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Δευτερη Δ΄ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Δευτερη. Βασιλεων 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Δευτερη. Βασ 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Δευτερη. Δ΄ 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ell)", () => {
		const samples = [
			"Β΄ Βασιλεων 1:1",
			"Β΄ Βασ 1:1",
			"Β΄ Δ΄ 1:1",
			"Β΄. Βασιλεων 1:1",
			"Β΄. Βασ 1:1",
			"Β΄. Δ΄ 1:1",
			"Βασιλειων Βασιλεων 1:1",
			"Βασιλειων Βασ 1:1",
			"Βασιλειων Δ΄ 1:1",
			"Βασιλειων. Βασιλεων 1:1",
			"Βασιλειων. Βασ 1:1",
			"Βασιλειων. Δ΄ 1:1",
			"Δευτερη Βασιλεων 1:1",
			"Δευτερη Βασ 1:1",
			"Δευτερη Δ΄ 1:1",
			"Δευτερη. Βασιλεων 1:1",
			"Δευτερη. Βασ 1:1",
			"Δευτερη. Δ΄ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ell)", () => {
		expect(p.parse("Α΄ Χρονικων 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Α΄ Χρ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Α΄. Χρονικων 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Α΄. Χρ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Πρωτη Χρονικων 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Πρωτη Χρ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Πρωτη. Χρονικων 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Πρωτη. Χρ 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Παραλειπομενων Α΄ 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ell)", () => {
		const samples = [
			"Α΄ Χρονικων 1:1",
			"Α΄ Χρ 1:1",
			"Α΄. Χρονικων 1:1",
			"Α΄. Χρ 1:1",
			"Πρωτη Χρονικων 1:1",
			"Πρωτη Χρ 1:1",
			"Πρωτη. Χρονικων 1:1",
			"Πρωτη. Χρ 1:1",
			"Παραλειπομενων Α΄ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ell)", () => {
		expect(p.parse("Β΄ Χρονικων 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Β΄ Χρ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Β΄. Χρονικων 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Β΄. Χρ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Βασιλειων Χρονικων 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Βασιλειων Χρ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Βασιλειων. Χρονικων 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Βασιλειων. Χρ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Δευτερη Χρονικων 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Δευτερη Χρ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Δευτερη. Χρονικων 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Δευτερη. Χρ 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Παραλειπομενων Β΄ 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ell)", () => {
		const samples = [
			"Β΄ Χρονικων 1:1",
			"Β΄ Χρ 1:1",
			"Β΄. Χρονικων 1:1",
			"Β΄. Χρ 1:1",
			"Βασιλειων Χρονικων 1:1",
			"Βασιλειων Χρ 1:1",
			"Βασιλειων. Χρονικων 1:1",
			"Βασιλειων. Χρ 1:1",
			"Δευτερη Χρονικων 1:1",
			"Δευτερη Χρ 1:1",
			"Δευτερη. Χρονικων 1:1",
			"Δευτερη. Χρ 1:1",
			"Παραλειπομενων Β΄ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ell)", () => {
		expect(p.parse("Β΄ Εσδρασ 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Εσδρασ 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Εσδ 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ell)", () => {
		const samples = [
			"Β΄ Εσδρασ 1:1",
			"Εσδρασ 1:1",
			"Εσδ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Esd (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (ell)", () => {
		expect(p.parse("Α΄ Εσδρασ 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Α΄ Εσδ 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Α΄. Εσδρασ 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Α΄. Εσδ 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Πρωτη Εσδρασ 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Πρωτη Εσδ 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Πρωτη. Εσδρασ 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Πρωτη. Εσδ 1:1").osis()).toEqual("1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (ell)", () => {
		const samples = [
			"Α΄ Εσδρασ 1:1",
			"Α΄ Εσδ 1:1",
			"Α΄. Εσδρασ 1:1",
			"Α΄. Εσδ 1:1",
			"Πρωτη Εσδρασ 1:1",
			"Πρωτη Εσδ 1:1",
			"Πρωτη. Εσδρασ 1:1",
			"Πρωτη. Εσδ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ell)", () => {
		expect(p.parse("Νεεμιασ 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Νε 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ell)", () => {
		const samples = [
			"Νεεμιασ 1:1",
			"Νε 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ell)", () => {
		expect(p.parse("Ιωβ 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (ell)", () => {
		const samples = [
			"Ιωβ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ell)", () => {
		expect(p.parse("Ψαλμοι 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ψλ 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ell)", () => {
		const samples = [
			"Ψαλμοι 1:1",
			"Ψλ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ell)", () => {
		expect(p.parse("Παροιμιαι 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Παρ 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ell)", () => {
		const samples = [
			"Παροιμιαι 1:1",
			"Παρ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ell)", () => {
		expect(p.parse("Εκκλησιαστησ 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Εκ 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ell)", () => {
		const samples = [
			"Εκκλησιαστησ 1:1",
			"Εκ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ell)", () => {
		expect(p.parse("Ασμα Ασματων 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ασμ 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (ell)", () => {
		const samples = [
			"Ασμα Ασματων 1:1",
			"Ασμ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ell)", () => {
		expect(p.parse("Ιερεμιασ 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Ιερ 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ell)", () => {
		const samples = [
			"Ιερεμιασ 1:1",
			"Ιερ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ell)", () => {
		expect(p.parse("Ιεζεκιηλ 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ιεζ 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ell)", () => {
		const samples = [
			"Ιεζεκιηλ 1:1",
			"Ιεζ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ell)", () => {
		expect(p.parse("Ωσηε 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Ωσ 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ell)", () => {
		const samples = [
			"Ωσηε 1:1",
			"Ωσ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ell)", () => {
		expect(p.parse("Ιωηλ 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Ιλ 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ell)", () => {
		const samples = [
			"Ιωηλ 1:1",
			"Ιλ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ell)", () => {
		expect(p.parse("Αμωσ 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Αμ 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ell)", () => {
		const samples = [
			"Αμωσ 1:1",
			"Αμ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ell)", () => {
		expect(p.parse("Οβδιου 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Οβδ 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ell)", () => {
		const samples = [
			"Οβδιου 1:1",
			"Οβδ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ell)", () => {
		expect(p.parse("Ιωνασ 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Ιων 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ell)", () => {
		const samples = [
			"Ιωνασ 1:1",
			"Ιων 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ell)", () => {
		expect(p.parse("Μιχαιασ 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Μιχ 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ell)", () => {
		const samples = [
			"Μιχαιασ 1:1",
			"Μιχ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ell)", () => {
		expect(p.parse("Ναουμ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Νμ 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ell)", () => {
		const samples = [
			"Ναουμ 1:1",
			"Νμ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ell)", () => {
		expect(p.parse("Αββακουμ 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Αβ 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ell)", () => {
		const samples = [
			"Αββακουμ 1:1",
			"Αβ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ell)", () => {
		expect(p.parse("Σοφονιασ 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Σφν 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ell)", () => {
		const samples = [
			"Σοφονιασ 1:1",
			"Σφν 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ell)", () => {
		expect(p.parse("Αγγαιοσ 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Αγγ 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ell)", () => {
		const samples = [
			"Αγγαιοσ 1:1",
			"Αγγ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ell)", () => {
		expect(p.parse("Ζαχαριασ 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Ζαχ 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ell)", () => {
		const samples = [
			"Ζαχαριασ 1:1",
			"Ζαχ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ell)", () => {
		expect(p.parse("Μαλαχιασ 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Μαλ 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ell)", () => {
		const samples = [
			"Μαλαχιασ 1:1",
			"Μαλ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ell)", () => {
		expect(p.parse("Το Κατα Ματθαιον Ευαγγελιο 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Κατα Ματθαιον 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Μτ 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ell)", () => {
		const samples = [
			"Το Κατα Ματθαιον Ευαγγελιο 1:1",
			"Κατα Ματθαιον 1:1",
			"Μτ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ell)", () => {
		expect(p.parse("Το Κατα Μαρκον Ευαγγελιο 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Κατα Μαρκον 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Μκ 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ell)", () => {
		const samples = [
			"Το Κατα Μαρκον Ευαγγελιο 1:1",
			"Κατα Μαρκον 1:1",
			"Μκ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ell)", () => {
		expect(p.parse("Το Κατα Λουκαν Ευαγγελιο 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Κατα Λουκαν 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lucan 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Λκ 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ell)", () => {
		const samples = [
			"Το Κατα Λουκαν Ευαγγελιο 1:1",
			"Κατα Λουκαν 1:1",
			"Lucan 1:1",
			"Λκ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ell)", () => {
		expect(p.parse("Τριτη Επιστολη Ιωαννου 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Γ΄ Ιωαννου 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Γ΄ Ιω 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Γ΄. Ιωαννου 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Γ΄. Ιω 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ell)", () => {
		const samples = [
			"Τριτη Επιστολη Ιωαννου 1:1",
			"Γ΄ Ιωαννου 1:1",
			"Γ΄ Ιω 1:1",
			"Γ΄. Ιωαννου 1:1",
			"Γ΄. Ιω 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ell)", () => {
		expect(p.parse("Α΄ Επιστολη Ιωαννου 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Α΄ Ιωαννου 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Α΄ Ιω 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Α΄. Επιστολη Ιωαννου 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Α΄. Ιωαννου 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Α΄. Ιω 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Πρωτη Επιστολη Ιωαννου 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Πρωτη Ιωαννου 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Πρωτη Ιω 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Πρωτη. Επιστολη Ιωαννου 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Πρωτη. Ιωαννου 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Πρωτη. Ιω 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ell)", () => {
		const samples = [
			"Α΄ Επιστολη Ιωαννου 1:1",
			"Α΄ Ιωαννου 1:1",
			"Α΄ Ιω 1:1",
			"Α΄. Επιστολη Ιωαννου 1:1",
			"Α΄. Ιωαννου 1:1",
			"Α΄. Ιω 1:1",
			"Πρωτη Επιστολη Ιωαννου 1:1",
			"Πρωτη Ιωαννου 1:1",
			"Πρωτη Ιω 1:1",
			"Πρωτη. Επιστολη Ιωαννου 1:1",
			"Πρωτη. Ιωαννου 1:1",
			"Πρωτη. Ιω 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ell)", () => {
		expect(p.parse("Β΄ Επιστολη Ιωαννου 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Β΄ Ιωαννου 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Β΄ Ιω 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Β΄. Επιστολη Ιωαννου 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Β΄. Ιωαννου 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Β΄. Ιω 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Βασιλειων Επιστολη Ιωαννου 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Βασιλειων Ιωαννου 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Βασιλειων Ιω 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Βασιλειων. Επιστολη Ιωαννου 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Βασιλειων. Ιωαννου 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Βασιλειων. Ιω 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Δευτερη Επιστολη Ιωαννου 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Δευτερη Ιωαννου 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Δευτερη Ιω 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Δευτερη. Επιστολη Ιωαννου 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Δευτερη. Ιωαννου 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Δευτερη. Ιω 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ell)", () => {
		const samples = [
			"Β΄ Επιστολη Ιωαννου 1:1",
			"Β΄ Ιωαννου 1:1",
			"Β΄ Ιω 1:1",
			"Β΄. Επιστολη Ιωαννου 1:1",
			"Β΄. Ιωαννου 1:1",
			"Β΄. Ιω 1:1",
			"Βασιλειων Επιστολη Ιωαννου 1:1",
			"Βασιλειων Ιωαννου 1:1",
			"Βασιλειων Ιω 1:1",
			"Βασιλειων. Επιστολη Ιωαννου 1:1",
			"Βασιλειων. Ιωαννου 1:1",
			"Βασιλειων. Ιω 1:1",
			"Δευτερη Επιστολη Ιωαννου 1:1",
			"Δευτερη Ιωαννου 1:1",
			"Δευτερη Ιω 1:1",
			"Δευτερη. Επιστολη Ιωαννου 1:1",
			"Δευτερη. Ιωαννου 1:1",
			"Δευτερη. Ιω 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ell)", () => {
		expect(p.parse("Το Κατα Ιωαννην Ευαγγελιο 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Κατα Ιωαννην 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Ιω 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (ell)", () => {
		const samples = [
			"Το Κατα Ιωαννην Ευαγγελιο 1:1",
			"Κατα Ιωαννην 1:1",
			"Ιω 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ell)", () => {
		expect(p.parse("Πραξεισ Των Αποστολων 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Πραξεισ Αποστολων 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Praxis 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Πραξ 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ell)", () => {
		const samples = [
			"Πραξεισ Των Αποστολων 1:1",
			"Πραξεισ Αποστολων 1:1",
			"Praxis 1:1",
			"Πραξ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ell)", () => {
		expect(p.parse("Επιστολη Προσ Ρωμαιουσ 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Προσ Ρωμαιουσ 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Ρωμ 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ell)", () => {
		const samples = [
			"Επιστολη Προσ Ρωμαιουσ 1:1",
			"Προσ Ρωμαιουσ 1:1",
			"Ρωμ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ell)", () => {
		expect(p.parse("Α΄ Επιστολη Προσ Κορινθιουσ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Α΄ Κορ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Α΄. Επιστολη Προσ Κορινθιουσ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Α΄. Κορ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Πρωτη Επιστολη Προσ Κορινθιουσ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Πρωτη Κορ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Πρωτη. Επιστολη Προσ Κορινθιουσ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Πρωτη. Κορ 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Προσ Κορινθιουσ Α΄ 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ell)", () => {
		const samples = [
			"Α΄ Επιστολη Προσ Κορινθιουσ 1:1",
			"Α΄ Κορ 1:1",
			"Α΄. Επιστολη Προσ Κορινθιουσ 1:1",
			"Α΄. Κορ 1:1",
			"Πρωτη Επιστολη Προσ Κορινθιουσ 1:1",
			"Πρωτη Κορ 1:1",
			"Πρωτη. Επιστολη Προσ Κορινθιουσ 1:1",
			"Πρωτη. Κορ 1:1",
			"Προσ Κορινθιουσ Α΄ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ell)", () => {
		expect(p.parse("Β΄ Επιστολη Προσ Κορινθιουσ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Β΄ Κορ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Β΄. Επιστολη Προσ Κορινθιουσ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Β΄. Κορ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Βασιλειων Επιστολη Προσ Κορινθιουσ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Βασιλειων Κορ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Βασιλειων. Επιστολη Προσ Κορινθιουσ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Βασιλειων. Κορ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Δευτερη Επιστολη Προσ Κορινθιουσ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Δευτερη Κορ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Δευτερη. Επιστολη Προσ Κορινθιουσ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Δευτερη. Κορ 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Προσ Κορινθιουσ Β΄ 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ell)", () => {
		const samples = [
			"Β΄ Επιστολη Προσ Κορινθιουσ 1:1",
			"Β΄ Κορ 1:1",
			"Β΄. Επιστολη Προσ Κορινθιουσ 1:1",
			"Β΄. Κορ 1:1",
			"Βασιλειων Επιστολη Προσ Κορινθιουσ 1:1",
			"Βασιλειων Κορ 1:1",
			"Βασιλειων. Επιστολη Προσ Κορινθιουσ 1:1",
			"Βασιλειων. Κορ 1:1",
			"Δευτερη Επιστολη Προσ Κορινθιουσ 1:1",
			"Δευτερη Κορ 1:1",
			"Δευτερη. Επιστολη Προσ Κορινθιουσ 1:1",
			"Δευτερη. Κορ 1:1",
			"Προσ Κορινθιουσ Β΄ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ell)", () => {
		expect(p.parse("Επιστολη Προσ Κολοσσαεισ 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Προσ Κολοσσαεισ 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Κολ 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (ell)", () => {
		const samples = [
			"Επιστολη Προσ Κολοσσαεισ 1:1",
			"Προσ Κολοσσαεισ 1:1",
			"Κολ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ell)", () => {
		expect(p.parse("Επιστολη Προσ Γαλατασ 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Προσ Γαλατασ 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Γαλ 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ell)", () => {
		const samples = [
			"Επιστολη Προσ Γαλατασ 1:1",
			"Προσ Γαλατασ 1:1",
			"Γαλ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ell)", () => {
		expect(p.parse("Επιστολη Προσ Εφεσιουσ 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Προσ Εφεσιουσ 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Εφ 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ell)", () => {
		const samples = [
			"Επιστολη Προσ Εφεσιουσ 1:1",
			"Προσ Εφεσιουσ 1:1",
			"Εφ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ell)", () => {
		expect(p.parse("Επιστολη Προσ Φιλιππησιουσ 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Προσ Φιλιππησιουσ 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Φιλ 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ell)", () => {
		const samples = [
			"Επιστολη Προσ Φιλιππησιουσ 1:1",
			"Προσ Φιλιππησιουσ 1:1",
			"Φιλ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ell)", () => {
		expect(p.parse("Α΄ Επιστολη Προσ Θεσσαλονικεισ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Α΄ Θεσ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Α΄. Επιστολη Προσ Θεσσαλονικεισ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Α΄. Θεσ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Πρωτη Επιστολη Προσ Θεσσαλονικεισ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Πρωτη Θεσ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Πρωτη. Επιστολη Προσ Θεσσαλονικεισ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Πρωτη. Θεσ 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Προσ Θεσσαλονικεισ Α΄ 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ell)", () => {
		const samples = [
			"Α΄ Επιστολη Προσ Θεσσαλονικεισ 1:1",
			"Α΄ Θεσ 1:1",
			"Α΄. Επιστολη Προσ Θεσσαλονικεισ 1:1",
			"Α΄. Θεσ 1:1",
			"Πρωτη Επιστολη Προσ Θεσσαλονικεισ 1:1",
			"Πρωτη Θεσ 1:1",
			"Πρωτη. Επιστολη Προσ Θεσσαλονικεισ 1:1",
			"Πρωτη. Θεσ 1:1",
			"Προσ Θεσσαλονικεισ Α΄ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ell)", () => {
		expect(p.parse("Β΄ Επιστολη Προσ Θεσσαλονικεισ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Β΄ Θεσ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Β΄. Επιστολη Προσ Θεσσαλονικεισ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Β΄. Θεσ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Βασιλειων Επιστολη Προσ Θεσσαλονικεισ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Βασιλειων Θεσ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Βασιλειων. Επιστολη Προσ Θεσσαλονικεισ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Βασιλειων. Θεσ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Δευτερη Επιστολη Προσ Θεσσαλονικεισ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Δευτερη Θεσ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Δευτερη. Επιστολη Προσ Θεσσαλονικεισ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Δευτερη. Θεσ 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Προσ Θεσσαλονικεισ Β΄ 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ell)", () => {
		const samples = [
			"Β΄ Επιστολη Προσ Θεσσαλονικεισ 1:1",
			"Β΄ Θεσ 1:1",
			"Β΄. Επιστολη Προσ Θεσσαλονικεισ 1:1",
			"Β΄. Θεσ 1:1",
			"Βασιλειων Επιστολη Προσ Θεσσαλονικεισ 1:1",
			"Βασιλειων Θεσ 1:1",
			"Βασιλειων. Επιστολη Προσ Θεσσαλονικεισ 1:1",
			"Βασιλειων. Θεσ 1:1",
			"Δευτερη Επιστολη Προσ Θεσσαλονικεισ 1:1",
			"Δευτερη Θεσ 1:1",
			"Δευτερη. Επιστολη Προσ Θεσσαλονικεισ 1:1",
			"Δευτερη. Θεσ 1:1",
			"Προσ Θεσσαλονικεισ Β΄ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ell)", () => {
		expect(p.parse("Β΄ Σαμουηλ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Β΄ Σαμ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Β΄ Β΄ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Β΄. Σαμουηλ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Β΄. Σαμ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Β΄. Β΄ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Βασιλειων Σαμουηλ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Βασιλειων Σαμ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Βασιλειων Β΄ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Βασιλειων. Σαμουηλ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Βασιλειων. Σαμ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Βασιλειων. Β΄ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Δευτερη Σαμουηλ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Δευτερη Σαμ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Δευτερη Β΄ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Δευτερη. Σαμουηλ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Δευτερη. Σαμ 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Δευτερη. Β΄ 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ell)", () => {
		const samples = [
			"Β΄ Σαμουηλ 1:1",
			"Β΄ Σαμ 1:1",
			"Β΄ Β΄ 1:1",
			"Β΄. Σαμουηλ 1:1",
			"Β΄. Σαμ 1:1",
			"Β΄. Β΄ 1:1",
			"Βασιλειων Σαμουηλ 1:1",
			"Βασιλειων Σαμ 1:1",
			"Βασιλειων Β΄ 1:1",
			"Βασιλειων. Σαμουηλ 1:1",
			"Βασιλειων. Σαμ 1:1",
			"Βασιλειων. Β΄ 1:1",
			"Δευτερη Σαμουηλ 1:1",
			"Δευτερη Σαμ 1:1",
			"Δευτερη Β΄ 1:1",
			"Δευτερη. Σαμουηλ 1:1",
			"Δευτερη. Σαμ 1:1",
			"Δευτερη. Β΄ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ell)", () => {
		expect(p.parse("Α΄ Επιστολη Προσ Τιμοθεον 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Α΄ Προσ Τιμοθεον 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Α΄ Τιμ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Α΄. Επιστολη Προσ Τιμοθεον 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Α΄. Προσ Τιμοθεον 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Α΄. Τιμ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Πρωτη Επιστολη Προσ Τιμοθεον 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Πρωτη Προσ Τιμοθεον 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Πρωτη Τιμ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Πρωτη. Επιστολη Προσ Τιμοθεον 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Πρωτη. Προσ Τιμοθεον 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Πρωτη. Τιμ 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ell)", () => {
		const samples = [
			"Α΄ Επιστολη Προσ Τιμοθεον 1:1",
			"Α΄ Προσ Τιμοθεον 1:1",
			"Α΄ Τιμ 1:1",
			"Α΄. Επιστολη Προσ Τιμοθεον 1:1",
			"Α΄. Προσ Τιμοθεον 1:1",
			"Α΄. Τιμ 1:1",
			"Πρωτη Επιστολη Προσ Τιμοθεον 1:1",
			"Πρωτη Προσ Τιμοθεον 1:1",
			"Πρωτη Τιμ 1:1",
			"Πρωτη. Επιστολη Προσ Τιμοθεον 1:1",
			"Πρωτη. Προσ Τιμοθεον 1:1",
			"Πρωτη. Τιμ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ell)", () => {
		expect(p.parse("Β΄ Επιστολη Προσ Τιμοθεον 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Β΄ Προσ Τιμοθεον 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Β΄ Τιμ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Β΄. Επιστολη Προσ Τιμοθεον 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Β΄. Προσ Τιμοθεον 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Β΄. Τιμ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Βασιλειων Επιστολη Προσ Τιμοθεον 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Βασιλειων Προσ Τιμοθεον 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Βασιλειων Τιμ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Βασιλειων. Επιστολη Προσ Τιμοθεον 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Βασιλειων. Προσ Τιμοθεον 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Βασιλειων. Τιμ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Δευτερη Επιστολη Προσ Τιμοθεον 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Δευτερη Προσ Τιμοθεον 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Δευτερη Τιμ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Δευτερη. Επιστολη Προσ Τιμοθεον 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Δευτερη. Προσ Τιμοθεον 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Δευτερη. Τιμ 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ell)", () => {
		const samples = [
			"Β΄ Επιστολη Προσ Τιμοθεον 1:1",
			"Β΄ Προσ Τιμοθεον 1:1",
			"Β΄ Τιμ 1:1",
			"Β΄. Επιστολη Προσ Τιμοθεον 1:1",
			"Β΄. Προσ Τιμοθεον 1:1",
			"Β΄. Τιμ 1:1",
			"Βασιλειων Επιστολη Προσ Τιμοθεον 1:1",
			"Βασιλειων Προσ Τιμοθεον 1:1",
			"Βασιλειων Τιμ 1:1",
			"Βασιλειων. Επιστολη Προσ Τιμοθεον 1:1",
			"Βασιλειων. Προσ Τιμοθεον 1:1",
			"Βασιλειων. Τιμ 1:1",
			"Δευτερη Επιστολη Προσ Τιμοθεον 1:1",
			"Δευτερη Προσ Τιμοθεον 1:1",
			"Δευτερη Τιμ 1:1",
			"Δευτερη. Επιστολη Προσ Τιμοθεον 1:1",
			"Δευτερη. Προσ Τιμοθεον 1:1",
			"Δευτερη. Τιμ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ell)", () => {
		expect(p.parse("Επιστολη Προσ Τιτον 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Προσ Τιτον 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Τιτ 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ell)", () => {
		const samples = [
			"Επιστολη Προσ Τιτον 1:1",
			"Προσ Τιτον 1:1",
			"Τιτ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ell)", () => {
		expect(p.parse("Επιστολη Προσ Φιλημονα 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Προσ Φιλημονα 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Φλμ 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ell)", () => {
		const samples = [
			"Επιστολη Προσ Φιλημονα 1:1",
			"Προσ Φιλημονα 1:1",
			"Φλμ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ell)", () => {
		expect(p.parse("Επιστολη Προσ Εβραιουσ 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Προσ Εβραιουσ 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Εβρ 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ell)", () => {
		const samples = [
			"Επιστολη Προσ Εβραιουσ 1:1",
			"Προσ Εβραιουσ 1:1",
			"Εβρ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ell)", () => {
		expect(p.parse("Επιστολη Ιακωβου 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Ιακωβου 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Ιακ 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ell)", () => {
		const samples = [
			"Επιστολη Ιακωβου 1:1",
			"Ιακωβου 1:1",
			"Ιακ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ell)", () => {
		expect(p.parse("Α΄ Επιστολη Πετρου 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Α΄ Πετρου 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Α΄ Πε 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Α΄. Επιστολη Πετρου 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Α΄. Πετρου 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Α΄. Πε 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Πρωτη Επιστολη Πετρου 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Πρωτη Πετρου 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Πρωτη Πε 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Πρωτη. Επιστολη Πετρου 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Πρωτη. Πετρου 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Πρωτη. Πε 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ell)", () => {
		const samples = [
			"Α΄ Επιστολη Πετρου 1:1",
			"Α΄ Πετρου 1:1",
			"Α΄ Πε 1:1",
			"Α΄. Επιστολη Πετρου 1:1",
			"Α΄. Πετρου 1:1",
			"Α΄. Πε 1:1",
			"Πρωτη Επιστολη Πετρου 1:1",
			"Πρωτη Πετρου 1:1",
			"Πρωτη Πε 1:1",
			"Πρωτη. Επιστολη Πετρου 1:1",
			"Πρωτη. Πετρου 1:1",
			"Πρωτη. Πε 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ell)", () => {
		expect(p.parse("Β΄ Επιστολη Πετρου 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Β΄ Πετρου 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Β΄ Πε 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Β΄. Επιστολη Πετρου 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Β΄. Πετρου 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Β΄. Πε 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Βασιλειων Επιστολη Πετρου 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Βασιλειων Πετρου 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Βασιλειων Πε 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Βασιλειων. Επιστολη Πετρου 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Βασιλειων. Πετρου 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Βασιλειων. Πε 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Δευτερη Επιστολη Πετρου 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Δευτερη Πετρου 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Δευτερη Πε 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Δευτερη. Επιστολη Πετρου 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Δευτερη. Πετρου 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Δευτερη. Πε 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ell)", () => {
		const samples = [
			"Β΄ Επιστολη Πετρου 1:1",
			"Β΄ Πετρου 1:1",
			"Β΄ Πε 1:1",
			"Β΄. Επιστολη Πετρου 1:1",
			"Β΄. Πετρου 1:1",
			"Β΄. Πε 1:1",
			"Βασιλειων Επιστολη Πετρου 1:1",
			"Βασιλειων Πετρου 1:1",
			"Βασιλειων Πε 1:1",
			"Βασιλειων. Επιστολη Πετρου 1:1",
			"Βασιλειων. Πετρου 1:1",
			"Βασιλειων. Πε 1:1",
			"Δευτερη Επιστολη Πετρου 1:1",
			"Δευτερη Πετρου 1:1",
			"Δευτερη Πε 1:1",
			"Δευτερη. Επιστολη Πετρου 1:1",
			"Δευτερη. Πετρου 1:1",
			"Δευτερη. Πε 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ell)", () => {
		expect(p.parse("Επιστολη Ιουδα 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Ιουδα 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ell)", () => {
		const samples = [
			"Επιστολη Ιουδα 1:1",
			"Ιουδα 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Tob (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (ell)", () => {
		expect(p.parse("Τωβιτ 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Τωβ 1:1").osis()).toEqual("Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (ell)", () => {
		const samples = [
			"Τωβιτ 1:1",
			"Τωβ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jdt (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (ell)", () => {
		expect(p.parse("Ιουδιθ 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Ιδθ 1:1").osis()).toEqual("Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (ell)", () => {
		const samples = [
			"Ιουδιθ 1:1",
			"Ιδθ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bar (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (ell)", () => {
		expect(p.parse("Βαρουχ 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Βαρ 1:1").osis()).toEqual("Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (ell)", () => {
		const samples = [
			"Βαρουχ 1:1",
			"Βαρ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Macc (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (ell)", () => {
		expect(p.parse("Α΄ Μακκαβαιων 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Α΄ Μακ 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Α΄. Μακκαβαιων 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Α΄. Μακ 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Πρωτη Μακκαβαιων 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Πρωτη Μακ 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Πρωτη. Μακκαβαιων 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Πρωτη. Μακ 1:1").osis()).toEqual("1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (ell)", () => {
		const samples = [
			"Α΄ Μακκαβαιων 1:1",
			"Α΄ Μακ 1:1",
			"Α΄. Μακκαβαιων 1:1",
			"Α΄. Μακ 1:1",
			"Πρωτη Μακκαβαιων 1:1",
			"Πρωτη Μακ 1:1",
			"Πρωτη. Μακκαβαιων 1:1",
			"Πρωτη. Μακ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Macc (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (ell)", () => {
		expect(p.parse("Β΄ Μακκαβαιων 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Β΄ Μακ 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Β΄. Μακκαβαιων 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Β΄. Μακ 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Βασιλειων Μακκαβαιων 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Βασιλειων Μακ 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Βασιλειων. Μακκαβαιων 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Βασιλειων. Μακ 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Δευτερη Μακκαβαιων 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Δευτερη Μακ 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Δευτερη. Μακκαβαιων 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Δευτερη. Μακ 1:1").osis()).toEqual("2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (ell)", () => {
		const samples = [
			"Β΄ Μακκαβαιων 1:1",
			"Β΄ Μακ 1:1",
			"Β΄. Μακκαβαιων 1:1",
			"Β΄. Μακ 1:1",
			"Βασιλειων Μακκαβαιων 1:1",
			"Βασιλειων Μακ 1:1",
			"Βασιλειων. Μακκαβαιων 1:1",
			"Βασιλειων. Μακ 1:1",
			"Δευτερη Μακκαβαιων 1:1",
			"Δευτερη Μακ 1:1",
			"Δευτερη. Μακκαβαιων 1:1",
			"Δευτερη. Μακ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3Macc (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (ell)", () => {
		expect(p.parse("Γ΄ Μακκαβαιων 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Γ΄ Μακ 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Γ΄. Μακκαβαιων 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Γ΄. Μακ 1:1").osis()).toEqual("3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (ell)", () => {
		const samples = [
			"Γ΄ Μακκαβαιων 1:1",
			"Γ΄ Μακ 1:1",
			"Γ΄. Μακκαβαιων 1:1",
			"Γ΄. Μακ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ell)", () => {
		expect(p.parse("Δανιηλ 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Δαν 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ell)", () => {
		const samples = [
			"Δανιηλ 1:1",
			"Δαν 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ell)", () => {
		expect(p.parse("Εσθηρ 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Εσθ 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ell)", () => {
		const samples = [
			"Εσθηρ 1:1",
			"Εσθ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle book ranges (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ell)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Α΄ Επιστολη Ιωαννου - Τριτη Επιστολη Ιωαννου").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Α΄ Επιστολη Ιωαννου – Τριτη Επιστολη Ιωαννου").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("Α΄ Επιστολη Ιωαννου — Τριτη Επιστολη Ιωαννου").osis()).toEqual("1John.1-3John.1");
	});
});
describe("Custom tests (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should read Greek capitals", () => {
		expect(p.parse("ΑΠΟΚΑΛΥΨΗ ΤΟΥ ΙΩΑΝΝΟΥ 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("ΤΟ ΚΑΤΑ ΜΑΡΚΟΝ ΕΥΑΓΓΕΛΙΟ 1:1").osis()).toEqual("Mark.1.1");
	});
});
