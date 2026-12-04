"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nyy.js";

describe("Localized book Gen (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (nyy)", () => {
		expect(p.parse("Ubwandilo 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Ubwa. 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Bwa 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (nyy)", () => {
		const samples = [
			"Ubwandilo 1:1",
			"Ubwa. 1:1",
			"Bwa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (nyy)", () => {
		expect(p.parse("Ukusoka 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Ukusōka 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Ukusō. 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Kuso 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (nyy)", () => {
		const samples = [
			"Ukusoka 1:1",
			"Ukusōka 1:1",
			"Ukusō. 1:1",
			"Kuso 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (nyy)", () => {
		expect(p.parse("Abanyalēbị 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Banyalevi 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lēbị. 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levi 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (nyy)", () => {
		const samples = [
			"Abanyalēbị 1:1",
			"Banyalevi 1:1",
			"Lēbị. 1:1",
			"Levi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (nyy)", () => {
		expect(p.parse("Ukubaligwa 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Imbalilo 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Imba. 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Kuba 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (nyy)", () => {
		const samples = [
			"Ukubaligwa 1:1",
			"Imbalilo 1:1",
			"Imba. 1:1",
			"Kuba 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (nyy)", () => {
		expect(p.parse("Ulwịlilisyo 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Inguto 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Ulwị. 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Ingu 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (nyy)", () => {
		const samples = [
			"Ulwịlilisyo 1:1",
			"Inguto 1:1",
			"Ulwị. 1:1",
			"Ingu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nyy)", () => {
		expect(p.parse("Ulusetulilo 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Ubusetuli 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Ʉbʉsetʉli 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Buset 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Ulus. 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Rev 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nyy)", () => {
		const samples = [
			"Ulusetulilo 1:1",
			"Ubusetuli 1:1",
			"Ʉbʉsetʉli 1:1",
			"Buset 1:1",
			"Ulus. 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (nyy)", () => {
		expect(p.parse("Ukukumbuka Īngomēlesyo 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Ukukumbusya Indagiloo 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Kukumbu 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Ingo. 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (nyy)", () => {
		const samples = [
			"Ukukumbuka Īngomēlesyo 1:1",
			"Ukukumbusya Indagiloo 1:1",
			"Kukumbu 1:1",
			"Ingo. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (nyy)", () => {
		expect(p.parse("Josw. 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Joswa 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yoswa 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yos 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (nyy)", () => {
		const samples = [
			"Josw. 1:1",
			"Joswa 1:1",
			"Yoswa 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (nyy)", () => {
		expect(p.parse("Abalagilị 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Abalongi 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Abal. 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Balo 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (nyy)", () => {
		const samples = [
			"Abalagilị 1:1",
			"Abalongi 1:1",
			"Abal. 1:1",
			"Balo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (nyy)", () => {
		expect(p.parse("Luti 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Ruti 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (nyy)", () => {
		const samples = [
			"Luti 1:1",
			"Ruti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (nyy)", () => {
		expect(p.parse("Jesaja 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Yesaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Jes. 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Yes 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (nyy)", () => {
		const samples = [
			"Jesaja 1:1",
			"Yesaya 1:1",
			"Jes. 1:1",
			"Yes 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (nyy)", () => {
		expect(p.parse("1 Samueli 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samwelị 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Samu 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samueli 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samwelị 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samu 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Sam. 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (nyy)", () => {
		const samples = [
			"1 Samueli 1:1",
			"1 Samwelị 1:1",
			"1 Samu 1:1",
			"1. Samueli 1:1",
			"1. Samwelị 1:1",
			"1. Samu 1:1",
			"1Sam. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (nyy)", () => {
		expect(p.parse("2 Samueli 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samwelị 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Samu 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samueli 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samwelị 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samu 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Sam. 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (nyy)", () => {
		const samples = [
			"2 Samueli 1:1",
			"2 Samwelị 1:1",
			"2 Samu 1:1",
			"2. Samueli 1:1",
			"2. Samwelị 1:1",
			"2. Samu 1:1",
			"2Sam. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (nyy)", () => {
		expect(p.parse("1 Abanyafyale 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Banyafyale 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Banyaf 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Abanyafyale 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Banyafyale 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Banyaf 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Aban. 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (nyy)", () => {
		const samples = [
			"1 Abanyafyale 1:1",
			"1 Banyafyale 1:1",
			"1 Banyaf 1:1",
			"1. Abanyafyale 1:1",
			"1. Banyafyale 1:1",
			"1. Banyaf 1:1",
			"1Aban. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (nyy)", () => {
		expect(p.parse("2 Abanyafyale 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Banyafyale 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Banyaf 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Abanyafyale 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Banyafyale 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Banyaf 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Aban. 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (nyy)", () => {
		const samples = [
			"2 Abanyafyale 1:1",
			"2 Banyafyale 1:1",
			"2 Banyaf 1:1",
			"2. Abanyafyale 1:1",
			"2. Banyafyale 1:1",
			"2. Banyaf 1:1",
			"2Aban. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (nyy)", () => {
		expect(p.parse("1 Inongwa Sya Mbukulu 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Sya Ntubalilo 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Syambu 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Inongwa Sya Mbukulu 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Sya Ntubalilo 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Syambu 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Ntu. 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (nyy)", () => {
		const samples = [
			"1 Inongwa Sya Mbukulu 1:1",
			"1 Sya Ntubalilo 1:1",
			"1 Syambu 1:1",
			"1. Inongwa Sya Mbukulu 1:1",
			"1. Sya Ntubalilo 1:1",
			"1. Syambu 1:1",
			"1Ntu. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (nyy)", () => {
		expect(p.parse("2 Inongwa Sya Mbukulu 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Sya Ntubalilo 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Syambu 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Inongwa Sya Mbukulu 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Sya Ntubalilo 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Syambu 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Ntu. 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (nyy)", () => {
		const samples = [
			"2 Inongwa Sya Mbukulu 1:1",
			"2 Sya Ntubalilo 1:1",
			"2 Syambu 1:1",
			"2. Inongwa Sya Mbukulu 1:1",
			"2. Sya Ntubalilo 1:1",
			"2. Syambu 1:1",
			"2Ntu. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (nyy)", () => {
		expect(p.parse("Esel. 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Esela 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezra 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (nyy)", () => {
		const samples = [
			"Esel. 1:1",
			"Esela 1:1",
			"Ezra 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (nyy)", () => {
		expect(p.parse("Nehemịja 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehemiya 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehe. 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Nehe 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (nyy)", () => {
		const samples = [
			"Nehemịja 1:1",
			"Nehemiya 1:1",
			"Nehe. 1:1",
			"Nehe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (nyy)", () => {
		expect(p.parse("Estere 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esịt. 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esịta 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (nyy)", () => {
		const samples = [
			"Estere 1:1",
			"Esịt. 1:1",
			"Esịta 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (nyy)", () => {
		expect(p.parse("Jobu 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Jobụ 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (nyy)", () => {
		const samples = [
			"Jobu 1:1",
			"Jobụ 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (nyy)", () => {
		expect(p.parse("MaSalimo 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Isabulị 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Salimo 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Isab. 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (nyy)", () => {
		const samples = [
			"MaSalimo 1:1",
			"Isabulị 1:1",
			"Salimo 1:1",
			"Isab. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (nyy)", () => {
		expect(p.parse("Isya Mbupingamu 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Mbupīngamụ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Mbup. 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Mbupi 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (nyy)", () => {
		const samples = [
			"Isya Mbupingamu 1:1",
			"Mbupīngamụ 1:1",
			"Mbup. 1:1",
			"Mbupi 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (nyy)", () => {
		expect(p.parse("Nndumbililị 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Undumbilili 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Ndumbi 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Nndu. 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (nyy)", () => {
		const samples = [
			"Nndumbililị 1:1",
			"Undumbilili 1:1",
			"Ndumbi 1:1",
			"Nndu. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (nyy)", () => {
		expect(p.parse("Ulwimbo Ulukulu 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Lwimbo ulunụnụ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Lwimbo 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Lwi. 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (nyy)", () => {
		const samples = [
			"Ulwimbo Ulukulu 1:1",
			"Lwimbo ulunụnụ 1:1",
			"Lwimbo 1:1",
			"Lwi. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (nyy)", () => {
		expect(p.parse("Jelemịja 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yeremiya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jel. 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yere 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (nyy)", () => {
		const samples = [
			"Jelemịja 1:1",
			"Yeremiya 1:1",
			"Jel. 1:1",
			"Yere 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (nyy)", () => {
		expect(p.parse("Esekyelị 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezekieli 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Esek. 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Eze 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (nyy)", () => {
		const samples = [
			"Esekyelị 1:1",
			"Ezekieli 1:1",
			"Esek. 1:1",
			"Eze 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (nyy)", () => {
		expect(p.parse("Ndanịelị 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Danieli 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Ndan. 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dan 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (nyy)", () => {
		const samples = [
			"Ndanịelị 1:1",
			"Danieli 1:1",
			"Ndan. 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (nyy)", () => {
		expect(p.parse("Hosea 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Osịj. 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Osịja 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hos 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (nyy)", () => {
		const samples = [
			"Hosea 1:1",
			"Osịj. 1:1",
			"Osịja 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (nyy)", () => {
		expect(p.parse("Joel. 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Joelị 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoeli 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (nyy)", () => {
		const samples = [
			"Joel. 1:1",
			"Joelị 1:1",
			"Yoeli 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (nyy)", () => {
		expect(p.parse("Amos. 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amosi 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amosị 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (nyy)", () => {
		const samples = [
			"Amos. 1:1",
			"Amosi 1:1",
			"Amosị 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (nyy)", () => {
		expect(p.parse("Obadiya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obatịja 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obat. 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obad 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (nyy)", () => {
		const samples = [
			"Obadiya 1:1",
			"Obatịja 1:1",
			"Obat. 1:1",
			"Obad 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (nyy)", () => {
		expect(p.parse("Jona 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yona 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (nyy)", () => {
		const samples = [
			"Jona 1:1",
			"Yona 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (nyy)", () => {
		expect(p.parse("Mika 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (nyy)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (nyy)", () => {
		expect(p.parse("Nahumu 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nahụmụ 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nahu. 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nahu 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (nyy)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nahụmụ 1:1",
			"Nahu. 1:1",
			"Nahu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (nyy)", () => {
		expect(p.parse("Habakụkị 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Habakuku 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Haba. 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Haba 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (nyy)", () => {
		const samples = [
			"Habakụkị 1:1",
			"Habakuku 1:1",
			"Haba. 1:1",
			"Haba 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (nyy)", () => {
		expect(p.parse("Sefanịja 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefaniya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Sefa. 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zefa 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (nyy)", () => {
		const samples = [
			"Sefanịja 1:1",
			"Zefaniya 1:1",
			"Sefa. 1:1",
			"Zefa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (nyy)", () => {
		expect(p.parse("Hagayi 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haga. 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hagai 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Haga 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (nyy)", () => {
		const samples = [
			"Hagayi 1:1",
			"Haga. 1:1",
			"Hagai 1:1",
			"Haga 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (nyy)", () => {
		expect(p.parse("Sakalịja 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zekariya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Saka. 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zeka 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (nyy)", () => {
		const samples = [
			"Sakalịja 1:1",
			"Zekariya 1:1",
			"Saka. 1:1",
			"Zeka 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (nyy)", () => {
		expect(p.parse("Malaki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malakị 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mala. 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mala 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (nyy)", () => {
		const samples = [
			"Malaki 1:1",
			"Malakị 1:1",
			"Mala. 1:1",
			"Mala 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nyy)", () => {
		expect(p.parse("Matai 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mataị 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nyy)", () => {
		const samples = [
			"Matai 1:1",
			"Mataị 1:1",
			"Mat. 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nyy)", () => {
		expect(p.parse("Maalɨka 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Malika 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mali. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Marko 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mar. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mar 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mrk 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nyy)", () => {
		const samples = [
			"Maalɨka 1:1",
			"Malika 1:1",
			"Mali. 1:1",
			"Marko 1:1",
			"Mar. 1:1",
			"Mar 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nyy)", () => {
		expect(p.parse("Lʉʉka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luk. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luk 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nyy)", () => {
		const samples = [
			"Lʉʉka 1:1",
			"Luk. 1:1",
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nyy)", () => {
		expect(p.parse("1Joh. 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Jn 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Johani 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Johanị 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yohani 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yoh. 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yoh 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Johani 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Johanị 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yohani 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yoh. 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yoh 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nyy)", () => {
		const samples = [
			"1Joh. 1:1",
			"1Jn 1:1",
			"1 Johani 1:1",
			"1 Johanị 1:1",
			"1 Yohani 1:1",
			"1 Yoh. 1:1",
			"1 Yoh 1:1",
			"1. Johani 1:1",
			"1. Johanị 1:1",
			"1. Yohani 1:1",
			"1. Yoh. 1:1",
			"1. Yoh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nyy)", () => {
		expect(p.parse("2Joh. 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Jn 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Johani 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Johanị 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yohani 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yoh. 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yoh 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Johani 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Johanị 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yohani 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yoh. 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yoh 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nyy)", () => {
		const samples = [
			"2Joh. 1:1",
			"2Jn 1:1",
			"2 Johani 1:1",
			"2 Johanị 1:1",
			"2 Yohani 1:1",
			"2 Yoh. 1:1",
			"2 Yoh 1:1",
			"2. Johani 1:1",
			"2. Johanị 1:1",
			"2. Yohani 1:1",
			"2. Yoh. 1:1",
			"2. Yoh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nyy)", () => {
		expect(p.parse("3 Johani 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Johanị 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yohani 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yoh. 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yoh 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Joh. 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Jn 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nyy)", () => {
		const samples = [
			"3 Johani 1:1",
			"3 Johanị 1:1",
			"3 Yohani 1:1",
			"3 Yoh. 1:1",
			"3 Yoh 1:1",
			"3Joh. 1:1",
			"3Jn 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nyy)", () => {
		expect(p.parse("Johani 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Johanị 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yohani 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Joh. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yoh. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Jhn 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yoh 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (nyy)", () => {
		const samples = [
			"Johani 1:1",
			"Johanị 1:1",
			"Yohani 1:1",
			"Joh. 1:1",
			"Yoh. 1:1",
			"Jhn 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nyy)", () => {
		expect(p.parse("Imbombo sya batumigwa 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Īmbōmbo Sya Batumịgwa 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Ɨmbombo sya Batʉmigwa 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Batu. 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Bat. 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Imbo 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Act 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nyy)", () => {
		const samples = [
			"Imbombo sya batumigwa 1:1",
			"Īmbōmbo Sya Batumịgwa 1:1",
			"Ɨmbombo sya Batʉmigwa 1:1",
			"Batu. 1:1",
			"Bat. 1:1",
			"Imbo 1:1",
			"Act 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nyy)", () => {
		expect(p.parse("Abalooma 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Abalōma 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("BaRoma 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Balo. 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nyy)", () => {
		const samples = [
			"Abalooma 1:1",
			"Abalōma 1:1",
			"BaRoma 1:1",
			"Balo. 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nyy)", () => {
		expect(p.parse("1 Abakolinti 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Abakolịntị 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Bakorinti 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Kor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Abakolinti 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Abakolịntị 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Bakorinti 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Kor. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Kor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Kol. 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Cor 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nyy)", () => {
		const samples = [
			"1 Abakolinti 1:1",
			"1 Abakolịntị 1:1",
			"1 Bakorinti 1:1",
			"1 Kor. 1:1",
			"1 Kor 1:1",
			"1. Abakolinti 1:1",
			"1. Abakolịntị 1:1",
			"1. Bakorinti 1:1",
			"1. Kor. 1:1",
			"1. Kor 1:1",
			"1Kol. 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nyy)", () => {
		expect(p.parse("2 KubaKorinti 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Abakolinti 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Abakolịntị 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Bakorinti 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Kor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. KubaKorinti 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Abakolinti 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Abakolịntị 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Bakorinti 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Kor. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Kor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Kol. 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Cor 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nyy)", () => {
		const samples = [
			"2 KubaKorinti 1:1",
			"2 Abakolinti 1:1",
			"2 Abakolịntị 1:1",
			"2 Bakorinti 1:1",
			"2 Kor. 1:1",
			"2 Kor 1:1",
			"2. KubaKorinti 1:1",
			"2. Abakolinti 1:1",
			"2. Abakolịntị 1:1",
			"2. Bakorinti 1:1",
			"2. Kor. 1:1",
			"2. Kor 1:1",
			"2Kol. 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nyy)", () => {
		expect(p.parse("Abakolosi 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Abakolosị 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("BaKolosi 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolo. 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kolos 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kol. 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Col 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (nyy)", () => {
		const samples = [
			"Abakolosi 1:1",
			"Abakolosị 1:1",
			"BaKolosi 1:1",
			"Kolo. 1:1",
			"Kolos 1:1",
			"Kol. 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nyy)", () => {
		expect(p.parse("Abagalatija 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Abagalatị 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("BaGalatia 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gala. 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nyy)", () => {
		const samples = [
			"Abagalatija 1:1",
			"Abagalatị 1:1",
			"BaGalatia 1:1",
			"Gala. 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nyy)", () => {
		expect(p.parse("Abaefesi 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Abaefesị 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("BaEfesi 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efes. 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ēfes. 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eph 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ef 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nyy)", () => {
		const samples = [
			"Abaefesi 1:1",
			"Abaefesị 1:1",
			"BaEfesi 1:1",
			"Efes. 1:1",
			"Ēfes. 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nyy)", () => {
		expect(p.parse("Abafilipi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Abafịlịpị 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("BaFilipi 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Bafị. 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filip 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Php 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nyy)", () => {
		const samples = [
			"Abafilipi 1:1",
			"Abafịlịpị 1:1",
			"BaFilipi 1:1",
			"Bafị. 1:1",
			"Filip 1:1",
			"Php 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nyy)", () => {
		expect(p.parse("1 Kubatesalonike 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Abatesaloniki 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Abatesalonịkị 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Batesalonike 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Kub. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Tes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Kubatesalonike 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Abatesaloniki 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Abatesalonịkị 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Batesalonike 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Kub. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Tes 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Tes. 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Th 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nyy)", () => {
		const samples = [
			"1 Kubatesalonike 1:1",
			"1 Abatesaloniki 1:1",
			"1 Abatesalonịkị 1:1",
			"1 Batesalonike 1:1",
			"1 Kub. 1:1",
			"1 Tes 1:1",
			"1. Kubatesalonike 1:1",
			"1. Abatesaloniki 1:1",
			"1. Abatesalonịkị 1:1",
			"1. Batesalonike 1:1",
			"1. Kub. 1:1",
			"1. Tes 1:1",
			"1Tes. 1:1",
			"1Th 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nyy)", () => {
		expect(p.parse("2 Kubatesalonike 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Abatesaloniki 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Abatesalonịkị 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Batesalonike 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Kub. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Kubatesalonike 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Abatesaloniki 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Abatesalonịkị 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Batesalonike 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Kub. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Tes 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Tes. 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Th 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nyy)", () => {
		const samples = [
			"2 Kubatesalonike 1:1",
			"2 Abatesaloniki 1:1",
			"2 Abatesalonịkị 1:1",
			"2 Batesalonike 1:1",
			"2 Kub. 1:1",
			"2 Tes 1:1",
			"2. Kubatesalonike 1:1",
			"2. Abatesaloniki 1:1",
			"2. Abatesalonịkị 1:1",
			"2. Batesalonike 1:1",
			"2. Kub. 1:1",
			"2. Tes 1:1",
			"2Tes. 1:1",
			"2Th 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nyy)", () => {
		expect(p.parse("1 Timoti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tịmotị 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tim. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timoti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tịmotị 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tim. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Tịm. 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Ti 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nyy)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 Tịmotị 1:1",
			"1 Tim. 1:1",
			"1 Tim 1:1",
			"1. Timoti 1:1",
			"1. Tịmotị 1:1",
			"1. Tim. 1:1",
			"1. Tim 1:1",
			"1Tịm. 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nyy)", () => {
		expect(p.parse("2 Timoti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tịmotị 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tim. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timoti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tịmotị 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tim. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tịm. 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Ti 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nyy)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 Tịmotị 1:1",
			"2 Tim. 1:1",
			"2 Tim 1:1",
			"2. Timoti 1:1",
			"2. Tịmotị 1:1",
			"2. Tim. 1:1",
			"2. Tim 1:1",
			"2Tịm. 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nyy)", () => {
		expect(p.parse("Tiiti 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titi 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tịtị 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tit 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nyy)", () => {
		const samples = [
			"Tiiti 1:1",
			"Titi 1:1",
			"Tịtị 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nyy)", () => {
		expect(p.parse("Filemoni 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimoni 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fịlịmonị 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fịli. 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fil. 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("File 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nyy)", () => {
		const samples = [
			"Filemoni 1:1",
			"Filimoni 1:1",
			"Fịlịmonị 1:1",
			"Fịli. 1:1",
			"Fil. 1:1",
			"File 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nyy)", () => {
		expect(p.parse("Abahịbulị 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("AbaHiburi 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Abahibʉli 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hibu. 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heb 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Hib 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nyy)", () => {
		const samples = [
			"Abahịbulị 1:1",
			"AbaHiburi 1:1",
			"Abahibʉli 1:1",
			"Hibu. 1:1",
			"Heb 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nyy)", () => {
		expect(p.parse("Jaakobo 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jakobụ 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yakobu 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jako. 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jas 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yak 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nyy)", () => {
		const samples = [
			"Jaakobo 1:1",
			"Jakobụ 1:1",
			"Yakobu 1:1",
			"Jako. 1:1",
			"Jas 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nyy)", () => {
		expect(p.parse("1 Peeteli 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Petelị 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Peteri 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pet. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Peeteli 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Petelị 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Peteri 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pet. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pet. 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pe 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nyy)", () => {
		const samples = [
			"1 Peeteli 1:1",
			"1 Petelị 1:1",
			"1 Peteri 1:1",
			"1 Pet. 1:1",
			"1 Pet 1:1",
			"1. Peeteli 1:1",
			"1. Petelị 1:1",
			"1. Peteri 1:1",
			"1. Pet. 1:1",
			"1. Pet 1:1",
			"1Pet. 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nyy)", () => {
		expect(p.parse("2 Peeteli 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Petelị 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Peteri 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pet. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Peeteli 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Petelị 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Peteri 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pet. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pet. 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pe 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nyy)", () => {
		const samples = [
			"2 Peeteli 1:1",
			"2 Petelị 1:1",
			"2 Peteri 1:1",
			"2 Pet. 1:1",
			"2 Pet 1:1",
			"2. Peeteli 1:1",
			"2. Petelị 1:1",
			"2. Peteri 1:1",
			"2. Pet. 1:1",
			"2. Pet 1:1",
			"2Pet. 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nyy)", () => {
		expect(p.parse("Jụ̄ta 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jụta. 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Juuta 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yuda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jud 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nyy)", () => {
		const samples = [
			"Jụ̄ta 1:1",
			"Jụta. 1:1",
			"Juuta 1:1",
			"Yuda 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle 'ff' (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (nyy)", () => {
		expect(p.parse("Rev 3ff, 4:2ff").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle book ranges (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nyy)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Joh. - 3 Johani").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Joh. – 3 Johani").osis()).toEqual("1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1Joh. — 3 Johani").osis()).toEqual("1John.1-3John.1");
	});
});
