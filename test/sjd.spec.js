"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sjd.js";

describe("Localized book Matt (sjd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sjd)", () => {
		expect(p.parse("Махьтвеест 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Махьт 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sjd)", () => {
		const samples = [
			"Махьтвеест 1:1",
			"Махьт 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
