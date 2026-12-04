"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mey.js";

describe("Localized book Gen (mey)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mey)", () => {
		expect(p.parse("التكوين 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("تك 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mey)", () => {
		const samples = [
			"التكوين 1:1",
			"تك 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
