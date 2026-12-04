"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/diq.js";

describe("Localized book Ps (diq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (diq)", () => {
		expect(p.parse("Mezmûrî 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mez. 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (diq)", () => {
		const samples = [
			"Mezmûrî 1:1",
			"Mez. 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (diq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (diq)", () => {
		expect(p.parse("Lûq. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lûqa 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (diq)", () => {
		const samples = [
			"Lûq. 1:1",
			"Lûqa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
