"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/eng.js";

describe("Localized book Gen (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (eng)", () => {
		expect(p.parse("Genneeses 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genneesis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genneesus 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genneises 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genneisis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genneisus 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gennieses 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genniesis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genniesus 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genniises 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genniisis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genniisus 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geneeses 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geneesis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geneesus 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geneises 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geneisis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geneisus 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genieses 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geniesis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geniesus 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geniises 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geniisis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geniisus 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genneses 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gennesis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gennesus 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gennises 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gennisis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gennisus 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geneses 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genesis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genesus 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genises 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genisis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genisus 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genneis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gennsis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Geneis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genese 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Genesi 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gensis 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gen 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Ge 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gn 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (eng)", () => {
		const samples = [
			"Genneeses 1:1",
			"Genneesis 1:1",
			"Genneesus 1:1",
			"Genneises 1:1",
			"Genneisis 1:1",
			"Genneisus 1:1",
			"Gennieses 1:1",
			"Genniesis 1:1",
			"Genniesus 1:1",
			"Genniises 1:1",
			"Genniisis 1:1",
			"Genniisus 1:1",
			"Geneeses 1:1",
			"Geneesis 1:1",
			"Geneesus 1:1",
			"Geneises 1:1",
			"Geneisis 1:1",
			"Geneisus 1:1",
			"Genieses 1:1",
			"Geniesis 1:1",
			"Geniesus 1:1",
			"Geniises 1:1",
			"Geniisis 1:1",
			"Geniisus 1:1",
			"Genneses 1:1",
			"Gennesis 1:1",
			"Gennesus 1:1",
			"Gennises 1:1",
			"Gennisis 1:1",
			"Gennisus 1:1",
			"Geneses 1:1",
			"Genesis 1:1",
			"Genesus 1:1",
			"Genises 1:1",
			"Genisis 1:1",
			"Genisus 1:1",
			"Genneis 1:1",
			"Gennsis 1:1",
			"Geneis 1:1",
			"Genese 1:1",
			"Genesi 1:1",
			"Gensis 1:1",
			"Gen 1:1",
			"Ge 1:1",
			"Gn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (eng)", () => {
		expect(p.parse("Exodis 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exodus 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exode 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exods 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exod 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exd 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exo 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Ex 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (eng)", () => {
		const samples = [
			"Exodis 1:1",
			"Exodus 1:1",
			"Exode 1:1",
			"Exods 1:1",
			"Exod 1:1",
			"Exd 1:1",
			"Exo 1:1",
			"Ex 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bel (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (eng)", () => {
		expect(p.parse("Bel and the Serpent 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel and the Dragon 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel & the Serpent 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel and the Snake 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel & the Dragon 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel & the Snake 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel and Serpent 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel and Dragon 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel & Serpent 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel and Snake 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel & Dragon 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel & Snake 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel 1:1").osis()).toEqual("Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (eng)", () => {
		const samples = [
			"Bel and the Serpent 1:1",
			"Bel and the Dragon 1:1",
			"Bel & the Serpent 1:1",
			"Bel and the Snake 1:1",
			"Bel & the Dragon 1:1",
			"Bel & the Snake 1:1",
			"Bel and Serpent 1:1",
			"Bel and Dragon 1:1",
			"Bel & Serpent 1:1",
			"Bel and Snake 1:1",
			"Bel & Dragon 1:1",
			"Bel & Snake 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (eng)", () => {
		expect(p.parse("Levetecus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Leveticus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levitecus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Leviticus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Livetecus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Liveticus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Livitecus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Liviticus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levetcus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levitcus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Livetcus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Livitcus 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levi 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lev 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Le 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lv 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (eng)", () => {
		const samples = [
			"Levetecus 1:1",
			"Leveticus 1:1",
			"Levitecus 1:1",
			"Leviticus 1:1",
			"Livetecus 1:1",
			"Liveticus 1:1",
			"Livitecus 1:1",
			"Liviticus 1:1",
			"Levetcus 1:1",
			"Levitcus 1:1",
			"Livetcus 1:1",
			"Livitcus 1:1",
			"Levi 1:1",
			"Lev 1:1",
			"Le 1:1",
			"Lv 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (eng)", () => {
		expect(p.parse("Numbers 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Number 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Numb 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Num 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Nm 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Nu 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (eng)", () => {
		const samples = [
			"Numbers 1:1",
			"Number 1:1",
			"Numb 1:1",
			"Num 1:1",
			"Nm 1:1",
			"Nu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sir (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (eng)", () => {
		expect(p.parse("The Wisdom of Jesus, Son of Sirach 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("The Wisdom of Jesus Son of Sirach 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("The Wisdom of Jesus ben Sirach 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Wisdom of Jesus, Son of Sirach 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Wisdom of Jesus Son of Sirach 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Wisdom of Jesus ben Sirach 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Ecclesiasticus 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Ecclusiasticus 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Ben Sira 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Ecclus 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sirach 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Eccs 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sir 1:1").osis()).toEqual("Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (eng)", () => {
		const samples = [
			"The Wisdom of Jesus, Son of Sirach 1:1",
			"The Wisdom of Jesus Son of Sirach 1:1",
			"The Wisdom of Jesus ben Sirach 1:1",
			"Wisdom of Jesus, Son of Sirach 1:1",
			"Wisdom of Jesus Son of Sirach 1:1",
			"Wisdom of Jesus ben Sirach 1:1",
			"Ecclesiasticus 1:1",
			"Ecclusiasticus 1:1",
			"Ben Sira 1:1",
			"Ecclus 1:1",
			"Sirach 1:1",
			"Eccs 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Wis (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (eng)", () => {
		expect(p.parse("The Wisdom of Solomon 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("The Wisom of Solomon 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("The Wisd of Solomon 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("The Wis of Solomon 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wisdom of Solomon 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wisom of Solomon 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wisd of Solomon 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wis of Solomon 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wisd. Sol 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wisd Sol 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wisdom 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wisd 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wis 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("WS 1:1").osis()).toEqual("Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (eng)", () => {
		const samples = [
			"The Wisdom of Solomon 1:1",
			"The Wisom of Solomon 1:1",
			"The Wisd of Solomon 1:1",
			"The Wis of Solomon 1:1",
			"Wisdom of Solomon 1:1",
			"Wisom of Solomon 1:1",
			"Wisd of Solomon 1:1",
			"Wis of Solomon 1:1",
			"Wisd. Sol 1:1",
			"Wisd Sol 1:1",
			"Wisdom 1:1",
			"Wisd 1:1",
			"Wis 1:1",
			"WS 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (eng)", () => {
		expect(p.parse("Lamentations 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lamintations 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lamentation 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lamintation 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lam 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("La 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lm 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (eng)", () => {
		const samples = [
			"Lamentations 1:1",
			"Lamintations 1:1",
			"Lamentation 1:1",
			"Lamintation 1:1",
			"Lam 1:1",
			"La 1:1",
			"Lm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book EpJer (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (eng)", () => {
		expect(p.parse("The Epistle of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("The Letter of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("The Let. of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Epistle of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("The Ep. of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("The Let of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Letter of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("The Ep of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Epistle of Jeremy 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Let. of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Ep. of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Let of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Ep of Jeremiah 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Ep. Jer 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Ep Jer 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("EpJer 1:1").osis()).toEqual("EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (eng)", () => {
		const samples = [
			"The Epistle of Jeremiah 1:1",
			"The Letter of Jeremiah 1:1",
			"The Let. of Jeremiah 1:1",
			"Epistle of Jeremiah 1:1",
			"The Ep. of Jeremiah 1:1",
			"The Let of Jeremiah 1:1",
			"Letter of Jeremiah 1:1",
			"The Ep of Jeremiah 1:1",
			"Epistle of Jeremy 1:1",
			"Let. of Jeremiah 1:1",
			"Ep. of Jeremiah 1:1",
			"Let of Jeremiah 1:1",
			"Ep of Jeremiah 1:1",
			"Ep. Jer 1:1",
			"Ep Jer 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (eng)", () => {
		expect(p.parse("Revalations 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Revelations 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Revolations 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Revlations 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Revalation 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Revelation 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Revolation 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Revlation 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Revel 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Rev 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Re 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Rv 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (eng)", () => {
		const samples = [
			"Revalations 1:1",
			"Revelations 1:1",
			"Revolations 1:1",
			"Revlations 1:1",
			"Revalation 1:1",
			"Revelation 1:1",
			"Revolation 1:1",
			"Revlation 1:1",
			"Revel 1:1",
			"Rev 1:1",
			"Re 1:1",
			"Rv 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrMan (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (eng)", () => {
		expect(p.parse("The Prayers of Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("The Prayer of Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("The Prayers Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Prayers of Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("The Prayer Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Prayer of Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("The Pr of Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Prayers Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Prayer Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("The Pr Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Pr of Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Pr Manasseh 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Pr. Man 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Pr Man 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("PrMan 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("PrM 1:1").osis()).toEqual("PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (eng)", () => {
		const samples = [
			"The Prayers of Manasseh 1:1",
			"The Prayer of Manasseh 1:1",
			"The Prayers Manasseh 1:1",
			"Prayers of Manasseh 1:1",
			"The Prayer Manasseh 1:1",
			"Prayer of Manasseh 1:1",
			"The Pr of Manasseh 1:1",
			"Prayers Manasseh 1:1",
			"Prayer Manasseh 1:1",
			"The Pr Manasseh 1:1",
			"Pr of Manasseh 1:1",
			"Pr Manasseh 1:1",
			"Pr. Man 1:1",
			"Pr Man 1:1",
			"PrMan 1:1",
			"PrM 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (eng)", () => {
		expect(p.parse("Deeteronomy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deetoronomy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deuteronomy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deutoronomy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Dueteronomy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Duetoronomy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Duuteronomy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Duutoronomy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deeteronmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deetoronmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deetronomy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deuteronmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deutoronmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deutronomy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Dueteronmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Duetoronmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Duetronomy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Duuteronmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Duutoronmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Duutronomy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deetronmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deutronmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Duetronmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Duutronmy 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deut 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Duet 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deu 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Dt 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (eng)", () => {
		const samples = [
			"Deeteronomy 1:1",
			"Deetoronomy 1:1",
			"Deuteronomy 1:1",
			"Deutoronomy 1:1",
			"Dueteronomy 1:1",
			"Duetoronomy 1:1",
			"Duuteronomy 1:1",
			"Duutoronomy 1:1",
			"Deeteronmy 1:1",
			"Deetoronmy 1:1",
			"Deetronomy 1:1",
			"Deuteronmy 1:1",
			"Deutoronmy 1:1",
			"Deutronomy 1:1",
			"Dueteronmy 1:1",
			"Duetoronmy 1:1",
			"Duetronomy 1:1",
			"Duuteronmy 1:1",
			"Duutoronmy 1:1",
			"Duutronomy 1:1",
			"Deetronmy 1:1",
			"Deutronmy 1:1",
			"Duetronmy 1:1",
			"Duutronmy 1:1",
			"Deut 1:1",
			"Duet 1:1",
			"Deu 1:1",
			"Dt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (eng)", () => {
		expect(p.parse("Joushua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Joshua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Jousua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Josua 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Josh 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Jos 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Jsh 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (eng)", () => {
		const samples = [
			"Joushua 1:1",
			"Joshua 1:1",
			"Jousua 1:1",
			"Josua 1:1",
			"Josh 1:1",
			"Jos 1:1",
			"Jsh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (eng)", () => {
		expect(p.parse("Judges 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Jdgs 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Judg 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Jdg 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Jgs 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Jg 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (eng)", () => {
		const samples = [
			"Judges 1:1",
			"Jdgs 1:1",
			"Judg 1:1",
			"Jdg 1:1",
			"Jgs 1:1",
			"Jg 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (eng)", () => {
		expect(p.parse("Ruth 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rth 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rut 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Ru 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rt 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (eng)", () => {
		const samples = [
			"Ruth 1:1",
			"Rth 1:1",
			"Rut 1:1",
			"Ru 1:1",
			"Rt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Esd (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (eng)", () => {
		expect(p.parse("1st Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1st Esdr 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1st Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1st. Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1st. Esdr 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1st. Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Esdr 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1 Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Esdr 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I Esdr 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I. Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I. Esdr 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I. Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("First Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("First Esdr 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("First Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("First. Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("First. Esdr 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("First. Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1Esd 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1Es 1:1").osis()).toEqual("1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (eng)", () => {
		const samples = [
			"1st Esdras 1:1",
			"1st Esdr 1:1",
			"1st Esd 1:1",
			"1st. Esdras 1:1",
			"1st. Esdr 1:1",
			"1st. Esd 1:1",
			"1 Esdras 1:1",
			"1 Esdr 1:1",
			"1 Esd 1:1",
			"1. Esdras 1:1",
			"1. Esdr 1:1",
			"1. Esd 1:1",
			"I Esdras 1:1",
			"I Esdr 1:1",
			"I Esd 1:1",
			"I. Esdras 1:1",
			"I. Esdr 1:1",
			"I. Esd 1:1",
			"First Esdras 1:1",
			"First Esdr 1:1",
			"First Esd 1:1",
			"First. Esdras 1:1",
			"First. Esdr 1:1",
			"First. Esd 1:1",
			"1Esd 1:1",
			"1Es 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Esd (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (eng)", () => {
		expect(p.parse("2nd Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2nd Esdr 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2nd Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2nd. Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2nd. Esdr 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2nd. Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Esdr 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2 Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Esdr 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II Esdr 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II. Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II. Esdr 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II. Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Second Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Second Esdr 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Second Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Second. Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Second. Esdr 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Second. Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2Esd 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2Es 1:1").osis()).toEqual("2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (eng)", () => {
		const samples = [
			"2nd Esdras 1:1",
			"2nd Esdr 1:1",
			"2nd Esd 1:1",
			"2nd. Esdras 1:1",
			"2nd. Esdr 1:1",
			"2nd. Esd 1:1",
			"2 Esdras 1:1",
			"2 Esdr 1:1",
			"2 Esd 1:1",
			"2. Esdras 1:1",
			"2. Esdr 1:1",
			"2. Esd 1:1",
			"II Esdras 1:1",
			"II Esdr 1:1",
			"II Esd 1:1",
			"II. Esdras 1:1",
			"II. Esdr 1:1",
			"II. Esd 1:1",
			"Second Esdras 1:1",
			"Second Esdr 1:1",
			"Second Esd 1:1",
			"Second. Esdras 1:1",
			"Second. Esdr 1:1",
			"Second. Esd 1:1",
			"2Esd 1:1",
			"2Es 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (eng)", () => {
		expect(p.parse("Isaaaaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaaaiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaaiaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaaiiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiaaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiaiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiiaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiiiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaaaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaaiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaiaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaiiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiaaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiaiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiiaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiiiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaaaah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaaaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaaaih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaaiah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaaiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaaiih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiaah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiaih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiiah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiiih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaisha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaaah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaaih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaiah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaiih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiaah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiaih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiiah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiiih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaaah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaaih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaiih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaish 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiaih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiiih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isaih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiha 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isiih 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Issah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isah 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isai 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Ia 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Is 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (eng)", () => {
		const samples = [
			"Isaaaaha 1:1",
			"Isaaaiha 1:1",
			"Isaaiaha 1:1",
			"Isaaiiha 1:1",
			"Isaiaaha 1:1",
			"Isaiaiha 1:1",
			"Isaiiaha 1:1",
			"Isaiiiha 1:1",
			"Isiaaaha 1:1",
			"Isiaaiha 1:1",
			"Isiaiaha 1:1",
			"Isiaiiha 1:1",
			"Isiiaaha 1:1",
			"Isiiaiha 1:1",
			"Isiiiaha 1:1",
			"Isiiiiha 1:1",
			"Isaaaah 1:1",
			"Isaaaha 1:1",
			"Isaaaih 1:1",
			"Isaaiah 1:1",
			"Isaaiha 1:1",
			"Isaaiih 1:1",
			"Isaiaah 1:1",
			"Isaiaha 1:1",
			"Isaiaih 1:1",
			"Isaiiah 1:1",
			"Isaiiha 1:1",
			"Isaiiih 1:1",
			"Isaisha 1:1",
			"Isiaaah 1:1",
			"Isiaaha 1:1",
			"Isiaaih 1:1",
			"Isiaiah 1:1",
			"Isiaiha 1:1",
			"Isiaiih 1:1",
			"Isiiaah 1:1",
			"Isiiaha 1:1",
			"Isiiaih 1:1",
			"Isiiiah 1:1",
			"Isiiiha 1:1",
			"Isiiiih 1:1",
			"Isaaah 1:1",
			"Isaaha 1:1",
			"Isaaih 1:1",
			"Isaiah 1:1",
			"Isaiha 1:1",
			"Isaiih 1:1",
			"Isaish 1:1",
			"Isiaah 1:1",
			"Isiaha 1:1",
			"Isiaih 1:1",
			"Isiiah 1:1",
			"Isiiha 1:1",
			"Isiiih 1:1",
			"Isaah 1:1",
			"Isaha 1:1",
			"Isaih 1:1",
			"Isiah 1:1",
			"Isiha 1:1",
			"Isiih 1:1",
			"Issah 1:1",
			"Isah 1:1",
			"Isai 1:1",
			"Isa 1:1",
			"Ia 1:1",
			"Is 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (eng)", () => {
		expect(p.parse("1st Samuall 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st Samuals 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st Samuell 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st Samuels 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st Samual 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st. Samuall 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st. Samuals 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st. Samuell 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st. Samuels 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st. Samual 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuall 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuals 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuell 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuels 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samual 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samuall 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samuals 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samuell 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samuels 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samual 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Samuall 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Samuals 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Samuell 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Samuels 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Samual 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Samuall 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Samuals 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Samuell 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Samuels 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Samual 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First Samuall 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First Samuals 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First Samuell 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First Samuels 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First Samual 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First. Samuall 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First. Samuals 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First. Samuell 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First. Samuels 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First. Samual 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Samuall 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Samuals 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Samuell 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Samuels 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Samual 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st Kingdoms 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st. Kingdoms 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Kingdoms 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Kingdoms 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Kingdoms 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Kingdoms 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First Kingdoms 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First. Kingdoms 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st Sma 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st Sm 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st. Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st. Sma 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st. Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1st. Sm 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sma 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sm 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sma 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sm 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Sma 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Sm 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Sma 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Sm 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First Sma 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First Sm 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First. Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First. Sma 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First. Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("First. Sm 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 S 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (eng)", () => {
		const samples = [
			"1st Samuall 1:1",
			"1st Samuals 1:1",
			"1st Samuell 1:1",
			"1st Samuels 1:1",
			"1st Samual 1:1",
			"1st Samuel 1:1",
			"1st. Samuall 1:1",
			"1st. Samuals 1:1",
			"1st. Samuell 1:1",
			"1st. Samuels 1:1",
			"1st. Samual 1:1",
			"1st. Samuel 1:1",
			"1 Samuall 1:1",
			"1 Samuals 1:1",
			"1 Samuell 1:1",
			"1 Samuels 1:1",
			"1 Samual 1:1",
			"1 Samuel 1:1",
			"1. Samuall 1:1",
			"1. Samuals 1:1",
			"1. Samuell 1:1",
			"1. Samuels 1:1",
			"1. Samual 1:1",
			"1. Samuel 1:1",
			"I Samuall 1:1",
			"I Samuals 1:1",
			"I Samuell 1:1",
			"I Samuels 1:1",
			"I Samual 1:1",
			"I Samuel 1:1",
			"I. Samuall 1:1",
			"I. Samuals 1:1",
			"I. Samuell 1:1",
			"I. Samuels 1:1",
			"I. Samual 1:1",
			"I. Samuel 1:1",
			"First Samuall 1:1",
			"First Samuals 1:1",
			"First Samuell 1:1",
			"First Samuels 1:1",
			"First Samual 1:1",
			"First Samuel 1:1",
			"First. Samuall 1:1",
			"First. Samuals 1:1",
			"First. Samuell 1:1",
			"First. Samuels 1:1",
			"First. Samual 1:1",
			"First. Samuel 1:1",
			"Samuall 1:1",
			"Samuals 1:1",
			"Samuell 1:1",
			"Samuels 1:1",
			"Samual 1:1",
			"Samuel 1:1",
			"1st Kingdoms 1:1",
			"1st. Kingdoms 1:1",
			"1 Kingdoms 1:1",
			"1. Kingdoms 1:1",
			"I Kingdoms 1:1",
			"I. Kingdoms 1:1",
			"First Kingdoms 1:1",
			"First. Kingdoms 1:1",
			"1st Sam 1:1",
			"1st Sma 1:1",
			"1st Sa 1:1",
			"1st Sm 1:1",
			"1st. Sam 1:1",
			"1st. Sma 1:1",
			"1st. Sa 1:1",
			"1st. Sm 1:1",
			"1 Sam 1:1",
			"1 Sma 1:1",
			"1 Sa 1:1",
			"1 Sm 1:1",
			"1. Sam 1:1",
			"1. Sma 1:1",
			"1. Sa 1:1",
			"1. Sm 1:1",
			"I Sam 1:1",
			"I Sma 1:1",
			"I Sa 1:1",
			"I Sm 1:1",
			"I. Sam 1:1",
			"I. Sma 1:1",
			"I. Sa 1:1",
			"I. Sm 1:1",
			"First Sam 1:1",
			"First Sma 1:1",
			"First Sa 1:1",
			"First Sm 1:1",
			"First. Sam 1:1",
			"First. Sma 1:1",
			"First. Sa 1:1",
			"First. Sm 1:1",
			"1Sam 1:1",
			"1 S 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (eng)", () => {
		expect(p.parse("2nd Samuall 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd Samuals 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd Samuell 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd Samuels 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd Samual 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd. Samuall 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd. Samuals 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd. Samuell 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd. Samuels 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd. Samual 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuall 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuals 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuell 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuels 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samual 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samuall 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samuals 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samuell 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samuels 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samual 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samuall 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samuals 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samuell 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samuels 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samual 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samuall 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samuals 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samuell 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samuels 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samual 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second Samuall 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second Samuals 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second Samuell 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second Samuels 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second Samual 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second. Samuall 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second. Samuals 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second. Samuell 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second. Samuels 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second. Samual 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd Kingdoms 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd. Kingdoms 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Kingdoms 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Kingdoms 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Kingdoms 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Kingdoms 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second Kingdoms 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second. Kingdoms 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd Sma 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd Sm 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd. Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd. Sma 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd. Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2nd. Sm 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sma 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sm 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sma 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sm 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Sma 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Sm 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Sma 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Sm 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second Sma 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second Sm 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second. Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second. Sma 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second. Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("Second. Sm 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 S 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (eng)", () => {
		const samples = [
			"2nd Samuall 1:1",
			"2nd Samuals 1:1",
			"2nd Samuell 1:1",
			"2nd Samuels 1:1",
			"2nd Samual 1:1",
			"2nd Samuel 1:1",
			"2nd. Samuall 1:1",
			"2nd. Samuals 1:1",
			"2nd. Samuell 1:1",
			"2nd. Samuels 1:1",
			"2nd. Samual 1:1",
			"2nd. Samuel 1:1",
			"2 Samuall 1:1",
			"2 Samuals 1:1",
			"2 Samuell 1:1",
			"2 Samuels 1:1",
			"2 Samual 1:1",
			"2 Samuel 1:1",
			"2. Samuall 1:1",
			"2. Samuals 1:1",
			"2. Samuell 1:1",
			"2. Samuels 1:1",
			"2. Samual 1:1",
			"2. Samuel 1:1",
			"II Samuall 1:1",
			"II Samuals 1:1",
			"II Samuell 1:1",
			"II Samuels 1:1",
			"II Samual 1:1",
			"II Samuel 1:1",
			"II. Samuall 1:1",
			"II. Samuals 1:1",
			"II. Samuell 1:1",
			"II. Samuels 1:1",
			"II. Samual 1:1",
			"II. Samuel 1:1",
			"Second Samuall 1:1",
			"Second Samuals 1:1",
			"Second Samuell 1:1",
			"Second Samuels 1:1",
			"Second Samual 1:1",
			"Second Samuel 1:1",
			"Second. Samuall 1:1",
			"Second. Samuals 1:1",
			"Second. Samuell 1:1",
			"Second. Samuels 1:1",
			"Second. Samual 1:1",
			"Second. Samuel 1:1",
			"2nd Kingdoms 1:1",
			"2nd. Kingdoms 1:1",
			"2 Kingdoms 1:1",
			"2. Kingdoms 1:1",
			"II Kingdoms 1:1",
			"II. Kingdoms 1:1",
			"Second Kingdoms 1:1",
			"Second. Kingdoms 1:1",
			"2nd Sam 1:1",
			"2nd Sma 1:1",
			"2nd Sa 1:1",
			"2nd Sm 1:1",
			"2nd. Sam 1:1",
			"2nd. Sma 1:1",
			"2nd. Sa 1:1",
			"2nd. Sm 1:1",
			"2 Sam 1:1",
			"2 Sma 1:1",
			"2 Sa 1:1",
			"2 Sm 1:1",
			"2. Sam 1:1",
			"2. Sma 1:1",
			"2. Sa 1:1",
			"2. Sm 1:1",
			"II Sam 1:1",
			"II Sma 1:1",
			"II Sa 1:1",
			"II Sm 1:1",
			"II. Sam 1:1",
			"II. Sma 1:1",
			"II. Sa 1:1",
			"II. Sm 1:1",
			"Second Sam 1:1",
			"Second Sma 1:1",
			"Second Sa 1:1",
			"Second Sm 1:1",
			"Second. Sam 1:1",
			"Second. Sma 1:1",
			"Second. Sa 1:1",
			"Second. Sm 1:1",
			"2Sam 1:1",
			"2 S 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (eng)", () => {
		expect(p.parse("3rd Kingdoms 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("3rd. Kingdoms 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("3 Kingdoms 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("3. Kingdoms 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("III Kingdoms 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("III. Kingdoms 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Third Kingdoms 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Third. Kingdoms 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Kings 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Kngs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Kgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Kin 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Kings 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Kngs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Kgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Kin 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kings 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kngs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kin 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kings 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kngs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kin 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kings 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kngs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kin 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kings 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kngs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kin 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Kings 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Kngs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Kgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Kin 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Kings 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Kngs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Kgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Kin 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Kings 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Kngs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Kgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Kin 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Kigs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st King 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Kins 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Kis 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Kig 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Kng 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Kns 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Kg 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Ki 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Kn 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st Ks 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st K 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Kigs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. King 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Kins 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Kis 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Kig 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Kng 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Kns 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Kg 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Ki 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Kn 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. Ks 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1st. K 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kigs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 King 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kins 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kis 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kig 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kng 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kns 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kg 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Ki 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kn 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Ks 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 K 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kigs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. King 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kins 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kis 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kig 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kng 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kns 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kg 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Ki 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kn 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Ks 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. K 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kigs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I King 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kins 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kis 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kig 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kng 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kns 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kg 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Ki 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Kn 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Ks 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I K 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kigs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. King 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kins 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kis 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kig 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kng 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kns 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kg 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Ki 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Kn 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Ks 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. K 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Kigs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First King 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Kins 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Kis 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Kig 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Kng 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Kns 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Kg 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Ki 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Kn 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First Ks 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First K 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Kigs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. King 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Kins 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Kis 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Kig 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Kng 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Kns 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Kg 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Ki 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Kn 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. Ks 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("First. K 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Kgs 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (eng)", () => {
		const samples = [
			"3rd Kingdoms 1:1",
			"3rd. Kingdoms 1:1",
			"3 Kingdoms 1:1",
			"3. Kingdoms 1:1",
			"III Kingdoms 1:1",
			"III. Kingdoms 1:1",
			"Third Kingdoms 1:1",
			"Third. Kingdoms 1:1",
			"1st Kings 1:1",
			"1st Kngs 1:1",
			"1st Kgs 1:1",
			"1st Kin 1:1",
			"1st. Kings 1:1",
			"1st. Kngs 1:1",
			"1st. Kgs 1:1",
			"1st. Kin 1:1",
			"1 Kings 1:1",
			"1 Kngs 1:1",
			"1 Kgs 1:1",
			"1 Kin 1:1",
			"1. Kings 1:1",
			"1. Kngs 1:1",
			"1. Kgs 1:1",
			"1. Kin 1:1",
			"I Kings 1:1",
			"I Kngs 1:1",
			"I Kgs 1:1",
			"I Kin 1:1",
			"I. Kings 1:1",
			"I. Kngs 1:1",
			"I. Kgs 1:1",
			"I. Kin 1:1",
			"First Kings 1:1",
			"First Kngs 1:1",
			"First Kgs 1:1",
			"First Kin 1:1",
			"First. Kings 1:1",
			"First. Kngs 1:1",
			"First. Kgs 1:1",
			"First. Kin 1:1",
			"Kings 1:1",
			"Kngs 1:1",
			"Kgs 1:1",
			"Kin 1:1",
			"1st Kigs 1:1",
			"1st King 1:1",
			"1st Kins 1:1",
			"1st Kis 1:1",
			"1st Kig 1:1",
			"1st Kng 1:1",
			"1st Kns 1:1",
			"1st Kg 1:1",
			"1st Ki 1:1",
			"1st Kn 1:1",
			"1st Ks 1:1",
			"1st K 1:1",
			"1st. Kigs 1:1",
			"1st. King 1:1",
			"1st. Kins 1:1",
			"1st. Kis 1:1",
			"1st. Kig 1:1",
			"1st. Kng 1:1",
			"1st. Kns 1:1",
			"1st. Kg 1:1",
			"1st. Ki 1:1",
			"1st. Kn 1:1",
			"1st. Ks 1:1",
			"1st. K 1:1",
			"1 Kigs 1:1",
			"1 King 1:1",
			"1 Kins 1:1",
			"1 Kis 1:1",
			"1 Kig 1:1",
			"1 Kng 1:1",
			"1 Kns 1:1",
			"1 Kg 1:1",
			"1 Ki 1:1",
			"1 Kn 1:1",
			"1 Ks 1:1",
			"1 K 1:1",
			"1. Kigs 1:1",
			"1. King 1:1",
			"1. Kins 1:1",
			"1. Kis 1:1",
			"1. Kig 1:1",
			"1. Kng 1:1",
			"1. Kns 1:1",
			"1. Kg 1:1",
			"1. Ki 1:1",
			"1. Kn 1:1",
			"1. Ks 1:1",
			"1. K 1:1",
			"I Kigs 1:1",
			"I King 1:1",
			"I Kins 1:1",
			"I Kis 1:1",
			"I Kig 1:1",
			"I Kng 1:1",
			"I Kns 1:1",
			"I Kg 1:1",
			"I Ki 1:1",
			"I Kn 1:1",
			"I Ks 1:1",
			"I K 1:1",
			"I. Kigs 1:1",
			"I. King 1:1",
			"I. Kins 1:1",
			"I. Kis 1:1",
			"I. Kig 1:1",
			"I. Kng 1:1",
			"I. Kns 1:1",
			"I. Kg 1:1",
			"I. Ki 1:1",
			"I. Kn 1:1",
			"I. Ks 1:1",
			"I. K 1:1",
			"First Kigs 1:1",
			"First King 1:1",
			"First Kins 1:1",
			"First Kis 1:1",
			"First Kig 1:1",
			"First Kng 1:1",
			"First Kns 1:1",
			"First Kg 1:1",
			"First Ki 1:1",
			"First Kn 1:1",
			"First Ks 1:1",
			"First K 1:1",
			"First. Kigs 1:1",
			"First. King 1:1",
			"First. Kins 1:1",
			"First. Kis 1:1",
			"First. Kig 1:1",
			"First. Kng 1:1",
			"First. Kns 1:1",
			"First. Kg 1:1",
			"First. Ki 1:1",
			"First. Kn 1:1",
			"First. Ks 1:1",
			"First. K 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (eng)", () => {
		expect(p.parse("4th Kingdoms 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("4th. Kingdoms 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("4 Kingdoms 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("4. Kingdoms 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("IV Kingdoms 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("IV. Kingdoms 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Fourth Kingdoms 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Fourth. Kingdoms 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Kings 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Kngs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Kgs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Kin 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Kings 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Kngs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Kgs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Kin 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kings 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kngs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kgs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kin 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kings 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kngs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kgs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kin 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kings 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kngs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kgs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kin 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kings 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kngs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kgs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kin 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Kings 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Kngs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Kgs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Kin 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Kings 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Kngs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Kgs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Kin 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Kigs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd King 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Kins 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Kis 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Kig 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Kng 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Kns 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Kg 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Ki 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Kn 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd Ks 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd K 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Kigs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. King 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Kins 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Kis 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Kig 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Kng 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Kns 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Kg 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Ki 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Kn 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. Ks 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2nd. K 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kigs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 King 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kins 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kis 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kig 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kng 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kns 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kg 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Ki 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kn 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Ks 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 K 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kigs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. King 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kins 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kis 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kig 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kng 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kns 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kg 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Ki 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kn 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Ks 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. K 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kigs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II King 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kins 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kis 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kig 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kng 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kns 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kg 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Ki 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Kn 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Ks 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II K 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kigs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. King 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kins 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kis 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kig 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kng 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kns 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kg 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Ki 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Kn 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Ks 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. K 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Kigs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second King 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Kins 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Kis 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Kig 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Kng 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Kns 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Kg 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Ki 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Kn 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second Ks 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second K 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Kigs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. King 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Kins 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Kis 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Kig 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Kng 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Kns 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Kg 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Ki 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Kn 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. Ks 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("Second. K 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Kgs 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (eng)", () => {
		const samples = [
			"4th Kingdoms 1:1",
			"4th. Kingdoms 1:1",
			"4 Kingdoms 1:1",
			"4. Kingdoms 1:1",
			"IV Kingdoms 1:1",
			"IV. Kingdoms 1:1",
			"Fourth Kingdoms 1:1",
			"Fourth. Kingdoms 1:1",
			"2nd Kings 1:1",
			"2nd Kngs 1:1",
			"2nd Kgs 1:1",
			"2nd Kin 1:1",
			"2nd. Kings 1:1",
			"2nd. Kngs 1:1",
			"2nd. Kgs 1:1",
			"2nd. Kin 1:1",
			"2 Kings 1:1",
			"2 Kngs 1:1",
			"2 Kgs 1:1",
			"2 Kin 1:1",
			"2. Kings 1:1",
			"2. Kngs 1:1",
			"2. Kgs 1:1",
			"2. Kin 1:1",
			"II Kings 1:1",
			"II Kngs 1:1",
			"II Kgs 1:1",
			"II Kin 1:1",
			"II. Kings 1:1",
			"II. Kngs 1:1",
			"II. Kgs 1:1",
			"II. Kin 1:1",
			"Second Kings 1:1",
			"Second Kngs 1:1",
			"Second Kgs 1:1",
			"Second Kin 1:1",
			"Second. Kings 1:1",
			"Second. Kngs 1:1",
			"Second. Kgs 1:1",
			"Second. Kin 1:1",
			"2nd Kigs 1:1",
			"2nd King 1:1",
			"2nd Kins 1:1",
			"2nd Kis 1:1",
			"2nd Kig 1:1",
			"2nd Kng 1:1",
			"2nd Kns 1:1",
			"2nd Kg 1:1",
			"2nd Ki 1:1",
			"2nd Kn 1:1",
			"2nd Ks 1:1",
			"2nd K 1:1",
			"2nd. Kigs 1:1",
			"2nd. King 1:1",
			"2nd. Kins 1:1",
			"2nd. Kis 1:1",
			"2nd. Kig 1:1",
			"2nd. Kng 1:1",
			"2nd. Kns 1:1",
			"2nd. Kg 1:1",
			"2nd. Ki 1:1",
			"2nd. Kn 1:1",
			"2nd. Ks 1:1",
			"2nd. K 1:1",
			"2 Kigs 1:1",
			"2 King 1:1",
			"2 Kins 1:1",
			"2 Kis 1:1",
			"2 Kig 1:1",
			"2 Kng 1:1",
			"2 Kns 1:1",
			"2 Kg 1:1",
			"2 Ki 1:1",
			"2 Kn 1:1",
			"2 Ks 1:1",
			"2 K 1:1",
			"2. Kigs 1:1",
			"2. King 1:1",
			"2. Kins 1:1",
			"2. Kis 1:1",
			"2. Kig 1:1",
			"2. Kng 1:1",
			"2. Kns 1:1",
			"2. Kg 1:1",
			"2. Ki 1:1",
			"2. Kn 1:1",
			"2. Ks 1:1",
			"2. K 1:1",
			"II Kigs 1:1",
			"II King 1:1",
			"II Kins 1:1",
			"II Kis 1:1",
			"II Kig 1:1",
			"II Kng 1:1",
			"II Kns 1:1",
			"II Kg 1:1",
			"II Ki 1:1",
			"II Kn 1:1",
			"II Ks 1:1",
			"II K 1:1",
			"II. Kigs 1:1",
			"II. King 1:1",
			"II. Kins 1:1",
			"II. Kis 1:1",
			"II. Kig 1:1",
			"II. Kng 1:1",
			"II. Kns 1:1",
			"II. Kg 1:1",
			"II. Ki 1:1",
			"II. Kn 1:1",
			"II. Ks 1:1",
			"II. K 1:1",
			"Second Kigs 1:1",
			"Second King 1:1",
			"Second Kins 1:1",
			"Second Kis 1:1",
			"Second Kig 1:1",
			"Second Kng 1:1",
			"Second Kns 1:1",
			"Second Kg 1:1",
			"Second Ki 1:1",
			"Second Kn 1:1",
			"Second Ks 1:1",
			"Second K 1:1",
			"Second. Kigs 1:1",
			"Second. King 1:1",
			"Second. Kins 1:1",
			"Second. Kis 1:1",
			"Second. Kig 1:1",
			"Second. Kng 1:1",
			"Second. Kns 1:1",
			"Second. Kg 1:1",
			"Second. Ki 1:1",
			"Second. Kn 1:1",
			"Second. Ks 1:1",
			"Second. K 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (eng)", () => {
		expect(p.parse("1st Paralipomenon 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Choronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Choronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Choronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Choronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Chronicals 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Chronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Chronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Coronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Coronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Chronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Chronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Coronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Coronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Cronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Cronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Cronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Cronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Paralipomenon 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Choronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Choronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Choronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Choronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Chronicals 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Chronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Chronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Coronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Coronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Chronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Chronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Coronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Coronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Cronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Cronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Cronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Cronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Paralipomenon 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Choronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Choronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Choronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Choronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chronicals 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Coronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Coronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Coronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Coronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Cronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Cronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Cronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Cronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Paralipomenon 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Choronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Choronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Choronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Choronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Chronicals 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Chronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Chronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Coronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Coronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Chronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Chronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Coronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Coronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Cronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Cronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Cronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Cronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Paralipomenon 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Choronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Choronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Choronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Choronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Chronicals 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Chronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Chronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Coronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Coronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Chronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Chronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Coronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Coronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Cronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Cronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Cronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Cronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Paralipomenon 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Choronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Choronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Choronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Choronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Chronicals 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Chronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Chronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Coronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Coronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Chronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Chronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Coronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Coronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Cronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Cronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Cronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Cronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Paralipomenon 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Choronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Choronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Choronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Choronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Chronicals 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Chronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Chronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Coronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Coronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Chronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Chronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Coronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Coronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Cronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Cronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Cronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Cronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Paralipomenon 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Choronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Choronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Choronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Choronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Chronicals 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Chronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Chronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Coronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Coronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Chronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Chronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Coronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Coronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Cronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Cronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Cronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Cronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Paralipomenon 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Choronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Choronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Choronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Choronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Chronicals 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Chronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Chronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Coronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Coronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Chronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Chronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Coronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Coronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Cronicles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Cronocles 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Cronicle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Cronocle 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Chron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Chrn 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Chro 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Cron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st Chr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Chron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Chrn 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Chro 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Cron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1st. Chr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chrn 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chro 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Cron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Chron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Chrn 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Chro 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Cron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Chr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Chron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Chrn 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Chro 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Cron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Chr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Chron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Chrn 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Chro 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Cron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Chr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Chron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Chrn 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Chro 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Cron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First Chr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Chron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Chrn 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Chro 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Cron 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("First. Chr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Ch 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Chr 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (eng)", () => {
		const samples = [
			"1st Paralipomenon 1:1",
			"1st Choronicles 1:1",
			"1st Choronocles 1:1",
			"1st Choronicle 1:1",
			"1st Choronocle 1:1",
			"1st Chronicals 1:1",
			"1st Chronicles 1:1",
			"1st Chronocles 1:1",
			"1st Coronicles 1:1",
			"1st Coronocles 1:1",
			"1st Chronicle 1:1",
			"1st Chronocle 1:1",
			"1st Coronicle 1:1",
			"1st Coronocle 1:1",
			"1st Cronicles 1:1",
			"1st Cronocles 1:1",
			"1st Cronicle 1:1",
			"1st Cronocle 1:1",
			"1st. Paralipomenon 1:1",
			"1st. Choronicles 1:1",
			"1st. Choronocles 1:1",
			"1st. Choronicle 1:1",
			"1st. Choronocle 1:1",
			"1st. Chronicals 1:1",
			"1st. Chronicles 1:1",
			"1st. Chronocles 1:1",
			"1st. Coronicles 1:1",
			"1st. Coronocles 1:1",
			"1st. Chronicle 1:1",
			"1st. Chronocle 1:1",
			"1st. Coronicle 1:1",
			"1st. Coronocle 1:1",
			"1st. Cronicles 1:1",
			"1st. Cronocles 1:1",
			"1st. Cronicle 1:1",
			"1st. Cronocle 1:1",
			"1 Paralipomenon 1:1",
			"1 Choronicles 1:1",
			"1 Choronocles 1:1",
			"1 Choronicle 1:1",
			"1 Choronocle 1:1",
			"1 Chronicals 1:1",
			"1 Chronicles 1:1",
			"1 Chronocles 1:1",
			"1 Coronicles 1:1",
			"1 Coronocles 1:1",
			"1 Chronicle 1:1",
			"1 Chronocle 1:1",
			"1 Coronicle 1:1",
			"1 Coronocle 1:1",
			"1 Cronicles 1:1",
			"1 Cronocles 1:1",
			"1 Cronicle 1:1",
			"1 Cronocle 1:1",
			"1. Paralipomenon 1:1",
			"1. Choronicles 1:1",
			"1. Choronocles 1:1",
			"1. Choronicle 1:1",
			"1. Choronocle 1:1",
			"1. Chronicals 1:1",
			"1. Chronicles 1:1",
			"1. Chronocles 1:1",
			"1. Coronicles 1:1",
			"1. Coronocles 1:1",
			"1. Chronicle 1:1",
			"1. Chronocle 1:1",
			"1. Coronicle 1:1",
			"1. Coronocle 1:1",
			"1. Cronicles 1:1",
			"1. Cronocles 1:1",
			"1. Cronicle 1:1",
			"1. Cronocle 1:1",
			"I Paralipomenon 1:1",
			"I Choronicles 1:1",
			"I Choronocles 1:1",
			"I Choronicle 1:1",
			"I Choronocle 1:1",
			"I Chronicals 1:1",
			"I Chronicles 1:1",
			"I Chronocles 1:1",
			"I Coronicles 1:1",
			"I Coronocles 1:1",
			"I Chronicle 1:1",
			"I Chronocle 1:1",
			"I Coronicle 1:1",
			"I Coronocle 1:1",
			"I Cronicles 1:1",
			"I Cronocles 1:1",
			"I Cronicle 1:1",
			"I Cronocle 1:1",
			"I. Paralipomenon 1:1",
			"I. Choronicles 1:1",
			"I. Choronocles 1:1",
			"I. Choronicle 1:1",
			"I. Choronocle 1:1",
			"I. Chronicals 1:1",
			"I. Chronicles 1:1",
			"I. Chronocles 1:1",
			"I. Coronicles 1:1",
			"I. Coronocles 1:1",
			"I. Chronicle 1:1",
			"I. Chronocle 1:1",
			"I. Coronicle 1:1",
			"I. Coronocle 1:1",
			"I. Cronicles 1:1",
			"I. Cronocles 1:1",
			"I. Cronicle 1:1",
			"I. Cronocle 1:1",
			"First Paralipomenon 1:1",
			"First Choronicles 1:1",
			"First Choronocles 1:1",
			"First Choronicle 1:1",
			"First Choronocle 1:1",
			"First Chronicals 1:1",
			"First Chronicles 1:1",
			"First Chronocles 1:1",
			"First Coronicles 1:1",
			"First Coronocles 1:1",
			"First Chronicle 1:1",
			"First Chronocle 1:1",
			"First Coronicle 1:1",
			"First Coronocle 1:1",
			"First Cronicles 1:1",
			"First Cronocles 1:1",
			"First Cronicle 1:1",
			"First Cronocle 1:1",
			"First. Paralipomenon 1:1",
			"First. Choronicles 1:1",
			"First. Choronocles 1:1",
			"First. Choronicle 1:1",
			"First. Choronocle 1:1",
			"First. Chronicals 1:1",
			"First. Chronicles 1:1",
			"First. Chronocles 1:1",
			"First. Coronicles 1:1",
			"First. Coronocles 1:1",
			"First. Chronicle 1:1",
			"First. Chronocle 1:1",
			"First. Coronicle 1:1",
			"First. Coronocle 1:1",
			"First. Cronicles 1:1",
			"First. Cronocles 1:1",
			"First. Cronicle 1:1",
			"First. Cronocle 1:1",
			"Paralipomenon 1:1",
			"Choronicles 1:1",
			"Choronocles 1:1",
			"Choronicle 1:1",
			"Choronocle 1:1",
			"Chronicals 1:1",
			"Chronicles 1:1",
			"Chronocles 1:1",
			"Coronicles 1:1",
			"Coronocles 1:1",
			"Chronicle 1:1",
			"Chronocle 1:1",
			"Coronicle 1:1",
			"Coronocle 1:1",
			"Cronicles 1:1",
			"Cronocles 1:1",
			"Cronicle 1:1",
			"Cronocle 1:1",
			"1st Chron 1:1",
			"1st Chrn 1:1",
			"1st Chro 1:1",
			"1st Cron 1:1",
			"1st Chr 1:1",
			"1st. Chron 1:1",
			"1st. Chrn 1:1",
			"1st. Chro 1:1",
			"1st. Cron 1:1",
			"1st. Chr 1:1",
			"1 Chron 1:1",
			"1 Chrn 1:1",
			"1 Chro 1:1",
			"1 Cron 1:1",
			"1 Chr 1:1",
			"1. Chron 1:1",
			"1. Chrn 1:1",
			"1. Chro 1:1",
			"1. Cron 1:1",
			"1. Chr 1:1",
			"I Chron 1:1",
			"I Chrn 1:1",
			"I Chro 1:1",
			"I Cron 1:1",
			"I Chr 1:1",
			"I. Chron 1:1",
			"I. Chrn 1:1",
			"I. Chro 1:1",
			"I. Cron 1:1",
			"I. Chr 1:1",
			"First Chron 1:1",
			"First Chrn 1:1",
			"First Chro 1:1",
			"First Cron 1:1",
			"First Chr 1:1",
			"First. Chron 1:1",
			"First. Chrn 1:1",
			"First. Chro 1:1",
			"First. Cron 1:1",
			"First. Chr 1:1",
			"1 Ch 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (eng)", () => {
		expect(p.parse("2nd Paralipomenon 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Choronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Choronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Choronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Choronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Chronicals 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Chronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Chronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Coronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Coronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Chronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Chronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Coronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Coronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Cronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Cronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Cronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Cronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Paralipomenon 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Choronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Choronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Choronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Choronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Chronicals 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Chronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Chronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Coronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Coronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Chronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Chronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Coronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Coronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Cronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Cronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Cronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Cronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Paralipomenon 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Choronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Choronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Choronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Choronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chronicals 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Coronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Coronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Coronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Coronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Cronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Cronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Cronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Cronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Paralipomenon 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Choronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Choronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Choronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Choronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Chronicals 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Chronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Chronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Coronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Coronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Chronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Chronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Coronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Coronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Cronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Cronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Cronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Cronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Paralipomenon 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Choronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Choronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Choronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Choronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Chronicals 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Chronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Chronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Coronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Coronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Chronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Chronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Coronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Coronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Cronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Cronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Cronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Cronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Paralipomenon 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Choronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Choronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Choronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Choronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Chronicals 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Chronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Chronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Coronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Coronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Chronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Chronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Coronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Coronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Cronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Cronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Cronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Cronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Paralipomenon 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Choronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Choronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Choronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Choronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Chronicals 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Chronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Chronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Coronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Coronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Chronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Chronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Coronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Coronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Cronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Cronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Cronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Cronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Paralipomenon 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Choronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Choronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Choronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Choronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Chronicals 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Chronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Chronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Coronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Coronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Chronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Chronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Coronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Coronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Cronicles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Cronocles 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Cronicle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Cronocle 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Chron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Chrn 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Chro 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Cron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd Chr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Chron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Chrn 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Chro 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Cron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2nd. Chr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chrn 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chro 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Cron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Chron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Chrn 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Chro 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Cron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Chr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Chron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Chrn 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Chro 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Cron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Chr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Chron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Chrn 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Chro 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Cron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Chr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Chron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Chrn 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Chro 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Cron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second Chr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Chron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Chrn 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Chro 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Cron 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Second. Chr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Ch 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Chr 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (eng)", () => {
		const samples = [
			"2nd Paralipomenon 1:1",
			"2nd Choronicles 1:1",
			"2nd Choronocles 1:1",
			"2nd Choronicle 1:1",
			"2nd Choronocle 1:1",
			"2nd Chronicals 1:1",
			"2nd Chronicles 1:1",
			"2nd Chronocles 1:1",
			"2nd Coronicles 1:1",
			"2nd Coronocles 1:1",
			"2nd Chronicle 1:1",
			"2nd Chronocle 1:1",
			"2nd Coronicle 1:1",
			"2nd Coronocle 1:1",
			"2nd Cronicles 1:1",
			"2nd Cronocles 1:1",
			"2nd Cronicle 1:1",
			"2nd Cronocle 1:1",
			"2nd. Paralipomenon 1:1",
			"2nd. Choronicles 1:1",
			"2nd. Choronocles 1:1",
			"2nd. Choronicle 1:1",
			"2nd. Choronocle 1:1",
			"2nd. Chronicals 1:1",
			"2nd. Chronicles 1:1",
			"2nd. Chronocles 1:1",
			"2nd. Coronicles 1:1",
			"2nd. Coronocles 1:1",
			"2nd. Chronicle 1:1",
			"2nd. Chronocle 1:1",
			"2nd. Coronicle 1:1",
			"2nd. Coronocle 1:1",
			"2nd. Cronicles 1:1",
			"2nd. Cronocles 1:1",
			"2nd. Cronicle 1:1",
			"2nd. Cronocle 1:1",
			"2 Paralipomenon 1:1",
			"2 Choronicles 1:1",
			"2 Choronocles 1:1",
			"2 Choronicle 1:1",
			"2 Choronocle 1:1",
			"2 Chronicals 1:1",
			"2 Chronicles 1:1",
			"2 Chronocles 1:1",
			"2 Coronicles 1:1",
			"2 Coronocles 1:1",
			"2 Chronicle 1:1",
			"2 Chronocle 1:1",
			"2 Coronicle 1:1",
			"2 Coronocle 1:1",
			"2 Cronicles 1:1",
			"2 Cronocles 1:1",
			"2 Cronicle 1:1",
			"2 Cronocle 1:1",
			"2. Paralipomenon 1:1",
			"2. Choronicles 1:1",
			"2. Choronocles 1:1",
			"2. Choronicle 1:1",
			"2. Choronocle 1:1",
			"2. Chronicals 1:1",
			"2. Chronicles 1:1",
			"2. Chronocles 1:1",
			"2. Coronicles 1:1",
			"2. Coronocles 1:1",
			"2. Chronicle 1:1",
			"2. Chronocle 1:1",
			"2. Coronicle 1:1",
			"2. Coronocle 1:1",
			"2. Cronicles 1:1",
			"2. Cronocles 1:1",
			"2. Cronicle 1:1",
			"2. Cronocle 1:1",
			"II Paralipomenon 1:1",
			"II Choronicles 1:1",
			"II Choronocles 1:1",
			"II Choronicle 1:1",
			"II Choronocle 1:1",
			"II Chronicals 1:1",
			"II Chronicles 1:1",
			"II Chronocles 1:1",
			"II Coronicles 1:1",
			"II Coronocles 1:1",
			"II Chronicle 1:1",
			"II Chronocle 1:1",
			"II Coronicle 1:1",
			"II Coronocle 1:1",
			"II Cronicles 1:1",
			"II Cronocles 1:1",
			"II Cronicle 1:1",
			"II Cronocle 1:1",
			"II. Paralipomenon 1:1",
			"II. Choronicles 1:1",
			"II. Choronocles 1:1",
			"II. Choronicle 1:1",
			"II. Choronocle 1:1",
			"II. Chronicals 1:1",
			"II. Chronicles 1:1",
			"II. Chronocles 1:1",
			"II. Coronicles 1:1",
			"II. Coronocles 1:1",
			"II. Chronicle 1:1",
			"II. Chronocle 1:1",
			"II. Coronicle 1:1",
			"II. Coronocle 1:1",
			"II. Cronicles 1:1",
			"II. Cronocles 1:1",
			"II. Cronicle 1:1",
			"II. Cronocle 1:1",
			"Second Paralipomenon 1:1",
			"Second Choronicles 1:1",
			"Second Choronocles 1:1",
			"Second Choronicle 1:1",
			"Second Choronocle 1:1",
			"Second Chronicals 1:1",
			"Second Chronicles 1:1",
			"Second Chronocles 1:1",
			"Second Coronicles 1:1",
			"Second Coronocles 1:1",
			"Second Chronicle 1:1",
			"Second Chronocle 1:1",
			"Second Coronicle 1:1",
			"Second Coronocle 1:1",
			"Second Cronicles 1:1",
			"Second Cronocles 1:1",
			"Second Cronicle 1:1",
			"Second Cronocle 1:1",
			"Second. Paralipomenon 1:1",
			"Second. Choronicles 1:1",
			"Second. Choronocles 1:1",
			"Second. Choronicle 1:1",
			"Second. Choronocle 1:1",
			"Second. Chronicals 1:1",
			"Second. Chronicles 1:1",
			"Second. Chronocles 1:1",
			"Second. Coronicles 1:1",
			"Second. Coronocles 1:1",
			"Second. Chronicle 1:1",
			"Second. Chronocle 1:1",
			"Second. Coronicle 1:1",
			"Second. Coronocle 1:1",
			"Second. Cronicles 1:1",
			"Second. Cronocles 1:1",
			"Second. Cronicle 1:1",
			"Second. Cronocle 1:1",
			"2nd Chron 1:1",
			"2nd Chrn 1:1",
			"2nd Chro 1:1",
			"2nd Cron 1:1",
			"2nd Chr 1:1",
			"2nd. Chron 1:1",
			"2nd. Chrn 1:1",
			"2nd. Chro 1:1",
			"2nd. Cron 1:1",
			"2nd. Chr 1:1",
			"2 Chron 1:1",
			"2 Chrn 1:1",
			"2 Chro 1:1",
			"2 Cron 1:1",
			"2 Chr 1:1",
			"2. Chron 1:1",
			"2. Chrn 1:1",
			"2. Chro 1:1",
			"2. Cron 1:1",
			"2. Chr 1:1",
			"II Chron 1:1",
			"II Chrn 1:1",
			"II Chro 1:1",
			"II Cron 1:1",
			"II Chr 1:1",
			"II. Chron 1:1",
			"II. Chrn 1:1",
			"II. Chro 1:1",
			"II. Cron 1:1",
			"II. Chr 1:1",
			"Second Chron 1:1",
			"Second Chrn 1:1",
			"Second Chro 1:1",
			"Second Cron 1:1",
			"Second Chr 1:1",
			"Second. Chron 1:1",
			"Second. Chrn 1:1",
			"Second. Chro 1:1",
			"Second. Cron 1:1",
			"Second. Chr 1:1",
			"2 Ch 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (eng)", () => {
		expect(p.parse("Esra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezr 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (eng)", () => {
		const samples = [
			"Esra 1:1",
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (eng)", () => {
		expect(p.parse("Nehemaaah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemaaih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemaiah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemaiih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemiaah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemiaih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemiiah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemiiih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimaaah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimaaih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimaiah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimaiih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimiaah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimiaih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimiiah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimiiih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehamiah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemaah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemaih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemiah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemiih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimaah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimaih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimiah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimiih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehamia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimah 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimia 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehimih 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Neh 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Ne 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (eng)", () => {
		const samples = [
			"Nehemaaah 1:1",
			"Nehemaaih 1:1",
			"Nehemaiah 1:1",
			"Nehemaiih 1:1",
			"Nehemiaah 1:1",
			"Nehemiaih 1:1",
			"Nehemiiah 1:1",
			"Nehemiiih 1:1",
			"Nehimaaah 1:1",
			"Nehimaaih 1:1",
			"Nehimaiah 1:1",
			"Nehimaiih 1:1",
			"Nehimiaah 1:1",
			"Nehimiaih 1:1",
			"Nehimiiah 1:1",
			"Nehimiiih 1:1",
			"Nehamiah 1:1",
			"Nehemaah 1:1",
			"Nehemaih 1:1",
			"Nehemiah 1:1",
			"Nehemiih 1:1",
			"Nehimaah 1:1",
			"Nehimaih 1:1",
			"Nehimiah 1:1",
			"Nehimiih 1:1",
			"Nehamia 1:1",
			"Nehemah 1:1",
			"Nehemia 1:1",
			"Nehemih 1:1",
			"Nehimah 1:1",
			"Nehimia 1:1",
			"Nehimih 1:1",
			"Neh 1:1",
			"Ne 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book GkEsth (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (eng)", () => {
		expect(p.parse("Esther (Greek) 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Greek Esther 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Greek Esth 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Greek Est 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Gr. Est 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Gk Esth 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Gr Esth 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Gk Est 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("GkEsth 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Gr Est 1:1").osis()).toEqual("GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (eng)", () => {
		const samples = [
			"Esther (Greek) 1:1",
			"Greek Esther 1:1",
			"Greek Esth 1:1",
			"Greek Est 1:1",
			"Gr. Est 1:1",
			"Gk Esth 1:1",
			"Gr Esth 1:1",
			"Gk Est 1:1",
			"GkEsth 1:1",
			"Gr Est 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (eng)", () => {
		expect(p.parse("Esther 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Ester 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esthr 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esth 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Est 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Es 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (eng)", () => {
		const samples = [
			"Esther 1:1",
			"Ester 1:1",
			"Esthr 1:1",
			"Esth 1:1",
			"Est 1:1",
			"Es 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (eng)", () => {
		expect(p.parse("Job 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Jb 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (eng)", () => {
		const samples = [
			"Job 1:1",
			"Jb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (eng)", () => {
		expect(p.parse("Plasmas 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plsssss 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psaalms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalams 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psallms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalmas 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalmls 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalmms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psamlms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pslalms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psmalms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Palsms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Paslms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pasmls 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plamas 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plasma 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plasms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plsams 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plssss 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psaalm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psaams 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalam 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalas 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psallm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalma 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalml 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalmm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psamas 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psamla 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psamlm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psamls 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psamms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pslalm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pslams 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pslmas 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psmalm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psmals 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Palls 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Palms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Palsm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pamls 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pamss 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Paslm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pasms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Passs 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plaas 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plams 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plasm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plass 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plsam 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plsms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plsss 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psaaa 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psala 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psalm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psals 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psaml 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psamm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psams 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pslam 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pslmm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pslms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psmal 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psmls 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Salms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plaa 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plam 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plas 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plms 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plsa 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plsm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Plss 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psal 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psam 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psla 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pslm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psma 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psml 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psmm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pssm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Salm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psa 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Psm 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pss 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ps 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (eng)", () => {
		const samples = [
			"Plasmas 1:1",
			"Plsssss 1:1",
			"Psaalms 1:1",
			"Psalams 1:1",
			"Psallms 1:1",
			"Psalmas 1:1",
			"Psalmls 1:1",
			"Psalmms 1:1",
			"Psamlms 1:1",
			"Pslalms 1:1",
			"Psmalms 1:1",
			"Palsms 1:1",
			"Paslms 1:1",
			"Pasmls 1:1",
			"Plamas 1:1",
			"Plasma 1:1",
			"Plasms 1:1",
			"Plsams 1:1",
			"Plssss 1:1",
			"Psaalm 1:1",
			"Psaams 1:1",
			"Psalam 1:1",
			"Psalas 1:1",
			"Psallm 1:1",
			"Psalma 1:1",
			"Psalml 1:1",
			"Psalmm 1:1",
			"Psalms 1:1",
			"Psamas 1:1",
			"Psamla 1:1",
			"Psamlm 1:1",
			"Psamls 1:1",
			"Psamms 1:1",
			"Pslalm 1:1",
			"Pslams 1:1",
			"Pslmas 1:1",
			"Psmalm 1:1",
			"Psmals 1:1",
			"Palls 1:1",
			"Palms 1:1",
			"Palsm 1:1",
			"Pamls 1:1",
			"Pamss 1:1",
			"Paslm 1:1",
			"Pasms 1:1",
			"Passs 1:1",
			"Plaas 1:1",
			"Plams 1:1",
			"Plasm 1:1",
			"Plass 1:1",
			"Plsam 1:1",
			"Plsms 1:1",
			"Plsss 1:1",
			"Psaaa 1:1",
			"Psala 1:1",
			"Psalm 1:1",
			"Psals 1:1",
			"Psaml 1:1",
			"Psamm 1:1",
			"Psams 1:1",
			"Pslam 1:1",
			"Pslmm 1:1",
			"Pslms 1:1",
			"Psmal 1:1",
			"Psmls 1:1",
			"Salms 1:1",
			"Plaa 1:1",
			"Plam 1:1",
			"Plas 1:1",
			"Plms 1:1",
			"Plsa 1:1",
			"Plsm 1:1",
			"Plss 1:1",
			"Psal 1:1",
			"Psam 1:1",
			"Psla 1:1",
			"Pslm 1:1",
			"Psma 1:1",
			"Psml 1:1",
			"Psmm 1:1",
			"Pssm 1:1",
			"Salm 1:1",
			"Psa 1:1",
			"Psm 1:1",
			"Pss 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrAzar (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (eng)", () => {
		expect(p.parse("The Prayers of Azariah 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("The Prayer of Azariah 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("The Prayers of Azaria 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("The Prayer of Azaria 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Prayers of Azariah 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Prayer of Azariah 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Prayers of Azaria 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("The Pr of Azariah 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Prayer of Azaria 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("The Pr of Azaria 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Pr of Azariah 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Pr of Azaria 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azariah 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Pr. Azar 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Pr Azar 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azaria 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("PrAzar 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("PrAzr 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("PrAz 1:1").osis()).toEqual("PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (eng)", () => {
		const samples = [
			"The Prayers of Azariah 1:1",
			"The Prayer of Azariah 1:1",
			"The Prayers of Azaria 1:1",
			"The Prayer of Azaria 1:1",
			"Prayers of Azariah 1:1",
			"Prayer of Azariah 1:1",
			"Prayers of Azaria 1:1",
			"The Pr of Azariah 1:1",
			"Prayer of Azaria 1:1",
			"The Pr of Azaria 1:1",
			"Pr of Azariah 1:1",
			"Pr of Azaria 1:1",
			"Azariah 1:1",
			"Pr. Azar 1:1",
			"Pr Azar 1:1",
			"Azaria 1:1",
			"PrAzar 1:1",
			"PrAzr 1:1",
			"PrAz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (eng)", () => {
		expect(p.parse("Probverbs 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Oroverbs 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Porverbs 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Preverbs 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Proberbs 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Proverbs 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Poverbs 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Preverb 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Provebs 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Proverb 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prverbs 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prverb 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prvbs 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prov 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prvb 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Pro 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prv 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Pr 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Pv 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (eng)", () => {
		const samples = [
			"Probverbs 1:1",
			"Oroverbs 1:1",
			"Porverbs 1:1",
			"Preverbs 1:1",
			"Proberbs 1:1",
			"Proverbs 1:1",
			"Poverbs 1:1",
			"Preverb 1:1",
			"Provebs 1:1",
			"Proverb 1:1",
			"Prverbs 1:1",
			"Prverb 1:1",
			"Prvbs 1:1",
			"Prov 1:1",
			"Prvb 1:1",
			"Pro 1:1",
			"Prv 1:1",
			"Pr 1:1",
			"Pv 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (eng)", () => {
		expect(p.parse("Ecclesiaiastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesaiastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesiaastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesiaistes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesiasties 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesiiastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclessaistes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclessiastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eclesiaiastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesaistes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesiaates 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesiastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclessiates 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eclessiastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesaites 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesiaste 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesiates 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesistes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eclesiastes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eclessiates 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesiast 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesiate 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecclesites 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eclesiaste 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eclesiates 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eclesistes 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Qoheleth 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eccles 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Eccl 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecc 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ecl 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Qoh 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ec 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Qo 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (eng)", () => {
		const samples = [
			"Ecclesiaiastes 1:1",
			"Ecclesaiastes 1:1",
			"Ecclesiaastes 1:1",
			"Ecclesiaistes 1:1",
			"Ecclesiasties 1:1",
			"Ecclesiiastes 1:1",
			"Ecclessaistes 1:1",
			"Ecclessiastes 1:1",
			"Eclesiaiastes 1:1",
			"Ecclesaistes 1:1",
			"Ecclesiaates 1:1",
			"Ecclesiastes 1:1",
			"Ecclessiates 1:1",
			"Eclessiastes 1:1",
			"Ecclesaites 1:1",
			"Ecclesastes 1:1",
			"Ecclesiaste 1:1",
			"Ecclesiates 1:1",
			"Ecclesistes 1:1",
			"Eclesiastes 1:1",
			"Eclessiates 1:1",
			"Ecclesiast 1:1",
			"Ecclesiate 1:1",
			"Ecclesites 1:1",
			"Eclesiaste 1:1",
			"Eclesiates 1:1",
			"Eclesistes 1:1",
			"Qoheleth 1:1",
			"Eccles 1:1",
			"Eccl 1:1",
			"Ecc 1:1",
			"Ecl 1:1",
			"Qoh 1:1",
			"Ec 1:1",
			"Qo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book SgThree (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (eng)", () => {
		expect(p.parse("The Song of the Three Holy Children 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of the Three Holy Children 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of Three Holy Children 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of the 3 Holy Children 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of the Three Young Men 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of the Three Youths 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of Three Holy Children 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of the 3 Holy Children 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of the Three Young Men 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of 3 Holy Children 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of Three Young Men 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of the 3 Young Men 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of the Three Jews 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of the Three Youths 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of Three Youths 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of the 3 Youths 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of 3 Holy Children 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of Three Young Men 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of the 3 Young Men 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of 3 Young Men 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of the Three Jews 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of Three Jews 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of the 3 Jews 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of Three Youths 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of the 3 Youths 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of 3 Youths 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of 3 Young Men 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of Three Jews 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of the 3 Jews 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("The Song of 3 Jews 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of 3 Youths 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. of Three. Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of Three. Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. of Three Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. of Three. Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song of 3 Jews 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of Three Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of Three. Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. of Three Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. Three. Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. of Th. Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of Three Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of III Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S Three. Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. Three Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. Three. Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. of 3. Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of Th. Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. of Th Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. of Th. Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S Three Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S Three. Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. Three Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of 3. Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. of 3 Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. of 3. Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of Th Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of Th. Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. of Th Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Song Three 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. Th. Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S Three Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of 3 Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of 3. Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. of 3 Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of Th Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Sng Three 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. 3. Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S Th. Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. Th Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. Th. Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S of 3 Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Sg Three 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S 3. Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. 3 Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. 3. Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S Th Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S Th. Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. Th Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("SgThree 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S 3 Ch 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S 3. Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S. 3 Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S Th Y 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Sg Thr 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("STHC 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("S 3 Y 1:1").osis()).toEqual("SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (eng)", () => {
		const samples = [
			"The Song of the Three Holy Children 1:1",
			"Song of the Three Holy Children 1:1",
			"The Song of Three Holy Children 1:1",
			"The Song of the 3 Holy Children 1:1",
			"The Song of the Three Young Men 1:1",
			"The Song of the Three Youths 1:1",
			"Song of Three Holy Children 1:1",
			"Song of the 3 Holy Children 1:1",
			"Song of the Three Young Men 1:1",
			"The Song of 3 Holy Children 1:1",
			"The Song of Three Young Men 1:1",
			"The Song of the 3 Young Men 1:1",
			"The Song of the Three Jews 1:1",
			"Song of the Three Youths 1:1",
			"The Song of Three Youths 1:1",
			"The Song of the 3 Youths 1:1",
			"Song of 3 Holy Children 1:1",
			"Song of Three Young Men 1:1",
			"Song of the 3 Young Men 1:1",
			"The Song of 3 Young Men 1:1",
			"Song of the Three Jews 1:1",
			"The Song of Three Jews 1:1",
			"The Song of the 3 Jews 1:1",
			"Song of Three Youths 1:1",
			"Song of the 3 Youths 1:1",
			"The Song of 3 Youths 1:1",
			"Song of 3 Young Men 1:1",
			"Song of Three Jews 1:1",
			"Song of the 3 Jews 1:1",
			"The Song of 3 Jews 1:1",
			"Song of 3 Youths 1:1",
			"S. of Three. Ch 1:1",
			"S of Three. Ch 1:1",
			"S. of Three Ch 1:1",
			"S. of Three. Y 1:1",
			"Song of 3 Jews 1:1",
			"S of Three Ch 1:1",
			"S of Three. Y 1:1",
			"S. of Three Y 1:1",
			"S. Three. Ch 1:1",
			"S. of Th. Ch 1:1",
			"S of Three Y 1:1",
			"S of III Ch 1:1",
			"S Three. Ch 1:1",
			"S. Three Ch 1:1",
			"S. Three. Y 1:1",
			"S. of 3. Ch 1:1",
			"S of Th. Ch 1:1",
			"S. of Th Ch 1:1",
			"S. of Th. Y 1:1",
			"S Three Ch 1:1",
			"S Three. Y 1:1",
			"S. Three Y 1:1",
			"S of 3. Ch 1:1",
			"S. of 3 Ch 1:1",
			"S. of 3. Y 1:1",
			"S of Th Ch 1:1",
			"S of Th. Y 1:1",
			"S. of Th Y 1:1",
			"Song Three 1:1",
			"S. Th. Ch 1:1",
			"S Three Y 1:1",
			"S of 3 Ch 1:1",
			"S of 3. Y 1:1",
			"S. of 3 Y 1:1",
			"S of Th Y 1:1",
			"Sng Three 1:1",
			"S. 3. Ch 1:1",
			"S Th. Ch 1:1",
			"S. Th Ch 1:1",
			"S. Th. Y 1:1",
			"S of 3 Y 1:1",
			"Sg Three 1:1",
			"S 3. Ch 1:1",
			"S. 3 Ch 1:1",
			"S. 3. Y 1:1",
			"S Th Ch 1:1",
			"S Th. Y 1:1",
			"S. Th Y 1:1",
			"SgThree 1:1",
			"S 3 Ch 1:1",
			"S 3. Y 1:1",
			"S. 3 Y 1:1",
			"S Th Y 1:1",
			"Sg Thr 1:1",
			"STHC 1:1",
			"S 3 Y 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (eng)", () => {
		expect(p.parse("The Songs of Salomans 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Songs of Salomons 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Songs of Solomans 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Songs of Solomons 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Song of Salomans 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Song of Salomons 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Song of Solomans 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Song of Solomons 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Songs of Saloman 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Songs of Salomon 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Songs of Soloman 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Songs of Solomon 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Song of Saloman 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Song of Salomon 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Song of Soloman 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Song of Solomon 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Songs of Songs 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Songs of Salomans 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Songs of Salomons 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Songs of Solomans 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Songs of Solomons 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Song of Songs 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Songs of Song 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song of Salomans 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song of Salomons 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song of Solomans 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song of Solomons 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Songs of Saloman 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Songs of Salomon 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Songs of Soloman 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Songs of Solomon 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("The Song of Song 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song of Saloman 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song of Salomon 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song of Soloman 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song of Solomon 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Songs of Songs 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song of Songs 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Songs of Song 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song of Song 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("S of S 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Songs 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Sngs 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Sgs 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Sng 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("SoS 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Sol 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Son 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("SS 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Sg 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("So 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (eng)", () => {
		const samples = [
			"The Songs of Salomans 1:1",
			"The Songs of Salomons 1:1",
			"The Songs of Solomans 1:1",
			"The Songs of Solomons 1:1",
			"The Song of Salomans 1:1",
			"The Song of Salomons 1:1",
			"The Song of Solomans 1:1",
			"The Song of Solomons 1:1",
			"The Songs of Saloman 1:1",
			"The Songs of Salomon 1:1",
			"The Songs of Soloman 1:1",
			"The Songs of Solomon 1:1",
			"The Song of Saloman 1:1",
			"The Song of Salomon 1:1",
			"The Song of Soloman 1:1",
			"The Song of Solomon 1:1",
			"The Songs of Songs 1:1",
			"Songs of Salomans 1:1",
			"Songs of Salomons 1:1",
			"Songs of Solomans 1:1",
			"Songs of Solomons 1:1",
			"The Song of Songs 1:1",
			"The Songs of Song 1:1",
			"Song of Salomans 1:1",
			"Song of Salomons 1:1",
			"Song of Solomans 1:1",
			"Song of Solomons 1:1",
			"Songs of Saloman 1:1",
			"Songs of Salomon 1:1",
			"Songs of Soloman 1:1",
			"Songs of Solomon 1:1",
			"The Song of Song 1:1",
			"Song of Saloman 1:1",
			"Song of Salomon 1:1",
			"Song of Soloman 1:1",
			"Song of Solomon 1:1",
			"Songs of Songs 1:1",
			"Song of Songs 1:1",
			"Songs of Song 1:1",
			"Song of Song 1:1",
			"S of S 1:1",
			"Songs 1:1",
			"Sngs 1:1",
			"Song 1:1",
			"Sgs 1:1",
			"Sng 1:1",
			"SoS 1:1",
			"Sol 1:1",
			"Son 1:1",
			"SS 1:1",
			"Sg 1:1",
			"So 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (eng)", () => {
		expect(p.parse("Jeremaiah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeramaih 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeramiah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeramiha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeramiih 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeremaih 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeremiah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeremiha 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeremiih 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jerimiah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jerimiih 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeraiah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeramah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeramia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeramih 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeremah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeremia 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeremie 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeremih 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jerimah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jerimih 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jermiah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jermmah 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jeremi 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jere 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jer 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Je 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jr 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (eng)", () => {
		const samples = [
			"Jeremaiah 1:1",
			"Jeramaih 1:1",
			"Jeramiah 1:1",
			"Jeramiha 1:1",
			"Jeramiih 1:1",
			"Jeremaih 1:1",
			"Jeremiah 1:1",
			"Jeremiha 1:1",
			"Jeremiih 1:1",
			"Jerimiah 1:1",
			"Jerimiih 1:1",
			"Jeraiah 1:1",
			"Jeramah 1:1",
			"Jeramia 1:1",
			"Jeramih 1:1",
			"Jeremah 1:1",
			"Jeremia 1:1",
			"Jeremie 1:1",
			"Jeremih 1:1",
			"Jerimah 1:1",
			"Jerimih 1:1",
			"Jermiah 1:1",
			"Jermmah 1:1",
			"Jeremi 1:1",
			"Jere 1:1",
			"Jer 1:1",
			"Je 1:1",
			"Jr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (eng)", () => {
		expect(p.parse("Exeekiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Exeikiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Exiekiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Exiikiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezeekiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezeikiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Eziekiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Eziikiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Exeekel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Exeikel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Exekiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Exiekel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Exiikel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Exikiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezeekel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezeikel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezekial 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezekiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Eziekel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Eziikel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezikiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Exekel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Exikel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezekel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezikel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezek 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Eze 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezk 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (eng)", () => {
		const samples = [
			"Exeekiel 1:1",
			"Exeikiel 1:1",
			"Exiekiel 1:1",
			"Exiikiel 1:1",
			"Ezeekiel 1:1",
			"Ezeikiel 1:1",
			"Eziekiel 1:1",
			"Eziikiel 1:1",
			"Exeekel 1:1",
			"Exeikel 1:1",
			"Exekiel 1:1",
			"Exiekel 1:1",
			"Exiikel 1:1",
			"Exikiel 1:1",
			"Ezeekel 1:1",
			"Ezeikel 1:1",
			"Ezekial 1:1",
			"Ezekiel 1:1",
			"Eziekel 1:1",
			"Eziikel 1:1",
			"Ezikiel 1:1",
			"Exekel 1:1",
			"Exikel 1:1",
			"Ezekel 1:1",
			"Ezikel 1:1",
			"Ezek 1:1",
			"Eze 1:1",
			"Ezk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (eng)", () => {
		expect(p.parse("Danial 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Daniel 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dan 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Da 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dl 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dn 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (eng)", () => {
		const samples = [
			"Danial 1:1",
			"Daniel 1:1",
			"Dan 1:1",
			"Da 1:1",
			"Dl 1:1",
			"Dn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (eng)", () => {
		expect(p.parse("Hosea 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hos 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Ho 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hs 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (eng)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos 1:1",
			"Ho 1:1",
			"Hs 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (eng)", () => {
		expect(p.parse("Joel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Joe 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Jl 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (eng)", () => {
		const samples = [
			"Joel 1:1",
			"Joe 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (eng)", () => {
		expect(p.parse("Amos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amo 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Ams 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Am 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (eng)", () => {
		const samples = [
			"Amos 1:1",
			"Amo 1:1",
			"Ams 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (eng)", () => {
		expect(p.parse("Obadiah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obadia 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obidah 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obad 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Oba 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obd 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ob 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (eng)", () => {
		const samples = [
			"Obadiah 1:1",
			"Obadia 1:1",
			"Obidah 1:1",
			"Obad 1:1",
			"Oba 1:1",
			"Obd 1:1",
			"Ob 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (eng)", () => {
		expect(p.parse("Jonah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jnh 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Jon 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (eng)", () => {
		const samples = [
			"Jonah 1:1",
			"Jnh 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (eng)", () => {
		expect(p.parse("Michah 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Micha 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Micah 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mica 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mic 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mi 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (eng)", () => {
		const samples = [
			"Michah 1:1",
			"Micha 1:1",
			"Micah 1:1",
			"Mica 1:1",
			"Mic 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (eng)", () => {
		expect(p.parse("Nahum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nahu 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Na 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (eng)", () => {
		const samples = [
			"Nahum 1:1",
			"Nahu 1:1",
			"Nah 1:1",
			"Na 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (eng)", () => {
		expect(p.parse("Habbakkakk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbakkukk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakkakk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakkukk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbakakk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbakukk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbakkak 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbakkuk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakakk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakukk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakkak 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakkuk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbakak 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habbakuk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakak 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakuk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hab 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (eng)", () => {
		const samples = [
			"Habbakkakk 1:1",
			"Habbakkukk 1:1",
			"Habakkakk 1:1",
			"Habakkukk 1:1",
			"Habbakakk 1:1",
			"Habbakukk 1:1",
			"Habbakkak 1:1",
			"Habbakkuk 1:1",
			"Habakakk 1:1",
			"Habakukk 1:1",
			"Habakkak 1:1",
			"Habakkuk 1:1",
			"Habbakak 1:1",
			"Habbakuk 1:1",
			"Habakak 1:1",
			"Habakuk 1:1",
			"Habk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (eng)", () => {
		expect(p.parse("Zephanaiah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zaphaniah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zephanaia 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zephaniah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zafaniah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zaphania 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefaniah 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zephania 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zafania 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefania 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zeph 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zph 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zep 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zp 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (eng)", () => {
		const samples = [
			"Zephanaiah 1:1",
			"Zaphaniah 1:1",
			"Zephanaia 1:1",
			"Zephaniah 1:1",
			"Zafaniah 1:1",
			"Zaphania 1:1",
			"Zefaniah 1:1",
			"Zephania 1:1",
			"Zafania 1:1",
			"Zefania 1:1",
			"Zeph 1:1",
			"Zph 1:1",
			"Zep 1:1",
			"Zp 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (eng)", () => {
		expect(p.parse("Haggiah 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggiai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haggai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hagai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hagg 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hgg 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hg 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (eng)", () => {
		const samples = [
			"Haggiah 1:1",
			"Haggiai 1:1",
			"Haggai 1:1",
			"Hagai 1:1",
			"Hagg 1:1",
			"Hgg 1:1",
			"Hag 1:1",
			"Hg 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (eng)", () => {
		expect(p.parse("Zacharaah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zacharaih 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zachariah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zachariih 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zacheraah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zacheraih 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zacheriah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zacheriih 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecharaah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecharaih 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zechariah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zechariih 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecheraah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecheraih 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecheriah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecheriih 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zacharah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zacharih 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zacherah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zacherih 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecharah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecharih 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecherah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecherih 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zacharia 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zacheria 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecharia 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zecheria 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zakariah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zekariah 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zekaria 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zach 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zech 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zac 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zch 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zec 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zc 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (eng)", () => {
		const samples = [
			"Zacharaah 1:1",
			"Zacharaih 1:1",
			"Zachariah 1:1",
			"Zachariih 1:1",
			"Zacheraah 1:1",
			"Zacheraih 1:1",
			"Zacheriah 1:1",
			"Zacheriih 1:1",
			"Zecharaah 1:1",
			"Zecharaih 1:1",
			"Zechariah 1:1",
			"Zechariih 1:1",
			"Zecheraah 1:1",
			"Zecheraih 1:1",
			"Zecheriah 1:1",
			"Zecheriih 1:1",
			"Zacharah 1:1",
			"Zacharih 1:1",
			"Zacherah 1:1",
			"Zacherih 1:1",
			"Zecharah 1:1",
			"Zecharih 1:1",
			"Zecherah 1:1",
			"Zecherih 1:1",
			"Zacharia 1:1",
			"Zacheria 1:1",
			"Zecharia 1:1",
			"Zecheria 1:1",
			"Zakariah 1:1",
			"Zekariah 1:1",
			"Zekaria 1:1",
			"Zach 1:1",
			"Zech 1:1",
			"Zac 1:1",
			"Zch 1:1",
			"Zec 1:1",
			"Zc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (eng)", () => {
		expect(p.parse("Malachi 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malichi 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malach 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malaci 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (eng)", () => {
		const samples = [
			"Malachi 1:1",
			"Malichi 1:1",
			"Malach 1:1",
			"Malaci 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (eng)", () => {
		expect(p.parse("The Gospel of Saint Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Saint. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Saint. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Saint. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Saint. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of St Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to St Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of St Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to St Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel of. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("The Gospel according to. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel of. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Gospel according to. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Saint. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St. Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("St Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathhhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathhtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Maththiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathhhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathhiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathhtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Maththew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathtiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matttiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathhew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathtew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matthwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattiew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matttew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mathew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattew 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattwe 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mtt 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (eng)", () => {
		const samples = [
			"The Gospel of Saint Mathhhiew 1:1",
			"The Gospel of Saint Mathhtiew 1:1",
			"The Gospel of Saint Maththiew 1:1",
			"The Gospel of Saint Mathttiew 1:1",
			"The Gospel of Saint Matthhiew 1:1",
			"The Gospel of Saint Matthtiew 1:1",
			"The Gospel of Saint Mattthiew 1:1",
			"The Gospel of Saint Mathhhew 1:1",
			"The Gospel of Saint Mathhiew 1:1",
			"The Gospel of Saint Mathhtew 1:1",
			"The Gospel of Saint Maththew 1:1",
			"The Gospel of Saint Mathtiew 1:1",
			"The Gospel of Saint Mathttew 1:1",
			"The Gospel of Saint Matthhew 1:1",
			"The Gospel of Saint Matthiew 1:1",
			"The Gospel of Saint Matthtew 1:1",
			"The Gospel of Saint Mattthew 1:1",
			"The Gospel of Saint Matttiew 1:1",
			"The Gospel of Saint Mathhew 1:1",
			"The Gospel of Saint Mathiew 1:1",
			"The Gospel of Saint Mathtew 1:1",
			"The Gospel of Saint Matthew 1:1",
			"The Gospel of Saint Matthwe 1:1",
			"The Gospel of Saint Mattiew 1:1",
			"The Gospel of Saint Matttew 1:1",
			"The Gospel of Saint Mathew 1:1",
			"The Gospel of Saint Mattew 1:1",
			"The Gospel of Saint Mattwe 1:1",
			"The Gospel of Saint Matt 1:1",
			"The Gospel of Saint Mat 1:1",
			"The Gospel of Saint Mt 1:1",
			"The Gospel of Saint. Mathhhiew 1:1",
			"The Gospel of Saint. Mathhtiew 1:1",
			"The Gospel of Saint. Maththiew 1:1",
			"The Gospel of Saint. Mathttiew 1:1",
			"The Gospel of Saint. Matthhiew 1:1",
			"The Gospel of Saint. Matthtiew 1:1",
			"The Gospel of Saint. Mattthiew 1:1",
			"The Gospel of Saint. Mathhhew 1:1",
			"The Gospel of Saint. Mathhiew 1:1",
			"The Gospel of Saint. Mathhtew 1:1",
			"The Gospel of Saint. Maththew 1:1",
			"The Gospel of Saint. Mathtiew 1:1",
			"The Gospel of Saint. Mathttew 1:1",
			"The Gospel of Saint. Matthhew 1:1",
			"The Gospel of Saint. Matthiew 1:1",
			"The Gospel of Saint. Matthtew 1:1",
			"The Gospel of Saint. Mattthew 1:1",
			"The Gospel of Saint. Matttiew 1:1",
			"The Gospel of Saint. Mathhew 1:1",
			"The Gospel of Saint. Mathiew 1:1",
			"The Gospel of Saint. Mathtew 1:1",
			"The Gospel of Saint. Matthew 1:1",
			"The Gospel of Saint. Matthwe 1:1",
			"The Gospel of Saint. Mattiew 1:1",
			"The Gospel of Saint. Matttew 1:1",
			"The Gospel of Saint. Mathew 1:1",
			"The Gospel of Saint. Mattew 1:1",
			"The Gospel of Saint. Mattwe 1:1",
			"The Gospel of Saint. Matt 1:1",
			"The Gospel of Saint. Mat 1:1",
			"The Gospel of Saint. Mt 1:1",
			"The Gospel according to Saint Mathhhiew 1:1",
			"The Gospel according to Saint Mathhtiew 1:1",
			"The Gospel according to Saint Maththiew 1:1",
			"The Gospel according to Saint Mathttiew 1:1",
			"The Gospel according to Saint Matthhiew 1:1",
			"The Gospel according to Saint Matthtiew 1:1",
			"The Gospel according to Saint Mattthiew 1:1",
			"The Gospel according to Saint Mathhhew 1:1",
			"The Gospel according to Saint Mathhiew 1:1",
			"The Gospel according to Saint Mathhtew 1:1",
			"The Gospel according to Saint Maththew 1:1",
			"The Gospel according to Saint Mathtiew 1:1",
			"The Gospel according to Saint Mathttew 1:1",
			"The Gospel according to Saint Matthhew 1:1",
			"The Gospel according to Saint Matthiew 1:1",
			"The Gospel according to Saint Matthtew 1:1",
			"The Gospel according to Saint Mattthew 1:1",
			"The Gospel according to Saint Matttiew 1:1",
			"The Gospel according to Saint Mathhew 1:1",
			"The Gospel according to Saint Mathiew 1:1",
			"The Gospel according to Saint Mathtew 1:1",
			"The Gospel according to Saint Matthew 1:1",
			"The Gospel according to Saint Matthwe 1:1",
			"The Gospel according to Saint Mattiew 1:1",
			"The Gospel according to Saint Matttew 1:1",
			"The Gospel according to Saint Mathew 1:1",
			"The Gospel according to Saint Mattew 1:1",
			"The Gospel according to Saint Mattwe 1:1",
			"The Gospel according to Saint Matt 1:1",
			"The Gospel according to Saint Mat 1:1",
			"The Gospel according to Saint Mt 1:1",
			"The Gospel according to Saint. Mathhhiew 1:1",
			"The Gospel according to Saint. Mathhtiew 1:1",
			"The Gospel according to Saint. Maththiew 1:1",
			"The Gospel according to Saint. Mathttiew 1:1",
			"The Gospel according to Saint. Matthhiew 1:1",
			"The Gospel according to Saint. Matthtiew 1:1",
			"The Gospel according to Saint. Mattthiew 1:1",
			"The Gospel according to Saint. Mathhhew 1:1",
			"The Gospel according to Saint. Mathhiew 1:1",
			"The Gospel according to Saint. Mathhtew 1:1",
			"The Gospel according to Saint. Maththew 1:1",
			"The Gospel according to Saint. Mathtiew 1:1",
			"The Gospel according to Saint. Mathttew 1:1",
			"The Gospel according to Saint. Matthhew 1:1",
			"The Gospel according to Saint. Matthiew 1:1",
			"The Gospel according to Saint. Matthtew 1:1",
			"The Gospel according to Saint. Mattthew 1:1",
			"The Gospel according to Saint. Matttiew 1:1",
			"The Gospel according to Saint. Mathhew 1:1",
			"The Gospel according to Saint. Mathiew 1:1",
			"The Gospel according to Saint. Mathtew 1:1",
			"The Gospel according to Saint. Matthew 1:1",
			"The Gospel according to Saint. Matthwe 1:1",
			"The Gospel according to Saint. Mattiew 1:1",
			"The Gospel according to Saint. Matttew 1:1",
			"The Gospel according to Saint. Mathew 1:1",
			"The Gospel according to Saint. Mattew 1:1",
			"The Gospel according to Saint. Mattwe 1:1",
			"The Gospel according to Saint. Matt 1:1",
			"The Gospel according to Saint. Mat 1:1",
			"The Gospel according to Saint. Mt 1:1",
			"Gospel of Saint Mathhhiew 1:1",
			"Gospel of Saint Mathhtiew 1:1",
			"Gospel of Saint Maththiew 1:1",
			"Gospel of Saint Mathttiew 1:1",
			"Gospel of Saint Matthhiew 1:1",
			"Gospel of Saint Matthtiew 1:1",
			"Gospel of Saint Mattthiew 1:1",
			"Gospel of Saint Mathhhew 1:1",
			"Gospel of Saint Mathhiew 1:1",
			"Gospel of Saint Mathhtew 1:1",
			"Gospel of Saint Maththew 1:1",
			"Gospel of Saint Mathtiew 1:1",
			"Gospel of Saint Mathttew 1:1",
			"Gospel of Saint Matthhew 1:1",
			"Gospel of Saint Matthiew 1:1",
			"Gospel of Saint Matthtew 1:1",
			"Gospel of Saint Mattthew 1:1",
			"Gospel of Saint Matttiew 1:1",
			"Gospel of Saint Mathhew 1:1",
			"Gospel of Saint Mathiew 1:1",
			"Gospel of Saint Mathtew 1:1",
			"Gospel of Saint Matthew 1:1",
			"Gospel of Saint Matthwe 1:1",
			"Gospel of Saint Mattiew 1:1",
			"Gospel of Saint Matttew 1:1",
			"Gospel of Saint Mathew 1:1",
			"Gospel of Saint Mattew 1:1",
			"Gospel of Saint Mattwe 1:1",
			"Gospel of Saint Matt 1:1",
			"Gospel of Saint Mat 1:1",
			"Gospel of Saint Mt 1:1",
			"Gospel of Saint. Mathhhiew 1:1",
			"Gospel of Saint. Mathhtiew 1:1",
			"Gospel of Saint. Maththiew 1:1",
			"Gospel of Saint. Mathttiew 1:1",
			"Gospel of Saint. Matthhiew 1:1",
			"Gospel of Saint. Matthtiew 1:1",
			"Gospel of Saint. Mattthiew 1:1",
			"Gospel of Saint. Mathhhew 1:1",
			"Gospel of Saint. Mathhiew 1:1",
			"Gospel of Saint. Mathhtew 1:1",
			"Gospel of Saint. Maththew 1:1",
			"Gospel of Saint. Mathtiew 1:1",
			"Gospel of Saint. Mathttew 1:1",
			"Gospel of Saint. Matthhew 1:1",
			"Gospel of Saint. Matthiew 1:1",
			"Gospel of Saint. Matthtew 1:1",
			"Gospel of Saint. Mattthew 1:1",
			"Gospel of Saint. Matttiew 1:1",
			"Gospel of Saint. Mathhew 1:1",
			"Gospel of Saint. Mathiew 1:1",
			"Gospel of Saint. Mathtew 1:1",
			"Gospel of Saint. Matthew 1:1",
			"Gospel of Saint. Matthwe 1:1",
			"Gospel of Saint. Mattiew 1:1",
			"Gospel of Saint. Matttew 1:1",
			"Gospel of Saint. Mathew 1:1",
			"Gospel of Saint. Mattew 1:1",
			"Gospel of Saint. Mattwe 1:1",
			"Gospel of Saint. Matt 1:1",
			"Gospel of Saint. Mat 1:1",
			"Gospel of Saint. Mt 1:1",
			"Gospel according to Saint Mathhhiew 1:1",
			"Gospel according to Saint Mathhtiew 1:1",
			"Gospel according to Saint Maththiew 1:1",
			"Gospel according to Saint Mathttiew 1:1",
			"Gospel according to Saint Matthhiew 1:1",
			"Gospel according to Saint Matthtiew 1:1",
			"Gospel according to Saint Mattthiew 1:1",
			"Gospel according to Saint Mathhhew 1:1",
			"Gospel according to Saint Mathhiew 1:1",
			"Gospel according to Saint Mathhtew 1:1",
			"Gospel according to Saint Maththew 1:1",
			"Gospel according to Saint Mathtiew 1:1",
			"Gospel according to Saint Mathttew 1:1",
			"Gospel according to Saint Matthhew 1:1",
			"Gospel according to Saint Matthiew 1:1",
			"Gospel according to Saint Matthtew 1:1",
			"Gospel according to Saint Mattthew 1:1",
			"Gospel according to Saint Matttiew 1:1",
			"Gospel according to Saint Mathhew 1:1",
			"Gospel according to Saint Mathiew 1:1",
			"Gospel according to Saint Mathtew 1:1",
			"Gospel according to Saint Matthew 1:1",
			"Gospel according to Saint Matthwe 1:1",
			"Gospel according to Saint Mattiew 1:1",
			"Gospel according to Saint Matttew 1:1",
			"Gospel according to Saint Mathew 1:1",
			"Gospel according to Saint Mattew 1:1",
			"Gospel according to Saint Mattwe 1:1",
			"Gospel according to Saint Matt 1:1",
			"Gospel according to Saint Mat 1:1",
			"Gospel according to Saint Mt 1:1",
			"Gospel according to Saint. Mathhhiew 1:1",
			"Gospel according to Saint. Mathhtiew 1:1",
			"Gospel according to Saint. Maththiew 1:1",
			"Gospel according to Saint. Mathttiew 1:1",
			"Gospel according to Saint. Matthhiew 1:1",
			"Gospel according to Saint. Matthtiew 1:1",
			"Gospel according to Saint. Mattthiew 1:1",
			"Gospel according to Saint. Mathhhew 1:1",
			"Gospel according to Saint. Mathhiew 1:1",
			"Gospel according to Saint. Mathhtew 1:1",
			"Gospel according to Saint. Maththew 1:1",
			"Gospel according to Saint. Mathtiew 1:1",
			"Gospel according to Saint. Mathttew 1:1",
			"Gospel according to Saint. Matthhew 1:1",
			"Gospel according to Saint. Matthiew 1:1",
			"Gospel according to Saint. Matthtew 1:1",
			"Gospel according to Saint. Mattthew 1:1",
			"Gospel according to Saint. Matttiew 1:1",
			"Gospel according to Saint. Mathhew 1:1",
			"Gospel according to Saint. Mathiew 1:1",
			"Gospel according to Saint. Mathtew 1:1",
			"Gospel according to Saint. Matthew 1:1",
			"Gospel according to Saint. Matthwe 1:1",
			"Gospel according to Saint. Mattiew 1:1",
			"Gospel according to Saint. Matttew 1:1",
			"Gospel according to Saint. Mathew 1:1",
			"Gospel according to Saint. Mattew 1:1",
			"Gospel according to Saint. Mattwe 1:1",
			"Gospel according to Saint. Matt 1:1",
			"Gospel according to Saint. Mat 1:1",
			"Gospel according to Saint. Mt 1:1",
			"The Gospel of St. Mathhhiew 1:1",
			"The Gospel of St. Mathhtiew 1:1",
			"The Gospel of St. Maththiew 1:1",
			"The Gospel of St. Mathttiew 1:1",
			"The Gospel of St. Matthhiew 1:1",
			"The Gospel of St. Matthtiew 1:1",
			"The Gospel of St. Mattthiew 1:1",
			"The Gospel of St. Mathhhew 1:1",
			"The Gospel of St. Mathhiew 1:1",
			"The Gospel of St. Mathhtew 1:1",
			"The Gospel of St. Maththew 1:1",
			"The Gospel of St. Mathtiew 1:1",
			"The Gospel of St. Mathttew 1:1",
			"The Gospel of St. Matthhew 1:1",
			"The Gospel of St. Matthiew 1:1",
			"The Gospel of St. Matthtew 1:1",
			"The Gospel of St. Mattthew 1:1",
			"The Gospel of St. Matttiew 1:1",
			"The Gospel of St. Mathhew 1:1",
			"The Gospel of St. Mathiew 1:1",
			"The Gospel of St. Mathtew 1:1",
			"The Gospel of St. Matthew 1:1",
			"The Gospel of St. Matthwe 1:1",
			"The Gospel of St. Mattiew 1:1",
			"The Gospel of St. Matttew 1:1",
			"The Gospel of St. Mathew 1:1",
			"The Gospel of St. Mattew 1:1",
			"The Gospel of St. Mattwe 1:1",
			"The Gospel of St. Matt 1:1",
			"The Gospel of St. Mat 1:1",
			"The Gospel of St. Mt 1:1",
			"The Gospel of St Mathhhiew 1:1",
			"The Gospel of St Mathhtiew 1:1",
			"The Gospel of St Maththiew 1:1",
			"The Gospel of St Mathttiew 1:1",
			"The Gospel of St Matthhiew 1:1",
			"The Gospel of St Matthtiew 1:1",
			"The Gospel of St Mattthiew 1:1",
			"The Gospel of St Mathhhew 1:1",
			"The Gospel of St Mathhiew 1:1",
			"The Gospel of St Mathhtew 1:1",
			"The Gospel of St Maththew 1:1",
			"The Gospel of St Mathtiew 1:1",
			"The Gospel of St Mathttew 1:1",
			"The Gospel of St Matthhew 1:1",
			"The Gospel of St Matthiew 1:1",
			"The Gospel of St Matthtew 1:1",
			"The Gospel of St Mattthew 1:1",
			"The Gospel of St Matttiew 1:1",
			"The Gospel of St Mathhew 1:1",
			"The Gospel of St Mathiew 1:1",
			"The Gospel of St Mathtew 1:1",
			"The Gospel of St Matthew 1:1",
			"The Gospel of St Matthwe 1:1",
			"The Gospel of St Mattiew 1:1",
			"The Gospel of St Matttew 1:1",
			"The Gospel of St Mathew 1:1",
			"The Gospel of St Mattew 1:1",
			"The Gospel of St Mattwe 1:1",
			"The Gospel of St Matt 1:1",
			"The Gospel of St Mat 1:1",
			"The Gospel of St Mt 1:1",
			"The Gospel according to St. Mathhhiew 1:1",
			"The Gospel according to St. Mathhtiew 1:1",
			"The Gospel according to St. Maththiew 1:1",
			"The Gospel according to St. Mathttiew 1:1",
			"The Gospel according to St. Matthhiew 1:1",
			"The Gospel according to St. Matthtiew 1:1",
			"The Gospel according to St. Mattthiew 1:1",
			"The Gospel according to St. Mathhhew 1:1",
			"The Gospel according to St. Mathhiew 1:1",
			"The Gospel according to St. Mathhtew 1:1",
			"The Gospel according to St. Maththew 1:1",
			"The Gospel according to St. Mathtiew 1:1",
			"The Gospel according to St. Mathttew 1:1",
			"The Gospel according to St. Matthhew 1:1",
			"The Gospel according to St. Matthiew 1:1",
			"The Gospel according to St. Matthtew 1:1",
			"The Gospel according to St. Mattthew 1:1",
			"The Gospel according to St. Matttiew 1:1",
			"The Gospel according to St. Mathhew 1:1",
			"The Gospel according to St. Mathiew 1:1",
			"The Gospel according to St. Mathtew 1:1",
			"The Gospel according to St. Matthew 1:1",
			"The Gospel according to St. Matthwe 1:1",
			"The Gospel according to St. Mattiew 1:1",
			"The Gospel according to St. Matttew 1:1",
			"The Gospel according to St. Mathew 1:1",
			"The Gospel according to St. Mattew 1:1",
			"The Gospel according to St. Mattwe 1:1",
			"The Gospel according to St. Matt 1:1",
			"The Gospel according to St. Mat 1:1",
			"The Gospel according to St. Mt 1:1",
			"The Gospel according to St Mathhhiew 1:1",
			"The Gospel according to St Mathhtiew 1:1",
			"The Gospel according to St Maththiew 1:1",
			"The Gospel according to St Mathttiew 1:1",
			"The Gospel according to St Matthhiew 1:1",
			"The Gospel according to St Matthtiew 1:1",
			"The Gospel according to St Mattthiew 1:1",
			"The Gospel according to St Mathhhew 1:1",
			"The Gospel according to St Mathhiew 1:1",
			"The Gospel according to St Mathhtew 1:1",
			"The Gospel according to St Maththew 1:1",
			"The Gospel according to St Mathtiew 1:1",
			"The Gospel according to St Mathttew 1:1",
			"The Gospel according to St Matthhew 1:1",
			"The Gospel according to St Matthiew 1:1",
			"The Gospel according to St Matthtew 1:1",
			"The Gospel according to St Mattthew 1:1",
			"The Gospel according to St Matttiew 1:1",
			"The Gospel according to St Mathhew 1:1",
			"The Gospel according to St Mathiew 1:1",
			"The Gospel according to St Mathtew 1:1",
			"The Gospel according to St Matthew 1:1",
			"The Gospel according to St Matthwe 1:1",
			"The Gospel according to St Mattiew 1:1",
			"The Gospel according to St Matttew 1:1",
			"The Gospel according to St Mathew 1:1",
			"The Gospel according to St Mattew 1:1",
			"The Gospel according to St Mattwe 1:1",
			"The Gospel according to St Matt 1:1",
			"The Gospel according to St Mat 1:1",
			"The Gospel according to St Mt 1:1",
			"Gospel of St. Mathhhiew 1:1",
			"Gospel of St. Mathhtiew 1:1",
			"Gospel of St. Maththiew 1:1",
			"Gospel of St. Mathttiew 1:1",
			"Gospel of St. Matthhiew 1:1",
			"Gospel of St. Matthtiew 1:1",
			"Gospel of St. Mattthiew 1:1",
			"Gospel of St. Mathhhew 1:1",
			"Gospel of St. Mathhiew 1:1",
			"Gospel of St. Mathhtew 1:1",
			"Gospel of St. Maththew 1:1",
			"Gospel of St. Mathtiew 1:1",
			"Gospel of St. Mathttew 1:1",
			"Gospel of St. Matthhew 1:1",
			"Gospel of St. Matthiew 1:1",
			"Gospel of St. Matthtew 1:1",
			"Gospel of St. Mattthew 1:1",
			"Gospel of St. Matttiew 1:1",
			"Gospel of St. Mathhew 1:1",
			"Gospel of St. Mathiew 1:1",
			"Gospel of St. Mathtew 1:1",
			"Gospel of St. Matthew 1:1",
			"Gospel of St. Matthwe 1:1",
			"Gospel of St. Mattiew 1:1",
			"Gospel of St. Matttew 1:1",
			"Gospel of St. Mathew 1:1",
			"Gospel of St. Mattew 1:1",
			"Gospel of St. Mattwe 1:1",
			"Gospel of St. Matt 1:1",
			"Gospel of St. Mat 1:1",
			"Gospel of St. Mt 1:1",
			"Gospel of St Mathhhiew 1:1",
			"Gospel of St Mathhtiew 1:1",
			"Gospel of St Maththiew 1:1",
			"Gospel of St Mathttiew 1:1",
			"Gospel of St Matthhiew 1:1",
			"Gospel of St Matthtiew 1:1",
			"Gospel of St Mattthiew 1:1",
			"Gospel of St Mathhhew 1:1",
			"Gospel of St Mathhiew 1:1",
			"Gospel of St Mathhtew 1:1",
			"Gospel of St Maththew 1:1",
			"Gospel of St Mathtiew 1:1",
			"Gospel of St Mathttew 1:1",
			"Gospel of St Matthhew 1:1",
			"Gospel of St Matthiew 1:1",
			"Gospel of St Matthtew 1:1",
			"Gospel of St Mattthew 1:1",
			"Gospel of St Matttiew 1:1",
			"Gospel of St Mathhew 1:1",
			"Gospel of St Mathiew 1:1",
			"Gospel of St Mathtew 1:1",
			"Gospel of St Matthew 1:1",
			"Gospel of St Matthwe 1:1",
			"Gospel of St Mattiew 1:1",
			"Gospel of St Matttew 1:1",
			"Gospel of St Mathew 1:1",
			"Gospel of St Mattew 1:1",
			"Gospel of St Mattwe 1:1",
			"Gospel of St Matt 1:1",
			"Gospel of St Mat 1:1",
			"Gospel of St Mt 1:1",
			"Gospel according to St. Mathhhiew 1:1",
			"Gospel according to St. Mathhtiew 1:1",
			"Gospel according to St. Maththiew 1:1",
			"Gospel according to St. Mathttiew 1:1",
			"Gospel according to St. Matthhiew 1:1",
			"Gospel according to St. Matthtiew 1:1",
			"Gospel according to St. Mattthiew 1:1",
			"Gospel according to St. Mathhhew 1:1",
			"Gospel according to St. Mathhiew 1:1",
			"Gospel according to St. Mathhtew 1:1",
			"Gospel according to St. Maththew 1:1",
			"Gospel according to St. Mathtiew 1:1",
			"Gospel according to St. Mathttew 1:1",
			"Gospel according to St. Matthhew 1:1",
			"Gospel according to St. Matthiew 1:1",
			"Gospel according to St. Matthtew 1:1",
			"Gospel according to St. Mattthew 1:1",
			"Gospel according to St. Matttiew 1:1",
			"Gospel according to St. Mathhew 1:1",
			"Gospel according to St. Mathiew 1:1",
			"Gospel according to St. Mathtew 1:1",
			"Gospel according to St. Matthew 1:1",
			"Gospel according to St. Matthwe 1:1",
			"Gospel according to St. Mattiew 1:1",
			"Gospel according to St. Matttew 1:1",
			"Gospel according to St. Mathew 1:1",
			"Gospel according to St. Mattew 1:1",
			"Gospel according to St. Mattwe 1:1",
			"Gospel according to St. Matt 1:1",
			"Gospel according to St. Mat 1:1",
			"Gospel according to St. Mt 1:1",
			"Gospel according to St Mathhhiew 1:1",
			"Gospel according to St Mathhtiew 1:1",
			"Gospel according to St Maththiew 1:1",
			"Gospel according to St Mathttiew 1:1",
			"Gospel according to St Matthhiew 1:1",
			"Gospel according to St Matthtiew 1:1",
			"Gospel according to St Mattthiew 1:1",
			"Gospel according to St Mathhhew 1:1",
			"Gospel according to St Mathhiew 1:1",
			"Gospel according to St Mathhtew 1:1",
			"Gospel according to St Maththew 1:1",
			"Gospel according to St Mathtiew 1:1",
			"Gospel according to St Mathttew 1:1",
			"Gospel according to St Matthhew 1:1",
			"Gospel according to St Matthiew 1:1",
			"Gospel according to St Matthtew 1:1",
			"Gospel according to St Mattthew 1:1",
			"Gospel according to St Matttiew 1:1",
			"Gospel according to St Mathhew 1:1",
			"Gospel according to St Mathiew 1:1",
			"Gospel according to St Mathtew 1:1",
			"Gospel according to St Matthew 1:1",
			"Gospel according to St Matthwe 1:1",
			"Gospel according to St Mattiew 1:1",
			"Gospel according to St Matttew 1:1",
			"Gospel according to St Mathew 1:1",
			"Gospel according to St Mattew 1:1",
			"Gospel according to St Mattwe 1:1",
			"Gospel according to St Matt 1:1",
			"Gospel according to St Mat 1:1",
			"Gospel according to St Mt 1:1",
			"The Gospel of Mathhhiew 1:1",
			"The Gospel of Mathhtiew 1:1",
			"The Gospel of Maththiew 1:1",
			"The Gospel of Mathttiew 1:1",
			"The Gospel of Matthhiew 1:1",
			"The Gospel of Matthtiew 1:1",
			"The Gospel of Mattthiew 1:1",
			"The Gospel of Mathhhew 1:1",
			"The Gospel of Mathhiew 1:1",
			"The Gospel of Mathhtew 1:1",
			"The Gospel of Maththew 1:1",
			"The Gospel of Mathtiew 1:1",
			"The Gospel of Mathttew 1:1",
			"The Gospel of Matthhew 1:1",
			"The Gospel of Matthiew 1:1",
			"The Gospel of Matthtew 1:1",
			"The Gospel of Mattthew 1:1",
			"The Gospel of Matttiew 1:1",
			"The Gospel of Mathhew 1:1",
			"The Gospel of Mathiew 1:1",
			"The Gospel of Mathtew 1:1",
			"The Gospel of Matthew 1:1",
			"The Gospel of Matthwe 1:1",
			"The Gospel of Mattiew 1:1",
			"The Gospel of Matttew 1:1",
			"The Gospel of Mathew 1:1",
			"The Gospel of Mattew 1:1",
			"The Gospel of Mattwe 1:1",
			"The Gospel of Matt 1:1",
			"The Gospel of Mat 1:1",
			"The Gospel of Mt 1:1",
			"The Gospel of. Mathhhiew 1:1",
			"The Gospel of. Mathhtiew 1:1",
			"The Gospel of. Maththiew 1:1",
			"The Gospel of. Mathttiew 1:1",
			"The Gospel of. Matthhiew 1:1",
			"The Gospel of. Matthtiew 1:1",
			"The Gospel of. Mattthiew 1:1",
			"The Gospel of. Mathhhew 1:1",
			"The Gospel of. Mathhiew 1:1",
			"The Gospel of. Mathhtew 1:1",
			"The Gospel of. Maththew 1:1",
			"The Gospel of. Mathtiew 1:1",
			"The Gospel of. Mathttew 1:1",
			"The Gospel of. Matthhew 1:1",
			"The Gospel of. Matthiew 1:1",
			"The Gospel of. Matthtew 1:1",
			"The Gospel of. Mattthew 1:1",
			"The Gospel of. Matttiew 1:1",
			"The Gospel of. Mathhew 1:1",
			"The Gospel of. Mathiew 1:1",
			"The Gospel of. Mathtew 1:1",
			"The Gospel of. Matthew 1:1",
			"The Gospel of. Matthwe 1:1",
			"The Gospel of. Mattiew 1:1",
			"The Gospel of. Matttew 1:1",
			"The Gospel of. Mathew 1:1",
			"The Gospel of. Mattew 1:1",
			"The Gospel of. Mattwe 1:1",
			"The Gospel of. Matt 1:1",
			"The Gospel of. Mat 1:1",
			"The Gospel of. Mt 1:1",
			"The Gospel according to Mathhhiew 1:1",
			"The Gospel according to Mathhtiew 1:1",
			"The Gospel according to Maththiew 1:1",
			"The Gospel according to Mathttiew 1:1",
			"The Gospel according to Matthhiew 1:1",
			"The Gospel according to Matthtiew 1:1",
			"The Gospel according to Mattthiew 1:1",
			"The Gospel according to Mathhhew 1:1",
			"The Gospel according to Mathhiew 1:1",
			"The Gospel according to Mathhtew 1:1",
			"The Gospel according to Maththew 1:1",
			"The Gospel according to Mathtiew 1:1",
			"The Gospel according to Mathttew 1:1",
			"The Gospel according to Matthhew 1:1",
			"The Gospel according to Matthiew 1:1",
			"The Gospel according to Matthtew 1:1",
			"The Gospel according to Mattthew 1:1",
			"The Gospel according to Matttiew 1:1",
			"The Gospel according to Mathhew 1:1",
			"The Gospel according to Mathiew 1:1",
			"The Gospel according to Mathtew 1:1",
			"The Gospel according to Matthew 1:1",
			"The Gospel according to Matthwe 1:1",
			"The Gospel according to Mattiew 1:1",
			"The Gospel according to Matttew 1:1",
			"The Gospel according to Mathew 1:1",
			"The Gospel according to Mattew 1:1",
			"The Gospel according to Mattwe 1:1",
			"The Gospel according to Matt 1:1",
			"The Gospel according to Mat 1:1",
			"The Gospel according to Mt 1:1",
			"The Gospel according to. Mathhhiew 1:1",
			"The Gospel according to. Mathhtiew 1:1",
			"The Gospel according to. Maththiew 1:1",
			"The Gospel according to. Mathttiew 1:1",
			"The Gospel according to. Matthhiew 1:1",
			"The Gospel according to. Matthtiew 1:1",
			"The Gospel according to. Mattthiew 1:1",
			"The Gospel according to. Mathhhew 1:1",
			"The Gospel according to. Mathhiew 1:1",
			"The Gospel according to. Mathhtew 1:1",
			"The Gospel according to. Maththew 1:1",
			"The Gospel according to. Mathtiew 1:1",
			"The Gospel according to. Mathttew 1:1",
			"The Gospel according to. Matthhew 1:1",
			"The Gospel according to. Matthiew 1:1",
			"The Gospel according to. Matthtew 1:1",
			"The Gospel according to. Mattthew 1:1",
			"The Gospel according to. Matttiew 1:1",
			"The Gospel according to. Mathhew 1:1",
			"The Gospel according to. Mathiew 1:1",
			"The Gospel according to. Mathtew 1:1",
			"The Gospel according to. Matthew 1:1",
			"The Gospel according to. Matthwe 1:1",
			"The Gospel according to. Mattiew 1:1",
			"The Gospel according to. Matttew 1:1",
			"The Gospel according to. Mathew 1:1",
			"The Gospel according to. Mattew 1:1",
			"The Gospel according to. Mattwe 1:1",
			"The Gospel according to. Matt 1:1",
			"The Gospel according to. Mat 1:1",
			"The Gospel according to. Mt 1:1",
			"Gospel of Mathhhiew 1:1",
			"Gospel of Mathhtiew 1:1",
			"Gospel of Maththiew 1:1",
			"Gospel of Mathttiew 1:1",
			"Gospel of Matthhiew 1:1",
			"Gospel of Matthtiew 1:1",
			"Gospel of Mattthiew 1:1",
			"Gospel of Mathhhew 1:1",
			"Gospel of Mathhiew 1:1",
			"Gospel of Mathhtew 1:1",
			"Gospel of Maththew 1:1",
			"Gospel of Mathtiew 1:1",
			"Gospel of Mathttew 1:1",
			"Gospel of Matthhew 1:1",
			"Gospel of Matthiew 1:1",
			"Gospel of Matthtew 1:1",
			"Gospel of Mattthew 1:1",
			"Gospel of Matttiew 1:1",
			"Gospel of Mathhew 1:1",
			"Gospel of Mathiew 1:1",
			"Gospel of Mathtew 1:1",
			"Gospel of Matthew 1:1",
			"Gospel of Matthwe 1:1",
			"Gospel of Mattiew 1:1",
			"Gospel of Matttew 1:1",
			"Gospel of Mathew 1:1",
			"Gospel of Mattew 1:1",
			"Gospel of Mattwe 1:1",
			"Gospel of Matt 1:1",
			"Gospel of Mat 1:1",
			"Gospel of Mt 1:1",
			"Gospel of. Mathhhiew 1:1",
			"Gospel of. Mathhtiew 1:1",
			"Gospel of. Maththiew 1:1",
			"Gospel of. Mathttiew 1:1",
			"Gospel of. Matthhiew 1:1",
			"Gospel of. Matthtiew 1:1",
			"Gospel of. Mattthiew 1:1",
			"Gospel of. Mathhhew 1:1",
			"Gospel of. Mathhiew 1:1",
			"Gospel of. Mathhtew 1:1",
			"Gospel of. Maththew 1:1",
			"Gospel of. Mathtiew 1:1",
			"Gospel of. Mathttew 1:1",
			"Gospel of. Matthhew 1:1",
			"Gospel of. Matthiew 1:1",
			"Gospel of. Matthtew 1:1",
			"Gospel of. Mattthew 1:1",
			"Gospel of. Matttiew 1:1",
			"Gospel of. Mathhew 1:1",
			"Gospel of. Mathiew 1:1",
			"Gospel of. Mathtew 1:1",
			"Gospel of. Matthew 1:1",
			"Gospel of. Matthwe 1:1",
			"Gospel of. Mattiew 1:1",
			"Gospel of. Matttew 1:1",
			"Gospel of. Mathew 1:1",
			"Gospel of. Mattew 1:1",
			"Gospel of. Mattwe 1:1",
			"Gospel of. Matt 1:1",
			"Gospel of. Mat 1:1",
			"Gospel of. Mt 1:1",
			"Gospel according to Mathhhiew 1:1",
			"Gospel according to Mathhtiew 1:1",
			"Gospel according to Maththiew 1:1",
			"Gospel according to Mathttiew 1:1",
			"Gospel according to Matthhiew 1:1",
			"Gospel according to Matthtiew 1:1",
			"Gospel according to Mattthiew 1:1",
			"Gospel according to Mathhhew 1:1",
			"Gospel according to Mathhiew 1:1",
			"Gospel according to Mathhtew 1:1",
			"Gospel according to Maththew 1:1",
			"Gospel according to Mathtiew 1:1",
			"Gospel according to Mathttew 1:1",
			"Gospel according to Matthhew 1:1",
			"Gospel according to Matthiew 1:1",
			"Gospel according to Matthtew 1:1",
			"Gospel according to Mattthew 1:1",
			"Gospel according to Matttiew 1:1",
			"Gospel according to Mathhew 1:1",
			"Gospel according to Mathiew 1:1",
			"Gospel according to Mathtew 1:1",
			"Gospel according to Matthew 1:1",
			"Gospel according to Matthwe 1:1",
			"Gospel according to Mattiew 1:1",
			"Gospel according to Matttew 1:1",
			"Gospel according to Mathew 1:1",
			"Gospel according to Mattew 1:1",
			"Gospel according to Mattwe 1:1",
			"Gospel according to Matt 1:1",
			"Gospel according to Mat 1:1",
			"Gospel according to Mt 1:1",
			"Gospel according to. Mathhhiew 1:1",
			"Gospel according to. Mathhtiew 1:1",
			"Gospel according to. Maththiew 1:1",
			"Gospel according to. Mathttiew 1:1",
			"Gospel according to. Matthhiew 1:1",
			"Gospel according to. Matthtiew 1:1",
			"Gospel according to. Mattthiew 1:1",
			"Gospel according to. Mathhhew 1:1",
			"Gospel according to. Mathhiew 1:1",
			"Gospel according to. Mathhtew 1:1",
			"Gospel according to. Maththew 1:1",
			"Gospel according to. Mathtiew 1:1",
			"Gospel according to. Mathttew 1:1",
			"Gospel according to. Matthhew 1:1",
			"Gospel according to. Matthiew 1:1",
			"Gospel according to. Matthtew 1:1",
			"Gospel according to. Mattthew 1:1",
			"Gospel according to. Matttiew 1:1",
			"Gospel according to. Mathhew 1:1",
			"Gospel according to. Mathiew 1:1",
			"Gospel according to. Mathtew 1:1",
			"Gospel according to. Matthew 1:1",
			"Gospel according to. Matthwe 1:1",
			"Gospel according to. Mattiew 1:1",
			"Gospel according to. Matttew 1:1",
			"Gospel according to. Mathew 1:1",
			"Gospel according to. Mattew 1:1",
			"Gospel according to. Mattwe 1:1",
			"Gospel according to. Matt 1:1",
			"Gospel according to. Mat 1:1",
			"Gospel according to. Mt 1:1",
			"Saint Mathhhiew 1:1",
			"Saint Mathhtiew 1:1",
			"Saint Maththiew 1:1",
			"Saint Mathttiew 1:1",
			"Saint Matthhiew 1:1",
			"Saint Matthtiew 1:1",
			"Saint Mattthiew 1:1",
			"Saint Mathhhew 1:1",
			"Saint Mathhiew 1:1",
			"Saint Mathhtew 1:1",
			"Saint Maththew 1:1",
			"Saint Mathtiew 1:1",
			"Saint Mathttew 1:1",
			"Saint Matthhew 1:1",
			"Saint Matthiew 1:1",
			"Saint Matthtew 1:1",
			"Saint Mattthew 1:1",
			"Saint Matttiew 1:1",
			"Saint Mathhew 1:1",
			"Saint Mathiew 1:1",
			"Saint Mathtew 1:1",
			"Saint Matthew 1:1",
			"Saint Matthwe 1:1",
			"Saint Mattiew 1:1",
			"Saint Matttew 1:1",
			"Saint Mathew 1:1",
			"Saint Mattew 1:1",
			"Saint Mattwe 1:1",
			"Saint Matt 1:1",
			"Saint Mat 1:1",
			"Saint Mt 1:1",
			"Saint. Mathhhiew 1:1",
			"Saint. Mathhtiew 1:1",
			"Saint. Maththiew 1:1",
			"Saint. Mathttiew 1:1",
			"Saint. Matthhiew 1:1",
			"Saint. Matthtiew 1:1",
			"Saint. Mattthiew 1:1",
			"Saint. Mathhhew 1:1",
			"Saint. Mathhiew 1:1",
			"Saint. Mathhtew 1:1",
			"Saint. Maththew 1:1",
			"Saint. Mathtiew 1:1",
			"Saint. Mathttew 1:1",
			"Saint. Matthhew 1:1",
			"Saint. Matthiew 1:1",
			"Saint. Matthtew 1:1",
			"Saint. Mattthew 1:1",
			"Saint. Matttiew 1:1",
			"Saint. Mathhew 1:1",
			"Saint. Mathiew 1:1",
			"Saint. Mathtew 1:1",
			"Saint. Matthew 1:1",
			"Saint. Matthwe 1:1",
			"Saint. Mattiew 1:1",
			"Saint. Matttew 1:1",
			"Saint. Mathew 1:1",
			"Saint. Mattew 1:1",
			"Saint. Mattwe 1:1",
			"Saint. Matt 1:1",
			"Saint. Mat 1:1",
			"Saint. Mt 1:1",
			"St. Mathhhiew 1:1",
			"St. Mathhtiew 1:1",
			"St. Maththiew 1:1",
			"St. Mathttiew 1:1",
			"St. Matthhiew 1:1",
			"St. Matthtiew 1:1",
			"St. Mattthiew 1:1",
			"St. Mathhhew 1:1",
			"St. Mathhiew 1:1",
			"St. Mathhtew 1:1",
			"St. Maththew 1:1",
			"St. Mathtiew 1:1",
			"St. Mathttew 1:1",
			"St. Matthhew 1:1",
			"St. Matthiew 1:1",
			"St. Matthtew 1:1",
			"St. Mattthew 1:1",
			"St. Matttiew 1:1",
			"St. Mathhew 1:1",
			"St. Mathiew 1:1",
			"St. Mathtew 1:1",
			"St. Matthew 1:1",
			"St. Matthwe 1:1",
			"St. Mattiew 1:1",
			"St. Matttew 1:1",
			"St. Mathew 1:1",
			"St. Mattew 1:1",
			"St. Mattwe 1:1",
			"St. Matt 1:1",
			"St. Mat 1:1",
			"St. Mt 1:1",
			"St Mathhhiew 1:1",
			"St Mathhtiew 1:1",
			"St Maththiew 1:1",
			"St Mathttiew 1:1",
			"St Matthhiew 1:1",
			"St Matthtiew 1:1",
			"St Mattthiew 1:1",
			"St Mathhhew 1:1",
			"St Mathhiew 1:1",
			"St Mathhtew 1:1",
			"St Maththew 1:1",
			"St Mathtiew 1:1",
			"St Mathttew 1:1",
			"St Matthhew 1:1",
			"St Matthiew 1:1",
			"St Matthtew 1:1",
			"St Mattthew 1:1",
			"St Matttiew 1:1",
			"St Mathhew 1:1",
			"St Mathiew 1:1",
			"St Mathtew 1:1",
			"St Matthew 1:1",
			"St Matthwe 1:1",
			"St Mattiew 1:1",
			"St Matttew 1:1",
			"St Mathew 1:1",
			"St Mattew 1:1",
			"St Mattwe 1:1",
			"St Matt 1:1",
			"St Mat 1:1",
			"St Mt 1:1",
			"Mathhhiew 1:1",
			"Mathhtiew 1:1",
			"Maththiew 1:1",
			"Mathttiew 1:1",
			"Matthhiew 1:1",
			"Matthtiew 1:1",
			"Mattthiew 1:1",
			"Mathhhew 1:1",
			"Mathhiew 1:1",
			"Mathhtew 1:1",
			"Maththew 1:1",
			"Mathtiew 1:1",
			"Mathttew 1:1",
			"Matthhew 1:1",
			"Matthiew 1:1",
			"Matthtew 1:1",
			"Mattthew 1:1",
			"Matttiew 1:1",
			"Mathhew 1:1",
			"Mathiew 1:1",
			"Mathtew 1:1",
			"Matthew 1:1",
			"Matthwe 1:1",
			"Mattiew 1:1",
			"Matttew 1:1",
			"Mathew 1:1",
			"Mattew 1:1",
			"Mattwe 1:1",
			"Matt 1:1",
			"Mat 1:1",
			"Mt 1:1",
			"Mtt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (eng)", () => {
		expect(p.parse("The Gospel of Saint Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Saint Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Saint Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Saint Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Saint Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Saint. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Saint. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Saint. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Saint. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Saint. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Saint Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Saint Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Saint Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Saint Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Saint Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Saint. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Saint. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Saint. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Saint. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Saint. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Saint Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Saint Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Saint Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Saint Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Saint Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Saint. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Saint. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Saint. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Saint. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Saint. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Saint Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Saint Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Saint Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Saint Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Saint Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Saint. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Saint. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Saint. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Saint. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Saint. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of St. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of St. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of St. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of St. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of St. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of St Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of St Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of St Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of St Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of St Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to St. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to St. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to St. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to St. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to St. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to St Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to St Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to St Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to St Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to St Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of St. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of St. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of St. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of St. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of St. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of St Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of St Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of St Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of St Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of St Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to St. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to St. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to St. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to St. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to St. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to St Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to St Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to St Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to St Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to St Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel of. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("The Gospel according to. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel of. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Gospel according to. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Saint Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Saint Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Saint Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Saint Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Saint Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Saint. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Saint. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Saint. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Saint. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Saint. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("St. Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("St. Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("St. Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("St. Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("St. Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("St Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("St Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("St Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("St Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("St Mk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mrk 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mr 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mk 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (eng)", () => {
		const samples = [
			"The Gospel of Saint Mark 1:1",
			"The Gospel of Saint Mar 1:1",
			"The Gospel of Saint Mrk 1:1",
			"The Gospel of Saint Mr 1:1",
			"The Gospel of Saint Mk 1:1",
			"The Gospel of Saint. Mark 1:1",
			"The Gospel of Saint. Mar 1:1",
			"The Gospel of Saint. Mrk 1:1",
			"The Gospel of Saint. Mr 1:1",
			"The Gospel of Saint. Mk 1:1",
			"The Gospel according to Saint Mark 1:1",
			"The Gospel according to Saint Mar 1:1",
			"The Gospel according to Saint Mrk 1:1",
			"The Gospel according to Saint Mr 1:1",
			"The Gospel according to Saint Mk 1:1",
			"The Gospel according to Saint. Mark 1:1",
			"The Gospel according to Saint. Mar 1:1",
			"The Gospel according to Saint. Mrk 1:1",
			"The Gospel according to Saint. Mr 1:1",
			"The Gospel according to Saint. Mk 1:1",
			"Gospel of Saint Mark 1:1",
			"Gospel of Saint Mar 1:1",
			"Gospel of Saint Mrk 1:1",
			"Gospel of Saint Mr 1:1",
			"Gospel of Saint Mk 1:1",
			"Gospel of Saint. Mark 1:1",
			"Gospel of Saint. Mar 1:1",
			"Gospel of Saint. Mrk 1:1",
			"Gospel of Saint. Mr 1:1",
			"Gospel of Saint. Mk 1:1",
			"Gospel according to Saint Mark 1:1",
			"Gospel according to Saint Mar 1:1",
			"Gospel according to Saint Mrk 1:1",
			"Gospel according to Saint Mr 1:1",
			"Gospel according to Saint Mk 1:1",
			"Gospel according to Saint. Mark 1:1",
			"Gospel according to Saint. Mar 1:1",
			"Gospel according to Saint. Mrk 1:1",
			"Gospel according to Saint. Mr 1:1",
			"Gospel according to Saint. Mk 1:1",
			"The Gospel of St. Mark 1:1",
			"The Gospel of St. Mar 1:1",
			"The Gospel of St. Mrk 1:1",
			"The Gospel of St. Mr 1:1",
			"The Gospel of St. Mk 1:1",
			"The Gospel of St Mark 1:1",
			"The Gospel of St Mar 1:1",
			"The Gospel of St Mrk 1:1",
			"The Gospel of St Mr 1:1",
			"The Gospel of St Mk 1:1",
			"The Gospel according to St. Mark 1:1",
			"The Gospel according to St. Mar 1:1",
			"The Gospel according to St. Mrk 1:1",
			"The Gospel according to St. Mr 1:1",
			"The Gospel according to St. Mk 1:1",
			"The Gospel according to St Mark 1:1",
			"The Gospel according to St Mar 1:1",
			"The Gospel according to St Mrk 1:1",
			"The Gospel according to St Mr 1:1",
			"The Gospel according to St Mk 1:1",
			"Gospel of St. Mark 1:1",
			"Gospel of St. Mar 1:1",
			"Gospel of St. Mrk 1:1",
			"Gospel of St. Mr 1:1",
			"Gospel of St. Mk 1:1",
			"Gospel of St Mark 1:1",
			"Gospel of St Mar 1:1",
			"Gospel of St Mrk 1:1",
			"Gospel of St Mr 1:1",
			"Gospel of St Mk 1:1",
			"Gospel according to St. Mark 1:1",
			"Gospel according to St. Mar 1:1",
			"Gospel according to St. Mrk 1:1",
			"Gospel according to St. Mr 1:1",
			"Gospel according to St. Mk 1:1",
			"Gospel according to St Mark 1:1",
			"Gospel according to St Mar 1:1",
			"Gospel according to St Mrk 1:1",
			"Gospel according to St Mr 1:1",
			"Gospel according to St Mk 1:1",
			"The Gospel of Mark 1:1",
			"The Gospel of Mar 1:1",
			"The Gospel of Mrk 1:1",
			"The Gospel of Mr 1:1",
			"The Gospel of Mk 1:1",
			"The Gospel of. Mark 1:1",
			"The Gospel of. Mar 1:1",
			"The Gospel of. Mrk 1:1",
			"The Gospel of. Mr 1:1",
			"The Gospel of. Mk 1:1",
			"The Gospel according to Mark 1:1",
			"The Gospel according to Mar 1:1",
			"The Gospel according to Mrk 1:1",
			"The Gospel according to Mr 1:1",
			"The Gospel according to Mk 1:1",
			"The Gospel according to. Mark 1:1",
			"The Gospel according to. Mar 1:1",
			"The Gospel according to. Mrk 1:1",
			"The Gospel according to. Mr 1:1",
			"The Gospel according to. Mk 1:1",
			"Gospel of Mark 1:1",
			"Gospel of Mar 1:1",
			"Gospel of Mrk 1:1",
			"Gospel of Mr 1:1",
			"Gospel of Mk 1:1",
			"Gospel of. Mark 1:1",
			"Gospel of. Mar 1:1",
			"Gospel of. Mrk 1:1",
			"Gospel of. Mr 1:1",
			"Gospel of. Mk 1:1",
			"Gospel according to Mark 1:1",
			"Gospel according to Mar 1:1",
			"Gospel according to Mrk 1:1",
			"Gospel according to Mr 1:1",
			"Gospel according to Mk 1:1",
			"Gospel according to. Mark 1:1",
			"Gospel according to. Mar 1:1",
			"Gospel according to. Mrk 1:1",
			"Gospel according to. Mr 1:1",
			"Gospel according to. Mk 1:1",
			"Saint Mark 1:1",
			"Saint Mar 1:1",
			"Saint Mrk 1:1",
			"Saint Mr 1:1",
			"Saint Mk 1:1",
			"Saint. Mark 1:1",
			"Saint. Mar 1:1",
			"Saint. Mrk 1:1",
			"Saint. Mr 1:1",
			"Saint. Mk 1:1",
			"St. Mark 1:1",
			"St. Mar 1:1",
			"St. Mrk 1:1",
			"St. Mr 1:1",
			"St. Mk 1:1",
			"St Mark 1:1",
			"St Mar 1:1",
			"St Mrk 1:1",
			"St Mr 1:1",
			"St Mk 1:1",
			"Mark 1:1",
			"Mar 1:1",
			"Mrk 1:1",
			"Mr 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (eng)", () => {
		expect(p.parse("The Gospel of Saint Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of Saint Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of Saint Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of Saint Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of Saint. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of Saint. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of Saint. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of Saint. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to Saint Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to Saint Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to Saint Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to Saint Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to Saint. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to Saint. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to Saint. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to Saint. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of Saint Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of Saint Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of Saint Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of Saint Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of Saint. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of Saint. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of Saint. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of Saint. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to Saint Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to Saint Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to Saint Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to Saint Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to Saint. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to Saint. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to Saint. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to Saint. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of St. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of St. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of St. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of St. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of St Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of St Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of St Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of St Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to St. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to St. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to St. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to St. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to St Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to St Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to St Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to St Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of St. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of St. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of St. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of St. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of St Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of St Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of St Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of St Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to St. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to St. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to St. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to St. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to St Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to St Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to St Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to St Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel of. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("The Gospel according to. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel of. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Gospel according to. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Saint Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Saint Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Saint Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Saint Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Saint. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Saint. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Saint. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Saint. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("St. Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("St. Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("St. Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("St. Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("St Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("St Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("St Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("St Lu 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lk 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lu 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (eng)", () => {
		const samples = [
			"The Gospel of Saint Luke 1:1",
			"The Gospel of Saint Luk 1:1",
			"The Gospel of Saint Lk 1:1",
			"The Gospel of Saint Lu 1:1",
			"The Gospel of Saint. Luke 1:1",
			"The Gospel of Saint. Luk 1:1",
			"The Gospel of Saint. Lk 1:1",
			"The Gospel of Saint. Lu 1:1",
			"The Gospel according to Saint Luke 1:1",
			"The Gospel according to Saint Luk 1:1",
			"The Gospel according to Saint Lk 1:1",
			"The Gospel according to Saint Lu 1:1",
			"The Gospel according to Saint. Luke 1:1",
			"The Gospel according to Saint. Luk 1:1",
			"The Gospel according to Saint. Lk 1:1",
			"The Gospel according to Saint. Lu 1:1",
			"Gospel of Saint Luke 1:1",
			"Gospel of Saint Luk 1:1",
			"Gospel of Saint Lk 1:1",
			"Gospel of Saint Lu 1:1",
			"Gospel of Saint. Luke 1:1",
			"Gospel of Saint. Luk 1:1",
			"Gospel of Saint. Lk 1:1",
			"Gospel of Saint. Lu 1:1",
			"Gospel according to Saint Luke 1:1",
			"Gospel according to Saint Luk 1:1",
			"Gospel according to Saint Lk 1:1",
			"Gospel according to Saint Lu 1:1",
			"Gospel according to Saint. Luke 1:1",
			"Gospel according to Saint. Luk 1:1",
			"Gospel according to Saint. Lk 1:1",
			"Gospel according to Saint. Lu 1:1",
			"The Gospel of St. Luke 1:1",
			"The Gospel of St. Luk 1:1",
			"The Gospel of St. Lk 1:1",
			"The Gospel of St. Lu 1:1",
			"The Gospel of St Luke 1:1",
			"The Gospel of St Luk 1:1",
			"The Gospel of St Lk 1:1",
			"The Gospel of St Lu 1:1",
			"The Gospel according to St. Luke 1:1",
			"The Gospel according to St. Luk 1:1",
			"The Gospel according to St. Lk 1:1",
			"The Gospel according to St. Lu 1:1",
			"The Gospel according to St Luke 1:1",
			"The Gospel according to St Luk 1:1",
			"The Gospel according to St Lk 1:1",
			"The Gospel according to St Lu 1:1",
			"Gospel of St. Luke 1:1",
			"Gospel of St. Luk 1:1",
			"Gospel of St. Lk 1:1",
			"Gospel of St. Lu 1:1",
			"Gospel of St Luke 1:1",
			"Gospel of St Luk 1:1",
			"Gospel of St Lk 1:1",
			"Gospel of St Lu 1:1",
			"Gospel according to St. Luke 1:1",
			"Gospel according to St. Luk 1:1",
			"Gospel according to St. Lk 1:1",
			"Gospel according to St. Lu 1:1",
			"Gospel according to St Luke 1:1",
			"Gospel according to St Luk 1:1",
			"Gospel according to St Lk 1:1",
			"Gospel according to St Lu 1:1",
			"The Gospel of Luke 1:1",
			"The Gospel of Luk 1:1",
			"The Gospel of Lk 1:1",
			"The Gospel of Lu 1:1",
			"The Gospel of. Luke 1:1",
			"The Gospel of. Luk 1:1",
			"The Gospel of. Lk 1:1",
			"The Gospel of. Lu 1:1",
			"The Gospel according to Luke 1:1",
			"The Gospel according to Luk 1:1",
			"The Gospel according to Lk 1:1",
			"The Gospel according to Lu 1:1",
			"The Gospel according to. Luke 1:1",
			"The Gospel according to. Luk 1:1",
			"The Gospel according to. Lk 1:1",
			"The Gospel according to. Lu 1:1",
			"Gospel of Luke 1:1",
			"Gospel of Luk 1:1",
			"Gospel of Lk 1:1",
			"Gospel of Lu 1:1",
			"Gospel of. Luke 1:1",
			"Gospel of. Luk 1:1",
			"Gospel of. Lk 1:1",
			"Gospel of. Lu 1:1",
			"Gospel according to Luke 1:1",
			"Gospel according to Luk 1:1",
			"Gospel according to Lk 1:1",
			"Gospel according to Lu 1:1",
			"Gospel according to. Luke 1:1",
			"Gospel according to. Luk 1:1",
			"Gospel according to. Lk 1:1",
			"Gospel according to. Lu 1:1",
			"Saint Luke 1:1",
			"Saint Luk 1:1",
			"Saint Lk 1:1",
			"Saint Lu 1:1",
			"Saint. Luke 1:1",
			"Saint. Luk 1:1",
			"Saint. Lk 1:1",
			"Saint. Lu 1:1",
			"St. Luke 1:1",
			"St. Luk 1:1",
			"St. Lk 1:1",
			"St. Lu 1:1",
			"St Luke 1:1",
			"St Luk 1:1",
			"St Lk 1:1",
			"St Lu 1:1",
			"Luke 1:1",
			"Luk 1:1",
			"Lk 1:1",
			"Lu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (eng)", () => {
		expect(p.parse("1st Jo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. Jo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First Jo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. Jo 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st Jophn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st Jhhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st Jhon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st Jphn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st Johm 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st Jonh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st Joon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st Jhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st Joh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st Jh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. Jophn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. Jhhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. Jhon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. Jphn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. Johm 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. Jonh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. Joon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. Jhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. Joh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. Jh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1st. Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jophn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jhhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jhon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jphn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Johm 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jonh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Joon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Joh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Jh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jophn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jhhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jhon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jphn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Johm 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jonh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Joon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Joh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jophn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jhhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jhon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jphn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Johm 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jonh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Joon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Joh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jophn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jhhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jhon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jphn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Johm 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jonh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Joon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Joh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First Jophn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First Jhhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First Jhon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First Jphn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First Johm 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First Jonh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First Joon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First Jhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First Joh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First Jh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. Jophn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. Jhhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. Jhon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. Jphn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. Johm 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. Jonh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. Joon 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. Jhn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. Joh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. Jh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("First. Jn 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (eng)", () => {
		const samples = [
			"1st Jo 1:1",
			"1st. Jo 1:1",
			"1 Jo 1:1",
			"1. Jo 1:1",
			"I Jo 1:1",
			"I. Jo 1:1",
			"First Jo 1:1",
			"First. Jo 1:1",
			"1 John 1:1",
			"1John 1:1",
			"1 Jn 1:1",
			"1st Jophn 1:1",
			"1st Jhhn 1:1",
			"1st Jhon 1:1",
			"1st Jphn 1:1",
			"1st Johm 1:1",
			"1st John 1:1",
			"1st Jonh 1:1",
			"1st Joon 1:1",
			"1st Jhn 1:1",
			"1st Joh 1:1",
			"1st Jh 1:1",
			"1st Jn 1:1",
			"1st. Jophn 1:1",
			"1st. Jhhn 1:1",
			"1st. Jhon 1:1",
			"1st. Jphn 1:1",
			"1st. Johm 1:1",
			"1st. John 1:1",
			"1st. Jonh 1:1",
			"1st. Joon 1:1",
			"1st. Jhn 1:1",
			"1st. Joh 1:1",
			"1st. Jh 1:1",
			"1st. Jn 1:1",
			"1 Jophn 1:1",
			"1 Jhhn 1:1",
			"1 Jhon 1:1",
			"1 Jphn 1:1",
			"1 Johm 1:1",
			"1 Jonh 1:1",
			"1 Joon 1:1",
			"1 Jhn 1:1",
			"1 Joh 1:1",
			"1 Jh 1:1",
			"1. Jophn 1:1",
			"1. Jhhn 1:1",
			"1. Jhon 1:1",
			"1. Jphn 1:1",
			"1. Johm 1:1",
			"1. John 1:1",
			"1. Jonh 1:1",
			"1. Joon 1:1",
			"1. Jhn 1:1",
			"1. Joh 1:1",
			"1. Jh 1:1",
			"1. Jn 1:1",
			"I Jophn 1:1",
			"I Jhhn 1:1",
			"I Jhon 1:1",
			"I Jphn 1:1",
			"I Johm 1:1",
			"I John 1:1",
			"I Jonh 1:1",
			"I Joon 1:1",
			"I Jhn 1:1",
			"I Joh 1:1",
			"I Jh 1:1",
			"I Jn 1:1",
			"I. Jophn 1:1",
			"I. Jhhn 1:1",
			"I. Jhon 1:1",
			"I. Jphn 1:1",
			"I. Johm 1:1",
			"I. John 1:1",
			"I. Jonh 1:1",
			"I. Joon 1:1",
			"I. Jhn 1:1",
			"I. Joh 1:1",
			"I. Jh 1:1",
			"I. Jn 1:1",
			"First Jophn 1:1",
			"First Jhhn 1:1",
			"First Jhon 1:1",
			"First Jphn 1:1",
			"First Johm 1:1",
			"First John 1:1",
			"First Jonh 1:1",
			"First Joon 1:1",
			"First Jhn 1:1",
			"First Joh 1:1",
			"First Jh 1:1",
			"First Jn 1:1",
			"First. Jophn 1:1",
			"First. Jhhn 1:1",
			"First. Jhon 1:1",
			"First. Jphn 1:1",
			"First. Johm 1:1",
			"First. John 1:1",
			"First. Jonh 1:1",
			"First. Joon 1:1",
			"First. Jhn 1:1",
			"First. Joh 1:1",
			"First. Jh 1:1",
			"First. Jn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (eng)", () => {
		expect(p.parse("2nd Jo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. Jo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second Jo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. Jo 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd Jophn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd Jhhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd Jhon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd Jphn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd Johm 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd Jonh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd Joon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd Jhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd Joh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd Jh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. Jophn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. Jhhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. Jhon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. Jphn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. Johm 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. Jonh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. Joon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. Jhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. Joh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. Jh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2nd. Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jophn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jhhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jhon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jphn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Johm 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jonh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Joon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Joh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Jh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jophn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jhhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jhon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jphn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Johm 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jonh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Joon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Joh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jophn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jhhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jhon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jphn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Johm 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jonh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Joon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Joh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jophn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jhhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jhon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jphn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Johm 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jonh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Joon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Joh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second Jophn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second Jhhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second Jhon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second Jphn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second Johm 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second Jonh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second Joon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second Jhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second Joh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second Jh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. Jophn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. Jhhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. Jhon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. Jphn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. Johm 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. Jonh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. Joon 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. Jhn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. Joh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. Jh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("Second. Jn 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (eng)", () => {
		const samples = [
			"2nd Jo 1:1",
			"2nd. Jo 1:1",
			"2 Jo 1:1",
			"2. Jo 1:1",
			"II Jo 1:1",
			"II. Jo 1:1",
			"Second Jo 1:1",
			"Second. Jo 1:1",
			"2 John 1:1",
			"2John 1:1",
			"2 Jn 1:1",
			"2nd Jophn 1:1",
			"2nd Jhhn 1:1",
			"2nd Jhon 1:1",
			"2nd Jphn 1:1",
			"2nd Johm 1:1",
			"2nd John 1:1",
			"2nd Jonh 1:1",
			"2nd Joon 1:1",
			"2nd Jhn 1:1",
			"2nd Joh 1:1",
			"2nd Jh 1:1",
			"2nd Jn 1:1",
			"2nd. Jophn 1:1",
			"2nd. Jhhn 1:1",
			"2nd. Jhon 1:1",
			"2nd. Jphn 1:1",
			"2nd. Johm 1:1",
			"2nd. John 1:1",
			"2nd. Jonh 1:1",
			"2nd. Joon 1:1",
			"2nd. Jhn 1:1",
			"2nd. Joh 1:1",
			"2nd. Jh 1:1",
			"2nd. Jn 1:1",
			"2 Jophn 1:1",
			"2 Jhhn 1:1",
			"2 Jhon 1:1",
			"2 Jphn 1:1",
			"2 Johm 1:1",
			"2 Jonh 1:1",
			"2 Joon 1:1",
			"2 Jhn 1:1",
			"2 Joh 1:1",
			"2 Jh 1:1",
			"2. Jophn 1:1",
			"2. Jhhn 1:1",
			"2. Jhon 1:1",
			"2. Jphn 1:1",
			"2. Johm 1:1",
			"2. John 1:1",
			"2. Jonh 1:1",
			"2. Joon 1:1",
			"2. Jhn 1:1",
			"2. Joh 1:1",
			"2. Jh 1:1",
			"2. Jn 1:1",
			"II Jophn 1:1",
			"II Jhhn 1:1",
			"II Jhon 1:1",
			"II Jphn 1:1",
			"II Johm 1:1",
			"II John 1:1",
			"II Jonh 1:1",
			"II Joon 1:1",
			"II Jhn 1:1",
			"II Joh 1:1",
			"II Jh 1:1",
			"II Jn 1:1",
			"II. Jophn 1:1",
			"II. Jhhn 1:1",
			"II. Jhon 1:1",
			"II. Jphn 1:1",
			"II. Johm 1:1",
			"II. John 1:1",
			"II. Jonh 1:1",
			"II. Joon 1:1",
			"II. Jhn 1:1",
			"II. Joh 1:1",
			"II. Jh 1:1",
			"II. Jn 1:1",
			"Second Jophn 1:1",
			"Second Jhhn 1:1",
			"Second Jhon 1:1",
			"Second Jphn 1:1",
			"Second Johm 1:1",
			"Second John 1:1",
			"Second Jonh 1:1",
			"Second Joon 1:1",
			"Second Jhn 1:1",
			"Second Joh 1:1",
			"Second Jh 1:1",
			"Second Jn 1:1",
			"Second. Jophn 1:1",
			"Second. Jhhn 1:1",
			"Second. Jhon 1:1",
			"Second. Jphn 1:1",
			"Second. Johm 1:1",
			"Second. John 1:1",
			"Second. Jonh 1:1",
			"Second. Joon 1:1",
			"Second. Jhn 1:1",
			"Second. Joh 1:1",
			"Second. Jh 1:1",
			"Second. Jn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (eng)", () => {
		expect(p.parse("3rd Jo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. Jo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Jo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Jo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Jo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third Jo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. Jo 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd Jophn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd Jhhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd Jhon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd Jphn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd Johm 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd Jonh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd Joon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd Jhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd Joh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd Jh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. Jophn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. Jhhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. Jhon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. Jphn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. Johm 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. Jonh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. Joon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. Jhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. Joh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. Jh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3rd. Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jophn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jhhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jhon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jphn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Johm 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jonh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Joon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Joh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Jh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Jophn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Jhhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Jhon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Jphn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Johm 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Jonh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Joon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Jhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Joh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Jh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Jophn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Jhhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Jhon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Jphn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Johm 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Jonh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Joon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Jhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Joh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Jh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Jophn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Jhhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Jhon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Jphn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Johm 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Jonh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Joon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Jhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Joh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Jh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third Jophn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third Jhhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third Jhon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third Jphn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third Johm 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third Jonh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third Joon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third Jhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third Joh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third Jh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. Jophn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. Jhhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. Jhon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. Jphn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. Johm 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. Jonh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. Joon 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. Jhn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. Joh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. Jh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Third. Jn 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (eng)", () => {
		const samples = [
			"3rd Jo 1:1",
			"3rd. Jo 1:1",
			"3 Jo 1:1",
			"3. Jo 1:1",
			"III Jo 1:1",
			"III. Jo 1:1",
			"Third Jo 1:1",
			"Third. Jo 1:1",
			"3 John 1:1",
			"3John 1:1",
			"3 Jn 1:1",
			"3rd Jophn 1:1",
			"3rd Jhhn 1:1",
			"3rd Jhon 1:1",
			"3rd Jphn 1:1",
			"3rd Johm 1:1",
			"3rd John 1:1",
			"3rd Jonh 1:1",
			"3rd Joon 1:1",
			"3rd Jhn 1:1",
			"3rd Joh 1:1",
			"3rd Jh 1:1",
			"3rd Jn 1:1",
			"3rd. Jophn 1:1",
			"3rd. Jhhn 1:1",
			"3rd. Jhon 1:1",
			"3rd. Jphn 1:1",
			"3rd. Johm 1:1",
			"3rd. John 1:1",
			"3rd. Jonh 1:1",
			"3rd. Joon 1:1",
			"3rd. Jhn 1:1",
			"3rd. Joh 1:1",
			"3rd. Jh 1:1",
			"3rd. Jn 1:1",
			"3 Jophn 1:1",
			"3 Jhhn 1:1",
			"3 Jhon 1:1",
			"3 Jphn 1:1",
			"3 Johm 1:1",
			"3 Jonh 1:1",
			"3 Joon 1:1",
			"3 Jhn 1:1",
			"3 Joh 1:1",
			"3 Jh 1:1",
			"3. Jophn 1:1",
			"3. Jhhn 1:1",
			"3. Jhon 1:1",
			"3. Jphn 1:1",
			"3. Johm 1:1",
			"3. John 1:1",
			"3. Jonh 1:1",
			"3. Joon 1:1",
			"3. Jhn 1:1",
			"3. Joh 1:1",
			"3. Jh 1:1",
			"3. Jn 1:1",
			"III Jophn 1:1",
			"III Jhhn 1:1",
			"III Jhon 1:1",
			"III Jphn 1:1",
			"III Johm 1:1",
			"III John 1:1",
			"III Jonh 1:1",
			"III Joon 1:1",
			"III Jhn 1:1",
			"III Joh 1:1",
			"III Jh 1:1",
			"III Jn 1:1",
			"III. Jophn 1:1",
			"III. Jhhn 1:1",
			"III. Jhon 1:1",
			"III. Jphn 1:1",
			"III. Johm 1:1",
			"III. John 1:1",
			"III. Jonh 1:1",
			"III. Joon 1:1",
			"III. Jhn 1:1",
			"III. Joh 1:1",
			"III. Jh 1:1",
			"III. Jn 1:1",
			"Third Jophn 1:1",
			"Third Jhhn 1:1",
			"Third Jhon 1:1",
			"Third Jphn 1:1",
			"Third Johm 1:1",
			"Third John 1:1",
			"Third Jonh 1:1",
			"Third Joon 1:1",
			"Third Jhn 1:1",
			"Third Joh 1:1",
			"Third Jh 1:1",
			"Third Jn 1:1",
			"Third. Jophn 1:1",
			"Third. Jhhn 1:1",
			"Third. Jhon 1:1",
			"Third. Jphn 1:1",
			"Third. Johm 1:1",
			"Third. John 1:1",
			"Third. Jonh 1:1",
			"Third. Joon 1:1",
			"Third. Jhn 1:1",
			"Third. Joh 1:1",
			"Third. Jh 1:1",
			"Third. Jn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (eng)", () => {
		expect(p.parse("The Gospel of Saint Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Saint. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Saint. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Saint. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Saint. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of St Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to St Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of St Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to St Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel of. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("The Gospel according to. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel of. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Gospel according to. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Saint. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St. Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St. Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St. Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St. Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St. Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St. John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St. Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St. Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St. Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St. Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St. Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St. Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("St Jn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jophn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jhhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jhon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jphn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Johm 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jonh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Joon 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Joh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jn 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (eng)", () => {
		const samples = [
			"The Gospel of Saint Jophn 1:1",
			"The Gospel of Saint Jhhn 1:1",
			"The Gospel of Saint Jhon 1:1",
			"The Gospel of Saint Jphn 1:1",
			"The Gospel of Saint Johm 1:1",
			"The Gospel of Saint John 1:1",
			"The Gospel of Saint Jonh 1:1",
			"The Gospel of Saint Joon 1:1",
			"The Gospel of Saint Jhn 1:1",
			"The Gospel of Saint Joh 1:1",
			"The Gospel of Saint Jh 1:1",
			"The Gospel of Saint Jn 1:1",
			"The Gospel of Saint. Jophn 1:1",
			"The Gospel of Saint. Jhhn 1:1",
			"The Gospel of Saint. Jhon 1:1",
			"The Gospel of Saint. Jphn 1:1",
			"The Gospel of Saint. Johm 1:1",
			"The Gospel of Saint. John 1:1",
			"The Gospel of Saint. Jonh 1:1",
			"The Gospel of Saint. Joon 1:1",
			"The Gospel of Saint. Jhn 1:1",
			"The Gospel of Saint. Joh 1:1",
			"The Gospel of Saint. Jh 1:1",
			"The Gospel of Saint. Jn 1:1",
			"The Gospel according to Saint Jophn 1:1",
			"The Gospel according to Saint Jhhn 1:1",
			"The Gospel according to Saint Jhon 1:1",
			"The Gospel according to Saint Jphn 1:1",
			"The Gospel according to Saint Johm 1:1",
			"The Gospel according to Saint John 1:1",
			"The Gospel according to Saint Jonh 1:1",
			"The Gospel according to Saint Joon 1:1",
			"The Gospel according to Saint Jhn 1:1",
			"The Gospel according to Saint Joh 1:1",
			"The Gospel according to Saint Jh 1:1",
			"The Gospel according to Saint Jn 1:1",
			"The Gospel according to Saint. Jophn 1:1",
			"The Gospel according to Saint. Jhhn 1:1",
			"The Gospel according to Saint. Jhon 1:1",
			"The Gospel according to Saint. Jphn 1:1",
			"The Gospel according to Saint. Johm 1:1",
			"The Gospel according to Saint. John 1:1",
			"The Gospel according to Saint. Jonh 1:1",
			"The Gospel according to Saint. Joon 1:1",
			"The Gospel according to Saint. Jhn 1:1",
			"The Gospel according to Saint. Joh 1:1",
			"The Gospel according to Saint. Jh 1:1",
			"The Gospel according to Saint. Jn 1:1",
			"Gospel of Saint Jophn 1:1",
			"Gospel of Saint Jhhn 1:1",
			"Gospel of Saint Jhon 1:1",
			"Gospel of Saint Jphn 1:1",
			"Gospel of Saint Johm 1:1",
			"Gospel of Saint John 1:1",
			"Gospel of Saint Jonh 1:1",
			"Gospel of Saint Joon 1:1",
			"Gospel of Saint Jhn 1:1",
			"Gospel of Saint Joh 1:1",
			"Gospel of Saint Jh 1:1",
			"Gospel of Saint Jn 1:1",
			"Gospel of Saint. Jophn 1:1",
			"Gospel of Saint. Jhhn 1:1",
			"Gospel of Saint. Jhon 1:1",
			"Gospel of Saint. Jphn 1:1",
			"Gospel of Saint. Johm 1:1",
			"Gospel of Saint. John 1:1",
			"Gospel of Saint. Jonh 1:1",
			"Gospel of Saint. Joon 1:1",
			"Gospel of Saint. Jhn 1:1",
			"Gospel of Saint. Joh 1:1",
			"Gospel of Saint. Jh 1:1",
			"Gospel of Saint. Jn 1:1",
			"Gospel according to Saint Jophn 1:1",
			"Gospel according to Saint Jhhn 1:1",
			"Gospel according to Saint Jhon 1:1",
			"Gospel according to Saint Jphn 1:1",
			"Gospel according to Saint Johm 1:1",
			"Gospel according to Saint John 1:1",
			"Gospel according to Saint Jonh 1:1",
			"Gospel according to Saint Joon 1:1",
			"Gospel according to Saint Jhn 1:1",
			"Gospel according to Saint Joh 1:1",
			"Gospel according to Saint Jh 1:1",
			"Gospel according to Saint Jn 1:1",
			"Gospel according to Saint. Jophn 1:1",
			"Gospel according to Saint. Jhhn 1:1",
			"Gospel according to Saint. Jhon 1:1",
			"Gospel according to Saint. Jphn 1:1",
			"Gospel according to Saint. Johm 1:1",
			"Gospel according to Saint. John 1:1",
			"Gospel according to Saint. Jonh 1:1",
			"Gospel according to Saint. Joon 1:1",
			"Gospel according to Saint. Jhn 1:1",
			"Gospel according to Saint. Joh 1:1",
			"Gospel according to Saint. Jh 1:1",
			"Gospel according to Saint. Jn 1:1",
			"The Gospel of St. Jophn 1:1",
			"The Gospel of St. Jhhn 1:1",
			"The Gospel of St. Jhon 1:1",
			"The Gospel of St. Jphn 1:1",
			"The Gospel of St. Johm 1:1",
			"The Gospel of St. John 1:1",
			"The Gospel of St. Jonh 1:1",
			"The Gospel of St. Joon 1:1",
			"The Gospel of St. Jhn 1:1",
			"The Gospel of St. Joh 1:1",
			"The Gospel of St. Jh 1:1",
			"The Gospel of St. Jn 1:1",
			"The Gospel of St Jophn 1:1",
			"The Gospel of St Jhhn 1:1",
			"The Gospel of St Jhon 1:1",
			"The Gospel of St Jphn 1:1",
			"The Gospel of St Johm 1:1",
			"The Gospel of St John 1:1",
			"The Gospel of St Jonh 1:1",
			"The Gospel of St Joon 1:1",
			"The Gospel of St Jhn 1:1",
			"The Gospel of St Joh 1:1",
			"The Gospel of St Jh 1:1",
			"The Gospel of St Jn 1:1",
			"The Gospel according to St. Jophn 1:1",
			"The Gospel according to St. Jhhn 1:1",
			"The Gospel according to St. Jhon 1:1",
			"The Gospel according to St. Jphn 1:1",
			"The Gospel according to St. Johm 1:1",
			"The Gospel according to St. John 1:1",
			"The Gospel according to St. Jonh 1:1",
			"The Gospel according to St. Joon 1:1",
			"The Gospel according to St. Jhn 1:1",
			"The Gospel according to St. Joh 1:1",
			"The Gospel according to St. Jh 1:1",
			"The Gospel according to St. Jn 1:1",
			"The Gospel according to St Jophn 1:1",
			"The Gospel according to St Jhhn 1:1",
			"The Gospel according to St Jhon 1:1",
			"The Gospel according to St Jphn 1:1",
			"The Gospel according to St Johm 1:1",
			"The Gospel according to St John 1:1",
			"The Gospel according to St Jonh 1:1",
			"The Gospel according to St Joon 1:1",
			"The Gospel according to St Jhn 1:1",
			"The Gospel according to St Joh 1:1",
			"The Gospel according to St Jh 1:1",
			"The Gospel according to St Jn 1:1",
			"Gospel of St. Jophn 1:1",
			"Gospel of St. Jhhn 1:1",
			"Gospel of St. Jhon 1:1",
			"Gospel of St. Jphn 1:1",
			"Gospel of St. Johm 1:1",
			"Gospel of St. John 1:1",
			"Gospel of St. Jonh 1:1",
			"Gospel of St. Joon 1:1",
			"Gospel of St. Jhn 1:1",
			"Gospel of St. Joh 1:1",
			"Gospel of St. Jh 1:1",
			"Gospel of St. Jn 1:1",
			"Gospel of St Jophn 1:1",
			"Gospel of St Jhhn 1:1",
			"Gospel of St Jhon 1:1",
			"Gospel of St Jphn 1:1",
			"Gospel of St Johm 1:1",
			"Gospel of St John 1:1",
			"Gospel of St Jonh 1:1",
			"Gospel of St Joon 1:1",
			"Gospel of St Jhn 1:1",
			"Gospel of St Joh 1:1",
			"Gospel of St Jh 1:1",
			"Gospel of St Jn 1:1",
			"Gospel according to St. Jophn 1:1",
			"Gospel according to St. Jhhn 1:1",
			"Gospel according to St. Jhon 1:1",
			"Gospel according to St. Jphn 1:1",
			"Gospel according to St. Johm 1:1",
			"Gospel according to St. John 1:1",
			"Gospel according to St. Jonh 1:1",
			"Gospel according to St. Joon 1:1",
			"Gospel according to St. Jhn 1:1",
			"Gospel according to St. Joh 1:1",
			"Gospel according to St. Jh 1:1",
			"Gospel according to St. Jn 1:1",
			"Gospel according to St Jophn 1:1",
			"Gospel according to St Jhhn 1:1",
			"Gospel according to St Jhon 1:1",
			"Gospel according to St Jphn 1:1",
			"Gospel according to St Johm 1:1",
			"Gospel according to St John 1:1",
			"Gospel according to St Jonh 1:1",
			"Gospel according to St Joon 1:1",
			"Gospel according to St Jhn 1:1",
			"Gospel according to St Joh 1:1",
			"Gospel according to St Jh 1:1",
			"Gospel according to St Jn 1:1",
			"The Gospel of Jophn 1:1",
			"The Gospel of Jhhn 1:1",
			"The Gospel of Jhon 1:1",
			"The Gospel of Jphn 1:1",
			"The Gospel of Johm 1:1",
			"The Gospel of John 1:1",
			"The Gospel of Jonh 1:1",
			"The Gospel of Joon 1:1",
			"The Gospel of Jhn 1:1",
			"The Gospel of Joh 1:1",
			"The Gospel of Jh 1:1",
			"The Gospel of Jn 1:1",
			"The Gospel of. Jophn 1:1",
			"The Gospel of. Jhhn 1:1",
			"The Gospel of. Jhon 1:1",
			"The Gospel of. Jphn 1:1",
			"The Gospel of. Johm 1:1",
			"The Gospel of. John 1:1",
			"The Gospel of. Jonh 1:1",
			"The Gospel of. Joon 1:1",
			"The Gospel of. Jhn 1:1",
			"The Gospel of. Joh 1:1",
			"The Gospel of. Jh 1:1",
			"The Gospel of. Jn 1:1",
			"The Gospel according to Jophn 1:1",
			"The Gospel according to Jhhn 1:1",
			"The Gospel according to Jhon 1:1",
			"The Gospel according to Jphn 1:1",
			"The Gospel according to Johm 1:1",
			"The Gospel according to John 1:1",
			"The Gospel according to Jonh 1:1",
			"The Gospel according to Joon 1:1",
			"The Gospel according to Jhn 1:1",
			"The Gospel according to Joh 1:1",
			"The Gospel according to Jh 1:1",
			"The Gospel according to Jn 1:1",
			"The Gospel according to. Jophn 1:1",
			"The Gospel according to. Jhhn 1:1",
			"The Gospel according to. Jhon 1:1",
			"The Gospel according to. Jphn 1:1",
			"The Gospel according to. Johm 1:1",
			"The Gospel according to. John 1:1",
			"The Gospel according to. Jonh 1:1",
			"The Gospel according to. Joon 1:1",
			"The Gospel according to. Jhn 1:1",
			"The Gospel according to. Joh 1:1",
			"The Gospel according to. Jh 1:1",
			"The Gospel according to. Jn 1:1",
			"Gospel of Jophn 1:1",
			"Gospel of Jhhn 1:1",
			"Gospel of Jhon 1:1",
			"Gospel of Jphn 1:1",
			"Gospel of Johm 1:1",
			"Gospel of John 1:1",
			"Gospel of Jonh 1:1",
			"Gospel of Joon 1:1",
			"Gospel of Jhn 1:1",
			"Gospel of Joh 1:1",
			"Gospel of Jh 1:1",
			"Gospel of Jn 1:1",
			"Gospel of. Jophn 1:1",
			"Gospel of. Jhhn 1:1",
			"Gospel of. Jhon 1:1",
			"Gospel of. Jphn 1:1",
			"Gospel of. Johm 1:1",
			"Gospel of. John 1:1",
			"Gospel of. Jonh 1:1",
			"Gospel of. Joon 1:1",
			"Gospel of. Jhn 1:1",
			"Gospel of. Joh 1:1",
			"Gospel of. Jh 1:1",
			"Gospel of. Jn 1:1",
			"Gospel according to Jophn 1:1",
			"Gospel according to Jhhn 1:1",
			"Gospel according to Jhon 1:1",
			"Gospel according to Jphn 1:1",
			"Gospel according to Johm 1:1",
			"Gospel according to John 1:1",
			"Gospel according to Jonh 1:1",
			"Gospel according to Joon 1:1",
			"Gospel according to Jhn 1:1",
			"Gospel according to Joh 1:1",
			"Gospel according to Jh 1:1",
			"Gospel according to Jn 1:1",
			"Gospel according to. Jophn 1:1",
			"Gospel according to. Jhhn 1:1",
			"Gospel according to. Jhon 1:1",
			"Gospel according to. Jphn 1:1",
			"Gospel according to. Johm 1:1",
			"Gospel according to. John 1:1",
			"Gospel according to. Jonh 1:1",
			"Gospel according to. Joon 1:1",
			"Gospel according to. Jhn 1:1",
			"Gospel according to. Joh 1:1",
			"Gospel according to. Jh 1:1",
			"Gospel according to. Jn 1:1",
			"Saint Jophn 1:1",
			"Saint Jhhn 1:1",
			"Saint Jhon 1:1",
			"Saint Jphn 1:1",
			"Saint Johm 1:1",
			"Saint John 1:1",
			"Saint Jonh 1:1",
			"Saint Joon 1:1",
			"Saint Jhn 1:1",
			"Saint Joh 1:1",
			"Saint Jh 1:1",
			"Saint Jn 1:1",
			"Saint. Jophn 1:1",
			"Saint. Jhhn 1:1",
			"Saint. Jhon 1:1",
			"Saint. Jphn 1:1",
			"Saint. Johm 1:1",
			"Saint. John 1:1",
			"Saint. Jonh 1:1",
			"Saint. Joon 1:1",
			"Saint. Jhn 1:1",
			"Saint. Joh 1:1",
			"Saint. Jh 1:1",
			"Saint. Jn 1:1",
			"St. Jophn 1:1",
			"St. Jhhn 1:1",
			"St. Jhon 1:1",
			"St. Jphn 1:1",
			"St. Johm 1:1",
			"St. John 1:1",
			"St. Jonh 1:1",
			"St. Joon 1:1",
			"St. Jhn 1:1",
			"St. Joh 1:1",
			"St. Jh 1:1",
			"St. Jn 1:1",
			"St Jophn 1:1",
			"St Jhhn 1:1",
			"St Jhon 1:1",
			"St Jphn 1:1",
			"St Johm 1:1",
			"St John 1:1",
			"St Jonh 1:1",
			"St Joon 1:1",
			"St Jhn 1:1",
			"St Joh 1:1",
			"St Jh 1:1",
			"St Jn 1:1",
			"Jophn 1:1",
			"Jhhn 1:1",
			"Jhon 1:1",
			"Jphn 1:1",
			"Johm 1:1",
			"John 1:1",
			"Jonh 1:1",
			"Joon 1:1",
			"Jhn 1:1",
			"Joh 1:1",
			"Jh 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (eng)", () => {
		expect(p.parse("The Acts of the Apostles 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Acts of the Apostles 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Actsss 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Actss 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Acts 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Act 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Ac 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (eng)", () => {
		const samples = [
			"The Acts of the Apostles 1:1",
			"Acts of the Apostles 1:1",
			"Actsss 1:1",
			"Actss 1:1",
			"Acts 1:1",
			"Act 1:1",
			"Ac 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (eng)", () => {
		expect(p.parse("Romands 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Romans 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rpmans 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Roamns 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Romasn 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Roman 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rmns 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Roms 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rmn 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rms 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Ros 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rm 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Ro 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (eng)", () => {
		const samples = [
			"Romands 1:1",
			"Romans 1:1",
			"Rpmans 1:1",
			"Roamns 1:1",
			"Romasn 1:1",
			"Roman 1:1",
			"Rmns 1:1",
			"Roms 1:1",
			"Rmn 1:1",
			"Rms 1:1",
			"Rom 1:1",
			"Ros 1:1",
			"Rm 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (eng)", () => {
		expect(p.parse("1st Coriinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Choranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Chorinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Chorinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Coriinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinathians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinithinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinnthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthiaans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthiains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthianas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthianos 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthoians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corninthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corninthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Cornithaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corrinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corrinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Chorinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Chorithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Chornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corithiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corninthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Cornithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Cornithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Cornthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corrithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corrithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corintions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corithoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Cornithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Cornthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Cornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corithins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Cornthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Coriinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Choranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Chorinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Chorinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Coriinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinathians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinithinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinnthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthiaans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthiains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthianas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthianos 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthoians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corninthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corninthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Cornithaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corrinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corrinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Chorinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Chorithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Chornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corithiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corninthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Cornithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Cornithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Cornthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corrithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corrithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corintions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corithoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Cornithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Cornthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Cornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corithins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Cornthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Coriinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Choranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Chorinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Chorinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Coriinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinathians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinithinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinnthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthiaans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthiains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthianas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthianos 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthoians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corninthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corninthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cornithaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corrinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corrinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Chorinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Chorithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Chornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corithiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corninthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cornithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cornithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cornthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corrithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corrithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corintions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corithoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cornithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cornthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corithins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cornthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Coriinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Choranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Chorinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Chorinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Coriinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinathians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinithinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinnthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthiaans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthiains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthianas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthianos 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthoians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corninthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corninthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Cornithaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corrinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corrinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Chorinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Chorithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Chornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corithiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corninthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Cornithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Cornithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Cornthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corrithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corrithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corintions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corithoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Cornithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Cornthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Cornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corithins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Cornthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Coriinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Choranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Chorinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Chorinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Coriinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinathians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinithinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinnthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthiaans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthiains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthianas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthianos 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthoians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corninthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corninthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Cornithaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corrinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corrinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Chorinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Chorithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Chornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corithiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corninthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Cornithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Cornithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Cornthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corrithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corrithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corintions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corithoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Cornithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Cornthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Cornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corithins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Cornthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Coriinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Choranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Chorinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Chorinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Coriinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinathians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinithinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinnthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthiaans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthiains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthianas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthianos 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthoians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corninthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corninthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Cornithaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corrinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corrinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Chorinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Chorithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Chornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corithiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corninthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Cornithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Cornithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Cornthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corrithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corrithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corintions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corithoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Cornithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Cornthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Cornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corithins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Cornthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Coriinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Choranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Chorinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Chorinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Coriinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinathians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinithinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinnthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthiaans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthiains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthianas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthianos 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthoians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corninthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corninthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Cornithaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corrinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corrinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Chorinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Chorithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Chornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corithiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corninthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Cornithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Cornithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Cornthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corrithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corrithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corintions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corithoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Cornithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Cornthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Cornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corithins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Cornthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Coriinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Choranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Chorinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Chorinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Coriinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinathians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinithinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinnthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthiaans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthiains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthianas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthianos 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthoians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corninthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corninthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Cornithaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corrinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corrinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Chorinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Chorithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Chornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corithiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corninthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Cornithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Cornithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Cornthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corrithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corrithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corintions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corithoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Cornithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Cornthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Cornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corithins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Cornthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Coriinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Choranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Chorinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Chorinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Coriinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinathians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinithinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinnthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthiaans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthiains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthianas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthianos 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthoians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corninthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corninthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Cornithaians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corrinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corrinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Chorinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Chorithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Chornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthinas 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corithiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corninthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Cornithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Cornithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Cornthiians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corrithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corrithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corinthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corintians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corintions 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corithains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corithians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corithoans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Cornithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Cornthains 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Cornthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corithans 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Corithins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Cornthins 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Coranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corint 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corin 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Corth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Cor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Coranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corint 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corin 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Corth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Cor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Coranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corint 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corin 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Corth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Coranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corint 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corin 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Corth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Cor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Coranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corint 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corin 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Corth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Cor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Coranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corint 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corin 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Corth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Cor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Coranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corint 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corin 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Corth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Cor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Coranthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corthians 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corthian 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corinth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corint 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corin 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Corth 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Cor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Cor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1st. Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("First. Co 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (eng)", () => {
		const samples = [
			"1st Coriinthiians 1:1",
			"1st Choranthians 1:1",
			"1st Chorinthains 1:1",
			"1st Chorinthians 1:1",
			"1st Coriinthians 1:1",
			"1st Corinathians 1:1",
			"1st Corinithains 1:1",
			"1st Corinithians 1:1",
			"1st Corinithinas 1:1",
			"1st Corinnthians 1:1",
			"1st Corinthaians 1:1",
			"1st Corinthiaans 1:1",
			"1st Corinthiains 1:1",
			"1st Corinthianas 1:1",
			"1st Corinthianos 1:1",
			"1st Corinthiians 1:1",
			"1st Corinthoians 1:1",
			"1st Corninthains 1:1",
			"1st Corninthians 1:1",
			"1st Cornithaians 1:1",
			"1st Corrinthains 1:1",
			"1st Corrinthians 1:1",
			"1st Chorinthins 1:1",
			"1st Chorithians 1:1",
			"1st Chornthians 1:1",
			"1st Corinithans 1:1",
			"1st Corinthains 1:1",
			"1st Corinthians 1:1",
			"1st Corinthinas 1:1",
			"1st Corinthions 1:1",
			"1st Corinthoans 1:1",
			"1st Corithiians 1:1",
			"1st Corninthans 1:1",
			"1st Cornithains 1:1",
			"1st Cornithians 1:1",
			"1st Cornthiians 1:1",
			"1st Corrithains 1:1",
			"1st Corrithians 1:1",
			"1st Corinthans 1:1",
			"1st Corinthian 1:1",
			"1st Corinthins 1:1",
			"1st Corintians 1:1",
			"1st Corintions 1:1",
			"1st Corithains 1:1",
			"1st Corithians 1:1",
			"1st Corithoans 1:1",
			"1st Cornithans 1:1",
			"1st Cornthains 1:1",
			"1st Cornthians 1:1",
			"1st Corithans 1:1",
			"1st Corithins 1:1",
			"1st Cornthins 1:1",
			"1st. Coriinthiians 1:1",
			"1st. Choranthians 1:1",
			"1st. Chorinthains 1:1",
			"1st. Chorinthians 1:1",
			"1st. Coriinthians 1:1",
			"1st. Corinathians 1:1",
			"1st. Corinithains 1:1",
			"1st. Corinithians 1:1",
			"1st. Corinithinas 1:1",
			"1st. Corinnthians 1:1",
			"1st. Corinthaians 1:1",
			"1st. Corinthiaans 1:1",
			"1st. Corinthiains 1:1",
			"1st. Corinthianas 1:1",
			"1st. Corinthianos 1:1",
			"1st. Corinthiians 1:1",
			"1st. Corinthoians 1:1",
			"1st. Corninthains 1:1",
			"1st. Corninthians 1:1",
			"1st. Cornithaians 1:1",
			"1st. Corrinthains 1:1",
			"1st. Corrinthians 1:1",
			"1st. Chorinthins 1:1",
			"1st. Chorithians 1:1",
			"1st. Chornthians 1:1",
			"1st. Corinithans 1:1",
			"1st. Corinthains 1:1",
			"1st. Corinthians 1:1",
			"1st. Corinthinas 1:1",
			"1st. Corinthions 1:1",
			"1st. Corinthoans 1:1",
			"1st. Corithiians 1:1",
			"1st. Corninthans 1:1",
			"1st. Cornithains 1:1",
			"1st. Cornithians 1:1",
			"1st. Cornthiians 1:1",
			"1st. Corrithains 1:1",
			"1st. Corrithians 1:1",
			"1st. Corinthans 1:1",
			"1st. Corinthian 1:1",
			"1st. Corinthins 1:1",
			"1st. Corintians 1:1",
			"1st. Corintions 1:1",
			"1st. Corithains 1:1",
			"1st. Corithians 1:1",
			"1st. Corithoans 1:1",
			"1st. Cornithans 1:1",
			"1st. Cornthains 1:1",
			"1st. Cornthians 1:1",
			"1st. Corithans 1:1",
			"1st. Corithins 1:1",
			"1st. Cornthins 1:1",
			"1 Coriinthiians 1:1",
			"1 Choranthians 1:1",
			"1 Chorinthains 1:1",
			"1 Chorinthians 1:1",
			"1 Coriinthians 1:1",
			"1 Corinathians 1:1",
			"1 Corinithains 1:1",
			"1 Corinithians 1:1",
			"1 Corinithinas 1:1",
			"1 Corinnthians 1:1",
			"1 Corinthaians 1:1",
			"1 Corinthiaans 1:1",
			"1 Corinthiains 1:1",
			"1 Corinthianas 1:1",
			"1 Corinthianos 1:1",
			"1 Corinthiians 1:1",
			"1 Corinthoians 1:1",
			"1 Corninthains 1:1",
			"1 Corninthians 1:1",
			"1 Cornithaians 1:1",
			"1 Corrinthains 1:1",
			"1 Corrinthians 1:1",
			"1 Chorinthins 1:1",
			"1 Chorithians 1:1",
			"1 Chornthians 1:1",
			"1 Corinithans 1:1",
			"1 Corinthains 1:1",
			"1 Corinthians 1:1",
			"1 Corinthinas 1:1",
			"1 Corinthions 1:1",
			"1 Corinthoans 1:1",
			"1 Corithiians 1:1",
			"1 Corninthans 1:1",
			"1 Cornithains 1:1",
			"1 Cornithians 1:1",
			"1 Cornthiians 1:1",
			"1 Corrithains 1:1",
			"1 Corrithians 1:1",
			"1 Corinthans 1:1",
			"1 Corinthian 1:1",
			"1 Corinthins 1:1",
			"1 Corintians 1:1",
			"1 Corintions 1:1",
			"1 Corithains 1:1",
			"1 Corithians 1:1",
			"1 Corithoans 1:1",
			"1 Cornithans 1:1",
			"1 Cornthains 1:1",
			"1 Cornthians 1:1",
			"1 Corithans 1:1",
			"1 Corithins 1:1",
			"1 Cornthins 1:1",
			"1. Coriinthiians 1:1",
			"1. Choranthians 1:1",
			"1. Chorinthains 1:1",
			"1. Chorinthians 1:1",
			"1. Coriinthians 1:1",
			"1. Corinathians 1:1",
			"1. Corinithains 1:1",
			"1. Corinithians 1:1",
			"1. Corinithinas 1:1",
			"1. Corinnthians 1:1",
			"1. Corinthaians 1:1",
			"1. Corinthiaans 1:1",
			"1. Corinthiains 1:1",
			"1. Corinthianas 1:1",
			"1. Corinthianos 1:1",
			"1. Corinthiians 1:1",
			"1. Corinthoians 1:1",
			"1. Corninthains 1:1",
			"1. Corninthians 1:1",
			"1. Cornithaians 1:1",
			"1. Corrinthains 1:1",
			"1. Corrinthians 1:1",
			"1. Chorinthins 1:1",
			"1. Chorithians 1:1",
			"1. Chornthians 1:1",
			"1. Corinithans 1:1",
			"1. Corinthains 1:1",
			"1. Corinthians 1:1",
			"1. Corinthinas 1:1",
			"1. Corinthions 1:1",
			"1. Corinthoans 1:1",
			"1. Corithiians 1:1",
			"1. Corninthans 1:1",
			"1. Cornithains 1:1",
			"1. Cornithians 1:1",
			"1. Cornthiians 1:1",
			"1. Corrithains 1:1",
			"1. Corrithians 1:1",
			"1. Corinthans 1:1",
			"1. Corinthian 1:1",
			"1. Corinthins 1:1",
			"1. Corintians 1:1",
			"1. Corintions 1:1",
			"1. Corithains 1:1",
			"1. Corithians 1:1",
			"1. Corithoans 1:1",
			"1. Cornithans 1:1",
			"1. Cornthains 1:1",
			"1. Cornthians 1:1",
			"1. Corithans 1:1",
			"1. Corithins 1:1",
			"1. Cornthins 1:1",
			"I Coriinthiians 1:1",
			"I Choranthians 1:1",
			"I Chorinthains 1:1",
			"I Chorinthians 1:1",
			"I Coriinthians 1:1",
			"I Corinathians 1:1",
			"I Corinithains 1:1",
			"I Corinithians 1:1",
			"I Corinithinas 1:1",
			"I Corinnthians 1:1",
			"I Corinthaians 1:1",
			"I Corinthiaans 1:1",
			"I Corinthiains 1:1",
			"I Corinthianas 1:1",
			"I Corinthianos 1:1",
			"I Corinthiians 1:1",
			"I Corinthoians 1:1",
			"I Corninthains 1:1",
			"I Corninthians 1:1",
			"I Cornithaians 1:1",
			"I Corrinthains 1:1",
			"I Corrinthians 1:1",
			"I Chorinthins 1:1",
			"I Chorithians 1:1",
			"I Chornthians 1:1",
			"I Corinithans 1:1",
			"I Corinthains 1:1",
			"I Corinthians 1:1",
			"I Corinthinas 1:1",
			"I Corinthions 1:1",
			"I Corinthoans 1:1",
			"I Corithiians 1:1",
			"I Corninthans 1:1",
			"I Cornithains 1:1",
			"I Cornithians 1:1",
			"I Cornthiians 1:1",
			"I Corrithains 1:1",
			"I Corrithians 1:1",
			"I Corinthans 1:1",
			"I Corinthian 1:1",
			"I Corinthins 1:1",
			"I Corintians 1:1",
			"I Corintions 1:1",
			"I Corithains 1:1",
			"I Corithians 1:1",
			"I Corithoans 1:1",
			"I Cornithans 1:1",
			"I Cornthains 1:1",
			"I Cornthians 1:1",
			"I Corithans 1:1",
			"I Corithins 1:1",
			"I Cornthins 1:1",
			"I. Coriinthiians 1:1",
			"I. Choranthians 1:1",
			"I. Chorinthains 1:1",
			"I. Chorinthians 1:1",
			"I. Coriinthians 1:1",
			"I. Corinathians 1:1",
			"I. Corinithains 1:1",
			"I. Corinithians 1:1",
			"I. Corinithinas 1:1",
			"I. Corinnthians 1:1",
			"I. Corinthaians 1:1",
			"I. Corinthiaans 1:1",
			"I. Corinthiains 1:1",
			"I. Corinthianas 1:1",
			"I. Corinthianos 1:1",
			"I. Corinthiians 1:1",
			"I. Corinthoians 1:1",
			"I. Corninthains 1:1",
			"I. Corninthians 1:1",
			"I. Cornithaians 1:1",
			"I. Corrinthains 1:1",
			"I. Corrinthians 1:1",
			"I. Chorinthins 1:1",
			"I. Chorithians 1:1",
			"I. Chornthians 1:1",
			"I. Corinithans 1:1",
			"I. Corinthains 1:1",
			"I. Corinthians 1:1",
			"I. Corinthinas 1:1",
			"I. Corinthions 1:1",
			"I. Corinthoans 1:1",
			"I. Corithiians 1:1",
			"I. Corninthans 1:1",
			"I. Cornithains 1:1",
			"I. Cornithians 1:1",
			"I. Cornthiians 1:1",
			"I. Corrithains 1:1",
			"I. Corrithians 1:1",
			"I. Corinthans 1:1",
			"I. Corinthian 1:1",
			"I. Corinthins 1:1",
			"I. Corintians 1:1",
			"I. Corintions 1:1",
			"I. Corithains 1:1",
			"I. Corithians 1:1",
			"I. Corithoans 1:1",
			"I. Cornithans 1:1",
			"I. Cornthains 1:1",
			"I. Cornthians 1:1",
			"I. Corithans 1:1",
			"I. Corithins 1:1",
			"I. Cornthins 1:1",
			"First Coriinthiians 1:1",
			"First Choranthians 1:1",
			"First Chorinthains 1:1",
			"First Chorinthians 1:1",
			"First Coriinthians 1:1",
			"First Corinathians 1:1",
			"First Corinithains 1:1",
			"First Corinithians 1:1",
			"First Corinithinas 1:1",
			"First Corinnthians 1:1",
			"First Corinthaians 1:1",
			"First Corinthiaans 1:1",
			"First Corinthiains 1:1",
			"First Corinthianas 1:1",
			"First Corinthianos 1:1",
			"First Corinthiians 1:1",
			"First Corinthoians 1:1",
			"First Corninthains 1:1",
			"First Corninthians 1:1",
			"First Cornithaians 1:1",
			"First Corrinthains 1:1",
			"First Corrinthians 1:1",
			"First Chorinthins 1:1",
			"First Chorithians 1:1",
			"First Chornthians 1:1",
			"First Corinithans 1:1",
			"First Corinthains 1:1",
			"First Corinthians 1:1",
			"First Corinthinas 1:1",
			"First Corinthions 1:1",
			"First Corinthoans 1:1",
			"First Corithiians 1:1",
			"First Corninthans 1:1",
			"First Cornithains 1:1",
			"First Cornithians 1:1",
			"First Cornthiians 1:1",
			"First Corrithains 1:1",
			"First Corrithians 1:1",
			"First Corinthans 1:1",
			"First Corinthian 1:1",
			"First Corinthins 1:1",
			"First Corintians 1:1",
			"First Corintions 1:1",
			"First Corithains 1:1",
			"First Corithians 1:1",
			"First Corithoans 1:1",
			"First Cornithans 1:1",
			"First Cornthains 1:1",
			"First Cornthians 1:1",
			"First Corithans 1:1",
			"First Corithins 1:1",
			"First Cornthins 1:1",
			"First. Coriinthiians 1:1",
			"First. Choranthians 1:1",
			"First. Chorinthains 1:1",
			"First. Chorinthians 1:1",
			"First. Coriinthians 1:1",
			"First. Corinathians 1:1",
			"First. Corinithains 1:1",
			"First. Corinithians 1:1",
			"First. Corinithinas 1:1",
			"First. Corinnthians 1:1",
			"First. Corinthaians 1:1",
			"First. Corinthiaans 1:1",
			"First. Corinthiains 1:1",
			"First. Corinthianas 1:1",
			"First. Corinthianos 1:1",
			"First. Corinthiians 1:1",
			"First. Corinthoians 1:1",
			"First. Corninthains 1:1",
			"First. Corninthians 1:1",
			"First. Cornithaians 1:1",
			"First. Corrinthains 1:1",
			"First. Corrinthians 1:1",
			"First. Chorinthins 1:1",
			"First. Chorithians 1:1",
			"First. Chornthians 1:1",
			"First. Corinithans 1:1",
			"First. Corinthains 1:1",
			"First. Corinthians 1:1",
			"First. Corinthinas 1:1",
			"First. Corinthions 1:1",
			"First. Corinthoans 1:1",
			"First. Corithiians 1:1",
			"First. Corninthans 1:1",
			"First. Cornithains 1:1",
			"First. Cornithians 1:1",
			"First. Cornthiians 1:1",
			"First. Corrithains 1:1",
			"First. Corrithians 1:1",
			"First. Corinthans 1:1",
			"First. Corinthian 1:1",
			"First. Corinthins 1:1",
			"First. Corintians 1:1",
			"First. Corintions 1:1",
			"First. Corithains 1:1",
			"First. Corithians 1:1",
			"First. Corithoans 1:1",
			"First. Cornithans 1:1",
			"First. Cornthains 1:1",
			"First. Cornthians 1:1",
			"First. Corithans 1:1",
			"First. Corithins 1:1",
			"First. Cornthins 1:1",
			"Coriinthiians 1:1",
			"Choranthians 1:1",
			"Chorinthains 1:1",
			"Chorinthians 1:1",
			"Coriinthians 1:1",
			"Corinathians 1:1",
			"Corinithains 1:1",
			"Corinithians 1:1",
			"Corinithinas 1:1",
			"Corinnthians 1:1",
			"Corinthaians 1:1",
			"Corinthiaans 1:1",
			"Corinthiains 1:1",
			"Corinthianas 1:1",
			"Corinthianos 1:1",
			"Corinthiians 1:1",
			"Corinthoians 1:1",
			"Corninthains 1:1",
			"Corninthians 1:1",
			"Cornithaians 1:1",
			"Corrinthains 1:1",
			"Corrinthians 1:1",
			"Chorinthins 1:1",
			"Chorithians 1:1",
			"Chornthians 1:1",
			"Corinithans 1:1",
			"Corinthains 1:1",
			"Corinthians 1:1",
			"Corinthinas 1:1",
			"Corinthions 1:1",
			"Corinthoans 1:1",
			"Corithiians 1:1",
			"Corninthans 1:1",
			"Cornithains 1:1",
			"Cornithians 1:1",
			"Cornthiians 1:1",
			"Corrithains 1:1",
			"Corrithians 1:1",
			"Corinthans 1:1",
			"Corinthian 1:1",
			"Corinthins 1:1",
			"Corintians 1:1",
			"Corintions 1:1",
			"Corithains 1:1",
			"Corithians 1:1",
			"Corithoans 1:1",
			"Cornithans 1:1",
			"Cornthains 1:1",
			"Cornthians 1:1",
			"Corithans 1:1",
			"Corithins 1:1",
			"Cornthins 1:1",
			"1st Coranthians 1:1",
			"1st Corthians 1:1",
			"1st Corthian 1:1",
			"1st Corinth 1:1",
			"1st Corint 1:1",
			"1st Corin 1:1",
			"1st Corth 1:1",
			"1st Cor 1:1",
			"1st. Coranthians 1:1",
			"1st. Corthians 1:1",
			"1st. Corthian 1:1",
			"1st. Corinth 1:1",
			"1st. Corint 1:1",
			"1st. Corin 1:1",
			"1st. Corth 1:1",
			"1st. Cor 1:1",
			"1 Coranthians 1:1",
			"1 Corthians 1:1",
			"1 Corthian 1:1",
			"1 Corinth 1:1",
			"1 Corint 1:1",
			"1 Corin 1:1",
			"1 Corth 1:1",
			"1 Cor 1:1",
			"1. Coranthians 1:1",
			"1. Corthians 1:1",
			"1. Corthian 1:1",
			"1. Corinth 1:1",
			"1. Corint 1:1",
			"1. Corin 1:1",
			"1. Corth 1:1",
			"1. Cor 1:1",
			"I Coranthians 1:1",
			"I Corthians 1:1",
			"I Corthian 1:1",
			"I Corinth 1:1",
			"I Corint 1:1",
			"I Corin 1:1",
			"I Corth 1:1",
			"I Cor 1:1",
			"I. Coranthians 1:1",
			"I. Corthians 1:1",
			"I. Corthian 1:1",
			"I. Corinth 1:1",
			"I. Corint 1:1",
			"I. Corin 1:1",
			"I. Corth 1:1",
			"I. Cor 1:1",
			"First Coranthians 1:1",
			"First Corthians 1:1",
			"First Corthian 1:1",
			"First Corinth 1:1",
			"First Corint 1:1",
			"First Corin 1:1",
			"First Corth 1:1",
			"First Cor 1:1",
			"First. Coranthians 1:1",
			"First. Corthians 1:1",
			"First. Corthian 1:1",
			"First. Corinth 1:1",
			"First. Corint 1:1",
			"First. Corin 1:1",
			"First. Corth 1:1",
			"First. Cor 1:1",
			"1Cor 1:1",
			"1 Co 1:1",
			"1st Co 1:1",
			"1st. Co 1:1",
			"1. Co 1:1",
			"I Co 1:1",
			"I. Co 1:1",
			"First Co 1:1",
			"First. Co 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (eng)", () => {
		expect(p.parse("2nd Coriinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Choranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Chorinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Chorinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Coriinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinathians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinithinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinnthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthiaans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthiains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthianas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthianos 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthoians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corninthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corninthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Cornithaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corrinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corrinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Chorinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Chorithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Chornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corithiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corninthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Cornithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Cornithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Cornthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corrithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corrithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corintions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corithoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Cornithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Cornthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Cornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corithins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Cornthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Coriinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Choranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Chorinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Chorinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Coriinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinathians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinithinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinnthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthiaans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthiains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthianas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthianos 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthoians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corninthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corninthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Cornithaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corrinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corrinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Chorinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Chorithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Chornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corithiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corninthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Cornithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Cornithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Cornthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corrithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corrithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corintions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corithoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Cornithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Cornthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Cornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corithins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Cornthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Coriinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Choranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Chorinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Chorinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Coriinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinathians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinithinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinnthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthiaans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthiains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthianas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthianos 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthoians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corninthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corninthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cornithaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corrinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corrinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Chorinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Chorithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Chornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corithiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corninthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cornithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cornithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cornthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corrithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corrithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corintions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corithoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cornithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cornthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corithins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cornthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Coriinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Choranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Chorinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Chorinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Coriinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinathians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinithinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinnthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthiaans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthiains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthianas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthianos 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthoians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corninthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corninthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Cornithaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corrinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corrinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Chorinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Chorithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Chornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corithiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corninthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Cornithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Cornithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Cornthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corrithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corrithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corintions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corithoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Cornithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Cornthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Cornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corithins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Cornthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Coriinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Choranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Chorinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Chorinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Coriinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinathians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinithinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinnthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthiaans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthiains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthianas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthianos 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthoians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corninthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corninthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Cornithaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corrinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corrinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Chorinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Chorithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Chornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corithiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corninthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Cornithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Cornithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Cornthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corrithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corrithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corintions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corithoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Cornithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Cornthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Cornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corithins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Cornthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Coriinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Choranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Chorinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Chorinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Coriinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinathians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinithinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinnthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthiaans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthiains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthianas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthianos 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthoians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corninthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corninthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Cornithaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corrinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corrinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Chorinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Chorithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Chornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corithiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corninthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Cornithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Cornithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Cornthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corrithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corrithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corintions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corithoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Cornithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Cornthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Cornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corithins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Cornthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Coriinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Choranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Chorinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Chorinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Coriinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinathians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinithinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinnthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthiaans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthiains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthianas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthianos 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthoians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corninthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corninthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Cornithaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corrinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corrinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Chorinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Chorithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Chornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corithiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corninthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Cornithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Cornithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Cornthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corrithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corrithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corintions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corithoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Cornithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Cornthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Cornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corithins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Cornthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Coriinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Choranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Chorinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Chorinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Coriinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinathians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinithinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinnthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthiaans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthiains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthianas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthianos 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthoians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corninthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corninthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Cornithaians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corrinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corrinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Chorinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Chorithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Chornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthinas 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corithiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corninthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Cornithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Cornithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Cornthiians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corrithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corrithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corintians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corintions 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corithains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corithians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corithoans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Cornithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Cornthains 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Cornthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corithans 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corithins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Cornthins 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Coranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corint 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corin 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Corth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Cor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Coranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corint 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corin 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Corth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Cor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Coranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corint 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corin 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Corth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Coranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corint 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corin 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Corth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Cor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Coranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corint 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corin 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Corth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Cor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Coranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corint 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corin 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Corth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Cor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Coranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corint 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corin 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Corth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Cor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Coranthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corthians 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corthian 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corinth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corint 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corin 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Corth 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Cor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Cor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2nd. Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Second. Co 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (eng)", () => {
		const samples = [
			"2nd Coriinthiians 1:1",
			"2nd Choranthians 1:1",
			"2nd Chorinthains 1:1",
			"2nd Chorinthians 1:1",
			"2nd Coriinthians 1:1",
			"2nd Corinathians 1:1",
			"2nd Corinithains 1:1",
			"2nd Corinithians 1:1",
			"2nd Corinithinas 1:1",
			"2nd Corinnthians 1:1",
			"2nd Corinthaians 1:1",
			"2nd Corinthiaans 1:1",
			"2nd Corinthiains 1:1",
			"2nd Corinthianas 1:1",
			"2nd Corinthianos 1:1",
			"2nd Corinthiians 1:1",
			"2nd Corinthoians 1:1",
			"2nd Corninthains 1:1",
			"2nd Corninthians 1:1",
			"2nd Cornithaians 1:1",
			"2nd Corrinthains 1:1",
			"2nd Corrinthians 1:1",
			"2nd Chorinthins 1:1",
			"2nd Chorithians 1:1",
			"2nd Chornthians 1:1",
			"2nd Corinithans 1:1",
			"2nd Corinthains 1:1",
			"2nd Corinthians 1:1",
			"2nd Corinthinas 1:1",
			"2nd Corinthions 1:1",
			"2nd Corinthoans 1:1",
			"2nd Corithiians 1:1",
			"2nd Corninthans 1:1",
			"2nd Cornithains 1:1",
			"2nd Cornithians 1:1",
			"2nd Cornthiians 1:1",
			"2nd Corrithains 1:1",
			"2nd Corrithians 1:1",
			"2nd Corinthans 1:1",
			"2nd Corinthian 1:1",
			"2nd Corinthins 1:1",
			"2nd Corintians 1:1",
			"2nd Corintions 1:1",
			"2nd Corithains 1:1",
			"2nd Corithians 1:1",
			"2nd Corithoans 1:1",
			"2nd Cornithans 1:1",
			"2nd Cornthains 1:1",
			"2nd Cornthians 1:1",
			"2nd Corithans 1:1",
			"2nd Corithins 1:1",
			"2nd Cornthins 1:1",
			"2nd. Coriinthiians 1:1",
			"2nd. Choranthians 1:1",
			"2nd. Chorinthains 1:1",
			"2nd. Chorinthians 1:1",
			"2nd. Coriinthians 1:1",
			"2nd. Corinathians 1:1",
			"2nd. Corinithains 1:1",
			"2nd. Corinithians 1:1",
			"2nd. Corinithinas 1:1",
			"2nd. Corinnthians 1:1",
			"2nd. Corinthaians 1:1",
			"2nd. Corinthiaans 1:1",
			"2nd. Corinthiains 1:1",
			"2nd. Corinthianas 1:1",
			"2nd. Corinthianos 1:1",
			"2nd. Corinthiians 1:1",
			"2nd. Corinthoians 1:1",
			"2nd. Corninthains 1:1",
			"2nd. Corninthians 1:1",
			"2nd. Cornithaians 1:1",
			"2nd. Corrinthains 1:1",
			"2nd. Corrinthians 1:1",
			"2nd. Chorinthins 1:1",
			"2nd. Chorithians 1:1",
			"2nd. Chornthians 1:1",
			"2nd. Corinithans 1:1",
			"2nd. Corinthains 1:1",
			"2nd. Corinthians 1:1",
			"2nd. Corinthinas 1:1",
			"2nd. Corinthions 1:1",
			"2nd. Corinthoans 1:1",
			"2nd. Corithiians 1:1",
			"2nd. Corninthans 1:1",
			"2nd. Cornithains 1:1",
			"2nd. Cornithians 1:1",
			"2nd. Cornthiians 1:1",
			"2nd. Corrithains 1:1",
			"2nd. Corrithians 1:1",
			"2nd. Corinthans 1:1",
			"2nd. Corinthian 1:1",
			"2nd. Corinthins 1:1",
			"2nd. Corintians 1:1",
			"2nd. Corintions 1:1",
			"2nd. Corithains 1:1",
			"2nd. Corithians 1:1",
			"2nd. Corithoans 1:1",
			"2nd. Cornithans 1:1",
			"2nd. Cornthains 1:1",
			"2nd. Cornthians 1:1",
			"2nd. Corithans 1:1",
			"2nd. Corithins 1:1",
			"2nd. Cornthins 1:1",
			"2 Coriinthiians 1:1",
			"2 Choranthians 1:1",
			"2 Chorinthains 1:1",
			"2 Chorinthians 1:1",
			"2 Coriinthians 1:1",
			"2 Corinathians 1:1",
			"2 Corinithains 1:1",
			"2 Corinithians 1:1",
			"2 Corinithinas 1:1",
			"2 Corinnthians 1:1",
			"2 Corinthaians 1:1",
			"2 Corinthiaans 1:1",
			"2 Corinthiains 1:1",
			"2 Corinthianas 1:1",
			"2 Corinthianos 1:1",
			"2 Corinthiians 1:1",
			"2 Corinthoians 1:1",
			"2 Corninthains 1:1",
			"2 Corninthians 1:1",
			"2 Cornithaians 1:1",
			"2 Corrinthains 1:1",
			"2 Corrinthians 1:1",
			"2 Chorinthins 1:1",
			"2 Chorithians 1:1",
			"2 Chornthians 1:1",
			"2 Corinithans 1:1",
			"2 Corinthains 1:1",
			"2 Corinthians 1:1",
			"2 Corinthinas 1:1",
			"2 Corinthions 1:1",
			"2 Corinthoans 1:1",
			"2 Corithiians 1:1",
			"2 Corninthans 1:1",
			"2 Cornithains 1:1",
			"2 Cornithians 1:1",
			"2 Cornthiians 1:1",
			"2 Corrithains 1:1",
			"2 Corrithians 1:1",
			"2 Corinthans 1:1",
			"2 Corinthian 1:1",
			"2 Corinthins 1:1",
			"2 Corintians 1:1",
			"2 Corintions 1:1",
			"2 Corithains 1:1",
			"2 Corithians 1:1",
			"2 Corithoans 1:1",
			"2 Cornithans 1:1",
			"2 Cornthains 1:1",
			"2 Cornthians 1:1",
			"2 Corithans 1:1",
			"2 Corithins 1:1",
			"2 Cornthins 1:1",
			"2. Coriinthiians 1:1",
			"2. Choranthians 1:1",
			"2. Chorinthains 1:1",
			"2. Chorinthians 1:1",
			"2. Coriinthians 1:1",
			"2. Corinathians 1:1",
			"2. Corinithains 1:1",
			"2. Corinithians 1:1",
			"2. Corinithinas 1:1",
			"2. Corinnthians 1:1",
			"2. Corinthaians 1:1",
			"2. Corinthiaans 1:1",
			"2. Corinthiains 1:1",
			"2. Corinthianas 1:1",
			"2. Corinthianos 1:1",
			"2. Corinthiians 1:1",
			"2. Corinthoians 1:1",
			"2. Corninthains 1:1",
			"2. Corninthians 1:1",
			"2. Cornithaians 1:1",
			"2. Corrinthains 1:1",
			"2. Corrinthians 1:1",
			"2. Chorinthins 1:1",
			"2. Chorithians 1:1",
			"2. Chornthians 1:1",
			"2. Corinithans 1:1",
			"2. Corinthains 1:1",
			"2. Corinthians 1:1",
			"2. Corinthinas 1:1",
			"2. Corinthions 1:1",
			"2. Corinthoans 1:1",
			"2. Corithiians 1:1",
			"2. Corninthans 1:1",
			"2. Cornithains 1:1",
			"2. Cornithians 1:1",
			"2. Cornthiians 1:1",
			"2. Corrithains 1:1",
			"2. Corrithians 1:1",
			"2. Corinthans 1:1",
			"2. Corinthian 1:1",
			"2. Corinthins 1:1",
			"2. Corintians 1:1",
			"2. Corintions 1:1",
			"2. Corithains 1:1",
			"2. Corithians 1:1",
			"2. Corithoans 1:1",
			"2. Cornithans 1:1",
			"2. Cornthains 1:1",
			"2. Cornthians 1:1",
			"2. Corithans 1:1",
			"2. Corithins 1:1",
			"2. Cornthins 1:1",
			"II Coriinthiians 1:1",
			"II Choranthians 1:1",
			"II Chorinthains 1:1",
			"II Chorinthians 1:1",
			"II Coriinthians 1:1",
			"II Corinathians 1:1",
			"II Corinithains 1:1",
			"II Corinithians 1:1",
			"II Corinithinas 1:1",
			"II Corinnthians 1:1",
			"II Corinthaians 1:1",
			"II Corinthiaans 1:1",
			"II Corinthiains 1:1",
			"II Corinthianas 1:1",
			"II Corinthianos 1:1",
			"II Corinthiians 1:1",
			"II Corinthoians 1:1",
			"II Corninthains 1:1",
			"II Corninthians 1:1",
			"II Cornithaians 1:1",
			"II Corrinthains 1:1",
			"II Corrinthians 1:1",
			"II Chorinthins 1:1",
			"II Chorithians 1:1",
			"II Chornthians 1:1",
			"II Corinithans 1:1",
			"II Corinthains 1:1",
			"II Corinthians 1:1",
			"II Corinthinas 1:1",
			"II Corinthions 1:1",
			"II Corinthoans 1:1",
			"II Corithiians 1:1",
			"II Corninthans 1:1",
			"II Cornithains 1:1",
			"II Cornithians 1:1",
			"II Cornthiians 1:1",
			"II Corrithains 1:1",
			"II Corrithians 1:1",
			"II Corinthans 1:1",
			"II Corinthian 1:1",
			"II Corinthins 1:1",
			"II Corintians 1:1",
			"II Corintions 1:1",
			"II Corithains 1:1",
			"II Corithians 1:1",
			"II Corithoans 1:1",
			"II Cornithans 1:1",
			"II Cornthains 1:1",
			"II Cornthians 1:1",
			"II Corithans 1:1",
			"II Corithins 1:1",
			"II Cornthins 1:1",
			"II. Coriinthiians 1:1",
			"II. Choranthians 1:1",
			"II. Chorinthains 1:1",
			"II. Chorinthians 1:1",
			"II. Coriinthians 1:1",
			"II. Corinathians 1:1",
			"II. Corinithains 1:1",
			"II. Corinithians 1:1",
			"II. Corinithinas 1:1",
			"II. Corinnthians 1:1",
			"II. Corinthaians 1:1",
			"II. Corinthiaans 1:1",
			"II. Corinthiains 1:1",
			"II. Corinthianas 1:1",
			"II. Corinthianos 1:1",
			"II. Corinthiians 1:1",
			"II. Corinthoians 1:1",
			"II. Corninthains 1:1",
			"II. Corninthians 1:1",
			"II. Cornithaians 1:1",
			"II. Corrinthains 1:1",
			"II. Corrinthians 1:1",
			"II. Chorinthins 1:1",
			"II. Chorithians 1:1",
			"II. Chornthians 1:1",
			"II. Corinithans 1:1",
			"II. Corinthains 1:1",
			"II. Corinthians 1:1",
			"II. Corinthinas 1:1",
			"II. Corinthions 1:1",
			"II. Corinthoans 1:1",
			"II. Corithiians 1:1",
			"II. Corninthans 1:1",
			"II. Cornithains 1:1",
			"II. Cornithians 1:1",
			"II. Cornthiians 1:1",
			"II. Corrithains 1:1",
			"II. Corrithians 1:1",
			"II. Corinthans 1:1",
			"II. Corinthian 1:1",
			"II. Corinthins 1:1",
			"II. Corintians 1:1",
			"II. Corintions 1:1",
			"II. Corithains 1:1",
			"II. Corithians 1:1",
			"II. Corithoans 1:1",
			"II. Cornithans 1:1",
			"II. Cornthains 1:1",
			"II. Cornthians 1:1",
			"II. Corithans 1:1",
			"II. Corithins 1:1",
			"II. Cornthins 1:1",
			"Second Coriinthiians 1:1",
			"Second Choranthians 1:1",
			"Second Chorinthains 1:1",
			"Second Chorinthians 1:1",
			"Second Coriinthians 1:1",
			"Second Corinathians 1:1",
			"Second Corinithains 1:1",
			"Second Corinithians 1:1",
			"Second Corinithinas 1:1",
			"Second Corinnthians 1:1",
			"Second Corinthaians 1:1",
			"Second Corinthiaans 1:1",
			"Second Corinthiains 1:1",
			"Second Corinthianas 1:1",
			"Second Corinthianos 1:1",
			"Second Corinthiians 1:1",
			"Second Corinthoians 1:1",
			"Second Corninthains 1:1",
			"Second Corninthians 1:1",
			"Second Cornithaians 1:1",
			"Second Corrinthains 1:1",
			"Second Corrinthians 1:1",
			"Second Chorinthins 1:1",
			"Second Chorithians 1:1",
			"Second Chornthians 1:1",
			"Second Corinithans 1:1",
			"Second Corinthains 1:1",
			"Second Corinthians 1:1",
			"Second Corinthinas 1:1",
			"Second Corinthions 1:1",
			"Second Corinthoans 1:1",
			"Second Corithiians 1:1",
			"Second Corninthans 1:1",
			"Second Cornithains 1:1",
			"Second Cornithians 1:1",
			"Second Cornthiians 1:1",
			"Second Corrithains 1:1",
			"Second Corrithians 1:1",
			"Second Corinthans 1:1",
			"Second Corinthian 1:1",
			"Second Corinthins 1:1",
			"Second Corintians 1:1",
			"Second Corintions 1:1",
			"Second Corithains 1:1",
			"Second Corithians 1:1",
			"Second Corithoans 1:1",
			"Second Cornithans 1:1",
			"Second Cornthains 1:1",
			"Second Cornthians 1:1",
			"Second Corithans 1:1",
			"Second Corithins 1:1",
			"Second Cornthins 1:1",
			"Second. Coriinthiians 1:1",
			"Second. Choranthians 1:1",
			"Second. Chorinthains 1:1",
			"Second. Chorinthians 1:1",
			"Second. Coriinthians 1:1",
			"Second. Corinathians 1:1",
			"Second. Corinithains 1:1",
			"Second. Corinithians 1:1",
			"Second. Corinithinas 1:1",
			"Second. Corinnthians 1:1",
			"Second. Corinthaians 1:1",
			"Second. Corinthiaans 1:1",
			"Second. Corinthiains 1:1",
			"Second. Corinthianas 1:1",
			"Second. Corinthianos 1:1",
			"Second. Corinthiians 1:1",
			"Second. Corinthoians 1:1",
			"Second. Corninthains 1:1",
			"Second. Corninthians 1:1",
			"Second. Cornithaians 1:1",
			"Second. Corrinthains 1:1",
			"Second. Corrinthians 1:1",
			"Second. Chorinthins 1:1",
			"Second. Chorithians 1:1",
			"Second. Chornthians 1:1",
			"Second. Corinithans 1:1",
			"Second. Corinthains 1:1",
			"Second. Corinthians 1:1",
			"Second. Corinthinas 1:1",
			"Second. Corinthions 1:1",
			"Second. Corinthoans 1:1",
			"Second. Corithiians 1:1",
			"Second. Corninthans 1:1",
			"Second. Cornithains 1:1",
			"Second. Cornithians 1:1",
			"Second. Cornthiians 1:1",
			"Second. Corrithains 1:1",
			"Second. Corrithians 1:1",
			"Second. Corinthans 1:1",
			"Second. Corinthian 1:1",
			"Second. Corinthins 1:1",
			"Second. Corintians 1:1",
			"Second. Corintions 1:1",
			"Second. Corithains 1:1",
			"Second. Corithians 1:1",
			"Second. Corithoans 1:1",
			"Second. Cornithans 1:1",
			"Second. Cornthains 1:1",
			"Second. Cornthians 1:1",
			"Second. Corithans 1:1",
			"Second. Corithins 1:1",
			"Second. Cornthins 1:1",
			"2nd Coranthians 1:1",
			"2nd Corthians 1:1",
			"2nd Corthian 1:1",
			"2nd Corinth 1:1",
			"2nd Corint 1:1",
			"2nd Corin 1:1",
			"2nd Corth 1:1",
			"2nd Cor 1:1",
			"2nd. Coranthians 1:1",
			"2nd. Corthians 1:1",
			"2nd. Corthian 1:1",
			"2nd. Corinth 1:1",
			"2nd. Corint 1:1",
			"2nd. Corin 1:1",
			"2nd. Corth 1:1",
			"2nd. Cor 1:1",
			"2 Coranthians 1:1",
			"2 Corthians 1:1",
			"2 Corthian 1:1",
			"2 Corinth 1:1",
			"2 Corint 1:1",
			"2 Corin 1:1",
			"2 Corth 1:1",
			"2 Cor 1:1",
			"2. Coranthians 1:1",
			"2. Corthians 1:1",
			"2. Corthian 1:1",
			"2. Corinth 1:1",
			"2. Corint 1:1",
			"2. Corin 1:1",
			"2. Corth 1:1",
			"2. Cor 1:1",
			"II Coranthians 1:1",
			"II Corthians 1:1",
			"II Corthian 1:1",
			"II Corinth 1:1",
			"II Corint 1:1",
			"II Corin 1:1",
			"II Corth 1:1",
			"II Cor 1:1",
			"II. Coranthians 1:1",
			"II. Corthians 1:1",
			"II. Corthian 1:1",
			"II. Corinth 1:1",
			"II. Corint 1:1",
			"II. Corin 1:1",
			"II. Corth 1:1",
			"II. Cor 1:1",
			"Second Coranthians 1:1",
			"Second Corthians 1:1",
			"Second Corthian 1:1",
			"Second Corinth 1:1",
			"Second Corint 1:1",
			"Second Corin 1:1",
			"Second Corth 1:1",
			"Second Cor 1:1",
			"Second. Coranthians 1:1",
			"Second. Corthians 1:1",
			"Second. Corthian 1:1",
			"Second. Corinth 1:1",
			"Second. Corint 1:1",
			"Second. Corin 1:1",
			"Second. Corth 1:1",
			"Second. Cor 1:1",
			"2Cor 1:1",
			"2 Co 1:1",
			"2nd Co 1:1",
			"2nd. Co 1:1",
			"2. Co 1:1",
			"II Co 1:1",
			"II. Co 1:1",
			"Second Co 1:1",
			"Second. Co 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (eng)", () => {
		expect(p.parse("Co 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Callossians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Calassians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Calassions 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Callasians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Callasions 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Callosians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Callosions 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Calossians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Calossions 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colassians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colassions 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Collasians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Collasions 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Collosians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Collosions 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colossians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colossions 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Calasians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Calasions 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Calosians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Calosions 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colasians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colasions 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colosians 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colosions 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colossans 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Colossian 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Coloss 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Col 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (eng)", () => {
		const samples = [
			"Co 1:1",
			"Callossians 1:1",
			"Calassians 1:1",
			"Calassions 1:1",
			"Callasians 1:1",
			"Callasions 1:1",
			"Callosians 1:1",
			"Callosions 1:1",
			"Calossians 1:1",
			"Calossions 1:1",
			"Colassians 1:1",
			"Colassions 1:1",
			"Collasians 1:1",
			"Collasions 1:1",
			"Collosians 1:1",
			"Collosions 1:1",
			"Colossians 1:1",
			"Colossions 1:1",
			"Calasians 1:1",
			"Calasions 1:1",
			"Calosians 1:1",
			"Calosions 1:1",
			"Colasians 1:1",
			"Colasions 1:1",
			"Colosians 1:1",
			"Colosions 1:1",
			"Colossans 1:1",
			"Colossian 1:1",
			"Coloss 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (eng)", () => {
		expect(p.parse("Galataians 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galataions 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiaans 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiains 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatianas 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatianis 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiians 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiions 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatinans 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatioans 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galationas 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galationns 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gallatians 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gallations 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galataans 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatains 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galataons 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatians 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatiins 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatinas 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galations 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatoans 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gallatins 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatans 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatian 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatias 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatins 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatios 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatons 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatas 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatns 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galat 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gala 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Ga 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gl 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (eng)", () => {
		const samples = [
			"Galataians 1:1",
			"Galataions 1:1",
			"Galatiaans 1:1",
			"Galatiains 1:1",
			"Galatianas 1:1",
			"Galatianis 1:1",
			"Galatiians 1:1",
			"Galatiions 1:1",
			"Galatinans 1:1",
			"Galatioans 1:1",
			"Galationas 1:1",
			"Galationns 1:1",
			"Gallatians 1:1",
			"Gallations 1:1",
			"Galataans 1:1",
			"Galatains 1:1",
			"Galataons 1:1",
			"Galatians 1:1",
			"Galatiins 1:1",
			"Galatinas 1:1",
			"Galations 1:1",
			"Galatoans 1:1",
			"Gallatins 1:1",
			"Galatans 1:1",
			"Galatian 1:1",
			"Galatias 1:1",
			"Galatins 1:1",
			"Galatios 1:1",
			"Galatons 1:1",
			"Galatas 1:1",
			"Galatns 1:1",
			"Galat 1:1",
			"Gala 1:1",
			"Gal 1:1",
			"Ga 1:1",
			"Gl 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (eng)", () => {
		expect(p.parse("Epehesians 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Esphesians 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ehpesians 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ehpisians 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephesians 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephisians 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephesains 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephesiand 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephesions 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Epesians 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephesian 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephisian 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephesain 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephsians 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephsian 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephes 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephe 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ephs 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ehp 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eph 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ep 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (eng)", () => {
		const samples = [
			"Epehesians 1:1",
			"Esphesians 1:1",
			"Ehpesians 1:1",
			"Ehpisians 1:1",
			"Ephesians 1:1",
			"Ephisians 1:1",
			"Ephesains 1:1",
			"Ephesiand 1:1",
			"Ephesions 1:1",
			"Epesians 1:1",
			"Ephesian 1:1",
			"Ephisian 1:1",
			"Ephesain 1:1",
			"Ephsians 1:1",
			"Ephsian 1:1",
			"Ephes 1:1",
			"Ephe 1:1",
			"Ephs 1:1",
			"Ehp 1:1",
			"Eph 1:1",
			"Ep 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (eng)", () => {
		expect(p.parse("Phillippiains 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillippieans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillippiians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipppians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philllipiians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philllippians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippaians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippiaans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippiains 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippiians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipppians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipaians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipiaans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipiains 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipieans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipiians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillippains 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillippeans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillippians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philllipians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philllppians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipaians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipiians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippains 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippeans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippiens 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipppian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipains 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipeans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipiens 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillippans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillippean 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillippian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillippins 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philllipian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philllpians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillppians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philppiians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philpppians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipains 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipeans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipiens 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippean 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippins 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipain 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipean 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipins 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillpians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillpiens 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillppian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philppians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phlippians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipain 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipens 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipins 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippan 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philippin 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillipan 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillpans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillpian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philpains 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philpeans 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philpians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philppian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phlipians 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipan 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philpian 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philpins 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philipp 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phillip 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philpan 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philip 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philli 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philpp 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phlipp 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phili 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Philp 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phlip 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phlpp 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phil 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phlp 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Php 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (eng)", () => {
		const samples = [
			"Phillippiains 1:1",
			"Phillippieans 1:1",
			"Phillippiians 1:1",
			"Phillipppians 1:1",
			"Philllipiians 1:1",
			"Philllippians 1:1",
			"Philippaians 1:1",
			"Philippiaans 1:1",
			"Philippiains 1:1",
			"Philippiians 1:1",
			"Philipppians 1:1",
			"Phillipaians 1:1",
			"Phillipiaans 1:1",
			"Phillipiains 1:1",
			"Phillipieans 1:1",
			"Phillipiians 1:1",
			"Phillippains 1:1",
			"Phillippeans 1:1",
			"Phillippians 1:1",
			"Philllipians 1:1",
			"Philllppians 1:1",
			"Philipaians 1:1",
			"Philipiians 1:1",
			"Philippains 1:1",
			"Philippeans 1:1",
			"Philippians 1:1",
			"Philippiens 1:1",
			"Philipppian 1:1",
			"Phillipains 1:1",
			"Phillipeans 1:1",
			"Phillipians 1:1",
			"Phillipiens 1:1",
			"Phillippans 1:1",
			"Phillippean 1:1",
			"Phillippian 1:1",
			"Phillippins 1:1",
			"Philllipian 1:1",
			"Philllpians 1:1",
			"Phillppians 1:1",
			"Philppiians 1:1",
			"Philpppians 1:1",
			"Philipains 1:1",
			"Philipeans 1:1",
			"Philipians 1:1",
			"Philipiens 1:1",
			"Philippans 1:1",
			"Philippean 1:1",
			"Philippian 1:1",
			"Philippins 1:1",
			"Phillipain 1:1",
			"Phillipans 1:1",
			"Phillipean 1:1",
			"Phillipian 1:1",
			"Phillipins 1:1",
			"Phillpians 1:1",
			"Phillpiens 1:1",
			"Phillppian 1:1",
			"Philppians 1:1",
			"Phlippians 1:1",
			"Philipain 1:1",
			"Philipans 1:1",
			"Philipens 1:1",
			"Philipian 1:1",
			"Philipins 1:1",
			"Philippan 1:1",
			"Philippin 1:1",
			"Phillipan 1:1",
			"Phillpans 1:1",
			"Phillpian 1:1",
			"Philpains 1:1",
			"Philpeans 1:1",
			"Philpians 1:1",
			"Philppian 1:1",
			"Phlipians 1:1",
			"Philipan 1:1",
			"Philpian 1:1",
			"Philpins 1:1",
			"Philipp 1:1",
			"Phillip 1:1",
			"Philpan 1:1",
			"Philip 1:1",
			"Philli 1:1",
			"Philpp 1:1",
			"Phlipp 1:1",
			"Phili 1:1",
			"Philp 1:1",
			"Phlip 1:1",
			"Phlpp 1:1",
			"Phil 1:1",
			"Phlp 1:1",
			"Phi 1:1",
			"Php 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (eng)", () => {
		expect(p.parse("1st Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessaloniciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonaians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessaloniaans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessaloniions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonioans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonoians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesaloniians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessaloneans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonoans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Theselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Theselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonain 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessalonion 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessolonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Theselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessaloniciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonaians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessaloniaans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessaloniions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonioans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonoians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesaloniians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessaloneans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonoans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Theselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Theselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonain 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessalonion 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessolonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Theselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessaloniciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonaians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessaloniaans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessaloniions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonioans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonoians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesaloniians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessaloneans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonoans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Theselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Theselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonain 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessalonion 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessolonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Theselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessaloniciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonaians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessaloniaans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessaloniions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonioans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonoians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesaloniians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessaloneans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonoans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Theselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Theselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonain 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessalonion 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessolonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Theselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessaloniciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonaians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessaloniaans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessaloniions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonioans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonoians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesaloniians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessaloneans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonoans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Theselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Theselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonain 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessalonion 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessolonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Theselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessaloniciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonaians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessaloniaans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessaloniions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonioans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonoians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesaloniians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessaloneans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonoans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Theselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Theselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonain 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessalonion 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessolonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Theselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessaloniciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonaians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessaloniaans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessaloniions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonioans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonoians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesaloniians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessaloneans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonoans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Theselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Theselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonain 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessalonion 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessolonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Theselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessaloniciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonaians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessaloniaans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessaloniions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonioans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonoians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesaloniians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessaloneans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonoans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Theselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Theselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonain 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessalonion 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessolonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Theselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonicians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessaloniciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonaians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonciens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessaloniaans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessaloniions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonioans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonoians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thesallonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thesalonicans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thesaloniians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessaloneans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonoans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thesselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thesselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thesalonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thesalonions 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Theselonains 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Theselonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thesolonians 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonain 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonans 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessalonion 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thesselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thessolonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thesalonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thesalonins 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Theselonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Thesolonian 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thessaloniens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thesss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thsss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Thss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Ths 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st Th 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thessaloniens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thesss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thsss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Thss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Ths 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1st. Th 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thessaloniens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thesss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thsss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Ths 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Th 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thessaloniens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thesss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thsss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Thss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Ths 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Th 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thessaloniens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thesss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thsss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Thss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Ths 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Th 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thessaloniens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thesss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thsss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Thss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Ths 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Th 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thessaloniens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thesss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thsss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Thss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Ths 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First Th 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thessaloniens 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thesss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thsss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Thss 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Ths 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("First. Th 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thess 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (eng)", () => {
		const samples = [
			"1st Thessalonicians 1:1",
			"1st Thessaloniciens 1:1",
			"1st Thessallonians 1:1",
			"1st Thessalonaians 1:1",
			"1st Thessalonciens 1:1",
			"1st Thessaloniaans 1:1",
			"1st Thessalonicans 1:1",
			"1st Thessaloniions 1:1",
			"1st Thessalonioans 1:1",
			"1st Thessalonoians 1:1",
			"1st Thesallonians 1:1",
			"1st Thesalonicans 1:1",
			"1st Thesaloniians 1:1",
			"1st Thessalonains 1:1",
			"1st Thessaloneans 1:1",
			"1st Thessalonians 1:1",
			"1st Thessalonions 1:1",
			"1st Thessalonoans 1:1",
			"1st Thesselonains 1:1",
			"1st Thesselonians 1:1",
			"1st Thessolonians 1:1",
			"1st Thesalonians 1:1",
			"1st Thesalonions 1:1",
			"1st Theselonains 1:1",
			"1st Theselonians 1:1",
			"1st Thesolonians 1:1",
			"1st Thessalonain 1:1",
			"1st Thessalonans 1:1",
			"1st Thessalonian 1:1",
			"1st Thessalonins 1:1",
			"1st Thessalonion 1:1",
			"1st Thesselonian 1:1",
			"1st Thessolonian 1:1",
			"1st Thessolonins 1:1",
			"1st Thesalonian 1:1",
			"1st Thesalonins 1:1",
			"1st Theselonian 1:1",
			"1st Thesolonian 1:1",
			"1st. Thessalonicians 1:1",
			"1st. Thessaloniciens 1:1",
			"1st. Thessallonians 1:1",
			"1st. Thessalonaians 1:1",
			"1st. Thessalonciens 1:1",
			"1st. Thessaloniaans 1:1",
			"1st. Thessalonicans 1:1",
			"1st. Thessaloniions 1:1",
			"1st. Thessalonioans 1:1",
			"1st. Thessalonoians 1:1",
			"1st. Thesallonians 1:1",
			"1st. Thesalonicans 1:1",
			"1st. Thesaloniians 1:1",
			"1st. Thessalonains 1:1",
			"1st. Thessaloneans 1:1",
			"1st. Thessalonians 1:1",
			"1st. Thessalonions 1:1",
			"1st. Thessalonoans 1:1",
			"1st. Thesselonains 1:1",
			"1st. Thesselonians 1:1",
			"1st. Thessolonians 1:1",
			"1st. Thesalonians 1:1",
			"1st. Thesalonions 1:1",
			"1st. Theselonains 1:1",
			"1st. Theselonians 1:1",
			"1st. Thesolonians 1:1",
			"1st. Thessalonain 1:1",
			"1st. Thessalonans 1:1",
			"1st. Thessalonian 1:1",
			"1st. Thessalonins 1:1",
			"1st. Thessalonion 1:1",
			"1st. Thesselonian 1:1",
			"1st. Thessolonian 1:1",
			"1st. Thessolonins 1:1",
			"1st. Thesalonian 1:1",
			"1st. Thesalonins 1:1",
			"1st. Theselonian 1:1",
			"1st. Thesolonian 1:1",
			"1 Thessalonicians 1:1",
			"1 Thessaloniciens 1:1",
			"1 Thessallonians 1:1",
			"1 Thessalonaians 1:1",
			"1 Thessalonciens 1:1",
			"1 Thessaloniaans 1:1",
			"1 Thessalonicans 1:1",
			"1 Thessaloniions 1:1",
			"1 Thessalonioans 1:1",
			"1 Thessalonoians 1:1",
			"1 Thesallonians 1:1",
			"1 Thesalonicans 1:1",
			"1 Thesaloniians 1:1",
			"1 Thessalonains 1:1",
			"1 Thessaloneans 1:1",
			"1 Thessalonians 1:1",
			"1 Thessalonions 1:1",
			"1 Thessalonoans 1:1",
			"1 Thesselonains 1:1",
			"1 Thesselonians 1:1",
			"1 Thessolonians 1:1",
			"1 Thesalonians 1:1",
			"1 Thesalonions 1:1",
			"1 Theselonains 1:1",
			"1 Theselonians 1:1",
			"1 Thesolonians 1:1",
			"1 Thessalonain 1:1",
			"1 Thessalonans 1:1",
			"1 Thessalonian 1:1",
			"1 Thessalonins 1:1",
			"1 Thessalonion 1:1",
			"1 Thesselonian 1:1",
			"1 Thessolonian 1:1",
			"1 Thessolonins 1:1",
			"1 Thesalonian 1:1",
			"1 Thesalonins 1:1",
			"1 Theselonian 1:1",
			"1 Thesolonian 1:1",
			"1. Thessalonicians 1:1",
			"1. Thessaloniciens 1:1",
			"1. Thessallonians 1:1",
			"1. Thessalonaians 1:1",
			"1. Thessalonciens 1:1",
			"1. Thessaloniaans 1:1",
			"1. Thessalonicans 1:1",
			"1. Thessaloniions 1:1",
			"1. Thessalonioans 1:1",
			"1. Thessalonoians 1:1",
			"1. Thesallonians 1:1",
			"1. Thesalonicans 1:1",
			"1. Thesaloniians 1:1",
			"1. Thessalonains 1:1",
			"1. Thessaloneans 1:1",
			"1. Thessalonians 1:1",
			"1. Thessalonions 1:1",
			"1. Thessalonoans 1:1",
			"1. Thesselonains 1:1",
			"1. Thesselonians 1:1",
			"1. Thessolonians 1:1",
			"1. Thesalonians 1:1",
			"1. Thesalonions 1:1",
			"1. Theselonains 1:1",
			"1. Theselonians 1:1",
			"1. Thesolonians 1:1",
			"1. Thessalonain 1:1",
			"1. Thessalonans 1:1",
			"1. Thessalonian 1:1",
			"1. Thessalonins 1:1",
			"1. Thessalonion 1:1",
			"1. Thesselonian 1:1",
			"1. Thessolonian 1:1",
			"1. Thessolonins 1:1",
			"1. Thesalonian 1:1",
			"1. Thesalonins 1:1",
			"1. Theselonian 1:1",
			"1. Thesolonian 1:1",
			"I Thessalonicians 1:1",
			"I Thessaloniciens 1:1",
			"I Thessallonians 1:1",
			"I Thessalonaians 1:1",
			"I Thessalonciens 1:1",
			"I Thessaloniaans 1:1",
			"I Thessalonicans 1:1",
			"I Thessaloniions 1:1",
			"I Thessalonioans 1:1",
			"I Thessalonoians 1:1",
			"I Thesallonians 1:1",
			"I Thesalonicans 1:1",
			"I Thesaloniians 1:1",
			"I Thessalonains 1:1",
			"I Thessaloneans 1:1",
			"I Thessalonians 1:1",
			"I Thessalonions 1:1",
			"I Thessalonoans 1:1",
			"I Thesselonains 1:1",
			"I Thesselonians 1:1",
			"I Thessolonians 1:1",
			"I Thesalonians 1:1",
			"I Thesalonions 1:1",
			"I Theselonains 1:1",
			"I Theselonians 1:1",
			"I Thesolonians 1:1",
			"I Thessalonain 1:1",
			"I Thessalonans 1:1",
			"I Thessalonian 1:1",
			"I Thessalonins 1:1",
			"I Thessalonion 1:1",
			"I Thesselonian 1:1",
			"I Thessolonian 1:1",
			"I Thessolonins 1:1",
			"I Thesalonian 1:1",
			"I Thesalonins 1:1",
			"I Theselonian 1:1",
			"I Thesolonian 1:1",
			"I. Thessalonicians 1:1",
			"I. Thessaloniciens 1:1",
			"I. Thessallonians 1:1",
			"I. Thessalonaians 1:1",
			"I. Thessalonciens 1:1",
			"I. Thessaloniaans 1:1",
			"I. Thessalonicans 1:1",
			"I. Thessaloniions 1:1",
			"I. Thessalonioans 1:1",
			"I. Thessalonoians 1:1",
			"I. Thesallonians 1:1",
			"I. Thesalonicans 1:1",
			"I. Thesaloniians 1:1",
			"I. Thessalonains 1:1",
			"I. Thessaloneans 1:1",
			"I. Thessalonians 1:1",
			"I. Thessalonions 1:1",
			"I. Thessalonoans 1:1",
			"I. Thesselonains 1:1",
			"I. Thesselonians 1:1",
			"I. Thessolonians 1:1",
			"I. Thesalonians 1:1",
			"I. Thesalonions 1:1",
			"I. Theselonains 1:1",
			"I. Theselonians 1:1",
			"I. Thesolonians 1:1",
			"I. Thessalonain 1:1",
			"I. Thessalonans 1:1",
			"I. Thessalonian 1:1",
			"I. Thessalonins 1:1",
			"I. Thessalonion 1:1",
			"I. Thesselonian 1:1",
			"I. Thessolonian 1:1",
			"I. Thessolonins 1:1",
			"I. Thesalonian 1:1",
			"I. Thesalonins 1:1",
			"I. Theselonian 1:1",
			"I. Thesolonian 1:1",
			"First Thessalonicians 1:1",
			"First Thessaloniciens 1:1",
			"First Thessallonians 1:1",
			"First Thessalonaians 1:1",
			"First Thessalonciens 1:1",
			"First Thessaloniaans 1:1",
			"First Thessalonicans 1:1",
			"First Thessaloniions 1:1",
			"First Thessalonioans 1:1",
			"First Thessalonoians 1:1",
			"First Thesallonians 1:1",
			"First Thesalonicans 1:1",
			"First Thesaloniians 1:1",
			"First Thessalonains 1:1",
			"First Thessaloneans 1:1",
			"First Thessalonians 1:1",
			"First Thessalonions 1:1",
			"First Thessalonoans 1:1",
			"First Thesselonains 1:1",
			"First Thesselonians 1:1",
			"First Thessolonians 1:1",
			"First Thesalonians 1:1",
			"First Thesalonions 1:1",
			"First Theselonains 1:1",
			"First Theselonians 1:1",
			"First Thesolonians 1:1",
			"First Thessalonain 1:1",
			"First Thessalonans 1:1",
			"First Thessalonian 1:1",
			"First Thessalonins 1:1",
			"First Thessalonion 1:1",
			"First Thesselonian 1:1",
			"First Thessolonian 1:1",
			"First Thessolonins 1:1",
			"First Thesalonian 1:1",
			"First Thesalonins 1:1",
			"First Theselonian 1:1",
			"First Thesolonian 1:1",
			"First. Thessalonicians 1:1",
			"First. Thessaloniciens 1:1",
			"First. Thessallonians 1:1",
			"First. Thessalonaians 1:1",
			"First. Thessalonciens 1:1",
			"First. Thessaloniaans 1:1",
			"First. Thessalonicans 1:1",
			"First. Thessaloniions 1:1",
			"First. Thessalonioans 1:1",
			"First. Thessalonoians 1:1",
			"First. Thesallonians 1:1",
			"First. Thesalonicans 1:1",
			"First. Thesaloniians 1:1",
			"First. Thessalonains 1:1",
			"First. Thessaloneans 1:1",
			"First. Thessalonians 1:1",
			"First. Thessalonions 1:1",
			"First. Thessalonoans 1:1",
			"First. Thesselonains 1:1",
			"First. Thesselonians 1:1",
			"First. Thessolonians 1:1",
			"First. Thesalonians 1:1",
			"First. Thesalonions 1:1",
			"First. Theselonains 1:1",
			"First. Theselonians 1:1",
			"First. Thesolonians 1:1",
			"First. Thessalonain 1:1",
			"First. Thessalonans 1:1",
			"First. Thessalonian 1:1",
			"First. Thessalonins 1:1",
			"First. Thessalonion 1:1",
			"First. Thesselonian 1:1",
			"First. Thessolonian 1:1",
			"First. Thessolonins 1:1",
			"First. Thesalonian 1:1",
			"First. Thesalonins 1:1",
			"First. Theselonian 1:1",
			"First. Thesolonian 1:1",
			"Thessalonicians 1:1",
			"Thessaloniciens 1:1",
			"Thessallonians 1:1",
			"Thessalonaians 1:1",
			"Thessalonciens 1:1",
			"Thessaloniaans 1:1",
			"Thessalonicans 1:1",
			"Thessaloniions 1:1",
			"Thessalonioans 1:1",
			"Thessalonoians 1:1",
			"Thesallonians 1:1",
			"Thesalonicans 1:1",
			"Thesaloniians 1:1",
			"Thessalonains 1:1",
			"Thessaloneans 1:1",
			"Thessalonians 1:1",
			"Thessalonions 1:1",
			"Thessalonoans 1:1",
			"Thesselonains 1:1",
			"Thesselonians 1:1",
			"Thessolonians 1:1",
			"Thesalonians 1:1",
			"Thesalonions 1:1",
			"Theselonains 1:1",
			"Theselonians 1:1",
			"Thesolonians 1:1",
			"Thessalonain 1:1",
			"Thessalonans 1:1",
			"Thessalonian 1:1",
			"Thessalonins 1:1",
			"Thessalonion 1:1",
			"Thesselonian 1:1",
			"Thessolonian 1:1",
			"Thessolonins 1:1",
			"Thesalonian 1:1",
			"Thesalonins 1:1",
			"Theselonian 1:1",
			"Thesolonian 1:1",
			"1st Thessaloniens 1:1",
			"1st Thesss 1:1",
			"1st Thess 1:1",
			"1st Thsss 1:1",
			"1st Thes 1:1",
			"1st Thss 1:1",
			"1st Ths 1:1",
			"1st Th 1:1",
			"1st. Thessaloniens 1:1",
			"1st. Thesss 1:1",
			"1st. Thess 1:1",
			"1st. Thsss 1:1",
			"1st. Thes 1:1",
			"1st. Thss 1:1",
			"1st. Ths 1:1",
			"1st. Th 1:1",
			"1 Thessaloniens 1:1",
			"1 Thesss 1:1",
			"1 Thess 1:1",
			"1 Thsss 1:1",
			"1 Thes 1:1",
			"1 Thss 1:1",
			"1 Ths 1:1",
			"1 Th 1:1",
			"1. Thessaloniens 1:1",
			"1. Thesss 1:1",
			"1. Thess 1:1",
			"1. Thsss 1:1",
			"1. Thes 1:1",
			"1. Thss 1:1",
			"1. Ths 1:1",
			"1. Th 1:1",
			"I Thessaloniens 1:1",
			"I Thesss 1:1",
			"I Thess 1:1",
			"I Thsss 1:1",
			"I Thes 1:1",
			"I Thss 1:1",
			"I Ths 1:1",
			"I Th 1:1",
			"I. Thessaloniens 1:1",
			"I. Thesss 1:1",
			"I. Thess 1:1",
			"I. Thsss 1:1",
			"I. Thes 1:1",
			"I. Thss 1:1",
			"I. Ths 1:1",
			"I. Th 1:1",
			"First Thessaloniens 1:1",
			"First Thesss 1:1",
			"First Thess 1:1",
			"First Thsss 1:1",
			"First Thes 1:1",
			"First Thss 1:1",
			"First Ths 1:1",
			"First Th 1:1",
			"First. Thessaloniens 1:1",
			"First. Thesss 1:1",
			"First. Thess 1:1",
			"First. Thsss 1:1",
			"First. Thes 1:1",
			"First. Thss 1:1",
			"First. Ths 1:1",
			"First. Th 1:1",
			"1Thess 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (eng)", () => {
		expect(p.parse("2nd Thessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessaloniciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonaians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessaloniaans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessaloniions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonioans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonoians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesaloniians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessaloneans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonoans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Theselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Theselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonain 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessalonion 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessolonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Theselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessaloniciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonaians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessaloniaans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessaloniions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonioans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonoians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesaloniians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessaloneans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonoans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Theselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Theselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonain 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessalonion 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessolonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Theselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessaloniciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonaians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessaloniaans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessaloniions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonioans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonoians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesaloniians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessaloneans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonoans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Theselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Theselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonain 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessalonion 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessolonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Theselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessaloniciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonaians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessaloniaans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessaloniions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonioans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonoians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesaloniians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessaloneans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonoans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Theselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Theselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonain 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessalonion 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessolonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Theselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessaloniciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonaians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessaloniaans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessaloniions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonioans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonoians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesaloniians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessaloneans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonoans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Theselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Theselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonain 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessalonion 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessolonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Theselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessaloniciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonaians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessaloniaans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessaloniions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonioans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonoians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesaloniians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessaloneans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonoans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Theselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Theselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonain 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessalonion 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessolonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Theselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessaloniciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonaians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessaloniaans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessaloniions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonioans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonoians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesaloniians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessaloneans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonoans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Theselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Theselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonain 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessalonion 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessolonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Theselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonicians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessaloniciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonaians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonciens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessaloniaans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessaloniions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonioans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonoians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesallonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesalonicans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesaloniians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessaloneans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonoans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesalonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesalonions 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Theselonains 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Theselonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesolonians 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonain 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonans 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessalonion 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessolonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesalonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesalonins 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Theselonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesolonian 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thessaloniens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thesss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thsss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Thss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Ths 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd Th 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thessaloniens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thesss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thsss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Thss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Ths 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2nd. Th 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thessaloniens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thesss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thsss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Ths 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Th 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thessaloniens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thesss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thsss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Thss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Ths 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Th 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thessaloniens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thesss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thsss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Thss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Ths 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Th 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thessaloniens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thesss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thsss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Thss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Ths 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Th 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thessaloniens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thesss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thsss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Thss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Ths 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second Th 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thessaloniens 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thesss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thsss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Thss 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Ths 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("Second. Th 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thess 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (eng)", () => {
		const samples = [
			"2nd Thessalonicians 1:1",
			"2nd Thessaloniciens 1:1",
			"2nd Thessallonians 1:1",
			"2nd Thessalonaians 1:1",
			"2nd Thessalonciens 1:1",
			"2nd Thessaloniaans 1:1",
			"2nd Thessalonicans 1:1",
			"2nd Thessaloniions 1:1",
			"2nd Thessalonioans 1:1",
			"2nd Thessalonoians 1:1",
			"2nd Thesallonians 1:1",
			"2nd Thesalonicans 1:1",
			"2nd Thesaloniians 1:1",
			"2nd Thessalonains 1:1",
			"2nd Thessaloneans 1:1",
			"2nd Thessalonians 1:1",
			"2nd Thessalonions 1:1",
			"2nd Thessalonoans 1:1",
			"2nd Thesselonains 1:1",
			"2nd Thesselonians 1:1",
			"2nd Thessolonians 1:1",
			"2nd Thesalonians 1:1",
			"2nd Thesalonions 1:1",
			"2nd Theselonains 1:1",
			"2nd Theselonians 1:1",
			"2nd Thesolonians 1:1",
			"2nd Thessalonain 1:1",
			"2nd Thessalonans 1:1",
			"2nd Thessalonian 1:1",
			"2nd Thessalonins 1:1",
			"2nd Thessalonion 1:1",
			"2nd Thesselonian 1:1",
			"2nd Thessolonian 1:1",
			"2nd Thessolonins 1:1",
			"2nd Thesalonian 1:1",
			"2nd Thesalonins 1:1",
			"2nd Theselonian 1:1",
			"2nd Thesolonian 1:1",
			"2nd. Thessalonicians 1:1",
			"2nd. Thessaloniciens 1:1",
			"2nd. Thessallonians 1:1",
			"2nd. Thessalonaians 1:1",
			"2nd. Thessalonciens 1:1",
			"2nd. Thessaloniaans 1:1",
			"2nd. Thessalonicans 1:1",
			"2nd. Thessaloniions 1:1",
			"2nd. Thessalonioans 1:1",
			"2nd. Thessalonoians 1:1",
			"2nd. Thesallonians 1:1",
			"2nd. Thesalonicans 1:1",
			"2nd. Thesaloniians 1:1",
			"2nd. Thessalonains 1:1",
			"2nd. Thessaloneans 1:1",
			"2nd. Thessalonians 1:1",
			"2nd. Thessalonions 1:1",
			"2nd. Thessalonoans 1:1",
			"2nd. Thesselonains 1:1",
			"2nd. Thesselonians 1:1",
			"2nd. Thessolonians 1:1",
			"2nd. Thesalonians 1:1",
			"2nd. Thesalonions 1:1",
			"2nd. Theselonains 1:1",
			"2nd. Theselonians 1:1",
			"2nd. Thesolonians 1:1",
			"2nd. Thessalonain 1:1",
			"2nd. Thessalonans 1:1",
			"2nd. Thessalonian 1:1",
			"2nd. Thessalonins 1:1",
			"2nd. Thessalonion 1:1",
			"2nd. Thesselonian 1:1",
			"2nd. Thessolonian 1:1",
			"2nd. Thessolonins 1:1",
			"2nd. Thesalonian 1:1",
			"2nd. Thesalonins 1:1",
			"2nd. Theselonian 1:1",
			"2nd. Thesolonian 1:1",
			"2 Thessalonicians 1:1",
			"2 Thessaloniciens 1:1",
			"2 Thessallonians 1:1",
			"2 Thessalonaians 1:1",
			"2 Thessalonciens 1:1",
			"2 Thessaloniaans 1:1",
			"2 Thessalonicans 1:1",
			"2 Thessaloniions 1:1",
			"2 Thessalonioans 1:1",
			"2 Thessalonoians 1:1",
			"2 Thesallonians 1:1",
			"2 Thesalonicans 1:1",
			"2 Thesaloniians 1:1",
			"2 Thessalonains 1:1",
			"2 Thessaloneans 1:1",
			"2 Thessalonians 1:1",
			"2 Thessalonions 1:1",
			"2 Thessalonoans 1:1",
			"2 Thesselonains 1:1",
			"2 Thesselonians 1:1",
			"2 Thessolonians 1:1",
			"2 Thesalonians 1:1",
			"2 Thesalonions 1:1",
			"2 Theselonains 1:1",
			"2 Theselonians 1:1",
			"2 Thesolonians 1:1",
			"2 Thessalonain 1:1",
			"2 Thessalonans 1:1",
			"2 Thessalonian 1:1",
			"2 Thessalonins 1:1",
			"2 Thessalonion 1:1",
			"2 Thesselonian 1:1",
			"2 Thessolonian 1:1",
			"2 Thessolonins 1:1",
			"2 Thesalonian 1:1",
			"2 Thesalonins 1:1",
			"2 Theselonian 1:1",
			"2 Thesolonian 1:1",
			"2. Thessalonicians 1:1",
			"2. Thessaloniciens 1:1",
			"2. Thessallonians 1:1",
			"2. Thessalonaians 1:1",
			"2. Thessalonciens 1:1",
			"2. Thessaloniaans 1:1",
			"2. Thessalonicans 1:1",
			"2. Thessaloniions 1:1",
			"2. Thessalonioans 1:1",
			"2. Thessalonoians 1:1",
			"2. Thesallonians 1:1",
			"2. Thesalonicans 1:1",
			"2. Thesaloniians 1:1",
			"2. Thessalonains 1:1",
			"2. Thessaloneans 1:1",
			"2. Thessalonians 1:1",
			"2. Thessalonions 1:1",
			"2. Thessalonoans 1:1",
			"2. Thesselonains 1:1",
			"2. Thesselonians 1:1",
			"2. Thessolonians 1:1",
			"2. Thesalonians 1:1",
			"2. Thesalonions 1:1",
			"2. Theselonains 1:1",
			"2. Theselonians 1:1",
			"2. Thesolonians 1:1",
			"2. Thessalonain 1:1",
			"2. Thessalonans 1:1",
			"2. Thessalonian 1:1",
			"2. Thessalonins 1:1",
			"2. Thessalonion 1:1",
			"2. Thesselonian 1:1",
			"2. Thessolonian 1:1",
			"2. Thessolonins 1:1",
			"2. Thesalonian 1:1",
			"2. Thesalonins 1:1",
			"2. Theselonian 1:1",
			"2. Thesolonian 1:1",
			"II Thessalonicians 1:1",
			"II Thessaloniciens 1:1",
			"II Thessallonians 1:1",
			"II Thessalonaians 1:1",
			"II Thessalonciens 1:1",
			"II Thessaloniaans 1:1",
			"II Thessalonicans 1:1",
			"II Thessaloniions 1:1",
			"II Thessalonioans 1:1",
			"II Thessalonoians 1:1",
			"II Thesallonians 1:1",
			"II Thesalonicans 1:1",
			"II Thesaloniians 1:1",
			"II Thessalonains 1:1",
			"II Thessaloneans 1:1",
			"II Thessalonians 1:1",
			"II Thessalonions 1:1",
			"II Thessalonoans 1:1",
			"II Thesselonains 1:1",
			"II Thesselonians 1:1",
			"II Thessolonians 1:1",
			"II Thesalonians 1:1",
			"II Thesalonions 1:1",
			"II Theselonains 1:1",
			"II Theselonians 1:1",
			"II Thesolonians 1:1",
			"II Thessalonain 1:1",
			"II Thessalonans 1:1",
			"II Thessalonian 1:1",
			"II Thessalonins 1:1",
			"II Thessalonion 1:1",
			"II Thesselonian 1:1",
			"II Thessolonian 1:1",
			"II Thessolonins 1:1",
			"II Thesalonian 1:1",
			"II Thesalonins 1:1",
			"II Theselonian 1:1",
			"II Thesolonian 1:1",
			"II. Thessalonicians 1:1",
			"II. Thessaloniciens 1:1",
			"II. Thessallonians 1:1",
			"II. Thessalonaians 1:1",
			"II. Thessalonciens 1:1",
			"II. Thessaloniaans 1:1",
			"II. Thessalonicans 1:1",
			"II. Thessaloniions 1:1",
			"II. Thessalonioans 1:1",
			"II. Thessalonoians 1:1",
			"II. Thesallonians 1:1",
			"II. Thesalonicans 1:1",
			"II. Thesaloniians 1:1",
			"II. Thessalonains 1:1",
			"II. Thessaloneans 1:1",
			"II. Thessalonians 1:1",
			"II. Thessalonions 1:1",
			"II. Thessalonoans 1:1",
			"II. Thesselonains 1:1",
			"II. Thesselonians 1:1",
			"II. Thessolonians 1:1",
			"II. Thesalonians 1:1",
			"II. Thesalonions 1:1",
			"II. Theselonains 1:1",
			"II. Theselonians 1:1",
			"II. Thesolonians 1:1",
			"II. Thessalonain 1:1",
			"II. Thessalonans 1:1",
			"II. Thessalonian 1:1",
			"II. Thessalonins 1:1",
			"II. Thessalonion 1:1",
			"II. Thesselonian 1:1",
			"II. Thessolonian 1:1",
			"II. Thessolonins 1:1",
			"II. Thesalonian 1:1",
			"II. Thesalonins 1:1",
			"II. Theselonian 1:1",
			"II. Thesolonian 1:1",
			"Second Thessalonicians 1:1",
			"Second Thessaloniciens 1:1",
			"Second Thessallonians 1:1",
			"Second Thessalonaians 1:1",
			"Second Thessalonciens 1:1",
			"Second Thessaloniaans 1:1",
			"Second Thessalonicans 1:1",
			"Second Thessaloniions 1:1",
			"Second Thessalonioans 1:1",
			"Second Thessalonoians 1:1",
			"Second Thesallonians 1:1",
			"Second Thesalonicans 1:1",
			"Second Thesaloniians 1:1",
			"Second Thessalonains 1:1",
			"Second Thessaloneans 1:1",
			"Second Thessalonians 1:1",
			"Second Thessalonions 1:1",
			"Second Thessalonoans 1:1",
			"Second Thesselonains 1:1",
			"Second Thesselonians 1:1",
			"Second Thessolonians 1:1",
			"Second Thesalonians 1:1",
			"Second Thesalonions 1:1",
			"Second Theselonains 1:1",
			"Second Theselonians 1:1",
			"Second Thesolonians 1:1",
			"Second Thessalonain 1:1",
			"Second Thessalonans 1:1",
			"Second Thessalonian 1:1",
			"Second Thessalonins 1:1",
			"Second Thessalonion 1:1",
			"Second Thesselonian 1:1",
			"Second Thessolonian 1:1",
			"Second Thessolonins 1:1",
			"Second Thesalonian 1:1",
			"Second Thesalonins 1:1",
			"Second Theselonian 1:1",
			"Second Thesolonian 1:1",
			"Second. Thessalonicians 1:1",
			"Second. Thessaloniciens 1:1",
			"Second. Thessallonians 1:1",
			"Second. Thessalonaians 1:1",
			"Second. Thessalonciens 1:1",
			"Second. Thessaloniaans 1:1",
			"Second. Thessalonicans 1:1",
			"Second. Thessaloniions 1:1",
			"Second. Thessalonioans 1:1",
			"Second. Thessalonoians 1:1",
			"Second. Thesallonians 1:1",
			"Second. Thesalonicans 1:1",
			"Second. Thesaloniians 1:1",
			"Second. Thessalonains 1:1",
			"Second. Thessaloneans 1:1",
			"Second. Thessalonians 1:1",
			"Second. Thessalonions 1:1",
			"Second. Thessalonoans 1:1",
			"Second. Thesselonains 1:1",
			"Second. Thesselonians 1:1",
			"Second. Thessolonians 1:1",
			"Second. Thesalonians 1:1",
			"Second. Thesalonions 1:1",
			"Second. Theselonains 1:1",
			"Second. Theselonians 1:1",
			"Second. Thesolonians 1:1",
			"Second. Thessalonain 1:1",
			"Second. Thessalonans 1:1",
			"Second. Thessalonian 1:1",
			"Second. Thessalonins 1:1",
			"Second. Thessalonion 1:1",
			"Second. Thesselonian 1:1",
			"Second. Thessolonian 1:1",
			"Second. Thessolonins 1:1",
			"Second. Thesalonian 1:1",
			"Second. Thesalonins 1:1",
			"Second. Theselonian 1:1",
			"Second. Thesolonian 1:1",
			"2nd Thessaloniens 1:1",
			"2nd Thesss 1:1",
			"2nd Thess 1:1",
			"2nd Thsss 1:1",
			"2nd Thes 1:1",
			"2nd Thss 1:1",
			"2nd Ths 1:1",
			"2nd Th 1:1",
			"2nd. Thessaloniens 1:1",
			"2nd. Thesss 1:1",
			"2nd. Thess 1:1",
			"2nd. Thsss 1:1",
			"2nd. Thes 1:1",
			"2nd. Thss 1:1",
			"2nd. Ths 1:1",
			"2nd. Th 1:1",
			"2 Thessaloniens 1:1",
			"2 Thesss 1:1",
			"2 Thess 1:1",
			"2 Thsss 1:1",
			"2 Thes 1:1",
			"2 Thss 1:1",
			"2 Ths 1:1",
			"2 Th 1:1",
			"2. Thessaloniens 1:1",
			"2. Thesss 1:1",
			"2. Thess 1:1",
			"2. Thsss 1:1",
			"2. Thes 1:1",
			"2. Thss 1:1",
			"2. Ths 1:1",
			"2. Th 1:1",
			"II Thessaloniens 1:1",
			"II Thesss 1:1",
			"II Thess 1:1",
			"II Thsss 1:1",
			"II Thes 1:1",
			"II Thss 1:1",
			"II Ths 1:1",
			"II Th 1:1",
			"II. Thessaloniens 1:1",
			"II. Thesss 1:1",
			"II. Thess 1:1",
			"II. Thsss 1:1",
			"II. Thes 1:1",
			"II. Thss 1:1",
			"II. Ths 1:1",
			"II. Th 1:1",
			"Second Thessaloniens 1:1",
			"Second Thesss 1:1",
			"Second Thess 1:1",
			"Second Thsss 1:1",
			"Second Thes 1:1",
			"Second Thss 1:1",
			"Second Ths 1:1",
			"Second Th 1:1",
			"Second. Thessaloniens 1:1",
			"Second. Thesss 1:1",
			"Second. Thess 1:1",
			"Second. Thsss 1:1",
			"Second. Thes 1:1",
			"Second. Thss 1:1",
			"Second. Ths 1:1",
			"Second. Th 1:1",
			"2Thess 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (eng)", () => {
		expect(p.parse("1st Timothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st Timoth 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st. Timothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st. Timoth 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timoth 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timoth 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timoth 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timoth 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First Timothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First Timoth 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First. Timothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First. Timoth 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Timothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Timoth 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st Thimothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st Thimoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st Tomothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st Timoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st Tm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st. Thimothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st. Thimoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st. Tomothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st. Timoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st. Tm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Thimothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Thimoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tomothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Thimothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Thimoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tomothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Thimothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Thimoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Tomothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Tm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Thimothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Thimoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Tomothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Tm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First Thimothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First Thimoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First Tomothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First Timoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First Tm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First. Thimothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First. Thimoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First. Tomothy 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First. Timoty 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First. Tm 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1st. Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("First. Ti 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (eng)", () => {
		const samples = [
			"1st Timothy 1:1",
			"1st Timoth 1:1",
			"1st. Timothy 1:1",
			"1st. Timoth 1:1",
			"1 Timothy 1:1",
			"1 Timoth 1:1",
			"1. Timothy 1:1",
			"1. Timoth 1:1",
			"I Timothy 1:1",
			"I Timoth 1:1",
			"I. Timothy 1:1",
			"I. Timoth 1:1",
			"First Timothy 1:1",
			"First Timoth 1:1",
			"First. Timothy 1:1",
			"First. Timoth 1:1",
			"Timothy 1:1",
			"Timoth 1:1",
			"1st Thimothy 1:1",
			"1st Thimoty 1:1",
			"1st Tomothy 1:1",
			"1st Timoty 1:1",
			"1st Tim 1:1",
			"1st Tm 1:1",
			"1st. Thimothy 1:1",
			"1st. Thimoty 1:1",
			"1st. Tomothy 1:1",
			"1st. Timoty 1:1",
			"1st. Tim 1:1",
			"1st. Tm 1:1",
			"1 Thimothy 1:1",
			"1 Thimoty 1:1",
			"1 Tomothy 1:1",
			"1 Timoty 1:1",
			"1 Tim 1:1",
			"1 Tm 1:1",
			"1. Thimothy 1:1",
			"1. Thimoty 1:1",
			"1. Tomothy 1:1",
			"1. Timoty 1:1",
			"1. Tim 1:1",
			"1. Tm 1:1",
			"I Thimothy 1:1",
			"I Thimoty 1:1",
			"I Tomothy 1:1",
			"I Timoty 1:1",
			"I Tim 1:1",
			"I Tm 1:1",
			"I. Thimothy 1:1",
			"I. Thimoty 1:1",
			"I. Tomothy 1:1",
			"I. Timoty 1:1",
			"I. Tim 1:1",
			"I. Tm 1:1",
			"First Thimothy 1:1",
			"First Thimoty 1:1",
			"First Tomothy 1:1",
			"First Timoty 1:1",
			"First Tim 1:1",
			"First Tm 1:1",
			"First. Thimothy 1:1",
			"First. Thimoty 1:1",
			"First. Tomothy 1:1",
			"First. Timoty 1:1",
			"First. Tim 1:1",
			"First. Tm 1:1",
			"1Tim 1:1",
			"1 Ti 1:1",
			"1st Ti 1:1",
			"1st. Ti 1:1",
			"1. Ti 1:1",
			"I Ti 1:1",
			"I. Ti 1:1",
			"First Ti 1:1",
			"First. Ti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (eng)", () => {
		expect(p.parse("2nd Timothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd Timoth 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd. Timothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd. Timoth 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timoth 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timoth 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timoth 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timoth 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second Timothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second Timoth 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second. Timothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second. Timoth 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd Thimothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd Thimoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd Tomothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd Timoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd Tm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd. Thimothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd. Thimoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd. Tomothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd. Timoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd. Tm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Thimothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Thimoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tomothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Thimothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Thimoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tomothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Thimothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Thimoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tomothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Thimothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Thimoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tomothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second Thimothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second Thimoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second Tomothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second Timoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second Tm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second. Thimothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second. Thimoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second. Tomothy 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second. Timoty 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second. Tm 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2nd. Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Second. Ti 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (eng)", () => {
		const samples = [
			"2nd Timothy 1:1",
			"2nd Timoth 1:1",
			"2nd. Timothy 1:1",
			"2nd. Timoth 1:1",
			"2 Timothy 1:1",
			"2 Timoth 1:1",
			"2. Timothy 1:1",
			"2. Timoth 1:1",
			"II Timothy 1:1",
			"II Timoth 1:1",
			"II. Timothy 1:1",
			"II. Timoth 1:1",
			"Second Timothy 1:1",
			"Second Timoth 1:1",
			"Second. Timothy 1:1",
			"Second. Timoth 1:1",
			"2nd Thimothy 1:1",
			"2nd Thimoty 1:1",
			"2nd Tomothy 1:1",
			"2nd Timoty 1:1",
			"2nd Tim 1:1",
			"2nd Tm 1:1",
			"2nd. Thimothy 1:1",
			"2nd. Thimoty 1:1",
			"2nd. Tomothy 1:1",
			"2nd. Timoty 1:1",
			"2nd. Tim 1:1",
			"2nd. Tm 1:1",
			"2 Thimothy 1:1",
			"2 Thimoty 1:1",
			"2 Tomothy 1:1",
			"2 Timoty 1:1",
			"2 Tim 1:1",
			"2 Tm 1:1",
			"2. Thimothy 1:1",
			"2. Thimoty 1:1",
			"2. Tomothy 1:1",
			"2. Timoty 1:1",
			"2. Tim 1:1",
			"2. Tm 1:1",
			"II Thimothy 1:1",
			"II Thimoty 1:1",
			"II Tomothy 1:1",
			"II Timoty 1:1",
			"II Tim 1:1",
			"II Tm 1:1",
			"II. Thimothy 1:1",
			"II. Thimoty 1:1",
			"II. Tomothy 1:1",
			"II. Timoty 1:1",
			"II. Tim 1:1",
			"II. Tm 1:1",
			"Second Thimothy 1:1",
			"Second Thimoty 1:1",
			"Second Tomothy 1:1",
			"Second Timoty 1:1",
			"Second Tim 1:1",
			"Second Tm 1:1",
			"Second. Thimothy 1:1",
			"Second. Thimoty 1:1",
			"Second. Tomothy 1:1",
			"Second. Timoty 1:1",
			"Second. Tim 1:1",
			"Second. Tm 1:1",
			"2Tim 1:1",
			"2 Ti 1:1",
			"2nd Ti 1:1",
			"2nd. Ti 1:1",
			"2. Ti 1:1",
			"II Ti 1:1",
			"II. Ti 1:1",
			"Second Ti 1:1",
			"Second. Ti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (eng)", () => {
		expect(p.parse("Ti 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tit 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (eng)", () => {
		const samples = [
			"Ti 1:1",
			"Titus 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (eng)", () => {
		expect(p.parse("Philemon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phlemon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phlimon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Philem 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phile 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phlmn 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phlm 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phmn 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (eng)", () => {
		const samples = [
			"Philemon 1:1",
			"Phlemon 1:1",
			"Phlimon 1:1",
			"Philem 1:1",
			"Phile 1:1",
			"Phlmn 1:1",
			"Phlm 1:1",
			"Phmn 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (eng)", () => {
		expect(p.parse("Heebrewws 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hewbrewws 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hwebrewws 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hwwbrewws 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebrewws 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heebrews 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hewbrews 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hwbrewws 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hwebrews 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hwwbrews 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hbrewws 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heberws 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebewes 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebewrs 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebewws 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebrews 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebrrws 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebrwes 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebwers 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebwres 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hwbrews 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hbrews 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebres 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebrew 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebrws 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hebrs 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heb 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (eng)", () => {
		const samples = [
			"Heebrewws 1:1",
			"Hewbrewws 1:1",
			"Hwebrewws 1:1",
			"Hwwbrewws 1:1",
			"Hebrewws 1:1",
			"Heebrews 1:1",
			"Hewbrews 1:1",
			"Hwbrewws 1:1",
			"Hwebrews 1:1",
			"Hwwbrews 1:1",
			"Hbrewws 1:1",
			"Heberws 1:1",
			"Hebewes 1:1",
			"Hebewrs 1:1",
			"Hebewws 1:1",
			"Hebrews 1:1",
			"Hebrrws 1:1",
			"Hebrwes 1:1",
			"Hebwers 1:1",
			"Hebwres 1:1",
			"Hwbrews 1:1",
			"Hbrews 1:1",
			"Hebres 1:1",
			"Hebrew 1:1",
			"Hebrws 1:1",
			"Hebrs 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (eng)", () => {
		expect(p.parse("James 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jame 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jam 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jas 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jms 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Ja 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jm 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (eng)", () => {
		const samples = [
			"James 1:1",
			"Jame 1:1",
			"Jam 1:1",
			"Jas 1:1",
			"Jms 1:1",
			"Ja 1:1",
			"Jm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (eng)", () => {
		expect(p.parse("1st Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st. Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First. Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Peter 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st Pete 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st Petr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st Per 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st Ptr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st P 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st. Pete 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st. Petr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st. Per 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st. Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st. Ptr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st. Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st. Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1st. P 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pete 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Petr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Per 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Ptr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 P 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pete 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Petr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Per 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Ptr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. P 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Pete 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Petr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Per 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Ptr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I P 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Pete 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Petr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Per 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Ptr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. P 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First Pete 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First Petr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First Per 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First Ptr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First P 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First. Pete 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First. Petr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First. Per 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First. Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First. Ptr 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First. Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First. Pt 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("First. P 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pet 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (eng)", () => {
		const samples = [
			"1st Peter 1:1",
			"1st. Peter 1:1",
			"1 Peter 1:1",
			"1. Peter 1:1",
			"I Peter 1:1",
			"I. Peter 1:1",
			"First Peter 1:1",
			"First. Peter 1:1",
			"Peter 1:1",
			"1st Pete 1:1",
			"1st Petr 1:1",
			"1st Per 1:1",
			"1st Pet 1:1",
			"1st Ptr 1:1",
			"1st Pe 1:1",
			"1st Pt 1:1",
			"1st P 1:1",
			"1st. Pete 1:1",
			"1st. Petr 1:1",
			"1st. Per 1:1",
			"1st. Pet 1:1",
			"1st. Ptr 1:1",
			"1st. Pe 1:1",
			"1st. Pt 1:1",
			"1st. P 1:1",
			"1 Pete 1:1",
			"1 Petr 1:1",
			"1 Per 1:1",
			"1 Pet 1:1",
			"1 Ptr 1:1",
			"1 Pe 1:1",
			"1 Pt 1:1",
			"1 P 1:1",
			"1. Pete 1:1",
			"1. Petr 1:1",
			"1. Per 1:1",
			"1. Pet 1:1",
			"1. Ptr 1:1",
			"1. Pe 1:1",
			"1. Pt 1:1",
			"1. P 1:1",
			"I Pete 1:1",
			"I Petr 1:1",
			"I Per 1:1",
			"I Pet 1:1",
			"I Ptr 1:1",
			"I Pe 1:1",
			"I Pt 1:1",
			"I P 1:1",
			"I. Pete 1:1",
			"I. Petr 1:1",
			"I. Per 1:1",
			"I. Pet 1:1",
			"I. Ptr 1:1",
			"I. Pe 1:1",
			"I. Pt 1:1",
			"I. P 1:1",
			"First Pete 1:1",
			"First Petr 1:1",
			"First Per 1:1",
			"First Pet 1:1",
			"First Ptr 1:1",
			"First Pe 1:1",
			"First Pt 1:1",
			"First P 1:1",
			"First. Pete 1:1",
			"First. Petr 1:1",
			"First. Per 1:1",
			"First. Pet 1:1",
			"First. Ptr 1:1",
			"First. Pe 1:1",
			"First. Pt 1:1",
			"First. P 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (eng)", () => {
		expect(p.parse("2nd Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd. Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second. Peter 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd Pete 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd Petr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd Per 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd Ptr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd P 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd. Pete 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd. Petr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd. Per 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd. Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd. Ptr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd. Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd. Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2nd. P 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pete 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Petr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Per 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Ptr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 P 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pete 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Petr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Per 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Ptr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. P 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pete 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Petr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Per 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Ptr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II P 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pete 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Petr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Per 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Ptr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. P 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second Pete 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second Petr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second Per 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second Ptr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second P 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second. Pete 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second. Petr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second. Per 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second. Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second. Ptr 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second. Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second. Pt 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("Second. P 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pet 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (eng)", () => {
		const samples = [
			"2nd Peter 1:1",
			"2nd. Peter 1:1",
			"2 Peter 1:1",
			"2. Peter 1:1",
			"II Peter 1:1",
			"II. Peter 1:1",
			"Second Peter 1:1",
			"Second. Peter 1:1",
			"2nd Pete 1:1",
			"2nd Petr 1:1",
			"2nd Per 1:1",
			"2nd Pet 1:1",
			"2nd Ptr 1:1",
			"2nd Pe 1:1",
			"2nd Pt 1:1",
			"2nd P 1:1",
			"2nd. Pete 1:1",
			"2nd. Petr 1:1",
			"2nd. Per 1:1",
			"2nd. Pet 1:1",
			"2nd. Ptr 1:1",
			"2nd. Pe 1:1",
			"2nd. Pt 1:1",
			"2nd. P 1:1",
			"2 Pete 1:1",
			"2 Petr 1:1",
			"2 Per 1:1",
			"2 Pet 1:1",
			"2 Ptr 1:1",
			"2 Pe 1:1",
			"2 Pt 1:1",
			"2 P 1:1",
			"2. Pete 1:1",
			"2. Petr 1:1",
			"2. Per 1:1",
			"2. Pet 1:1",
			"2. Ptr 1:1",
			"2. Pe 1:1",
			"2. Pt 1:1",
			"2. P 1:1",
			"II Pete 1:1",
			"II Petr 1:1",
			"II Per 1:1",
			"II Pet 1:1",
			"II Ptr 1:1",
			"II Pe 1:1",
			"II Pt 1:1",
			"II P 1:1",
			"II. Pete 1:1",
			"II. Petr 1:1",
			"II. Per 1:1",
			"II. Pet 1:1",
			"II. Ptr 1:1",
			"II. Pe 1:1",
			"II. Pt 1:1",
			"II. P 1:1",
			"Second Pete 1:1",
			"Second Petr 1:1",
			"Second Per 1:1",
			"Second Pet 1:1",
			"Second Ptr 1:1",
			"Second Pe 1:1",
			"Second Pt 1:1",
			"Second P 1:1",
			"Second. Pete 1:1",
			"Second. Petr 1:1",
			"Second. Per 1:1",
			"Second. Pet 1:1",
			"Second. Ptr 1:1",
			"Second. Pe 1:1",
			"Second. Pt 1:1",
			"Second. P 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (eng)", () => {
		expect(p.parse("Jude 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jde 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (eng)", () => {
		const samples = [
			"Jude 1:1",
			"Jde 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Tob (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (eng)", () => {
		expect(p.parse("Tobias 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tobit 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tobi 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tobt 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tob 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tb 1:1").osis()).toEqual("Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (eng)", () => {
		const samples = [
			"Tobias 1:1",
			"Tobit 1:1",
			"Tobi 1:1",
			"Tobt 1:1",
			"Tob 1:1",
			"Tb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jdt (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (eng)", () => {
		expect(p.parse("Judith 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Jdith 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Judth 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Judit 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Jdth 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Jdit 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Judt 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Jdt 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Jth 1:1").osis()).toEqual("Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (eng)", () => {
		const samples = [
			"Judith 1:1",
			"Jdith 1:1",
			"Judth 1:1",
			"Judit 1:1",
			"Jdth 1:1",
			"Jdit 1:1",
			"Judt 1:1",
			"Jdt 1:1",
			"Jth 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bar (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (eng)", () => {
		expect(p.parse("Baruch 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Bar 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Br 1:1").osis()).toEqual("Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (eng)", () => {
		const samples = [
			"Baruch 1:1",
			"Bar 1:1",
			"Br 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sus (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (eng)", () => {
		expect(p.parse("Shoshana 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Susannah 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Susanna 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Sus 1:1").osis()).toEqual("Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (eng)", () => {
		const samples = [
			"Shoshana 1:1",
			"Susannah 1:1",
			"Susanna 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Macc (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (eng)", () => {
		expect(p.parse("1st Maccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Maccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabbbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabbbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabbeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Maccc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Macc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st Mac 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabbbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabbbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabbeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Maccc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Macc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1st. Mac 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabbbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabbbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabbeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Maccc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Mac 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabbbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabbbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabbeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Maccc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Macc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Mac 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabbbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabbbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabbeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Maccc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Macc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Mac 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabbbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabbbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabbeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Maccc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Macc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Mac 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabbbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabbbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabbeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Maccc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Macc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First Mac 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabbbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabbbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabbeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macccabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabbbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabbbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabbeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabbees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabeees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabbbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabbee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabbes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabeee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabees 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabbe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabee 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabes 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macabe 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Maccc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Macc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("First. Mac 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1Macc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Ma 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Mc 1:1").osis()).toEqual("1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (eng)", () => {
		const samples = [
			"1st Maccabees 1:1",
			"1st. Maccabees 1:1",
			"1 Maccabees 1:1",
			"1. Maccabees 1:1",
			"I Maccabees 1:1",
			"I. Maccabees 1:1",
			"First Maccabees 1:1",
			"First. Maccabees 1:1",
			"Maccabees 1:1",
			"1st Macabbbeee 1:1",
			"1st Macabbbees 1:1",
			"1st Macabbeees 1:1",
			"1st Maccabbbee 1:1",
			"1st Maccabbbes 1:1",
			"1st Maccabbeee 1:1",
			"1st Maccabbees 1:1",
			"1st Maccabeees 1:1",
			"1st Macccabbbe 1:1",
			"1st Macccabbee 1:1",
			"1st Macccabbes 1:1",
			"1st Macccabeee 1:1",
			"1st Macccabees 1:1",
			"1st Macabbbee 1:1",
			"1st Macabbbes 1:1",
			"1st Macabbeee 1:1",
			"1st Macabbees 1:1",
			"1st Macabeees 1:1",
			"1st Maccabbbe 1:1",
			"1st Maccabbee 1:1",
			"1st Maccabbes 1:1",
			"1st Maccabeee 1:1",
			"1st Macccabbe 1:1",
			"1st Macccabee 1:1",
			"1st Macccabes 1:1",
			"1st Macabbbe 1:1",
			"1st Macabbee 1:1",
			"1st Macabbes 1:1",
			"1st Macabeee 1:1",
			"1st Macabees 1:1",
			"1st Maccabbe 1:1",
			"1st Maccabee 1:1",
			"1st Maccabes 1:1",
			"1st Macccabe 1:1",
			"1st Macabbe 1:1",
			"1st Macabee 1:1",
			"1st Macabes 1:1",
			"1st Maccabe 1:1",
			"1st Macabe 1:1",
			"1st Maccc 1:1",
			"1st Macc 1:1",
			"1st Mac 1:1",
			"1st. Macabbbeee 1:1",
			"1st. Macabbbees 1:1",
			"1st. Macabbeees 1:1",
			"1st. Maccabbbee 1:1",
			"1st. Maccabbbes 1:1",
			"1st. Maccabbeee 1:1",
			"1st. Maccabbees 1:1",
			"1st. Maccabeees 1:1",
			"1st. Macccabbbe 1:1",
			"1st. Macccabbee 1:1",
			"1st. Macccabbes 1:1",
			"1st. Macccabeee 1:1",
			"1st. Macccabees 1:1",
			"1st. Macabbbee 1:1",
			"1st. Macabbbes 1:1",
			"1st. Macabbeee 1:1",
			"1st. Macabbees 1:1",
			"1st. Macabeees 1:1",
			"1st. Maccabbbe 1:1",
			"1st. Maccabbee 1:1",
			"1st. Maccabbes 1:1",
			"1st. Maccabeee 1:1",
			"1st. Macccabbe 1:1",
			"1st. Macccabee 1:1",
			"1st. Macccabes 1:1",
			"1st. Macabbbe 1:1",
			"1st. Macabbee 1:1",
			"1st. Macabbes 1:1",
			"1st. Macabeee 1:1",
			"1st. Macabees 1:1",
			"1st. Maccabbe 1:1",
			"1st. Maccabee 1:1",
			"1st. Maccabes 1:1",
			"1st. Macccabe 1:1",
			"1st. Macabbe 1:1",
			"1st. Macabee 1:1",
			"1st. Macabes 1:1",
			"1st. Maccabe 1:1",
			"1st. Macabe 1:1",
			"1st. Maccc 1:1",
			"1st. Macc 1:1",
			"1st. Mac 1:1",
			"1 Macabbbeee 1:1",
			"1 Macabbbees 1:1",
			"1 Macabbeees 1:1",
			"1 Maccabbbee 1:1",
			"1 Maccabbbes 1:1",
			"1 Maccabbeee 1:1",
			"1 Maccabbees 1:1",
			"1 Maccabeees 1:1",
			"1 Macccabbbe 1:1",
			"1 Macccabbee 1:1",
			"1 Macccabbes 1:1",
			"1 Macccabeee 1:1",
			"1 Macccabees 1:1",
			"1 Macabbbee 1:1",
			"1 Macabbbes 1:1",
			"1 Macabbeee 1:1",
			"1 Macabbees 1:1",
			"1 Macabeees 1:1",
			"1 Maccabbbe 1:1",
			"1 Maccabbee 1:1",
			"1 Maccabbes 1:1",
			"1 Maccabeee 1:1",
			"1 Macccabbe 1:1",
			"1 Macccabee 1:1",
			"1 Macccabes 1:1",
			"1 Macabbbe 1:1",
			"1 Macabbee 1:1",
			"1 Macabbes 1:1",
			"1 Macabeee 1:1",
			"1 Macabees 1:1",
			"1 Maccabbe 1:1",
			"1 Maccabee 1:1",
			"1 Maccabes 1:1",
			"1 Macccabe 1:1",
			"1 Macabbe 1:1",
			"1 Macabee 1:1",
			"1 Macabes 1:1",
			"1 Maccabe 1:1",
			"1 Macabe 1:1",
			"1 Maccc 1:1",
			"1 Macc 1:1",
			"1 Mac 1:1",
			"1. Macabbbeee 1:1",
			"1. Macabbbees 1:1",
			"1. Macabbeees 1:1",
			"1. Maccabbbee 1:1",
			"1. Maccabbbes 1:1",
			"1. Maccabbeee 1:1",
			"1. Maccabbees 1:1",
			"1. Maccabeees 1:1",
			"1. Macccabbbe 1:1",
			"1. Macccabbee 1:1",
			"1. Macccabbes 1:1",
			"1. Macccabeee 1:1",
			"1. Macccabees 1:1",
			"1. Macabbbee 1:1",
			"1. Macabbbes 1:1",
			"1. Macabbeee 1:1",
			"1. Macabbees 1:1",
			"1. Macabeees 1:1",
			"1. Maccabbbe 1:1",
			"1. Maccabbee 1:1",
			"1. Maccabbes 1:1",
			"1. Maccabeee 1:1",
			"1. Macccabbe 1:1",
			"1. Macccabee 1:1",
			"1. Macccabes 1:1",
			"1. Macabbbe 1:1",
			"1. Macabbee 1:1",
			"1. Macabbes 1:1",
			"1. Macabeee 1:1",
			"1. Macabees 1:1",
			"1. Maccabbe 1:1",
			"1. Maccabee 1:1",
			"1. Maccabes 1:1",
			"1. Macccabe 1:1",
			"1. Macabbe 1:1",
			"1. Macabee 1:1",
			"1. Macabes 1:1",
			"1. Maccabe 1:1",
			"1. Macabe 1:1",
			"1. Maccc 1:1",
			"1. Macc 1:1",
			"1. Mac 1:1",
			"I Macabbbeee 1:1",
			"I Macabbbees 1:1",
			"I Macabbeees 1:1",
			"I Maccabbbee 1:1",
			"I Maccabbbes 1:1",
			"I Maccabbeee 1:1",
			"I Maccabbees 1:1",
			"I Maccabeees 1:1",
			"I Macccabbbe 1:1",
			"I Macccabbee 1:1",
			"I Macccabbes 1:1",
			"I Macccabeee 1:1",
			"I Macccabees 1:1",
			"I Macabbbee 1:1",
			"I Macabbbes 1:1",
			"I Macabbeee 1:1",
			"I Macabbees 1:1",
			"I Macabeees 1:1",
			"I Maccabbbe 1:1",
			"I Maccabbee 1:1",
			"I Maccabbes 1:1",
			"I Maccabeee 1:1",
			"I Macccabbe 1:1",
			"I Macccabee 1:1",
			"I Macccabes 1:1",
			"I Macabbbe 1:1",
			"I Macabbee 1:1",
			"I Macabbes 1:1",
			"I Macabeee 1:1",
			"I Macabees 1:1",
			"I Maccabbe 1:1",
			"I Maccabee 1:1",
			"I Maccabes 1:1",
			"I Macccabe 1:1",
			"I Macabbe 1:1",
			"I Macabee 1:1",
			"I Macabes 1:1",
			"I Maccabe 1:1",
			"I Macabe 1:1",
			"I Maccc 1:1",
			"I Macc 1:1",
			"I Mac 1:1",
			"I. Macabbbeee 1:1",
			"I. Macabbbees 1:1",
			"I. Macabbeees 1:1",
			"I. Maccabbbee 1:1",
			"I. Maccabbbes 1:1",
			"I. Maccabbeee 1:1",
			"I. Maccabbees 1:1",
			"I. Maccabeees 1:1",
			"I. Macccabbbe 1:1",
			"I. Macccabbee 1:1",
			"I. Macccabbes 1:1",
			"I. Macccabeee 1:1",
			"I. Macccabees 1:1",
			"I. Macabbbee 1:1",
			"I. Macabbbes 1:1",
			"I. Macabbeee 1:1",
			"I. Macabbees 1:1",
			"I. Macabeees 1:1",
			"I. Maccabbbe 1:1",
			"I. Maccabbee 1:1",
			"I. Maccabbes 1:1",
			"I. Maccabeee 1:1",
			"I. Macccabbe 1:1",
			"I. Macccabee 1:1",
			"I. Macccabes 1:1",
			"I. Macabbbe 1:1",
			"I. Macabbee 1:1",
			"I. Macabbes 1:1",
			"I. Macabeee 1:1",
			"I. Macabees 1:1",
			"I. Maccabbe 1:1",
			"I. Maccabee 1:1",
			"I. Maccabes 1:1",
			"I. Macccabe 1:1",
			"I. Macabbe 1:1",
			"I. Macabee 1:1",
			"I. Macabes 1:1",
			"I. Maccabe 1:1",
			"I. Macabe 1:1",
			"I. Maccc 1:1",
			"I. Macc 1:1",
			"I. Mac 1:1",
			"First Macabbbeee 1:1",
			"First Macabbbees 1:1",
			"First Macabbeees 1:1",
			"First Maccabbbee 1:1",
			"First Maccabbbes 1:1",
			"First Maccabbeee 1:1",
			"First Maccabbees 1:1",
			"First Maccabeees 1:1",
			"First Macccabbbe 1:1",
			"First Macccabbee 1:1",
			"First Macccabbes 1:1",
			"First Macccabeee 1:1",
			"First Macccabees 1:1",
			"First Macabbbee 1:1",
			"First Macabbbes 1:1",
			"First Macabbeee 1:1",
			"First Macabbees 1:1",
			"First Macabeees 1:1",
			"First Maccabbbe 1:1",
			"First Maccabbee 1:1",
			"First Maccabbes 1:1",
			"First Maccabeee 1:1",
			"First Macccabbe 1:1",
			"First Macccabee 1:1",
			"First Macccabes 1:1",
			"First Macabbbe 1:1",
			"First Macabbee 1:1",
			"First Macabbes 1:1",
			"First Macabeee 1:1",
			"First Macabees 1:1",
			"First Maccabbe 1:1",
			"First Maccabee 1:1",
			"First Maccabes 1:1",
			"First Macccabe 1:1",
			"First Macabbe 1:1",
			"First Macabee 1:1",
			"First Macabes 1:1",
			"First Maccabe 1:1",
			"First Macabe 1:1",
			"First Maccc 1:1",
			"First Macc 1:1",
			"First Mac 1:1",
			"First. Macabbbeee 1:1",
			"First. Macabbbees 1:1",
			"First. Macabbeees 1:1",
			"First. Maccabbbee 1:1",
			"First. Maccabbbes 1:1",
			"First. Maccabbeee 1:1",
			"First. Maccabbees 1:1",
			"First. Maccabeees 1:1",
			"First. Macccabbbe 1:1",
			"First. Macccabbee 1:1",
			"First. Macccabbes 1:1",
			"First. Macccabeee 1:1",
			"First. Macccabees 1:1",
			"First. Macabbbee 1:1",
			"First. Macabbbes 1:1",
			"First. Macabbeee 1:1",
			"First. Macabbees 1:1",
			"First. Macabeees 1:1",
			"First. Maccabbbe 1:1",
			"First. Maccabbee 1:1",
			"First. Maccabbes 1:1",
			"First. Maccabeee 1:1",
			"First. Macccabbe 1:1",
			"First. Macccabee 1:1",
			"First. Macccabes 1:1",
			"First. Macabbbe 1:1",
			"First. Macabbee 1:1",
			"First. Macabbes 1:1",
			"First. Macabeee 1:1",
			"First. Macabees 1:1",
			"First. Maccabbe 1:1",
			"First. Maccabee 1:1",
			"First. Maccabes 1:1",
			"First. Macccabe 1:1",
			"First. Macabbe 1:1",
			"First. Macabee 1:1",
			"First. Macabes 1:1",
			"First. Maccabe 1:1",
			"First. Macabe 1:1",
			"First. Maccc 1:1",
			"First. Macc 1:1",
			"First. Mac 1:1",
			"1Macc 1:1",
			"1 Ma 1:1",
			"1 Mc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Macc (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (eng)", () => {
		expect(p.parse("2nd Maccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabbbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabbbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabbeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Maccc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Macc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd Mac 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabbbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabbbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabbeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Maccc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Macc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2nd. Mac 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabbbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabbbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabbeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Maccc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Mac 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabbbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabbbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabbeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Maccc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Macc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Mac 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabbbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabbbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabbeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Maccc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Macc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Mac 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabbbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabbbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabbeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Maccc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Macc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Mac 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabbbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabbbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabbeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Maccc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Macc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second Mac 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabbbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabbbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabbeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macccabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabbbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabbbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabbeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabbees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabeees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabbbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabbee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabbes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabeee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabees 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabbe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabee 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabes 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macabe 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Maccc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Macc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("Second. Mac 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2Macc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Ma 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Mc 1:1").osis()).toEqual("2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (eng)", () => {
		const samples = [
			"2nd Maccabees 1:1",
			"2nd. Maccabees 1:1",
			"2 Maccabees 1:1",
			"2. Maccabees 1:1",
			"II Maccabees 1:1",
			"II. Maccabees 1:1",
			"Second Maccabees 1:1",
			"Second. Maccabees 1:1",
			"2nd Macabbbeee 1:1",
			"2nd Macabbbees 1:1",
			"2nd Macabbeees 1:1",
			"2nd Maccabbbee 1:1",
			"2nd Maccabbbes 1:1",
			"2nd Maccabbeee 1:1",
			"2nd Maccabbees 1:1",
			"2nd Maccabeees 1:1",
			"2nd Macccabbbe 1:1",
			"2nd Macccabbee 1:1",
			"2nd Macccabbes 1:1",
			"2nd Macccabeee 1:1",
			"2nd Macccabees 1:1",
			"2nd Macabbbee 1:1",
			"2nd Macabbbes 1:1",
			"2nd Macabbeee 1:1",
			"2nd Macabbees 1:1",
			"2nd Macabeees 1:1",
			"2nd Maccabbbe 1:1",
			"2nd Maccabbee 1:1",
			"2nd Maccabbes 1:1",
			"2nd Maccabeee 1:1",
			"2nd Macccabbe 1:1",
			"2nd Macccabee 1:1",
			"2nd Macccabes 1:1",
			"2nd Macabbbe 1:1",
			"2nd Macabbee 1:1",
			"2nd Macabbes 1:1",
			"2nd Macabeee 1:1",
			"2nd Macabees 1:1",
			"2nd Maccabbe 1:1",
			"2nd Maccabee 1:1",
			"2nd Maccabes 1:1",
			"2nd Macccabe 1:1",
			"2nd Macabbe 1:1",
			"2nd Macabee 1:1",
			"2nd Macabes 1:1",
			"2nd Maccabe 1:1",
			"2nd Macabe 1:1",
			"2nd Maccc 1:1",
			"2nd Macc 1:1",
			"2nd Mac 1:1",
			"2nd. Macabbbeee 1:1",
			"2nd. Macabbbees 1:1",
			"2nd. Macabbeees 1:1",
			"2nd. Maccabbbee 1:1",
			"2nd. Maccabbbes 1:1",
			"2nd. Maccabbeee 1:1",
			"2nd. Maccabbees 1:1",
			"2nd. Maccabeees 1:1",
			"2nd. Macccabbbe 1:1",
			"2nd. Macccabbee 1:1",
			"2nd. Macccabbes 1:1",
			"2nd. Macccabeee 1:1",
			"2nd. Macccabees 1:1",
			"2nd. Macabbbee 1:1",
			"2nd. Macabbbes 1:1",
			"2nd. Macabbeee 1:1",
			"2nd. Macabbees 1:1",
			"2nd. Macabeees 1:1",
			"2nd. Maccabbbe 1:1",
			"2nd. Maccabbee 1:1",
			"2nd. Maccabbes 1:1",
			"2nd. Maccabeee 1:1",
			"2nd. Macccabbe 1:1",
			"2nd. Macccabee 1:1",
			"2nd. Macccabes 1:1",
			"2nd. Macabbbe 1:1",
			"2nd. Macabbee 1:1",
			"2nd. Macabbes 1:1",
			"2nd. Macabeee 1:1",
			"2nd. Macabees 1:1",
			"2nd. Maccabbe 1:1",
			"2nd. Maccabee 1:1",
			"2nd. Maccabes 1:1",
			"2nd. Macccabe 1:1",
			"2nd. Macabbe 1:1",
			"2nd. Macabee 1:1",
			"2nd. Macabes 1:1",
			"2nd. Maccabe 1:1",
			"2nd. Macabe 1:1",
			"2nd. Maccc 1:1",
			"2nd. Macc 1:1",
			"2nd. Mac 1:1",
			"2 Macabbbeee 1:1",
			"2 Macabbbees 1:1",
			"2 Macabbeees 1:1",
			"2 Maccabbbee 1:1",
			"2 Maccabbbes 1:1",
			"2 Maccabbeee 1:1",
			"2 Maccabbees 1:1",
			"2 Maccabeees 1:1",
			"2 Macccabbbe 1:1",
			"2 Macccabbee 1:1",
			"2 Macccabbes 1:1",
			"2 Macccabeee 1:1",
			"2 Macccabees 1:1",
			"2 Macabbbee 1:1",
			"2 Macabbbes 1:1",
			"2 Macabbeee 1:1",
			"2 Macabbees 1:1",
			"2 Macabeees 1:1",
			"2 Maccabbbe 1:1",
			"2 Maccabbee 1:1",
			"2 Maccabbes 1:1",
			"2 Maccabeee 1:1",
			"2 Macccabbe 1:1",
			"2 Macccabee 1:1",
			"2 Macccabes 1:1",
			"2 Macabbbe 1:1",
			"2 Macabbee 1:1",
			"2 Macabbes 1:1",
			"2 Macabeee 1:1",
			"2 Macabees 1:1",
			"2 Maccabbe 1:1",
			"2 Maccabee 1:1",
			"2 Maccabes 1:1",
			"2 Macccabe 1:1",
			"2 Macabbe 1:1",
			"2 Macabee 1:1",
			"2 Macabes 1:1",
			"2 Maccabe 1:1",
			"2 Macabe 1:1",
			"2 Maccc 1:1",
			"2 Macc 1:1",
			"2 Mac 1:1",
			"2. Macabbbeee 1:1",
			"2. Macabbbees 1:1",
			"2. Macabbeees 1:1",
			"2. Maccabbbee 1:1",
			"2. Maccabbbes 1:1",
			"2. Maccabbeee 1:1",
			"2. Maccabbees 1:1",
			"2. Maccabeees 1:1",
			"2. Macccabbbe 1:1",
			"2. Macccabbee 1:1",
			"2. Macccabbes 1:1",
			"2. Macccabeee 1:1",
			"2. Macccabees 1:1",
			"2. Macabbbee 1:1",
			"2. Macabbbes 1:1",
			"2. Macabbeee 1:1",
			"2. Macabbees 1:1",
			"2. Macabeees 1:1",
			"2. Maccabbbe 1:1",
			"2. Maccabbee 1:1",
			"2. Maccabbes 1:1",
			"2. Maccabeee 1:1",
			"2. Macccabbe 1:1",
			"2. Macccabee 1:1",
			"2. Macccabes 1:1",
			"2. Macabbbe 1:1",
			"2. Macabbee 1:1",
			"2. Macabbes 1:1",
			"2. Macabeee 1:1",
			"2. Macabees 1:1",
			"2. Maccabbe 1:1",
			"2. Maccabee 1:1",
			"2. Maccabes 1:1",
			"2. Macccabe 1:1",
			"2. Macabbe 1:1",
			"2. Macabee 1:1",
			"2. Macabes 1:1",
			"2. Maccabe 1:1",
			"2. Macabe 1:1",
			"2. Maccc 1:1",
			"2. Macc 1:1",
			"2. Mac 1:1",
			"II Macabbbeee 1:1",
			"II Macabbbees 1:1",
			"II Macabbeees 1:1",
			"II Maccabbbee 1:1",
			"II Maccabbbes 1:1",
			"II Maccabbeee 1:1",
			"II Maccabbees 1:1",
			"II Maccabeees 1:1",
			"II Macccabbbe 1:1",
			"II Macccabbee 1:1",
			"II Macccabbes 1:1",
			"II Macccabeee 1:1",
			"II Macccabees 1:1",
			"II Macabbbee 1:1",
			"II Macabbbes 1:1",
			"II Macabbeee 1:1",
			"II Macabbees 1:1",
			"II Macabeees 1:1",
			"II Maccabbbe 1:1",
			"II Maccabbee 1:1",
			"II Maccabbes 1:1",
			"II Maccabeee 1:1",
			"II Macccabbe 1:1",
			"II Macccabee 1:1",
			"II Macccabes 1:1",
			"II Macabbbe 1:1",
			"II Macabbee 1:1",
			"II Macabbes 1:1",
			"II Macabeee 1:1",
			"II Macabees 1:1",
			"II Maccabbe 1:1",
			"II Maccabee 1:1",
			"II Maccabes 1:1",
			"II Macccabe 1:1",
			"II Macabbe 1:1",
			"II Macabee 1:1",
			"II Macabes 1:1",
			"II Maccabe 1:1",
			"II Macabe 1:1",
			"II Maccc 1:1",
			"II Macc 1:1",
			"II Mac 1:1",
			"II. Macabbbeee 1:1",
			"II. Macabbbees 1:1",
			"II. Macabbeees 1:1",
			"II. Maccabbbee 1:1",
			"II. Maccabbbes 1:1",
			"II. Maccabbeee 1:1",
			"II. Maccabbees 1:1",
			"II. Maccabeees 1:1",
			"II. Macccabbbe 1:1",
			"II. Macccabbee 1:1",
			"II. Macccabbes 1:1",
			"II. Macccabeee 1:1",
			"II. Macccabees 1:1",
			"II. Macabbbee 1:1",
			"II. Macabbbes 1:1",
			"II. Macabbeee 1:1",
			"II. Macabbees 1:1",
			"II. Macabeees 1:1",
			"II. Maccabbbe 1:1",
			"II. Maccabbee 1:1",
			"II. Maccabbes 1:1",
			"II. Maccabeee 1:1",
			"II. Macccabbe 1:1",
			"II. Macccabee 1:1",
			"II. Macccabes 1:1",
			"II. Macabbbe 1:1",
			"II. Macabbee 1:1",
			"II. Macabbes 1:1",
			"II. Macabeee 1:1",
			"II. Macabees 1:1",
			"II. Maccabbe 1:1",
			"II. Maccabee 1:1",
			"II. Maccabes 1:1",
			"II. Macccabe 1:1",
			"II. Macabbe 1:1",
			"II. Macabee 1:1",
			"II. Macabes 1:1",
			"II. Maccabe 1:1",
			"II. Macabe 1:1",
			"II. Maccc 1:1",
			"II. Macc 1:1",
			"II. Mac 1:1",
			"Second Macabbbeee 1:1",
			"Second Macabbbees 1:1",
			"Second Macabbeees 1:1",
			"Second Maccabbbee 1:1",
			"Second Maccabbbes 1:1",
			"Second Maccabbeee 1:1",
			"Second Maccabbees 1:1",
			"Second Maccabeees 1:1",
			"Second Macccabbbe 1:1",
			"Second Macccabbee 1:1",
			"Second Macccabbes 1:1",
			"Second Macccabeee 1:1",
			"Second Macccabees 1:1",
			"Second Macabbbee 1:1",
			"Second Macabbbes 1:1",
			"Second Macabbeee 1:1",
			"Second Macabbees 1:1",
			"Second Macabeees 1:1",
			"Second Maccabbbe 1:1",
			"Second Maccabbee 1:1",
			"Second Maccabbes 1:1",
			"Second Maccabeee 1:1",
			"Second Macccabbe 1:1",
			"Second Macccabee 1:1",
			"Second Macccabes 1:1",
			"Second Macabbbe 1:1",
			"Second Macabbee 1:1",
			"Second Macabbes 1:1",
			"Second Macabeee 1:1",
			"Second Macabees 1:1",
			"Second Maccabbe 1:1",
			"Second Maccabee 1:1",
			"Second Maccabes 1:1",
			"Second Macccabe 1:1",
			"Second Macabbe 1:1",
			"Second Macabee 1:1",
			"Second Macabes 1:1",
			"Second Maccabe 1:1",
			"Second Macabe 1:1",
			"Second Maccc 1:1",
			"Second Macc 1:1",
			"Second Mac 1:1",
			"Second. Macabbbeee 1:1",
			"Second. Macabbbees 1:1",
			"Second. Macabbeees 1:1",
			"Second. Maccabbbee 1:1",
			"Second. Maccabbbes 1:1",
			"Second. Maccabbeee 1:1",
			"Second. Maccabbees 1:1",
			"Second. Maccabeees 1:1",
			"Second. Macccabbbe 1:1",
			"Second. Macccabbee 1:1",
			"Second. Macccabbes 1:1",
			"Second. Macccabeee 1:1",
			"Second. Macccabees 1:1",
			"Second. Macabbbee 1:1",
			"Second. Macabbbes 1:1",
			"Second. Macabbeee 1:1",
			"Second. Macabbees 1:1",
			"Second. Macabeees 1:1",
			"Second. Maccabbbe 1:1",
			"Second. Maccabbee 1:1",
			"Second. Maccabbes 1:1",
			"Second. Maccabeee 1:1",
			"Second. Macccabbe 1:1",
			"Second. Macccabee 1:1",
			"Second. Macccabes 1:1",
			"Second. Macabbbe 1:1",
			"Second. Macabbee 1:1",
			"Second. Macabbes 1:1",
			"Second. Macabeee 1:1",
			"Second. Macabees 1:1",
			"Second. Maccabbe 1:1",
			"Second. Maccabee 1:1",
			"Second. Maccabes 1:1",
			"Second. Macccabe 1:1",
			"Second. Macabbe 1:1",
			"Second. Macabee 1:1",
			"Second. Macabes 1:1",
			"Second. Maccabe 1:1",
			"Second. Macabe 1:1",
			"Second. Maccc 1:1",
			"Second. Macc 1:1",
			"Second. Mac 1:1",
			"2Macc 1:1",
			"2 Ma 1:1",
			"2 Mc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3Macc (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (eng)", () => {
		expect(p.parse("3rd Maccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabbbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabbbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabbeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Maccc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Macc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd Mac 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabbbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabbbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabbeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Maccc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Macc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3rd. Mac 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabbbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabbbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabbeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Maccc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Mac 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabbbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabbbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabbeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Maccc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Macc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Mac 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabbbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabbbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabbeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Maccc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Macc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Mac 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabbbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabbbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabbeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Maccc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Macc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Mac 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabbbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabbbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabbeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Maccc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Macc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third Mac 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabbbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabbbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabbeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macccabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabbbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabbbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabbeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabbees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabeees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabbbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabbee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabbes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabeee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabees 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabbe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabee 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabes 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macabe 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Maccc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Macc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Third. Mac 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3Macc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Mc 1:1").osis()).toEqual("3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (eng)", () => {
		const samples = [
			"3rd Maccabees 1:1",
			"3rd. Maccabees 1:1",
			"3 Maccabees 1:1",
			"3. Maccabees 1:1",
			"III Maccabees 1:1",
			"III. Maccabees 1:1",
			"Third Maccabees 1:1",
			"Third. Maccabees 1:1",
			"3rd Macabbbeee 1:1",
			"3rd Macabbbees 1:1",
			"3rd Macabbeees 1:1",
			"3rd Maccabbbee 1:1",
			"3rd Maccabbbes 1:1",
			"3rd Maccabbeee 1:1",
			"3rd Maccabbees 1:1",
			"3rd Maccabeees 1:1",
			"3rd Macccabbbe 1:1",
			"3rd Macccabbee 1:1",
			"3rd Macccabbes 1:1",
			"3rd Macccabeee 1:1",
			"3rd Macccabees 1:1",
			"3rd Macabbbee 1:1",
			"3rd Macabbbes 1:1",
			"3rd Macabbeee 1:1",
			"3rd Macabbees 1:1",
			"3rd Macabeees 1:1",
			"3rd Maccabbbe 1:1",
			"3rd Maccabbee 1:1",
			"3rd Maccabbes 1:1",
			"3rd Maccabeee 1:1",
			"3rd Macccabbe 1:1",
			"3rd Macccabee 1:1",
			"3rd Macccabes 1:1",
			"3rd Macabbbe 1:1",
			"3rd Macabbee 1:1",
			"3rd Macabbes 1:1",
			"3rd Macabeee 1:1",
			"3rd Macabees 1:1",
			"3rd Maccabbe 1:1",
			"3rd Maccabee 1:1",
			"3rd Maccabes 1:1",
			"3rd Macccabe 1:1",
			"3rd Macabbe 1:1",
			"3rd Macabee 1:1",
			"3rd Macabes 1:1",
			"3rd Maccabe 1:1",
			"3rd Macabe 1:1",
			"3rd Maccc 1:1",
			"3rd Macc 1:1",
			"3rd Mac 1:1",
			"3rd. Macabbbeee 1:1",
			"3rd. Macabbbees 1:1",
			"3rd. Macabbeees 1:1",
			"3rd. Maccabbbee 1:1",
			"3rd. Maccabbbes 1:1",
			"3rd. Maccabbeee 1:1",
			"3rd. Maccabbees 1:1",
			"3rd. Maccabeees 1:1",
			"3rd. Macccabbbe 1:1",
			"3rd. Macccabbee 1:1",
			"3rd. Macccabbes 1:1",
			"3rd. Macccabeee 1:1",
			"3rd. Macccabees 1:1",
			"3rd. Macabbbee 1:1",
			"3rd. Macabbbes 1:1",
			"3rd. Macabbeee 1:1",
			"3rd. Macabbees 1:1",
			"3rd. Macabeees 1:1",
			"3rd. Maccabbbe 1:1",
			"3rd. Maccabbee 1:1",
			"3rd. Maccabbes 1:1",
			"3rd. Maccabeee 1:1",
			"3rd. Macccabbe 1:1",
			"3rd. Macccabee 1:1",
			"3rd. Macccabes 1:1",
			"3rd. Macabbbe 1:1",
			"3rd. Macabbee 1:1",
			"3rd. Macabbes 1:1",
			"3rd. Macabeee 1:1",
			"3rd. Macabees 1:1",
			"3rd. Maccabbe 1:1",
			"3rd. Maccabee 1:1",
			"3rd. Maccabes 1:1",
			"3rd. Macccabe 1:1",
			"3rd. Macabbe 1:1",
			"3rd. Macabee 1:1",
			"3rd. Macabes 1:1",
			"3rd. Maccabe 1:1",
			"3rd. Macabe 1:1",
			"3rd. Maccc 1:1",
			"3rd. Macc 1:1",
			"3rd. Mac 1:1",
			"3 Macabbbeee 1:1",
			"3 Macabbbees 1:1",
			"3 Macabbeees 1:1",
			"3 Maccabbbee 1:1",
			"3 Maccabbbes 1:1",
			"3 Maccabbeee 1:1",
			"3 Maccabbees 1:1",
			"3 Maccabeees 1:1",
			"3 Macccabbbe 1:1",
			"3 Macccabbee 1:1",
			"3 Macccabbes 1:1",
			"3 Macccabeee 1:1",
			"3 Macccabees 1:1",
			"3 Macabbbee 1:1",
			"3 Macabbbes 1:1",
			"3 Macabbeee 1:1",
			"3 Macabbees 1:1",
			"3 Macabeees 1:1",
			"3 Maccabbbe 1:1",
			"3 Maccabbee 1:1",
			"3 Maccabbes 1:1",
			"3 Maccabeee 1:1",
			"3 Macccabbe 1:1",
			"3 Macccabee 1:1",
			"3 Macccabes 1:1",
			"3 Macabbbe 1:1",
			"3 Macabbee 1:1",
			"3 Macabbes 1:1",
			"3 Macabeee 1:1",
			"3 Macabees 1:1",
			"3 Maccabbe 1:1",
			"3 Maccabee 1:1",
			"3 Maccabes 1:1",
			"3 Macccabe 1:1",
			"3 Macabbe 1:1",
			"3 Macabee 1:1",
			"3 Macabes 1:1",
			"3 Maccabe 1:1",
			"3 Macabe 1:1",
			"3 Maccc 1:1",
			"3 Macc 1:1",
			"3 Mac 1:1",
			"3. Macabbbeee 1:1",
			"3. Macabbbees 1:1",
			"3. Macabbeees 1:1",
			"3. Maccabbbee 1:1",
			"3. Maccabbbes 1:1",
			"3. Maccabbeee 1:1",
			"3. Maccabbees 1:1",
			"3. Maccabeees 1:1",
			"3. Macccabbbe 1:1",
			"3. Macccabbee 1:1",
			"3. Macccabbes 1:1",
			"3. Macccabeee 1:1",
			"3. Macccabees 1:1",
			"3. Macabbbee 1:1",
			"3. Macabbbes 1:1",
			"3. Macabbeee 1:1",
			"3. Macabbees 1:1",
			"3. Macabeees 1:1",
			"3. Maccabbbe 1:1",
			"3. Maccabbee 1:1",
			"3. Maccabbes 1:1",
			"3. Maccabeee 1:1",
			"3. Macccabbe 1:1",
			"3. Macccabee 1:1",
			"3. Macccabes 1:1",
			"3. Macabbbe 1:1",
			"3. Macabbee 1:1",
			"3. Macabbes 1:1",
			"3. Macabeee 1:1",
			"3. Macabees 1:1",
			"3. Maccabbe 1:1",
			"3. Maccabee 1:1",
			"3. Maccabes 1:1",
			"3. Macccabe 1:1",
			"3. Macabbe 1:1",
			"3. Macabee 1:1",
			"3. Macabes 1:1",
			"3. Maccabe 1:1",
			"3. Macabe 1:1",
			"3. Maccc 1:1",
			"3. Macc 1:1",
			"3. Mac 1:1",
			"III Macabbbeee 1:1",
			"III Macabbbees 1:1",
			"III Macabbeees 1:1",
			"III Maccabbbee 1:1",
			"III Maccabbbes 1:1",
			"III Maccabbeee 1:1",
			"III Maccabbees 1:1",
			"III Maccabeees 1:1",
			"III Macccabbbe 1:1",
			"III Macccabbee 1:1",
			"III Macccabbes 1:1",
			"III Macccabeee 1:1",
			"III Macccabees 1:1",
			"III Macabbbee 1:1",
			"III Macabbbes 1:1",
			"III Macabbeee 1:1",
			"III Macabbees 1:1",
			"III Macabeees 1:1",
			"III Maccabbbe 1:1",
			"III Maccabbee 1:1",
			"III Maccabbes 1:1",
			"III Maccabeee 1:1",
			"III Macccabbe 1:1",
			"III Macccabee 1:1",
			"III Macccabes 1:1",
			"III Macabbbe 1:1",
			"III Macabbee 1:1",
			"III Macabbes 1:1",
			"III Macabeee 1:1",
			"III Macabees 1:1",
			"III Maccabbe 1:1",
			"III Maccabee 1:1",
			"III Maccabes 1:1",
			"III Macccabe 1:1",
			"III Macabbe 1:1",
			"III Macabee 1:1",
			"III Macabes 1:1",
			"III Maccabe 1:1",
			"III Macabe 1:1",
			"III Maccc 1:1",
			"III Macc 1:1",
			"III Mac 1:1",
			"III. Macabbbeee 1:1",
			"III. Macabbbees 1:1",
			"III. Macabbeees 1:1",
			"III. Maccabbbee 1:1",
			"III. Maccabbbes 1:1",
			"III. Maccabbeee 1:1",
			"III. Maccabbees 1:1",
			"III. Maccabeees 1:1",
			"III. Macccabbbe 1:1",
			"III. Macccabbee 1:1",
			"III. Macccabbes 1:1",
			"III. Macccabeee 1:1",
			"III. Macccabees 1:1",
			"III. Macabbbee 1:1",
			"III. Macabbbes 1:1",
			"III. Macabbeee 1:1",
			"III. Macabbees 1:1",
			"III. Macabeees 1:1",
			"III. Maccabbbe 1:1",
			"III. Maccabbee 1:1",
			"III. Maccabbes 1:1",
			"III. Maccabeee 1:1",
			"III. Macccabbe 1:1",
			"III. Macccabee 1:1",
			"III. Macccabes 1:1",
			"III. Macabbbe 1:1",
			"III. Macabbee 1:1",
			"III. Macabbes 1:1",
			"III. Macabeee 1:1",
			"III. Macabees 1:1",
			"III. Maccabbe 1:1",
			"III. Maccabee 1:1",
			"III. Maccabes 1:1",
			"III. Macccabe 1:1",
			"III. Macabbe 1:1",
			"III. Macabee 1:1",
			"III. Macabes 1:1",
			"III. Maccabe 1:1",
			"III. Macabe 1:1",
			"III. Maccc 1:1",
			"III. Macc 1:1",
			"III. Mac 1:1",
			"Third Macabbbeee 1:1",
			"Third Macabbbees 1:1",
			"Third Macabbeees 1:1",
			"Third Maccabbbee 1:1",
			"Third Maccabbbes 1:1",
			"Third Maccabbeee 1:1",
			"Third Maccabbees 1:1",
			"Third Maccabeees 1:1",
			"Third Macccabbbe 1:1",
			"Third Macccabbee 1:1",
			"Third Macccabbes 1:1",
			"Third Macccabeee 1:1",
			"Third Macccabees 1:1",
			"Third Macabbbee 1:1",
			"Third Macabbbes 1:1",
			"Third Macabbeee 1:1",
			"Third Macabbees 1:1",
			"Third Macabeees 1:1",
			"Third Maccabbbe 1:1",
			"Third Maccabbee 1:1",
			"Third Maccabbes 1:1",
			"Third Maccabeee 1:1",
			"Third Macccabbe 1:1",
			"Third Macccabee 1:1",
			"Third Macccabes 1:1",
			"Third Macabbbe 1:1",
			"Third Macabbee 1:1",
			"Third Macabbes 1:1",
			"Third Macabeee 1:1",
			"Third Macabees 1:1",
			"Third Maccabbe 1:1",
			"Third Maccabee 1:1",
			"Third Maccabes 1:1",
			"Third Macccabe 1:1",
			"Third Macabbe 1:1",
			"Third Macabee 1:1",
			"Third Macabes 1:1",
			"Third Maccabe 1:1",
			"Third Macabe 1:1",
			"Third Maccc 1:1",
			"Third Macc 1:1",
			"Third Mac 1:1",
			"Third. Macabbbeee 1:1",
			"Third. Macabbbees 1:1",
			"Third. Macabbeees 1:1",
			"Third. Maccabbbee 1:1",
			"Third. Maccabbbes 1:1",
			"Third. Maccabbeee 1:1",
			"Third. Maccabbees 1:1",
			"Third. Maccabeees 1:1",
			"Third. Macccabbbe 1:1",
			"Third. Macccabbee 1:1",
			"Third. Macccabbes 1:1",
			"Third. Macccabeee 1:1",
			"Third. Macccabees 1:1",
			"Third. Macabbbee 1:1",
			"Third. Macabbbes 1:1",
			"Third. Macabbeee 1:1",
			"Third. Macabbees 1:1",
			"Third. Macabeees 1:1",
			"Third. Maccabbbe 1:1",
			"Third. Maccabbee 1:1",
			"Third. Maccabbes 1:1",
			"Third. Maccabeee 1:1",
			"Third. Macccabbe 1:1",
			"Third. Macccabee 1:1",
			"Third. Macccabes 1:1",
			"Third. Macabbbe 1:1",
			"Third. Macabbee 1:1",
			"Third. Macabbes 1:1",
			"Third. Macabeee 1:1",
			"Third. Macabees 1:1",
			"Third. Maccabbe 1:1",
			"Third. Maccabee 1:1",
			"Third. Maccabes 1:1",
			"Third. Macccabe 1:1",
			"Third. Macabbe 1:1",
			"Third. Macabee 1:1",
			"Third. Macabes 1:1",
			"Third. Maccabe 1:1",
			"Third. Macabe 1:1",
			"Third. Maccc 1:1",
			"Third. Macc 1:1",
			"Third. Mac 1:1",
			"3Macc 1:1",
			"3 Mc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 4Macc (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (eng)", () => {
		expect(p.parse("4th Maccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabbbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabbbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabbeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Maccc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Macc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th Mac 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabbbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabbbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabbeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Maccc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Macc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4th. Mac 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabbbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabbbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabbeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Maccc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Mac 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabbbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabbbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabbeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Maccc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Macc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Mac 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabbbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabbbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabbeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Maccc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Macc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Mac 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabbbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabbbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabbeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Maccc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Macc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Mac 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabbbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabbbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabbeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Maccc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Macc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth Mac 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabbbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabbbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabbeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macccabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabbbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabbbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabbeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabbees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabeees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabbbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabbee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabbes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabeee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabees 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabbe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabee 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabes 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macabe 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Maccc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Macc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Fourth. Mac 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4Macc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Mc 1:1").osis()).toEqual("4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (eng)", () => {
		const samples = [
			"4th Maccabees 1:1",
			"4th. Maccabees 1:1",
			"4 Maccabees 1:1",
			"4. Maccabees 1:1",
			"IV Maccabees 1:1",
			"IV. Maccabees 1:1",
			"Fourth Maccabees 1:1",
			"Fourth. Maccabees 1:1",
			"4th Macabbbeee 1:1",
			"4th Macabbbees 1:1",
			"4th Macabbeees 1:1",
			"4th Maccabbbee 1:1",
			"4th Maccabbbes 1:1",
			"4th Maccabbeee 1:1",
			"4th Maccabbees 1:1",
			"4th Maccabeees 1:1",
			"4th Macccabbbe 1:1",
			"4th Macccabbee 1:1",
			"4th Macccabbes 1:1",
			"4th Macccabeee 1:1",
			"4th Macccabees 1:1",
			"4th Macabbbee 1:1",
			"4th Macabbbes 1:1",
			"4th Macabbeee 1:1",
			"4th Macabbees 1:1",
			"4th Macabeees 1:1",
			"4th Maccabbbe 1:1",
			"4th Maccabbee 1:1",
			"4th Maccabbes 1:1",
			"4th Maccabeee 1:1",
			"4th Macccabbe 1:1",
			"4th Macccabee 1:1",
			"4th Macccabes 1:1",
			"4th Macabbbe 1:1",
			"4th Macabbee 1:1",
			"4th Macabbes 1:1",
			"4th Macabeee 1:1",
			"4th Macabees 1:1",
			"4th Maccabbe 1:1",
			"4th Maccabee 1:1",
			"4th Maccabes 1:1",
			"4th Macccabe 1:1",
			"4th Macabbe 1:1",
			"4th Macabee 1:1",
			"4th Macabes 1:1",
			"4th Maccabe 1:1",
			"4th Macabe 1:1",
			"4th Maccc 1:1",
			"4th Macc 1:1",
			"4th Mac 1:1",
			"4th. Macabbbeee 1:1",
			"4th. Macabbbees 1:1",
			"4th. Macabbeees 1:1",
			"4th. Maccabbbee 1:1",
			"4th. Maccabbbes 1:1",
			"4th. Maccabbeee 1:1",
			"4th. Maccabbees 1:1",
			"4th. Maccabeees 1:1",
			"4th. Macccabbbe 1:1",
			"4th. Macccabbee 1:1",
			"4th. Macccabbes 1:1",
			"4th. Macccabeee 1:1",
			"4th. Macccabees 1:1",
			"4th. Macabbbee 1:1",
			"4th. Macabbbes 1:1",
			"4th. Macabbeee 1:1",
			"4th. Macabbees 1:1",
			"4th. Macabeees 1:1",
			"4th. Maccabbbe 1:1",
			"4th. Maccabbee 1:1",
			"4th. Maccabbes 1:1",
			"4th. Maccabeee 1:1",
			"4th. Macccabbe 1:1",
			"4th. Macccabee 1:1",
			"4th. Macccabes 1:1",
			"4th. Macabbbe 1:1",
			"4th. Macabbee 1:1",
			"4th. Macabbes 1:1",
			"4th. Macabeee 1:1",
			"4th. Macabees 1:1",
			"4th. Maccabbe 1:1",
			"4th. Maccabee 1:1",
			"4th. Maccabes 1:1",
			"4th. Macccabe 1:1",
			"4th. Macabbe 1:1",
			"4th. Macabee 1:1",
			"4th. Macabes 1:1",
			"4th. Maccabe 1:1",
			"4th. Macabe 1:1",
			"4th. Maccc 1:1",
			"4th. Macc 1:1",
			"4th. Mac 1:1",
			"4 Macabbbeee 1:1",
			"4 Macabbbees 1:1",
			"4 Macabbeees 1:1",
			"4 Maccabbbee 1:1",
			"4 Maccabbbes 1:1",
			"4 Maccabbeee 1:1",
			"4 Maccabbees 1:1",
			"4 Maccabeees 1:1",
			"4 Macccabbbe 1:1",
			"4 Macccabbee 1:1",
			"4 Macccabbes 1:1",
			"4 Macccabeee 1:1",
			"4 Macccabees 1:1",
			"4 Macabbbee 1:1",
			"4 Macabbbes 1:1",
			"4 Macabbeee 1:1",
			"4 Macabbees 1:1",
			"4 Macabeees 1:1",
			"4 Maccabbbe 1:1",
			"4 Maccabbee 1:1",
			"4 Maccabbes 1:1",
			"4 Maccabeee 1:1",
			"4 Macccabbe 1:1",
			"4 Macccabee 1:1",
			"4 Macccabes 1:1",
			"4 Macabbbe 1:1",
			"4 Macabbee 1:1",
			"4 Macabbes 1:1",
			"4 Macabeee 1:1",
			"4 Macabees 1:1",
			"4 Maccabbe 1:1",
			"4 Maccabee 1:1",
			"4 Maccabes 1:1",
			"4 Macccabe 1:1",
			"4 Macabbe 1:1",
			"4 Macabee 1:1",
			"4 Macabes 1:1",
			"4 Maccabe 1:1",
			"4 Macabe 1:1",
			"4 Maccc 1:1",
			"4 Macc 1:1",
			"4 Mac 1:1",
			"4. Macabbbeee 1:1",
			"4. Macabbbees 1:1",
			"4. Macabbeees 1:1",
			"4. Maccabbbee 1:1",
			"4. Maccabbbes 1:1",
			"4. Maccabbeee 1:1",
			"4. Maccabbees 1:1",
			"4. Maccabeees 1:1",
			"4. Macccabbbe 1:1",
			"4. Macccabbee 1:1",
			"4. Macccabbes 1:1",
			"4. Macccabeee 1:1",
			"4. Macccabees 1:1",
			"4. Macabbbee 1:1",
			"4. Macabbbes 1:1",
			"4. Macabbeee 1:1",
			"4. Macabbees 1:1",
			"4. Macabeees 1:1",
			"4. Maccabbbe 1:1",
			"4. Maccabbee 1:1",
			"4. Maccabbes 1:1",
			"4. Maccabeee 1:1",
			"4. Macccabbe 1:1",
			"4. Macccabee 1:1",
			"4. Macccabes 1:1",
			"4. Macabbbe 1:1",
			"4. Macabbee 1:1",
			"4. Macabbes 1:1",
			"4. Macabeee 1:1",
			"4. Macabees 1:1",
			"4. Maccabbe 1:1",
			"4. Maccabee 1:1",
			"4. Maccabes 1:1",
			"4. Macccabe 1:1",
			"4. Macabbe 1:1",
			"4. Macabee 1:1",
			"4. Macabes 1:1",
			"4. Maccabe 1:1",
			"4. Macabe 1:1",
			"4. Maccc 1:1",
			"4. Macc 1:1",
			"4. Mac 1:1",
			"IV Macabbbeee 1:1",
			"IV Macabbbees 1:1",
			"IV Macabbeees 1:1",
			"IV Maccabbbee 1:1",
			"IV Maccabbbes 1:1",
			"IV Maccabbeee 1:1",
			"IV Maccabbees 1:1",
			"IV Maccabeees 1:1",
			"IV Macccabbbe 1:1",
			"IV Macccabbee 1:1",
			"IV Macccabbes 1:1",
			"IV Macccabeee 1:1",
			"IV Macccabees 1:1",
			"IV Macabbbee 1:1",
			"IV Macabbbes 1:1",
			"IV Macabbeee 1:1",
			"IV Macabbees 1:1",
			"IV Macabeees 1:1",
			"IV Maccabbbe 1:1",
			"IV Maccabbee 1:1",
			"IV Maccabbes 1:1",
			"IV Maccabeee 1:1",
			"IV Macccabbe 1:1",
			"IV Macccabee 1:1",
			"IV Macccabes 1:1",
			"IV Macabbbe 1:1",
			"IV Macabbee 1:1",
			"IV Macabbes 1:1",
			"IV Macabeee 1:1",
			"IV Macabees 1:1",
			"IV Maccabbe 1:1",
			"IV Maccabee 1:1",
			"IV Maccabes 1:1",
			"IV Macccabe 1:1",
			"IV Macabbe 1:1",
			"IV Macabee 1:1",
			"IV Macabes 1:1",
			"IV Maccabe 1:1",
			"IV Macabe 1:1",
			"IV Maccc 1:1",
			"IV Macc 1:1",
			"IV Mac 1:1",
			"IV. Macabbbeee 1:1",
			"IV. Macabbbees 1:1",
			"IV. Macabbeees 1:1",
			"IV. Maccabbbee 1:1",
			"IV. Maccabbbes 1:1",
			"IV. Maccabbeee 1:1",
			"IV. Maccabbees 1:1",
			"IV. Maccabeees 1:1",
			"IV. Macccabbbe 1:1",
			"IV. Macccabbee 1:1",
			"IV. Macccabbes 1:1",
			"IV. Macccabeee 1:1",
			"IV. Macccabees 1:1",
			"IV. Macabbbee 1:1",
			"IV. Macabbbes 1:1",
			"IV. Macabbeee 1:1",
			"IV. Macabbees 1:1",
			"IV. Macabeees 1:1",
			"IV. Maccabbbe 1:1",
			"IV. Maccabbee 1:1",
			"IV. Maccabbes 1:1",
			"IV. Maccabeee 1:1",
			"IV. Macccabbe 1:1",
			"IV. Macccabee 1:1",
			"IV. Macccabes 1:1",
			"IV. Macabbbe 1:1",
			"IV. Macabbee 1:1",
			"IV. Macabbes 1:1",
			"IV. Macabeee 1:1",
			"IV. Macabees 1:1",
			"IV. Maccabbe 1:1",
			"IV. Maccabee 1:1",
			"IV. Maccabes 1:1",
			"IV. Macccabe 1:1",
			"IV. Macabbe 1:1",
			"IV. Macabee 1:1",
			"IV. Macabes 1:1",
			"IV. Maccabe 1:1",
			"IV. Macabe 1:1",
			"IV. Maccc 1:1",
			"IV. Macc 1:1",
			"IV. Mac 1:1",
			"Fourth Macabbbeee 1:1",
			"Fourth Macabbbees 1:1",
			"Fourth Macabbeees 1:1",
			"Fourth Maccabbbee 1:1",
			"Fourth Maccabbbes 1:1",
			"Fourth Maccabbeee 1:1",
			"Fourth Maccabbees 1:1",
			"Fourth Maccabeees 1:1",
			"Fourth Macccabbbe 1:1",
			"Fourth Macccabbee 1:1",
			"Fourth Macccabbes 1:1",
			"Fourth Macccabeee 1:1",
			"Fourth Macccabees 1:1",
			"Fourth Macabbbee 1:1",
			"Fourth Macabbbes 1:1",
			"Fourth Macabbeee 1:1",
			"Fourth Macabbees 1:1",
			"Fourth Macabeees 1:1",
			"Fourth Maccabbbe 1:1",
			"Fourth Maccabbee 1:1",
			"Fourth Maccabbes 1:1",
			"Fourth Maccabeee 1:1",
			"Fourth Macccabbe 1:1",
			"Fourth Macccabee 1:1",
			"Fourth Macccabes 1:1",
			"Fourth Macabbbe 1:1",
			"Fourth Macabbee 1:1",
			"Fourth Macabbes 1:1",
			"Fourth Macabeee 1:1",
			"Fourth Macabees 1:1",
			"Fourth Maccabbe 1:1",
			"Fourth Maccabee 1:1",
			"Fourth Maccabes 1:1",
			"Fourth Macccabe 1:1",
			"Fourth Macabbe 1:1",
			"Fourth Macabee 1:1",
			"Fourth Macabes 1:1",
			"Fourth Maccabe 1:1",
			"Fourth Macabe 1:1",
			"Fourth Maccc 1:1",
			"Fourth Macc 1:1",
			"Fourth Mac 1:1",
			"Fourth. Macabbbeee 1:1",
			"Fourth. Macabbbees 1:1",
			"Fourth. Macabbeees 1:1",
			"Fourth. Maccabbbee 1:1",
			"Fourth. Maccabbbes 1:1",
			"Fourth. Maccabbeee 1:1",
			"Fourth. Maccabbees 1:1",
			"Fourth. Maccabeees 1:1",
			"Fourth. Macccabbbe 1:1",
			"Fourth. Macccabbee 1:1",
			"Fourth. Macccabbes 1:1",
			"Fourth. Macccabeee 1:1",
			"Fourth. Macccabees 1:1",
			"Fourth. Macabbbee 1:1",
			"Fourth. Macabbbes 1:1",
			"Fourth. Macabbeee 1:1",
			"Fourth. Macabbees 1:1",
			"Fourth. Macabeees 1:1",
			"Fourth. Maccabbbe 1:1",
			"Fourth. Maccabbee 1:1",
			"Fourth. Maccabbes 1:1",
			"Fourth. Maccabeee 1:1",
			"Fourth. Macccabbe 1:1",
			"Fourth. Macccabee 1:1",
			"Fourth. Macccabes 1:1",
			"Fourth. Macabbbe 1:1",
			"Fourth. Macabbee 1:1",
			"Fourth. Macabbes 1:1",
			"Fourth. Macabeee 1:1",
			"Fourth. Macabees 1:1",
			"Fourth. Maccabbe 1:1",
			"Fourth. Maccabee 1:1",
			"Fourth. Maccabes 1:1",
			"Fourth. Macccabe 1:1",
			"Fourth. Macabbe 1:1",
			"Fourth. Macabee 1:1",
			"Fourth. Macabes 1:1",
			"Fourth. Maccabe 1:1",
			"Fourth. Macabe 1:1",
			"Fourth. Maccc 1:1",
			"Fourth. Macc 1:1",
			"Fourth. Mac 1:1",
			"4Macc 1:1",
			"4 Mc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek,Ezra (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek,Ezra (eng)", () => {
		expect(p.parse("Ez 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek,Ezra (eng)", () => {
		const samples = [
			"Ez 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab,Hag (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab,Hag (eng)", () => {
		expect(p.parse("Ha 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab,Hag (eng)", () => {
		const samples = [
			"Ha 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb,Hab (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb,Hab (eng)", () => {
		expect(p.parse("Hb 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb,Hab (eng)", () => {
		const samples = [
			"Hb 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John,Jonah,Job,Josh,Joel (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John,Jonah,Job,Josh,Joel (eng)", () => {
		expect(p.parse("Jo 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John,Jonah,Job,Josh,Joel (eng)", () => {
		const samples = [
			"Jo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude,Judg (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude,Judg (eng)", () => {
		expect(p.parse("Jud 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jd 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Ju 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude,Judg (eng)", () => {
		const samples = [
			"Jud 1:1",
			"Jd 1:1",
			"Ju 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt,Mark,Mal (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt,Mark,Mal (eng)", () => {
		expect(p.parse("Ma 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt,Mark,Mal (eng)", () => {
		const samples = [
			"Ma 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil,Phlm (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil,Phlm (eng)", () => {
		expect(p.parse("Ph 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil,Phlm (eng)", () => {
		const samples = [
			"Ph 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph,Zech (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph,Zech (eng)", () => {
		expect(p.parse("Ze 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph,Zech (eng)", () => {
		const samples = [
			"Ze 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Preferred book names (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle preferred book names (eng)", () => {
		expect(p.parse("Gen. 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Ex. 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Lev. 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Num. 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Deut. 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Josh. 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Judg. 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("1Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sam. 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("2Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sam. 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("1Ki 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("2Ki 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("1Ch 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Chron. 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("2Ch 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Chron. 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("Neh. 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Est. 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Ps. 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Pss. 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Prov. 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Eccles. 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Isa. 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Jer. 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Lam. 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Ezek. 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Dan. 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Hos. 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Obad. 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Mic. 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Nah. 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Hab. 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Zeph. 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Hag. 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Zech. 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Mal. 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Matt. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Rom. 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("1Co 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Cor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("2Co 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Cor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("Gal. 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Eph. 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Phil. 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Col. 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("1Th 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Thess. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("2Th 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Thess. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("1Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tim. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("2Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tim. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("Philem. 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Heb. 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("1Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pet. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("2Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pet. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("1Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("2Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("3Jn 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Rev. 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Tob. 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Jdt. 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Gr. Est. 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Wisd. Sol. 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Sir. 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Bar. 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Pr. Azar. 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Sus. 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Ep. Jer. 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("1Mc 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1 Macc. 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("2Mc 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2 Macc. 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("3Mc 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3 Macc. 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("4Mc 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4 Macc. 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("1 Esd. 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("2 Esd. 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("Pr. Man. 1:1").osis()).toEqual("PrMan.1.1");
	});
	it("should report the position of the whole reference for preferred book names (eng)", () => {
		const samples = [
			"Gen. 1:1",
			"Ex. 1:1",
			"Lev. 1:1",
			"Num. 1:1",
			"Deut. 1:1",
			"Josh. 1:1",
			"Judg. 1:1",
			"1Sa 1:1",
			"1 Sam. 1:1",
			"2Sa 1:1",
			"2 Sam. 1:1",
			"1Ki 1:1",
			"2Ki 1:1",
			"1Ch 1:1",
			"1 Chron. 1:1",
			"2Ch 1:1",
			"2 Chron. 1:1",
			"Neh. 1:1",
			"Est. 1:1",
			"Ps. 1:1",
			"Pss. 1:1",
			"Prov. 1:1",
			"Eccles. 1:1",
			"Isa. 1:1",
			"Jer. 1:1",
			"Lam. 1:1",
			"Ezek. 1:1",
			"Dan. 1:1",
			"Hos. 1:1",
			"Obad. 1:1",
			"Mic. 1:1",
			"Nah. 1:1",
			"Hab. 1:1",
			"Zeph. 1:1",
			"Hag. 1:1",
			"Zech. 1:1",
			"Mal. 1:1",
			"Matt. 1:1",
			"Rom. 1:1",
			"1Co 1:1",
			"1 Cor. 1:1",
			"2Co 1:1",
			"2 Cor. 1:1",
			"Gal. 1:1",
			"Eph. 1:1",
			"Phil. 1:1",
			"Col. 1:1",
			"1Th 1:1",
			"1 Thess. 1:1",
			"2Th 1:1",
			"2 Thess. 1:1",
			"1Ti 1:1",
			"1 Tim. 1:1",
			"2Ti 1:1",
			"2 Tim. 1:1",
			"Philem. 1:1",
			"Heb. 1:1",
			"1Pe 1:1",
			"1 Pet. 1:1",
			"2Pe 1:1",
			"2 Pet. 1:1",
			"1Jn 1:1",
			"2Jn 1:1",
			"3Jn 1:1",
			"Rev. 1:1",
			"Tob. 1:1",
			"Jdt. 1:1",
			"Gr. Est. 1:1",
			"Wisd. Sol. 1:1",
			"Sir. 1:1",
			"Bar. 1:1",
			"Pr. Azar. 1:1",
			"Sus. 1:1",
			"Ep. Jer. 1:1",
			"1Mc 1:1",
			"1 Macc. 1:1",
			"2Mc 1:1",
			"2 Macc. 1:1",
			"3Mc 1:1",
			"3 Macc. 1:1",
			"4Mc 1:1",
			"4 Macc. 1:1",
			"1 Esd. 1:1",
			"2 Esd. 1:1",
			"Pr. Man. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle ranges (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (eng)", () => {
		expect(p.parse("Titus 1:1 through 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Matt 1through2").osis()).toEqual("Matt.1-Matt.2");
		expect(p.parse("Phlm 2 through 3").osis()).toEqual("Phlm.1.2-Phlm.1.3");
		expect(p.parse("Titus 1:1 thru 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Matt 1thru2").osis()).toEqual("Matt.1-Matt.2");
		expect(p.parse("Phlm 2 thru 3").osis()).toEqual("Phlm.1.2-Phlm.1.3");
		expect(p.parse("Titus 1:1 to 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Matt 1to2").osis()).toEqual("Matt.1-Matt.2");
		expect(p.parse("Phlm 2 to 3").osis()).toEqual("Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (eng)", () => {
		expect(p.parse("Titus 1:1, chapters 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 chapters 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, chapter 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 chapter 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, chapts. 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 chapts. 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, chapts 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 chapts 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, chpts. 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 chpts. 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, chpts 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 chpts 6").osis()).toEqual("Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (eng)", () => {
		expect(p.parse("Exod 1:1 verses 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm verses 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 verse 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm verse 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 ver. 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm ver. 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 ver 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm ver 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 vss. 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm vss. 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 vss 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm vss 6").osis()).toEqual("Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (eng)", () => {
		expect(p.parse("Exod 1:1 and 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 and 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 compare 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 compare 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 cf. 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 cf. 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 cf 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 cf 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 see also 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 see also 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
		expect(p.parse("Exod 1:1 also 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 also 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (eng)", () => {
		expect(p.parse("Ps 3 title, 4:2, 5:title").osis()).toEqual("Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (eng)", () => {
		expect(p.parse("Rev 3ff, 4:2ff").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
		expect(p.parse("Rev 3f, 4:2f").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (eng)", () => {
		expect(p.parse("Lev 1 (AMP)").osis_and_translations()).toEqual([["Lev.1","AMP"]]);
		expect(p.parse("Lev 1 (ASV)").osis_and_translations()).toEqual([["Lev.1","ASV"]]);
		expect(p.parse("Lev 1 (CEB)").osis_and_translations()).toEqual([["Lev.1","CEB"]]);
		expect(p.parse("Lev 1 (CEV)").osis_and_translations()).toEqual([["Lev.1","CEV"]]);
		expect(p.parse("Lev 1 (CSB)").osis_and_translations()).toEqual([["Lev.1","CSB"]]);
		expect(p.parse("Lev 1 (ERV)").osis_and_translations()).toEqual([["Lev.1","ERV"]]);
		expect(p.parse("Lev 1 (ESV)").osis_and_translations()).toEqual([["Lev.1","ESV"]]);
		expect(p.parse("Lev 1 (HCSB)").osis_and_translations()).toEqual([["Lev.1","HCSB"]]);
		expect(p.parse("Lev 1 (KJV)").osis_and_translations()).toEqual([["Lev.1","KJV"]]);
		expect(p.parse("Lev 1 (LXX)").osis_and_translations()).toEqual([["Lev.1","LXX"]]);
		expect(p.parse("Lev 1 (MSG)").osis_and_translations()).toEqual([["Lev.1","MSG"]]);
		expect(p.parse("Lev 1 (NAB)").osis_and_translations()).toEqual([["Lev.1","NAB"]]);
		expect(p.parse("Lev 1 (NABRE)").osis_and_translations()).toEqual([["Lev.1","NABRE"]]);
		expect(p.parse("Lev 1 (NAS)").osis_and_translations()).toEqual([["Lev.1","NASB"]]);
		expect(p.parse("Lev 1 (NASB)").osis_and_translations()).toEqual([["Lev.1","NASB"]]);
		expect(p.parse("Lev 1 (NET)").osis_and_translations()).toEqual([["Lev.1","NET"]]);
		expect(p.parse("Lev 1 (NIRV)").osis_and_translations()).toEqual([["Lev.1","NIRV"]]);
		expect(p.parse("Lev 1 (NIV)").osis_and_translations()).toEqual([["Lev.1","NIV"]]);
		expect(p.parse("Lev 1 (NKJV)").osis_and_translations()).toEqual([["Lev.1","NKJV"]]);
		expect(p.parse("Lev 1 (NLT)").osis_and_translations()).toEqual([["Lev.1","NLT"]]);
	});
});
describe("Parser helper should handle book ranges (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (eng)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1st Jo through 3rd Jo").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1st Jo thru 3rd Jo").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1st Jo to 3rd Jo").osis()).toEqual("1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (eng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (eng)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("—Matt—").osis()).toEqual("Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("“Matt 1:1”").osis()).toEqual("Matt.1.1");
	});
});
