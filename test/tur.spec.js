"use strict";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tur.js";

describe("Localized book Gen (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tur)", () => {
		expect(p.parse("Yaratİlİş 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Yaratİliş 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Yaratİlış 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Yaratilİş 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Yaratiliş 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Yaratilış 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Yaratılİş 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Yaratıliş 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Yaratılış 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Tesnİye 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Tesniye 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Tesnıye 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Tekvİn 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Tekvin 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Tekvın 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Gen 1:1").osis()).toEqual("Gen.1.1");
		expect(p.parse("Yar 1:1").osis()).toEqual("Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tur)", () => {
		const samples = [
			"Yaratİlİş 1:1",
			"Yaratİliş 1:1",
			"Yaratİlış 1:1",
			"Yaratilİş 1:1",
			"Yaratiliş 1:1",
			"Yaratilış 1:1",
			"Yaratılİş 1:1",
			"Yaratıliş 1:1",
			"Yaratılış 1:1",
			"Tesnİye 1:1",
			"Tesniye 1:1",
			"Tesnıye 1:1",
			"Tekvİn 1:1",
			"Tekvin 1:1",
			"Tekvın 1:1",
			"Gen 1:1",
			"Yar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Exod (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tur)", () => {
		expect(p.parse("Mİsİr'dan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİr'dan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİr'dan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİr'dan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİr'dan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİr'dan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİr'dan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİr'dan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİr'dan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsir'dan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsir'dan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsir'dan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsir'dan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsir'dan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsir'dan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsir'dan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsir'dan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsir'dan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsır'dan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsır'dan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsır'dan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsır'dan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsır'dan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsır'dan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsır'dan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsır'dan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsır'dan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİr'dan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİr'dan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİr'dan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİr'dan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİr'dan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİr'dan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİr'dan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİr'dan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİr'dan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misir'dan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misir'dan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misir'dan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misir'dan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misir'dan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misir'dan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misir'dan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misir'dan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misir'dan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misır'dan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misır'dan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misır'dan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misır'dan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misır'dan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misır'dan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misır'dan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misır'dan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misır'dan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİr'dan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİr'dan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİr'dan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİr'dan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİr'dan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİr'dan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİr'dan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİr'dan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİr'dan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısir'dan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısir'dan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısir'dan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısir'dan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısir'dan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısir'dan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısir'dan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısir'dan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısir'dan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısır'dan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısır'dan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısır'dan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısır'dan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısır'dan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısır'dan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısır'dan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısır'dan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısır'dan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİrdan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİrdan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİrdan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİrdan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİrdan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİrdan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİrdan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİrdan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsİrdan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsirdan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsirdan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsirdan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsirdan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsirdan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsirdan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsirdan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsirdan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsirdan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsırdan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsırdan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsırdan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsırdan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsırdan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsırdan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsırdan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsırdan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mİsırdan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİrdan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİrdan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİrdan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİrdan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİrdan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİrdan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİrdan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİrdan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misİrdan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misirdan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misirdan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misirdan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misirdan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misirdan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misirdan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misirdan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misirdan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misirdan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misırdan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misırdan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misırdan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misırdan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misırdan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misırdan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misırdan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misırdan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Misırdan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİrdan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİrdan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİrdan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİrdan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİrdan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİrdan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİrdan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİrdan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısİrdan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısirdan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısirdan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısirdan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısirdan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısirdan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısirdan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısirdan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısirdan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısirdan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısırdan Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısırdan Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısırdan Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısırdan Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısırdan Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısırdan Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısırdan Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısırdan Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Mısırdan Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Çİkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Çİkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Çİkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Çikİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Çikiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Çikış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Çıkİş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Çıkiş 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Çıkış 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Exod 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Çİk 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Çik 1:1").osis()).toEqual("Exod.1.1");
		expect(p.parse("Çık 1:1").osis()).toEqual("Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tur)", () => {
		const samples = [
			"Mİsİr'dan Çİkİş 1:1",
			"Mİsİr'dan Çİkiş 1:1",
			"Mİsİr'dan Çİkış 1:1",
			"Mİsİr'dan Çikİş 1:1",
			"Mİsİr'dan Çikiş 1:1",
			"Mİsİr'dan Çikış 1:1",
			"Mİsİr'dan Çıkİş 1:1",
			"Mİsİr'dan Çıkiş 1:1",
			"Mİsİr'dan Çıkış 1:1",
			"Mİsir'dan Çİkİş 1:1",
			"Mİsir'dan Çİkiş 1:1",
			"Mİsir'dan Çİkış 1:1",
			"Mİsir'dan Çikİş 1:1",
			"Mİsir'dan Çikiş 1:1",
			"Mİsir'dan Çikış 1:1",
			"Mİsir'dan Çıkİş 1:1",
			"Mİsir'dan Çıkiş 1:1",
			"Mİsir'dan Çıkış 1:1",
			"Mİsır'dan Çİkİş 1:1",
			"Mİsır'dan Çİkiş 1:1",
			"Mİsır'dan Çİkış 1:1",
			"Mİsır'dan Çikİş 1:1",
			"Mİsır'dan Çikiş 1:1",
			"Mİsır'dan Çikış 1:1",
			"Mİsır'dan Çıkİş 1:1",
			"Mİsır'dan Çıkiş 1:1",
			"Mİsır'dan Çıkış 1:1",
			"Misİr'dan Çİkİş 1:1",
			"Misİr'dan Çİkiş 1:1",
			"Misİr'dan Çİkış 1:1",
			"Misİr'dan Çikİş 1:1",
			"Misİr'dan Çikiş 1:1",
			"Misİr'dan Çikış 1:1",
			"Misİr'dan Çıkİş 1:1",
			"Misİr'dan Çıkiş 1:1",
			"Misİr'dan Çıkış 1:1",
			"Misir'dan Çİkİş 1:1",
			"Misir'dan Çİkiş 1:1",
			"Misir'dan Çİkış 1:1",
			"Misir'dan Çikİş 1:1",
			"Misir'dan Çikiş 1:1",
			"Misir'dan Çikış 1:1",
			"Misir'dan Çıkİş 1:1",
			"Misir'dan Çıkiş 1:1",
			"Misir'dan Çıkış 1:1",
			"Misır'dan Çİkİş 1:1",
			"Misır'dan Çİkiş 1:1",
			"Misır'dan Çİkış 1:1",
			"Misır'dan Çikİş 1:1",
			"Misır'dan Çikiş 1:1",
			"Misır'dan Çikış 1:1",
			"Misır'dan Çıkİş 1:1",
			"Misır'dan Çıkiş 1:1",
			"Misır'dan Çıkış 1:1",
			"Mısİr'dan Çİkİş 1:1",
			"Mısİr'dan Çİkiş 1:1",
			"Mısİr'dan Çİkış 1:1",
			"Mısİr'dan Çikİş 1:1",
			"Mısİr'dan Çikiş 1:1",
			"Mısİr'dan Çikış 1:1",
			"Mısİr'dan Çıkİş 1:1",
			"Mısİr'dan Çıkiş 1:1",
			"Mısİr'dan Çıkış 1:1",
			"Mısir'dan Çİkİş 1:1",
			"Mısir'dan Çİkiş 1:1",
			"Mısir'dan Çİkış 1:1",
			"Mısir'dan Çikİş 1:1",
			"Mısir'dan Çikiş 1:1",
			"Mısir'dan Çikış 1:1",
			"Mısir'dan Çıkİş 1:1",
			"Mısir'dan Çıkiş 1:1",
			"Mısir'dan Çıkış 1:1",
			"Mısır'dan Çİkİş 1:1",
			"Mısır'dan Çİkiş 1:1",
			"Mısır'dan Çİkış 1:1",
			"Mısır'dan Çikİş 1:1",
			"Mısır'dan Çikiş 1:1",
			"Mısır'dan Çikış 1:1",
			"Mısır'dan Çıkİş 1:1",
			"Mısır'dan Çıkiş 1:1",
			"Mısır'dan Çıkış 1:1",
			"Mİsİrdan Çİkİş 1:1",
			"Mİsİrdan Çİkiş 1:1",
			"Mİsİrdan Çİkış 1:1",
			"Mİsİrdan Çikİş 1:1",
			"Mİsİrdan Çikiş 1:1",
			"Mİsİrdan Çikış 1:1",
			"Mİsİrdan Çıkİş 1:1",
			"Mİsİrdan Çıkiş 1:1",
			"Mİsİrdan Çıkış 1:1",
			"Mİsirdan Çİkİş 1:1",
			"Mİsirdan Çİkiş 1:1",
			"Mİsirdan Çİkış 1:1",
			"Mİsirdan Çikİş 1:1",
			"Mİsirdan Çikiş 1:1",
			"Mİsirdan Çikış 1:1",
			"Mİsirdan Çıkİş 1:1",
			"Mİsirdan Çıkiş 1:1",
			"Mİsirdan Çıkış 1:1",
			"Mİsırdan Çİkİş 1:1",
			"Mİsırdan Çİkiş 1:1",
			"Mİsırdan Çİkış 1:1",
			"Mİsırdan Çikİş 1:1",
			"Mİsırdan Çikiş 1:1",
			"Mİsırdan Çikış 1:1",
			"Mİsırdan Çıkİş 1:1",
			"Mİsırdan Çıkiş 1:1",
			"Mİsırdan Çıkış 1:1",
			"Misİrdan Çİkİş 1:1",
			"Misİrdan Çİkiş 1:1",
			"Misİrdan Çİkış 1:1",
			"Misİrdan Çikİş 1:1",
			"Misİrdan Çikiş 1:1",
			"Misİrdan Çikış 1:1",
			"Misİrdan Çıkİş 1:1",
			"Misİrdan Çıkiş 1:1",
			"Misİrdan Çıkış 1:1",
			"Misirdan Çİkİş 1:1",
			"Misirdan Çİkiş 1:1",
			"Misirdan Çİkış 1:1",
			"Misirdan Çikİş 1:1",
			"Misirdan Çikiş 1:1",
			"Misirdan Çikış 1:1",
			"Misirdan Çıkİş 1:1",
			"Misirdan Çıkiş 1:1",
			"Misirdan Çıkış 1:1",
			"Misırdan Çİkİş 1:1",
			"Misırdan Çİkiş 1:1",
			"Misırdan Çİkış 1:1",
			"Misırdan Çikİş 1:1",
			"Misırdan Çikiş 1:1",
			"Misırdan Çikış 1:1",
			"Misırdan Çıkİş 1:1",
			"Misırdan Çıkiş 1:1",
			"Misırdan Çıkış 1:1",
			"Mısİrdan Çİkİş 1:1",
			"Mısİrdan Çİkiş 1:1",
			"Mısİrdan Çİkış 1:1",
			"Mısİrdan Çikİş 1:1",
			"Mısİrdan Çikiş 1:1",
			"Mısİrdan Çikış 1:1",
			"Mısİrdan Çıkİş 1:1",
			"Mısİrdan Çıkiş 1:1",
			"Mısİrdan Çıkış 1:1",
			"Mısirdan Çİkİş 1:1",
			"Mısirdan Çİkiş 1:1",
			"Mısirdan Çİkış 1:1",
			"Mısirdan Çikİş 1:1",
			"Mısirdan Çikiş 1:1",
			"Mısirdan Çikış 1:1",
			"Mısirdan Çıkİş 1:1",
			"Mısirdan Çıkiş 1:1",
			"Mısirdan Çıkış 1:1",
			"Mısırdan Çİkİş 1:1",
			"Mısırdan Çİkiş 1:1",
			"Mısırdan Çİkış 1:1",
			"Mısırdan Çikİş 1:1",
			"Mısırdan Çikiş 1:1",
			"Mısırdan Çikış 1:1",
			"Mısırdan Çıkİş 1:1",
			"Mısırdan Çıkiş 1:1",
			"Mısırdan Çıkış 1:1",
			"Çİkİş 1:1",
			"Çİkiş 1:1",
			"Çİkış 1:1",
			"Çikİş 1:1",
			"Çikiş 1:1",
			"Çikış 1:1",
			"Çıkİş 1:1",
			"Çıkiş 1:1",
			"Çıkış 1:1",
			"Exod 1:1",
			"Çİk 1:1",
			"Çik 1:1",
			"Çık 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bel (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (tur)", () => {
		expect(p.parse("Bel ve Ejderha 1:1").osis()).toEqual("Bel.1.1");
		expect(p.parse("Bel 1:1").osis()).toEqual("Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (tur)", () => {
		const samples = [
			"Bel ve Ejderha 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lev (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tur)", () => {
		expect(p.parse("Levİlİler 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levİliler 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levİlıler 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levilİler 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levililer 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levilıler 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levılİler 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levıliler 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Levılıler 1:1").osis()).toEqual("Lev.1.1");
		expect(p.parse("Lev 1:1").osis()).toEqual("Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tur)", () => {
		const samples = [
			"Levİlİler 1:1",
			"Levİliler 1:1",
			"Levİlıler 1:1",
			"Levilİler 1:1",
			"Levililer 1:1",
			"Levilıler 1:1",
			"Levılİler 1:1",
			"Levıliler 1:1",
			"Levılıler 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Num (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tur)", () => {
		expect(p.parse("Çölde Sayİm 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Çölde Sayim 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Çölde Sayım 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Sayİlar 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Sayilar 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Sayılar 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Num 1:1").osis()).toEqual("Num.1.1");
		expect(p.parse("Say 1:1").osis()).toEqual("Num.1.1");
	});
	it("should report the position of the whole reference: Num (tur)", () => {
		const samples = [
			"Çölde Sayİm 1:1",
			"Çölde Sayim 1:1",
			"Çölde Sayım 1:1",
			"Sayİlar 1:1",
			"Sayilar 1:1",
			"Sayılar 1:1",
			"Num 1:1",
			"Say 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sir (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (tur)", () => {
		expect(p.parse("Sİrak 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sirak 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sırak 1:1").osis()).toEqual("Sir.1.1");
		expect(p.parse("Sir 1:1").osis()).toEqual("Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (tur)", () => {
		const samples = [
			"Sİrak 1:1",
			"Sirak 1:1",
			"Sırak 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Wis (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (tur)", () => {
		expect(p.parse("Bİlgelik 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Bilgelik 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Bılgelik 1:1").osis()).toEqual("Wis.1.1");
		expect(p.parse("Wis 1:1").osis()).toEqual("Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (tur)", () => {
		const samples = [
			"Bİlgelik 1:1",
			"Bilgelik 1:1",
			"Bılgelik 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Lam (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tur)", () => {
		expect(p.parse("Ağİtlar 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Ağitlar 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Ağıtlar 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Ağİ 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Aği 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Ağı 1:1").osis()).toEqual("Lam.1.1");
		expect(p.parse("Lam 1:1").osis()).toEqual("Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tur)", () => {
		const samples = [
			"Ağİtlar 1:1",
			"Ağitlar 1:1",
			"Ağıtlar 1:1",
			"Ağİ 1:1",
			"Aği 1:1",
			"Ağı 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book EpJer (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (tur)", () => {
		expect(p.parse("Yeremya'nİn Mektubu 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Yeremya'nin Mektubu 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Yeremya'nın Mektubu 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Yeremya’nın Mektubu 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Yeremyanİn Mektubu 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Yeremyanin Mektubu 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("Yeremyanın Mektubu 1:1").osis()).toEqual("EpJer.1.1");
		expect(p.parse("EpJer 1:1").osis()).toEqual("EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (tur)", () => {
		const samples = [
			"Yeremya'nİn Mektubu 1:1",
			"Yeremya'nin Mektubu 1:1",
			"Yeremya'nın Mektubu 1:1",
			"Yeremya’nın Mektubu 1:1",
			"Yeremyanİn Mektubu 1:1",
			"Yeremyanin Mektubu 1:1",
			"Yeremyanın Mektubu 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rev (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tur)", () => {
		expect(p.parse("Vahİy 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Vahiy 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Vahıy 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Rev 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Vah 1:1").osis()).toEqual("Rev.1.1");
		expect(p.parse("Va 1:1").osis()).toEqual("Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tur)", () => {
		const samples = [
			"Vahİy 1:1",
			"Vahiy 1:1",
			"Vahıy 1:1",
			"Rev 1:1",
			"Vah 1:1",
			"Va 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrMan (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (tur)", () => {
		expect(p.parse("Manaşşe'nİn Duasİ 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşe'nİn Duasi 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşe'nİn Duası 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşe'nin Duasİ 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşe'nin Duasi 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşe'nin Duası 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşe'nın Duasİ 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşe'nın Duasi 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşe'nın Duası 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşe’nin Duası 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşenİn Duasİ 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşenİn Duasi 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşenİn Duası 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşenin Duasİ 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşenin Duasi 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşenin Duası 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşenın Duasİ 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşenın Duasi 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("Manaşşenın Duası 1:1").osis()).toEqual("PrMan.1.1");
		expect(p.parse("PrMan 1:1").osis()).toEqual("PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (tur)", () => {
		const samples = [
			"Manaşşe'nİn Duasİ 1:1",
			"Manaşşe'nİn Duasi 1:1",
			"Manaşşe'nİn Duası 1:1",
			"Manaşşe'nin Duasİ 1:1",
			"Manaşşe'nin Duasi 1:1",
			"Manaşşe'nin Duası 1:1",
			"Manaşşe'nın Duasİ 1:1",
			"Manaşşe'nın Duasi 1:1",
			"Manaşşe'nın Duası 1:1",
			"Manaşşe’nin Duası 1:1",
			"Manaşşenİn Duasİ 1:1",
			"Manaşşenİn Duasi 1:1",
			"Manaşşenİn Duası 1:1",
			"Manaşşenin Duasİ 1:1",
			"Manaşşenin Duasi 1:1",
			"Manaşşenin Duası 1:1",
			"Manaşşenın Duasİ 1:1",
			"Manaşşenın Duasi 1:1",
			"Manaşşenın Duası 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Deut (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tur)", () => {
		expect(p.parse("Yasa'nİn Tekrarİ 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasa'nİn Tekrari 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasa'nİn Tekrarı 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasa'nin Tekrarİ 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasa'nin Tekrari 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasa'nin Tekrarı 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasa'nın Tekrarİ 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasa'nın Tekrari 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasa'nın Tekrarı 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasanİn Tekrarİ 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasanİn Tekrari 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasanİn Tekrarı 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasanin Tekrarİ 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasanin Tekrari 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasanin Tekrarı 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasanın Tekrarİ 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasanın Tekrari 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yasanın Tekrarı 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Deut 1:1").osis()).toEqual("Deut.1.1");
		expect(p.parse("Yas 1:1").osis()).toEqual("Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tur)", () => {
		const samples = [
			"Yasa'nİn Tekrarİ 1:1",
			"Yasa'nİn Tekrari 1:1",
			"Yasa'nİn Tekrarı 1:1",
			"Yasa'nin Tekrarİ 1:1",
			"Yasa'nin Tekrari 1:1",
			"Yasa'nin Tekrarı 1:1",
			"Yasa'nın Tekrarİ 1:1",
			"Yasa'nın Tekrari 1:1",
			"Yasa'nın Tekrarı 1:1",
			"Yasanİn Tekrarİ 1:1",
			"Yasanİn Tekrari 1:1",
			"Yasanİn Tekrarı 1:1",
			"Yasanin Tekrarİ 1:1",
			"Yasanin Tekrari 1:1",
			"Yasanin Tekrarı 1:1",
			"Yasanın Tekrarİ 1:1",
			"Yasanın Tekrari 1:1",
			"Yasanın Tekrarı 1:1",
			"Deut 1:1",
			"Yas 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Josh (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tur)", () => {
		expect(p.parse("Josh 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yeşu 1:1").osis()).toEqual("Josh.1.1");
		expect(p.parse("Yşu 1:1").osis()).toEqual("Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tur)", () => {
		const samples = [
			"Josh 1:1",
			"Yeşu 1:1",
			"Yşu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Judg (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tur)", () => {
		expect(p.parse("Hakİmler 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Hakimler 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Hakımler 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Judg 1:1").osis()).toEqual("Judg.1.1");
		expect(p.parse("Hak 1:1").osis()).toEqual("Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tur)", () => {
		const samples = [
			"Hakİmler 1:1",
			"Hakimler 1:1",
			"Hakımler 1:1",
			"Judg 1:1",
			"Hak 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ruth (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tur)", () => {
		expect(p.parse("Ruth 1:1").osis()).toEqual("Ruth.1.1");
		expect(p.parse("Rut 1:1").osis()).toEqual("Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tur)", () => {
		const samples = [
			"Ruth 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Esd (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (tur)", () => {
		expect(p.parse("1 Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1. Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("I. Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Bir Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Bir. Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Birinci Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("Birinci. Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("İlk Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("İlk. Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("ilk Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("ilk. Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("ılk Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("ılk. Esdras 1:1").osis()).toEqual("1Esd.1.1");
		expect(p.parse("1Esd 1:1").osis()).toEqual("1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (tur)", () => {
		const samples = [
			"1 Esdras 1:1",
			"1. Esdras 1:1",
			"I Esdras 1:1",
			"I. Esdras 1:1",
			"Bir Esdras 1:1",
			"Bir. Esdras 1:1",
			"Birinci Esdras 1:1",
			"Birinci. Esdras 1:1",
			"İlk Esdras 1:1",
			"İlk. Esdras 1:1",
			"ilk Esdras 1:1",
			"ilk. Esdras 1:1",
			"ılk Esdras 1:1",
			"ılk. Esdras 1:1",
			"1Esd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Esd (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (tur)", () => {
		expect(p.parse("2 Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2. Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("II. Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("İki Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("İki. Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("iki Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("iki. Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("ıki Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("ıki. Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("İkinci Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("İkinci. Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("ikinci Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("ikinci. Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("ıkinci Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("ıkinci. Esdras 1:1").osis()).toEqual("2Esd.1.1");
		expect(p.parse("2Esd 1:1").osis()).toEqual("2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (tur)", () => {
		const samples = [
			"2 Esdras 1:1",
			"2. Esdras 1:1",
			"II Esdras 1:1",
			"II. Esdras 1:1",
			"İki Esdras 1:1",
			"İki. Esdras 1:1",
			"iki Esdras 1:1",
			"iki. Esdras 1:1",
			"ıki Esdras 1:1",
			"ıki. Esdras 1:1",
			"İkinci Esdras 1:1",
			"İkinci. Esdras 1:1",
			"ikinci Esdras 1:1",
			"ikinci. Esdras 1:1",
			"ıkinci Esdras 1:1",
			"ıkinci. Esdras 1:1",
			"2Esd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Isa (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tur)", () => {
		expect(p.parse("Yeşaya 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Isa 1:1").osis()).toEqual("Isa.1.1");
		expect(p.parse("Yşa 1:1").osis()).toEqual("Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tur)", () => {
		const samples = [
			"Yeşaya 1:1",
			"Isa 1:1",
			"Yşa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Sam (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tur)", () => {
		expect(p.parse("1 Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("I. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Bir Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Bir. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Birinci Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("Birinci. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("İlk Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("İlk. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("ilk Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("ilk. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("ılk Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("ılk. Samuel 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1. Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1 Sa 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Sam 1:1").osis()).toEqual("1Sam.1.1");
		expect(p.parse("1Sa 1:1").osis()).toEqual("1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tur)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1. Samuel 1:1",
			"I Samuel 1:1",
			"I. Samuel 1:1",
			"Bir Samuel 1:1",
			"Bir. Samuel 1:1",
			"Birinci Samuel 1:1",
			"Birinci. Samuel 1:1",
			"İlk Samuel 1:1",
			"İlk. Samuel 1:1",
			"ilk Samuel 1:1",
			"ilk. Samuel 1:1",
			"ılk Samuel 1:1",
			"ılk. Samuel 1:1",
			"1. Sa 1:1",
			"1 Sa 1:1",
			"1Sam 1:1",
			"1Sa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Sam (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tur)", () => {
		expect(p.parse("2 Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("II. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("İki Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("İki. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("iki Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("iki. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("ıki Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("ıki. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("İkinci Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("İkinci. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("ikinci Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("ikinci. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("ıkinci Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("ıkinci. Samuel 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2. Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2 Sa 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Sam 1:1").osis()).toEqual("2Sam.1.1");
		expect(p.parse("2Sa 1:1").osis()).toEqual("2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tur)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2. Samuel 1:1",
			"II Samuel 1:1",
			"II. Samuel 1:1",
			"İki Samuel 1:1",
			"İki. Samuel 1:1",
			"iki Samuel 1:1",
			"iki. Samuel 1:1",
			"ıki Samuel 1:1",
			"ıki. Samuel 1:1",
			"İkinci Samuel 1:1",
			"İkinci. Samuel 1:1",
			"ikinci Samuel 1:1",
			"ikinci. Samuel 1:1",
			"ıkinci Samuel 1:1",
			"ıkinci. Samuel 1:1",
			"2. Sa 1:1",
			"2 Sa 1:1",
			"2Sam 1:1",
			"2Sa 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Kgs (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tur)", () => {
		expect(p.parse("1 Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("I. Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Bir Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Bir. Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Birinci Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("Birinci. Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("İlk Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("İlk. Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("ilk Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("ilk. Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("ılk Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("ılk. Krallar 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1. Kr 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1 Kr 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Kgs 1:1").osis()).toEqual("1Kgs.1.1");
		expect(p.parse("1Kr 1:1").osis()).toEqual("1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tur)", () => {
		const samples = [
			"1 Krallar 1:1",
			"1. Krallar 1:1",
			"I Krallar 1:1",
			"I. Krallar 1:1",
			"Bir Krallar 1:1",
			"Bir. Krallar 1:1",
			"Birinci Krallar 1:1",
			"Birinci. Krallar 1:1",
			"İlk Krallar 1:1",
			"İlk. Krallar 1:1",
			"ilk Krallar 1:1",
			"ilk. Krallar 1:1",
			"ılk Krallar 1:1",
			"ılk. Krallar 1:1",
			"1. Kr 1:1",
			"1 Kr 1:1",
			"1Kgs 1:1",
			"1Kr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Kgs (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tur)", () => {
		expect(p.parse("2 Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("II. Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("İki Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("İki. Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("iki Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("iki. Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("ıki Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("ıki. Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("İkinci Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("İkinci. Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("ikinci Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("ikinci. Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("ıkinci Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("ıkinci. Krallar 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2. Kr 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2 Kr 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Kgs 1:1").osis()).toEqual("2Kgs.1.1");
		expect(p.parse("2Kr 1:1").osis()).toEqual("2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tur)", () => {
		const samples = [
			"2 Krallar 1:1",
			"2. Krallar 1:1",
			"II Krallar 1:1",
			"II. Krallar 1:1",
			"İki Krallar 1:1",
			"İki. Krallar 1:1",
			"iki Krallar 1:1",
			"iki. Krallar 1:1",
			"ıki Krallar 1:1",
			"ıki. Krallar 1:1",
			"İkinci Krallar 1:1",
			"İkinci. Krallar 1:1",
			"ikinci Krallar 1:1",
			"ikinci. Krallar 1:1",
			"ıkinci Krallar 1:1",
			"ıkinci. Krallar 1:1",
			"2. Kr 1:1",
			"2 Kr 1:1",
			"2Kgs 1:1",
			"2Kr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Chr (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tur)", () => {
		expect(p.parse("1 Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("I. Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Bir Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Bir Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Bir Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Bir. Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Bir. Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Bir. Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Birinci Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Birinci Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Birinci Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Birinci. Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Birinci. Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("Birinci. Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("İlk Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("İlk Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("İlk Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("İlk. Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("İlk. Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("İlk. Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("ilk Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("ilk Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("ilk Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("ilk. Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("ilk. Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("ilk. Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("ılk Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("ılk Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("ılk Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("ılk. Tarİhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("ılk. Tarihler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("ılk. Tarıhler 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1. Ta 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1 Ta 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Chr 1:1").osis()).toEqual("1Chr.1.1");
		expect(p.parse("1Ta 1:1").osis()).toEqual("1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tur)", () => {
		const samples = [
			"1 Tarİhler 1:1",
			"1 Tarihler 1:1",
			"1 Tarıhler 1:1",
			"1. Tarİhler 1:1",
			"1. Tarihler 1:1",
			"1. Tarıhler 1:1",
			"I Tarİhler 1:1",
			"I Tarihler 1:1",
			"I Tarıhler 1:1",
			"I. Tarİhler 1:1",
			"I. Tarihler 1:1",
			"I. Tarıhler 1:1",
			"Bir Tarİhler 1:1",
			"Bir Tarihler 1:1",
			"Bir Tarıhler 1:1",
			"Bir. Tarİhler 1:1",
			"Bir. Tarihler 1:1",
			"Bir. Tarıhler 1:1",
			"Birinci Tarİhler 1:1",
			"Birinci Tarihler 1:1",
			"Birinci Tarıhler 1:1",
			"Birinci. Tarİhler 1:1",
			"Birinci. Tarihler 1:1",
			"Birinci. Tarıhler 1:1",
			"İlk Tarİhler 1:1",
			"İlk Tarihler 1:1",
			"İlk Tarıhler 1:1",
			"İlk. Tarİhler 1:1",
			"İlk. Tarihler 1:1",
			"İlk. Tarıhler 1:1",
			"ilk Tarİhler 1:1",
			"ilk Tarihler 1:1",
			"ilk Tarıhler 1:1",
			"ilk. Tarİhler 1:1",
			"ilk. Tarihler 1:1",
			"ilk. Tarıhler 1:1",
			"ılk Tarİhler 1:1",
			"ılk Tarihler 1:1",
			"ılk Tarıhler 1:1",
			"ılk. Tarİhler 1:1",
			"ılk. Tarihler 1:1",
			"ılk. Tarıhler 1:1",
			"1. Ta 1:1",
			"1 Ta 1:1",
			"1Chr 1:1",
			"1Ta 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Chr (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tur)", () => {
		expect(p.parse("2 Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("II. Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("İki Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("İki Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("İki Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("İki. Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("İki. Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("İki. Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("iki Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("iki Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("iki Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("iki. Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("iki. Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("iki. Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ıki Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ıki Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ıki Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ıki. Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ıki. Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ıki. Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("İkinci Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("İkinci Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("İkinci Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("İkinci. Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("İkinci. Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("İkinci. Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ikinci Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ikinci Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ikinci Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ikinci. Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ikinci. Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ikinci. Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ıkinci Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ıkinci Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ıkinci Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ıkinci. Tarİhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ıkinci. Tarihler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("ıkinci. Tarıhler 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2. Ta 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2 Ta 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Chr 1:1").osis()).toEqual("2Chr.1.1");
		expect(p.parse("2Ta 1:1").osis()).toEqual("2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tur)", () => {
		const samples = [
			"2 Tarİhler 1:1",
			"2 Tarihler 1:1",
			"2 Tarıhler 1:1",
			"2. Tarİhler 1:1",
			"2. Tarihler 1:1",
			"2. Tarıhler 1:1",
			"II Tarİhler 1:1",
			"II Tarihler 1:1",
			"II Tarıhler 1:1",
			"II. Tarİhler 1:1",
			"II. Tarihler 1:1",
			"II. Tarıhler 1:1",
			"İki Tarİhler 1:1",
			"İki Tarihler 1:1",
			"İki Tarıhler 1:1",
			"İki. Tarİhler 1:1",
			"İki. Tarihler 1:1",
			"İki. Tarıhler 1:1",
			"iki Tarİhler 1:1",
			"iki Tarihler 1:1",
			"iki Tarıhler 1:1",
			"iki. Tarİhler 1:1",
			"iki. Tarihler 1:1",
			"iki. Tarıhler 1:1",
			"ıki Tarİhler 1:1",
			"ıki Tarihler 1:1",
			"ıki Tarıhler 1:1",
			"ıki. Tarİhler 1:1",
			"ıki. Tarihler 1:1",
			"ıki. Tarıhler 1:1",
			"İkinci Tarİhler 1:1",
			"İkinci Tarihler 1:1",
			"İkinci Tarıhler 1:1",
			"İkinci. Tarİhler 1:1",
			"İkinci. Tarihler 1:1",
			"İkinci. Tarıhler 1:1",
			"ikinci Tarİhler 1:1",
			"ikinci Tarihler 1:1",
			"ikinci Tarıhler 1:1",
			"ikinci. Tarİhler 1:1",
			"ikinci. Tarihler 1:1",
			"ikinci. Tarıhler 1:1",
			"ıkinci Tarİhler 1:1",
			"ıkinci Tarihler 1:1",
			"ıkinci Tarıhler 1:1",
			"ıkinci. Tarİhler 1:1",
			"ıkinci. Tarihler 1:1",
			"ıkinci. Tarıhler 1:1",
			"2. Ta 1:1",
			"2 Ta 1:1",
			"2Chr 1:1",
			"2Ta 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezra (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tur)", () => {
		expect(p.parse("Ezra 1:1").osis()).toEqual("Ezra.1.1");
		expect(p.parse("Ezr 1:1").osis()).toEqual("Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tur)", () => {
		const samples = [
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Neh (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tur)", () => {
		expect(p.parse("Nehemya 1:1").osis()).toEqual("Neh.1.1");
		expect(p.parse("Neh 1:1").osis()).toEqual("Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tur)", () => {
		const samples = [
			"Nehemya 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book GkEsth (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (tur)", () => {
		expect(p.parse("Yunanca Ester 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("Grekçe Ester 1:1").osis()).toEqual("GkEsth.1.1");
		expect(p.parse("GkEsth 1:1").osis()).toEqual("GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (tur)", () => {
		const samples = [
			"Yunanca Ester 1:1",
			"Grekçe Ester 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Esth (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tur)", () => {
		expect(p.parse("Ester 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Esth 1:1").osis()).toEqual("Esth.1.1");
		expect(p.parse("Est 1:1").osis()).toEqual("Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tur)", () => {
		const samples = [
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Job (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tur)", () => {
		expect(p.parse("Eyüp 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Eyü 1:1").osis()).toEqual("Job.1.1");
		expect(p.parse("Job 1:1").osis()).toEqual("Job.1.1");
	});
	it("should report the position of the whole reference: Job (tur)", () => {
		const samples = [
			"Eyüp 1:1",
			"Eyü 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ps (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tur)", () => {
		expect(p.parse("Mezmurlar 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mezmur 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Mez 1:1").osis()).toEqual("Ps.1.1");
		expect(p.parse("Ps 1:1").osis()).toEqual("Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tur)", () => {
		const samples = [
			"Mezmurlar 1:1",
			"Mezmur 1:1",
			"Mez 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book PrAzar (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (tur)", () => {
		expect(p.parse("Azarya'nİn Duasİ 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azarya'nİn Duasi 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azarya'nİn Duası 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azarya'nin Duasİ 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azarya'nin Duasi 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azarya'nin Duası 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azarya'nın Duasİ 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azarya'nın Duasi 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azarya'nın Duası 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azarya’nın Duası 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azaryanİn Duasİ 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azaryanİn Duasi 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azaryanİn Duası 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azaryanin Duasİ 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azaryanin Duasi 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azaryanin Duası 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azaryanın Duasİ 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azaryanın Duasi 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("Azaryanın Duası 1:1").osis()).toEqual("PrAzar.1.1");
		expect(p.parse("PrAzar 1:1").osis()).toEqual("PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (tur)", () => {
		const samples = [
			"Azarya'nİn Duasİ 1:1",
			"Azarya'nİn Duasi 1:1",
			"Azarya'nİn Duası 1:1",
			"Azarya'nin Duasİ 1:1",
			"Azarya'nin Duasi 1:1",
			"Azarya'nin Duası 1:1",
			"Azarya'nın Duasİ 1:1",
			"Azarya'nın Duasi 1:1",
			"Azarya'nın Duası 1:1",
			"Azarya’nın Duası 1:1",
			"Azaryanİn Duasİ 1:1",
			"Azaryanİn Duasi 1:1",
			"Azaryanİn Duası 1:1",
			"Azaryanin Duasİ 1:1",
			"Azaryanin Duasi 1:1",
			"Azaryanin Duası 1:1",
			"Azaryanın Duasİ 1:1",
			"Azaryanın Duasi 1:1",
			"Azaryanın Duası 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Prov (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tur)", () => {
		expect(p.parse("Süleyman'İn Özdeyİşlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'İn Özdeyİşleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'İn Özdeyİşlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'İn Özdeyişlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'İn Özdeyişleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'İn Özdeyişlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'İn Özdeyışlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'İn Özdeyışleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'İn Özdeyışlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'in Özdeyİşlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'in Özdeyİşleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'in Özdeyİşlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'in Özdeyişlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'in Özdeyişleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'in Özdeyişlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'in Özdeyışlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'in Özdeyışleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'in Özdeyışlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'ın Özdeyİşlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'ın Özdeyİşleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'ın Özdeyİşlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'ın Özdeyişlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'ın Özdeyişleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'ın Özdeyişlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'ın Özdeyışlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'ın Özdeyışleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'ın Özdeyışlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanİn Özdeyİşlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanİn Özdeyİşleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanİn Özdeyİşlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanİn Özdeyişlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanİn Özdeyişleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanİn Özdeyişlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanİn Özdeyışlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanİn Özdeyışleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanİn Özdeyışlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanin Özdeyİşlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanin Özdeyİşleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanin Özdeyİşlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanin Özdeyişlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanin Özdeyişleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanin Özdeyişlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanin Özdeyışlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanin Özdeyışleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanin Özdeyışlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanın Özdeyİşlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanın Özdeyİşleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanın Özdeyİşlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanın Özdeyişlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanın Özdeyişleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanın Özdeyişlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanın Özdeyışlerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanın Özdeyışleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanın Özdeyışlerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'İn Mesellerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'İn Meselleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'İn Mesellerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'in Mesellerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'in Meselleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'in Mesellerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'ın Mesellerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'ın Meselleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleyman'ın Mesellerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanİn Mesellerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanİn Meselleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanİn Mesellerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanin Mesellerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanin Meselleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanin Mesellerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanın Mesellerİ 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanın Meselleri 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Süleymanın Mesellerı 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Meseller 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Prov 1:1").osis()).toEqual("Prov.1.1");
		expect(p.parse("Özd 1:1").osis()).toEqual("Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tur)", () => {
		const samples = [
			"Süleyman'İn Özdeyİşlerİ 1:1",
			"Süleyman'İn Özdeyİşleri 1:1",
			"Süleyman'İn Özdeyİşlerı 1:1",
			"Süleyman'İn Özdeyişlerİ 1:1",
			"Süleyman'İn Özdeyişleri 1:1",
			"Süleyman'İn Özdeyişlerı 1:1",
			"Süleyman'İn Özdeyışlerİ 1:1",
			"Süleyman'İn Özdeyışleri 1:1",
			"Süleyman'İn Özdeyışlerı 1:1",
			"Süleyman'in Özdeyİşlerİ 1:1",
			"Süleyman'in Özdeyİşleri 1:1",
			"Süleyman'in Özdeyİşlerı 1:1",
			"Süleyman'in Özdeyişlerİ 1:1",
			"Süleyman'in Özdeyişleri 1:1",
			"Süleyman'in Özdeyişlerı 1:1",
			"Süleyman'in Özdeyışlerİ 1:1",
			"Süleyman'in Özdeyışleri 1:1",
			"Süleyman'in Özdeyışlerı 1:1",
			"Süleyman'ın Özdeyİşlerİ 1:1",
			"Süleyman'ın Özdeyİşleri 1:1",
			"Süleyman'ın Özdeyİşlerı 1:1",
			"Süleyman'ın Özdeyişlerİ 1:1",
			"Süleyman'ın Özdeyişleri 1:1",
			"Süleyman'ın Özdeyişlerı 1:1",
			"Süleyman'ın Özdeyışlerİ 1:1",
			"Süleyman'ın Özdeyışleri 1:1",
			"Süleyman'ın Özdeyışlerı 1:1",
			"Süleymanİn Özdeyİşlerİ 1:1",
			"Süleymanİn Özdeyİşleri 1:1",
			"Süleymanİn Özdeyİşlerı 1:1",
			"Süleymanİn Özdeyişlerİ 1:1",
			"Süleymanİn Özdeyişleri 1:1",
			"Süleymanİn Özdeyişlerı 1:1",
			"Süleymanİn Özdeyışlerİ 1:1",
			"Süleymanİn Özdeyışleri 1:1",
			"Süleymanİn Özdeyışlerı 1:1",
			"Süleymanin Özdeyİşlerİ 1:1",
			"Süleymanin Özdeyİşleri 1:1",
			"Süleymanin Özdeyİşlerı 1:1",
			"Süleymanin Özdeyişlerİ 1:1",
			"Süleymanin Özdeyişleri 1:1",
			"Süleymanin Özdeyişlerı 1:1",
			"Süleymanin Özdeyışlerİ 1:1",
			"Süleymanin Özdeyışleri 1:1",
			"Süleymanin Özdeyışlerı 1:1",
			"Süleymanın Özdeyİşlerİ 1:1",
			"Süleymanın Özdeyİşleri 1:1",
			"Süleymanın Özdeyİşlerı 1:1",
			"Süleymanın Özdeyişlerİ 1:1",
			"Süleymanın Özdeyişleri 1:1",
			"Süleymanın Özdeyişlerı 1:1",
			"Süleymanın Özdeyışlerİ 1:1",
			"Süleymanın Özdeyışleri 1:1",
			"Süleymanın Özdeyışlerı 1:1",
			"Süleyman'İn Mesellerİ 1:1",
			"Süleyman'İn Meselleri 1:1",
			"Süleyman'İn Mesellerı 1:1",
			"Süleyman'in Mesellerİ 1:1",
			"Süleyman'in Meselleri 1:1",
			"Süleyman'in Mesellerı 1:1",
			"Süleyman'ın Mesellerİ 1:1",
			"Süleyman'ın Meselleri 1:1",
			"Süleyman'ın Mesellerı 1:1",
			"Süleymanİn Mesellerİ 1:1",
			"Süleymanİn Meselleri 1:1",
			"Süleymanİn Mesellerı 1:1",
			"Süleymanin Mesellerİ 1:1",
			"Süleymanin Meselleri 1:1",
			"Süleymanin Mesellerı 1:1",
			"Süleymanın Mesellerİ 1:1",
			"Süleymanın Meselleri 1:1",
			"Süleymanın Mesellerı 1:1",
			"Meseller 1:1",
			"Prov 1:1",
			"Özd 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eccl (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tur)", () => {
		expect(p.parse("Eccl 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Vaİz 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Vaiz 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Vaız 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Vaİ 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Vai 1:1").osis()).toEqual("Eccl.1.1");
		expect(p.parse("Vaı 1:1").osis()).toEqual("Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tur)", () => {
		const samples = [
			"Eccl 1:1",
			"Vaİz 1:1",
			"Vaiz 1:1",
			"Vaız 1:1",
			"Vaİ 1:1",
			"Vai 1:1",
			"Vaı 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book SgThree (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (tur)", () => {
		expect(p.parse("Üç Genç Adamİn Ezgİsİ 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamİn Ezgİsi 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamİn Ezgİsı 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamİn Ezgisİ 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamİn Ezgisi 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamİn Ezgisı 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamİn Ezgısİ 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamİn Ezgısi 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamİn Ezgısı 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamin Ezgİsİ 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamin Ezgİsi 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamin Ezgİsı 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamin Ezgisİ 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamin Ezgisi 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamin Ezgisı 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamin Ezgısİ 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamin Ezgısi 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamin Ezgısı 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamın Ezgİsİ 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamın Ezgİsi 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamın Ezgİsı 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamın Ezgisİ 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamın Ezgisi 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamın Ezgisı 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamın Ezgısİ 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamın Ezgısi 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("Üç Genç Adamın Ezgısı 1:1").osis()).toEqual("SgThree.1.1");
		expect(p.parse("SgThree 1:1").osis()).toEqual("SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (tur)", () => {
		const samples = [
			"Üç Genç Adamİn Ezgİsİ 1:1",
			"Üç Genç Adamİn Ezgİsi 1:1",
			"Üç Genç Adamİn Ezgİsı 1:1",
			"Üç Genç Adamİn Ezgisİ 1:1",
			"Üç Genç Adamİn Ezgisi 1:1",
			"Üç Genç Adamİn Ezgisı 1:1",
			"Üç Genç Adamİn Ezgısİ 1:1",
			"Üç Genç Adamİn Ezgısi 1:1",
			"Üç Genç Adamİn Ezgısı 1:1",
			"Üç Genç Adamin Ezgİsİ 1:1",
			"Üç Genç Adamin Ezgİsi 1:1",
			"Üç Genç Adamin Ezgİsı 1:1",
			"Üç Genç Adamin Ezgisİ 1:1",
			"Üç Genç Adamin Ezgisi 1:1",
			"Üç Genç Adamin Ezgisı 1:1",
			"Üç Genç Adamin Ezgısİ 1:1",
			"Üç Genç Adamin Ezgısi 1:1",
			"Üç Genç Adamin Ezgısı 1:1",
			"Üç Genç Adamın Ezgİsİ 1:1",
			"Üç Genç Adamın Ezgİsi 1:1",
			"Üç Genç Adamın Ezgİsı 1:1",
			"Üç Genç Adamın Ezgisİ 1:1",
			"Üç Genç Adamın Ezgisi 1:1",
			"Üç Genç Adamın Ezgisı 1:1",
			"Üç Genç Adamın Ezgısİ 1:1",
			"Üç Genç Adamın Ezgısi 1:1",
			"Üç Genç Adamın Ezgısı 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Song (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tur)", () => {
		expect(p.parse("Ezgİler Ezgİsİ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgİler Ezgİsi 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgİler Ezgİsı 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgİler Ezgisİ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgİler Ezgisi 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgİler Ezgisı 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgİler Ezgısİ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgİler Ezgısi 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgİler Ezgısı 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgiler Ezgİsİ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgiler Ezgİsi 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgiler Ezgİsı 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgiler Ezgisİ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgiler Ezgisi 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgiler Ezgisı 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgiler Ezgısİ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgiler Ezgısi 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgiler Ezgısı 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgıler Ezgİsİ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgıler Ezgİsi 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgıler Ezgİsı 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgıler Ezgisİ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgıler Ezgisi 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgıler Ezgisı 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgıler Ezgısİ 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgıler Ezgısi 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezgıler Ezgısı 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Song 1:1").osis()).toEqual("Song.1.1");
		expect(p.parse("Ezg 1:1").osis()).toEqual("Song.1.1");
	});
	it("should report the position of the whole reference: Song (tur)", () => {
		const samples = [
			"Ezgİler Ezgİsİ 1:1",
			"Ezgİler Ezgİsi 1:1",
			"Ezgİler Ezgİsı 1:1",
			"Ezgİler Ezgisİ 1:1",
			"Ezgİler Ezgisi 1:1",
			"Ezgİler Ezgisı 1:1",
			"Ezgİler Ezgısİ 1:1",
			"Ezgİler Ezgısi 1:1",
			"Ezgİler Ezgısı 1:1",
			"Ezgiler Ezgİsİ 1:1",
			"Ezgiler Ezgİsi 1:1",
			"Ezgiler Ezgİsı 1:1",
			"Ezgiler Ezgisİ 1:1",
			"Ezgiler Ezgisi 1:1",
			"Ezgiler Ezgisı 1:1",
			"Ezgiler Ezgısİ 1:1",
			"Ezgiler Ezgısi 1:1",
			"Ezgiler Ezgısı 1:1",
			"Ezgıler Ezgİsİ 1:1",
			"Ezgıler Ezgİsi 1:1",
			"Ezgıler Ezgİsı 1:1",
			"Ezgıler Ezgisİ 1:1",
			"Ezgıler Ezgisi 1:1",
			"Ezgıler Ezgisı 1:1",
			"Ezgıler Ezgısİ 1:1",
			"Ezgıler Ezgısi 1:1",
			"Ezgıler Ezgısı 1:1",
			"Song 1:1",
			"Ezg 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jer (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tur)", () => {
		expect(p.parse("Yeremya 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Jer 1:1").osis()).toEqual("Jer.1.1");
		expect(p.parse("Yer 1:1").osis()).toEqual("Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tur)", () => {
		const samples = [
			"Yeremya 1:1",
			"Jer 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Ezek (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tur)", () => {
		expect(p.parse("Hezekİel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hezekiel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hezekıel 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Ezek 1:1").osis()).toEqual("Ezek.1.1");
		expect(p.parse("Hez 1:1").osis()).toEqual("Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tur)", () => {
		const samples = [
			"Hezekİel 1:1",
			"Hezekiel 1:1",
			"Hezekıel 1:1",
			"Ezek 1:1",
			"Hez 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Dan (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tur)", () => {
		expect(p.parse("Danİel 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Daniel 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Danıel 1:1").osis()).toEqual("Dan.1.1");
		expect(p.parse("Dan 1:1").osis()).toEqual("Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tur)", () => {
		const samples = [
			"Danİel 1:1",
			"Daniel 1:1",
			"Danıel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hos (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tur)", () => {
		expect(p.parse("Hosea 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hos 1:1").osis()).toEqual("Hos.1.1");
		expect(p.parse("Hoş 1:1").osis()).toEqual("Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tur)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos 1:1",
			"Hoş 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Joel (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tur)", () => {
		expect(p.parse("Joel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoel 1:1").osis()).toEqual("Joel.1.1");
		expect(p.parse("Yoe 1:1").osis()).toEqual("Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tur)", () => {
		const samples = [
			"Joel 1:1",
			"Yoel 1:1",
			"Yoe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Amos (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tur)", () => {
		expect(p.parse("Amos 1:1").osis()).toEqual("Amos.1.1");
		expect(p.parse("Amo 1:1").osis()).toEqual("Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tur)", () => {
		const samples = [
			"Amos 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Obad (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tur)", () => {
		expect(p.parse("Ovadya 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Obad 1:1").osis()).toEqual("Obad.1.1");
		expect(p.parse("Ova 1:1").osis()).toEqual("Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tur)", () => {
		const samples = [
			"Ovadya 1:1",
			"Obad 1:1",
			"Ova 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jonah (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tur)", () => {
		expect(p.parse("Jonah 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yunus 1:1").osis()).toEqual("Jonah.1.1");
		expect(p.parse("Yun 1:1").osis()).toEqual("Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tur)", () => {
		const samples = [
			"Jonah 1:1",
			"Yunus 1:1",
			"Yun 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mic (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tur)", () => {
		expect(p.parse("Mİka 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mika 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mıka 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mİk 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mik 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mık 1:1").osis()).toEqual("Mic.1.1");
		expect(p.parse("Mic 1:1").osis()).toEqual("Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tur)", () => {
		const samples = [
			"Mİka 1:1",
			"Mika 1:1",
			"Mıka 1:1",
			"Mİk 1:1",
			"Mik 1:1",
			"Mık 1:1",
			"Mic 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Nah (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tur)", () => {
		expect(p.parse("Nahum 1:1").osis()).toEqual("Nah.1.1");
		expect(p.parse("Nah 1:1").osis()).toEqual("Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tur)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hab (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tur)", () => {
		expect(p.parse("Habakkuk 1:1").osis()).toEqual("Hab.1.1");
		expect(p.parse("Hab 1:1").osis()).toEqual("Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tur)", () => {
		const samples = [
			"Habakkuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zeph (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tur)", () => {
		expect(p.parse("Sefanya 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Zeph 1:1").osis()).toEqual("Zeph.1.1");
		expect(p.parse("Sef 1:1").osis()).toEqual("Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tur)", () => {
		const samples = [
			"Sefanya 1:1",
			"Zeph 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Hag (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tur)", () => {
		expect(p.parse("Hagay 1:1").osis()).toEqual("Hag.1.1");
		expect(p.parse("Hag 1:1").osis()).toEqual("Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tur)", () => {
		const samples = [
			"Hagay 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Zech (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tur)", () => {
		expect(p.parse("Zekerİya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zekeriya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zekerıya 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zech 1:1").osis()).toEqual("Zech.1.1");
		expect(p.parse("Zek 1:1").osis()).toEqual("Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tur)", () => {
		const samples = [
			"Zekerİya 1:1",
			"Zekeriya 1:1",
			"Zekerıya 1:1",
			"Zech 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mal (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tur)", () => {
		expect(p.parse("Malakİ 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malaki 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Malakı 1:1").osis()).toEqual("Mal.1.1");
		expect(p.parse("Mal 1:1").osis()).toEqual("Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tur)", () => {
		const samples = [
			"Malakİ 1:1",
			"Malaki 1:1",
			"Malakı 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Matt (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tur)", () => {
		expect(p.parse("Mattaa Göre İncil 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaa Göre İncil. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaa Göre incil 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaa Göre incil. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaa Göre ıncil 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaa Göre ıncil. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaya Göre İncil 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaya Göre İncil. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaya Göre incil 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaya Göre incil. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaya Göre ıncil 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaya Göre ıncil. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'a Göre İncil 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'a Göre İncil. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'a Göre incil 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'a Göre incil. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'a Göre ıncil 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'a Göre ıncil. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'ya Göre İncil 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'ya Göre İncil. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'ya Göre incil 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'ya Göre incil. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'ya Göre ıncil 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'ya Göre ıncil. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaİn İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaİn İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaİn incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaİn incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaİn ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaİn ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattain İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattain İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattain incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattain incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattain ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattain ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaın İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaın İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaın incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaın incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaın ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaın ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaun İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaun İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaun incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaun incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaun ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaun ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanİn İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanİn İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanİn incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanİn incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanİn ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanİn ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanin İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanin İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanin incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanin incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanin ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanin ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanın İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanın İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanın incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanın incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanın ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanın ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanun İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanun İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanun incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanun incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanun ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattanun ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'İn İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'İn İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'İn incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'İn incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'İn ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'İn ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'in İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'in İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'in incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'in incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'in ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'in ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'ın İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'ın İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'ın incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'ın incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'ın ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'ın ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'un İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'un İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'un incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'un incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'un ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'un ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nİn İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nİn İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nİn incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nİn incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nİn ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nİn ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nin İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nin İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nin incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nin incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nin ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nin ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nın İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nın İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nın incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nın incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nın ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nın ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nun İncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nun İncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nun incili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nun incili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nun ıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta'nun ıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaİncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaİncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaincili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaincili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaıncili 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mattaıncili. 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matta 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Matt 1:1").osis()).toEqual("Matt.1.1");
		expect(p.parse("Mat 1:1").osis()).toEqual("Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tur)", () => {
		const samples = [
			"Mattaa Göre İncil 1:1",
			"Mattaa Göre İncil. 1:1",
			"Mattaa Göre incil 1:1",
			"Mattaa Göre incil. 1:1",
			"Mattaa Göre ıncil 1:1",
			"Mattaa Göre ıncil. 1:1",
			"Mattaya Göre İncil 1:1",
			"Mattaya Göre İncil. 1:1",
			"Mattaya Göre incil 1:1",
			"Mattaya Göre incil. 1:1",
			"Mattaya Göre ıncil 1:1",
			"Mattaya Göre ıncil. 1:1",
			"Matta'a Göre İncil 1:1",
			"Matta'a Göre İncil. 1:1",
			"Matta'a Göre incil 1:1",
			"Matta'a Göre incil. 1:1",
			"Matta'a Göre ıncil 1:1",
			"Matta'a Göre ıncil. 1:1",
			"Matta'ya Göre İncil 1:1",
			"Matta'ya Göre İncil. 1:1",
			"Matta'ya Göre incil 1:1",
			"Matta'ya Göre incil. 1:1",
			"Matta'ya Göre ıncil 1:1",
			"Matta'ya Göre ıncil. 1:1",
			"Mattaİn İncili 1:1",
			"Mattaİn İncili. 1:1",
			"Mattaİn incili 1:1",
			"Mattaİn incili. 1:1",
			"Mattaİn ıncili 1:1",
			"Mattaİn ıncili. 1:1",
			"Mattain İncili 1:1",
			"Mattain İncili. 1:1",
			"Mattain incili 1:1",
			"Mattain incili. 1:1",
			"Mattain ıncili 1:1",
			"Mattain ıncili. 1:1",
			"Mattaın İncili 1:1",
			"Mattaın İncili. 1:1",
			"Mattaın incili 1:1",
			"Mattaın incili. 1:1",
			"Mattaın ıncili 1:1",
			"Mattaın ıncili. 1:1",
			"Mattaun İncili 1:1",
			"Mattaun İncili. 1:1",
			"Mattaun incili 1:1",
			"Mattaun incili. 1:1",
			"Mattaun ıncili 1:1",
			"Mattaun ıncili. 1:1",
			"Mattanİn İncili 1:1",
			"Mattanİn İncili. 1:1",
			"Mattanİn incili 1:1",
			"Mattanİn incili. 1:1",
			"Mattanİn ıncili 1:1",
			"Mattanİn ıncili. 1:1",
			"Mattanin İncili 1:1",
			"Mattanin İncili. 1:1",
			"Mattanin incili 1:1",
			"Mattanin incili. 1:1",
			"Mattanin ıncili 1:1",
			"Mattanin ıncili. 1:1",
			"Mattanın İncili 1:1",
			"Mattanın İncili. 1:1",
			"Mattanın incili 1:1",
			"Mattanın incili. 1:1",
			"Mattanın ıncili 1:1",
			"Mattanın ıncili. 1:1",
			"Mattanun İncili 1:1",
			"Mattanun İncili. 1:1",
			"Mattanun incili 1:1",
			"Mattanun incili. 1:1",
			"Mattanun ıncili 1:1",
			"Mattanun ıncili. 1:1",
			"Matta'İn İncili 1:1",
			"Matta'İn İncili. 1:1",
			"Matta'İn incili 1:1",
			"Matta'İn incili. 1:1",
			"Matta'İn ıncili 1:1",
			"Matta'İn ıncili. 1:1",
			"Matta'in İncili 1:1",
			"Matta'in İncili. 1:1",
			"Matta'in incili 1:1",
			"Matta'in incili. 1:1",
			"Matta'in ıncili 1:1",
			"Matta'in ıncili. 1:1",
			"Matta'ın İncili 1:1",
			"Matta'ın İncili. 1:1",
			"Matta'ın incili 1:1",
			"Matta'ın incili. 1:1",
			"Matta'ın ıncili 1:1",
			"Matta'ın ıncili. 1:1",
			"Matta'un İncili 1:1",
			"Matta'un İncili. 1:1",
			"Matta'un incili 1:1",
			"Matta'un incili. 1:1",
			"Matta'un ıncili 1:1",
			"Matta'un ıncili. 1:1",
			"Matta'nİn İncili 1:1",
			"Matta'nİn İncili. 1:1",
			"Matta'nİn incili 1:1",
			"Matta'nİn incili. 1:1",
			"Matta'nİn ıncili 1:1",
			"Matta'nİn ıncili. 1:1",
			"Matta'nin İncili 1:1",
			"Matta'nin İncili. 1:1",
			"Matta'nin incili 1:1",
			"Matta'nin incili. 1:1",
			"Matta'nin ıncili 1:1",
			"Matta'nin ıncili. 1:1",
			"Matta'nın İncili 1:1",
			"Matta'nın İncili. 1:1",
			"Matta'nın incili 1:1",
			"Matta'nın incili. 1:1",
			"Matta'nın ıncili 1:1",
			"Matta'nın ıncili. 1:1",
			"Matta'nun İncili 1:1",
			"Matta'nun İncili. 1:1",
			"Matta'nun incili 1:1",
			"Matta'nun incili. 1:1",
			"Matta'nun ıncili 1:1",
			"Matta'nun ıncili. 1:1",
			"Mattaİncili 1:1",
			"Mattaİncili. 1:1",
			"Mattaincili 1:1",
			"Mattaincili. 1:1",
			"Mattaıncili 1:1",
			"Mattaıncili. 1:1",
			"Matta 1:1",
			"Matt 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Mark (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tur)", () => {
		expect(p.parse("Markosa Göre İncil 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosa Göre İncil. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosa Göre incil 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosa Göre incil. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosa Göre ıncil 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosa Göre ıncil. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosya Göre İncil 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosya Göre İncil. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosya Göre incil 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosya Göre incil. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosya Göre ıncil 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosya Göre ıncil. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'a Göre İncil 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'a Göre İncil. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'a Göre incil 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'a Göre incil. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'a Göre ıncil 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'a Göre ıncil. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'ya Göre İncil 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'ya Göre İncil. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'ya Göre incil 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'ya Göre incil. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'ya Göre ıncil 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'ya Göre ıncil. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosİn İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosİn İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosİn incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosİn incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosİn ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosİn ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosin İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosin İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosin incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosin incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosin ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosin ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosın İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosın İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosın incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosın incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosın ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosın ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosun İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosun İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosun incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosun incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosun ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosun ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnİn İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnİn İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnİn incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnİn incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnİn ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnİn ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnin İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnin İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnin incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnin incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnin ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnin ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnın İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnın İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnın incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnın incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnın ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnın ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnun İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnun İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnun incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnun incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnun ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosnun ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'İn İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'İn İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'İn incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'İn incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'İn ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'İn ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'in İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'in İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'in incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'in incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'in ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'in ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'ın İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'ın İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'ın incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'ın incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'ın ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'ın ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'un İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'un İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'un incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'un incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'un ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'un ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nİn İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nİn İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nİn incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nİn incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nİn ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nİn ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nin İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nin İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nin incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nin incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nin ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nin ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nın İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nın İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nın incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nın incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nın ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nın ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nun İncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nun İncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nun incili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nun incili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nun ıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos'nun ıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosİncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosİncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosincili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosincili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosıncili 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markosıncili. 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Markos 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mark 1:1").osis()).toEqual("Mark.1.1");
		expect(p.parse("Mar 1:1").osis()).toEqual("Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tur)", () => {
		const samples = [
			"Markosa Göre İncil 1:1",
			"Markosa Göre İncil. 1:1",
			"Markosa Göre incil 1:1",
			"Markosa Göre incil. 1:1",
			"Markosa Göre ıncil 1:1",
			"Markosa Göre ıncil. 1:1",
			"Markosya Göre İncil 1:1",
			"Markosya Göre İncil. 1:1",
			"Markosya Göre incil 1:1",
			"Markosya Göre incil. 1:1",
			"Markosya Göre ıncil 1:1",
			"Markosya Göre ıncil. 1:1",
			"Markos'a Göre İncil 1:1",
			"Markos'a Göre İncil. 1:1",
			"Markos'a Göre incil 1:1",
			"Markos'a Göre incil. 1:1",
			"Markos'a Göre ıncil 1:1",
			"Markos'a Göre ıncil. 1:1",
			"Markos'ya Göre İncil 1:1",
			"Markos'ya Göre İncil. 1:1",
			"Markos'ya Göre incil 1:1",
			"Markos'ya Göre incil. 1:1",
			"Markos'ya Göre ıncil 1:1",
			"Markos'ya Göre ıncil. 1:1",
			"Markosİn İncili 1:1",
			"Markosİn İncili. 1:1",
			"Markosİn incili 1:1",
			"Markosİn incili. 1:1",
			"Markosİn ıncili 1:1",
			"Markosİn ıncili. 1:1",
			"Markosin İncili 1:1",
			"Markosin İncili. 1:1",
			"Markosin incili 1:1",
			"Markosin incili. 1:1",
			"Markosin ıncili 1:1",
			"Markosin ıncili. 1:1",
			"Markosın İncili 1:1",
			"Markosın İncili. 1:1",
			"Markosın incili 1:1",
			"Markosın incili. 1:1",
			"Markosın ıncili 1:1",
			"Markosın ıncili. 1:1",
			"Markosun İncili 1:1",
			"Markosun İncili. 1:1",
			"Markosun incili 1:1",
			"Markosun incili. 1:1",
			"Markosun ıncili 1:1",
			"Markosun ıncili. 1:1",
			"Markosnİn İncili 1:1",
			"Markosnİn İncili. 1:1",
			"Markosnİn incili 1:1",
			"Markosnİn incili. 1:1",
			"Markosnİn ıncili 1:1",
			"Markosnİn ıncili. 1:1",
			"Markosnin İncili 1:1",
			"Markosnin İncili. 1:1",
			"Markosnin incili 1:1",
			"Markosnin incili. 1:1",
			"Markosnin ıncili 1:1",
			"Markosnin ıncili. 1:1",
			"Markosnın İncili 1:1",
			"Markosnın İncili. 1:1",
			"Markosnın incili 1:1",
			"Markosnın incili. 1:1",
			"Markosnın ıncili 1:1",
			"Markosnın ıncili. 1:1",
			"Markosnun İncili 1:1",
			"Markosnun İncili. 1:1",
			"Markosnun incili 1:1",
			"Markosnun incili. 1:1",
			"Markosnun ıncili 1:1",
			"Markosnun ıncili. 1:1",
			"Markos'İn İncili 1:1",
			"Markos'İn İncili. 1:1",
			"Markos'İn incili 1:1",
			"Markos'İn incili. 1:1",
			"Markos'İn ıncili 1:1",
			"Markos'İn ıncili. 1:1",
			"Markos'in İncili 1:1",
			"Markos'in İncili. 1:1",
			"Markos'in incili 1:1",
			"Markos'in incili. 1:1",
			"Markos'in ıncili 1:1",
			"Markos'in ıncili. 1:1",
			"Markos'ın İncili 1:1",
			"Markos'ın İncili. 1:1",
			"Markos'ın incili 1:1",
			"Markos'ın incili. 1:1",
			"Markos'ın ıncili 1:1",
			"Markos'ın ıncili. 1:1",
			"Markos'un İncili 1:1",
			"Markos'un İncili. 1:1",
			"Markos'un incili 1:1",
			"Markos'un incili. 1:1",
			"Markos'un ıncili 1:1",
			"Markos'un ıncili. 1:1",
			"Markos'nİn İncili 1:1",
			"Markos'nİn İncili. 1:1",
			"Markos'nİn incili 1:1",
			"Markos'nİn incili. 1:1",
			"Markos'nİn ıncili 1:1",
			"Markos'nİn ıncili. 1:1",
			"Markos'nin İncili 1:1",
			"Markos'nin İncili. 1:1",
			"Markos'nin incili 1:1",
			"Markos'nin incili. 1:1",
			"Markos'nin ıncili 1:1",
			"Markos'nin ıncili. 1:1",
			"Markos'nın İncili 1:1",
			"Markos'nın İncili. 1:1",
			"Markos'nın incili 1:1",
			"Markos'nın incili. 1:1",
			"Markos'nın ıncili 1:1",
			"Markos'nın ıncili. 1:1",
			"Markos'nun İncili 1:1",
			"Markos'nun İncili. 1:1",
			"Markos'nun incili 1:1",
			"Markos'nun incili. 1:1",
			"Markos'nun ıncili 1:1",
			"Markos'nun ıncili. 1:1",
			"Markosİncili 1:1",
			"Markosİncili. 1:1",
			"Markosincili 1:1",
			"Markosincili. 1:1",
			"Markosıncili 1:1",
			"Markosıncili. 1:1",
			"Markos 1:1",
			"Mark 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Luke (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tur)", () => {
		expect(p.parse("Lukaa Göre İncil 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaa Göre İncil. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaa Göre incil 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaa Göre incil. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaa Göre ıncil 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaa Göre ıncil. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaya Göre İncil 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaya Göre İncil. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaya Göre incil 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaya Göre incil. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaya Göre ıncil 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaya Göre ıncil. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'a Göre İncil 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'a Göre İncil. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'a Göre incil 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'a Göre incil. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'a Göre ıncil 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'a Göre ıncil. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'ya Göre İncil 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'ya Göre İncil. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'ya Göre incil 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'ya Göre incil. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'ya Göre ıncil 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'ya Göre ıncil. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaİn İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaİn İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaİn incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaİn incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaİn ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaİn ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukain İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukain İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukain incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukain incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukain ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukain ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaın İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaın İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaın incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaın incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaın ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaın ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaun İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaun İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaun incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaun incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaun ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaun ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanİn İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanİn İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanİn incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanİn incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanİn ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanİn ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanin İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanin İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanin incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanin incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanin ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanin ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanın İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanın İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanın incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanın incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanın ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanın ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanun İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanun İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanun incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanun incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanun ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukanun ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'İn İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'İn İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'İn incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'İn incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'İn ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'İn ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'in İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'in İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'in incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'in incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'in ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'in ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'ın İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'ın İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'ın incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'ın incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'ın ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'ın ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'un İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'un İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'un incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'un incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'un ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'un ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nİn İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nİn İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nİn incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nİn incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nİn ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nİn ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nin İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nin İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nin incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nin incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nin ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nin ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nın İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nın İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nın incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nın incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nın ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nın ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nun İncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nun İncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nun incili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nun incili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nun ıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka'nun ıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaİncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaİncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaincili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaincili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaıncili 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Lukaıncili. 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luka 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luke 1:1").osis()).toEqual("Luke.1.1");
		expect(p.parse("Luk 1:1").osis()).toEqual("Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tur)", () => {
		const samples = [
			"Lukaa Göre İncil 1:1",
			"Lukaa Göre İncil. 1:1",
			"Lukaa Göre incil 1:1",
			"Lukaa Göre incil. 1:1",
			"Lukaa Göre ıncil 1:1",
			"Lukaa Göre ıncil. 1:1",
			"Lukaya Göre İncil 1:1",
			"Lukaya Göre İncil. 1:1",
			"Lukaya Göre incil 1:1",
			"Lukaya Göre incil. 1:1",
			"Lukaya Göre ıncil 1:1",
			"Lukaya Göre ıncil. 1:1",
			"Luka'a Göre İncil 1:1",
			"Luka'a Göre İncil. 1:1",
			"Luka'a Göre incil 1:1",
			"Luka'a Göre incil. 1:1",
			"Luka'a Göre ıncil 1:1",
			"Luka'a Göre ıncil. 1:1",
			"Luka'ya Göre İncil 1:1",
			"Luka'ya Göre İncil. 1:1",
			"Luka'ya Göre incil 1:1",
			"Luka'ya Göre incil. 1:1",
			"Luka'ya Göre ıncil 1:1",
			"Luka'ya Göre ıncil. 1:1",
			"Lukaİn İncili 1:1",
			"Lukaİn İncili. 1:1",
			"Lukaİn incili 1:1",
			"Lukaİn incili. 1:1",
			"Lukaİn ıncili 1:1",
			"Lukaİn ıncili. 1:1",
			"Lukain İncili 1:1",
			"Lukain İncili. 1:1",
			"Lukain incili 1:1",
			"Lukain incili. 1:1",
			"Lukain ıncili 1:1",
			"Lukain ıncili. 1:1",
			"Lukaın İncili 1:1",
			"Lukaın İncili. 1:1",
			"Lukaın incili 1:1",
			"Lukaın incili. 1:1",
			"Lukaın ıncili 1:1",
			"Lukaın ıncili. 1:1",
			"Lukaun İncili 1:1",
			"Lukaun İncili. 1:1",
			"Lukaun incili 1:1",
			"Lukaun incili. 1:1",
			"Lukaun ıncili 1:1",
			"Lukaun ıncili. 1:1",
			"Lukanİn İncili 1:1",
			"Lukanİn İncili. 1:1",
			"Lukanİn incili 1:1",
			"Lukanİn incili. 1:1",
			"Lukanİn ıncili 1:1",
			"Lukanİn ıncili. 1:1",
			"Lukanin İncili 1:1",
			"Lukanin İncili. 1:1",
			"Lukanin incili 1:1",
			"Lukanin incili. 1:1",
			"Lukanin ıncili 1:1",
			"Lukanin ıncili. 1:1",
			"Lukanın İncili 1:1",
			"Lukanın İncili. 1:1",
			"Lukanın incili 1:1",
			"Lukanın incili. 1:1",
			"Lukanın ıncili 1:1",
			"Lukanın ıncili. 1:1",
			"Lukanun İncili 1:1",
			"Lukanun İncili. 1:1",
			"Lukanun incili 1:1",
			"Lukanun incili. 1:1",
			"Lukanun ıncili 1:1",
			"Lukanun ıncili. 1:1",
			"Luka'İn İncili 1:1",
			"Luka'İn İncili. 1:1",
			"Luka'İn incili 1:1",
			"Luka'İn incili. 1:1",
			"Luka'İn ıncili 1:1",
			"Luka'İn ıncili. 1:1",
			"Luka'in İncili 1:1",
			"Luka'in İncili. 1:1",
			"Luka'in incili 1:1",
			"Luka'in incili. 1:1",
			"Luka'in ıncili 1:1",
			"Luka'in ıncili. 1:1",
			"Luka'ın İncili 1:1",
			"Luka'ın İncili. 1:1",
			"Luka'ın incili 1:1",
			"Luka'ın incili. 1:1",
			"Luka'ın ıncili 1:1",
			"Luka'ın ıncili. 1:1",
			"Luka'un İncili 1:1",
			"Luka'un İncili. 1:1",
			"Luka'un incili 1:1",
			"Luka'un incili. 1:1",
			"Luka'un ıncili 1:1",
			"Luka'un ıncili. 1:1",
			"Luka'nİn İncili 1:1",
			"Luka'nİn İncili. 1:1",
			"Luka'nİn incili 1:1",
			"Luka'nİn incili. 1:1",
			"Luka'nİn ıncili 1:1",
			"Luka'nİn ıncili. 1:1",
			"Luka'nin İncili 1:1",
			"Luka'nin İncili. 1:1",
			"Luka'nin incili 1:1",
			"Luka'nin incili. 1:1",
			"Luka'nin ıncili 1:1",
			"Luka'nin ıncili. 1:1",
			"Luka'nın İncili 1:1",
			"Luka'nın İncili. 1:1",
			"Luka'nın incili 1:1",
			"Luka'nın incili. 1:1",
			"Luka'nın ıncili 1:1",
			"Luka'nın ıncili. 1:1",
			"Luka'nun İncili 1:1",
			"Luka'nun İncili. 1:1",
			"Luka'nun incili 1:1",
			"Luka'nun incili. 1:1",
			"Luka'nun ıncili 1:1",
			"Luka'nun ıncili. 1:1",
			"Lukaİncili 1:1",
			"Lukaİncili. 1:1",
			"Lukaincili 1:1",
			"Lukaincili. 1:1",
			"Lukaıncili 1:1",
			"Lukaıncili. 1:1",
			"Luka 1:1",
			"Luke 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1John (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tur)", () => {
		expect(p.parse("1. Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1. Yu 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1John 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1 Yu 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("1Yu 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("I. Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Bir Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Bir. Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Birinci Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("Birinci. Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("İlk Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("İlk. Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("ilk Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("ilk. Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("ılk Yuhanna 1:1").osis()).toEqual("1John.1.1");
		expect(p.parse("ılk. Yuhanna 1:1").osis()).toEqual("1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tur)", () => {
		const samples = [
			"1. Yuhanna 1:1",
			"1 Yuhanna 1:1",
			"1. Yu 1:1",
			"1John 1:1",
			"1 Yu 1:1",
			"1Yu 1:1",
			"I Yuhanna 1:1",
			"I. Yuhanna 1:1",
			"Bir Yuhanna 1:1",
			"Bir. Yuhanna 1:1",
			"Birinci Yuhanna 1:1",
			"Birinci. Yuhanna 1:1",
			"İlk Yuhanna 1:1",
			"İlk. Yuhanna 1:1",
			"ilk Yuhanna 1:1",
			"ilk. Yuhanna 1:1",
			"ılk Yuhanna 1:1",
			"ılk. Yuhanna 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2John (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tur)", () => {
		expect(p.parse("2. Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2. Yu 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2John 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2 Yu 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("2Yu 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("II. Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("İki Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("İki. Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("iki Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("iki. Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("ıki Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("ıki. Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("İkinci Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("İkinci. Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("ikinci Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("ikinci. Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("ıkinci Yuhanna 1:1").osis()).toEqual("2John.1.1");
		expect(p.parse("ıkinci. Yuhanna 1:1").osis()).toEqual("2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tur)", () => {
		const samples = [
			"2. Yuhanna 1:1",
			"2 Yuhanna 1:1",
			"2. Yu 1:1",
			"2John 1:1",
			"2 Yu 1:1",
			"2Yu 1:1",
			"II Yuhanna 1:1",
			"II. Yuhanna 1:1",
			"İki Yuhanna 1:1",
			"İki. Yuhanna 1:1",
			"iki Yuhanna 1:1",
			"iki. Yuhanna 1:1",
			"ıki Yuhanna 1:1",
			"ıki. Yuhanna 1:1",
			"İkinci Yuhanna 1:1",
			"İkinci. Yuhanna 1:1",
			"ikinci Yuhanna 1:1",
			"ikinci. Yuhanna 1:1",
			"ıkinci Yuhanna 1:1",
			"ıkinci. Yuhanna 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3John (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tur)", () => {
		expect(p.parse("3. Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3. Yu 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3John 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3 Yu 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("3Yu 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("III. Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Üç Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Üç. Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Üçüncü Yuhanna 1:1").osis()).toEqual("3John.1.1");
		expect(p.parse("Üçüncü. Yuhanna 1:1").osis()).toEqual("3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tur)", () => {
		const samples = [
			"3. Yuhanna 1:1",
			"3 Yuhanna 1:1",
			"3. Yu 1:1",
			"3John 1:1",
			"3 Yu 1:1",
			"3Yu 1:1",
			"III Yuhanna 1:1",
			"III. Yuhanna 1:1",
			"Üç Yuhanna 1:1",
			"Üç. Yuhanna 1:1",
			"Üçüncü Yuhanna 1:1",
			"Üçüncü. Yuhanna 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book John (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tur)", () => {
		expect(p.parse("Yuhannaa Göre İncil 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaa Göre İncil. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaa Göre incil 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaa Göre incil. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaa Göre ıncil 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaa Göre ıncil. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaya Göre İncil 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaya Göre İncil. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaya Göre incil 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaya Göre incil. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaya Göre ıncil 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaya Göre ıncil. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'a Göre İncil 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'a Göre İncil. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'a Göre incil 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'a Göre incil. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'a Göre ıncil 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'a Göre ıncil. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'ya Göre İncil 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'ya Göre İncil. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'ya Göre incil 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'ya Göre incil. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'ya Göre ıncil 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'ya Göre ıncil. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaİn İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaİn İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaİn incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaİn incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaİn ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaİn ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannain İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannain İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannain incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannain incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannain ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannain ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaın İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaın İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaın incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaın incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaın ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaın ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaun İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaun İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaun incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaun incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaun ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaun ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanİn İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanİn İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanİn incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanİn incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanİn ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanİn ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanin İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanin İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanin incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanin incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanin ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanin ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanın İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanın İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanın incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanın incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanın ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanın ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanun İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanun İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanun incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanun incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanun ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannanun ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'İn İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'İn İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'İn incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'İn incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'İn ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'İn ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'in İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'in İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'in incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'in incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'in ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'in ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'ın İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'ın İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'ın incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'ın incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'ın ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'ın ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'un İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'un İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'un incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'un incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'un ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'un ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nİn İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nİn İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nİn incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nİn incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nİn ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nİn ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nin İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nin İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nin incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nin incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nin ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nin ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nın İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nın İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nın incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nın incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nın ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nın ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nun İncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nun İncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nun incili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nun incili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nun ıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna'nun ıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaİncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaİncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaincili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaincili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaıncili 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhannaıncili. 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuhanna 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("John 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yuh 1:1").osis()).toEqual("John.1.1");
		expect(p.parse("Yu 1:1").osis()).toEqual("John.1.1");
	});
	it("should report the position of the whole reference: John (tur)", () => {
		const samples = [
			"Yuhannaa Göre İncil 1:1",
			"Yuhannaa Göre İncil. 1:1",
			"Yuhannaa Göre incil 1:1",
			"Yuhannaa Göre incil. 1:1",
			"Yuhannaa Göre ıncil 1:1",
			"Yuhannaa Göre ıncil. 1:1",
			"Yuhannaya Göre İncil 1:1",
			"Yuhannaya Göre İncil. 1:1",
			"Yuhannaya Göre incil 1:1",
			"Yuhannaya Göre incil. 1:1",
			"Yuhannaya Göre ıncil 1:1",
			"Yuhannaya Göre ıncil. 1:1",
			"Yuhanna'a Göre İncil 1:1",
			"Yuhanna'a Göre İncil. 1:1",
			"Yuhanna'a Göre incil 1:1",
			"Yuhanna'a Göre incil. 1:1",
			"Yuhanna'a Göre ıncil 1:1",
			"Yuhanna'a Göre ıncil. 1:1",
			"Yuhanna'ya Göre İncil 1:1",
			"Yuhanna'ya Göre İncil. 1:1",
			"Yuhanna'ya Göre incil 1:1",
			"Yuhanna'ya Göre incil. 1:1",
			"Yuhanna'ya Göre ıncil 1:1",
			"Yuhanna'ya Göre ıncil. 1:1",
			"Yuhannaİn İncili 1:1",
			"Yuhannaİn İncili. 1:1",
			"Yuhannaİn incili 1:1",
			"Yuhannaİn incili. 1:1",
			"Yuhannaİn ıncili 1:1",
			"Yuhannaİn ıncili. 1:1",
			"Yuhannain İncili 1:1",
			"Yuhannain İncili. 1:1",
			"Yuhannain incili 1:1",
			"Yuhannain incili. 1:1",
			"Yuhannain ıncili 1:1",
			"Yuhannain ıncili. 1:1",
			"Yuhannaın İncili 1:1",
			"Yuhannaın İncili. 1:1",
			"Yuhannaın incili 1:1",
			"Yuhannaın incili. 1:1",
			"Yuhannaın ıncili 1:1",
			"Yuhannaın ıncili. 1:1",
			"Yuhannaun İncili 1:1",
			"Yuhannaun İncili. 1:1",
			"Yuhannaun incili 1:1",
			"Yuhannaun incili. 1:1",
			"Yuhannaun ıncili 1:1",
			"Yuhannaun ıncili. 1:1",
			"Yuhannanİn İncili 1:1",
			"Yuhannanİn İncili. 1:1",
			"Yuhannanİn incili 1:1",
			"Yuhannanİn incili. 1:1",
			"Yuhannanİn ıncili 1:1",
			"Yuhannanİn ıncili. 1:1",
			"Yuhannanin İncili 1:1",
			"Yuhannanin İncili. 1:1",
			"Yuhannanin incili 1:1",
			"Yuhannanin incili. 1:1",
			"Yuhannanin ıncili 1:1",
			"Yuhannanin ıncili. 1:1",
			"Yuhannanın İncili 1:1",
			"Yuhannanın İncili. 1:1",
			"Yuhannanın incili 1:1",
			"Yuhannanın incili. 1:1",
			"Yuhannanın ıncili 1:1",
			"Yuhannanın ıncili. 1:1",
			"Yuhannanun İncili 1:1",
			"Yuhannanun İncili. 1:1",
			"Yuhannanun incili 1:1",
			"Yuhannanun incili. 1:1",
			"Yuhannanun ıncili 1:1",
			"Yuhannanun ıncili. 1:1",
			"Yuhanna'İn İncili 1:1",
			"Yuhanna'İn İncili. 1:1",
			"Yuhanna'İn incili 1:1",
			"Yuhanna'İn incili. 1:1",
			"Yuhanna'İn ıncili 1:1",
			"Yuhanna'İn ıncili. 1:1",
			"Yuhanna'in İncili 1:1",
			"Yuhanna'in İncili. 1:1",
			"Yuhanna'in incili 1:1",
			"Yuhanna'in incili. 1:1",
			"Yuhanna'in ıncili 1:1",
			"Yuhanna'in ıncili. 1:1",
			"Yuhanna'ın İncili 1:1",
			"Yuhanna'ın İncili. 1:1",
			"Yuhanna'ın incili 1:1",
			"Yuhanna'ın incili. 1:1",
			"Yuhanna'ın ıncili 1:1",
			"Yuhanna'ın ıncili. 1:1",
			"Yuhanna'un İncili 1:1",
			"Yuhanna'un İncili. 1:1",
			"Yuhanna'un incili 1:1",
			"Yuhanna'un incili. 1:1",
			"Yuhanna'un ıncili 1:1",
			"Yuhanna'un ıncili. 1:1",
			"Yuhanna'nİn İncili 1:1",
			"Yuhanna'nİn İncili. 1:1",
			"Yuhanna'nİn incili 1:1",
			"Yuhanna'nİn incili. 1:1",
			"Yuhanna'nİn ıncili 1:1",
			"Yuhanna'nİn ıncili. 1:1",
			"Yuhanna'nin İncili 1:1",
			"Yuhanna'nin İncili. 1:1",
			"Yuhanna'nin incili 1:1",
			"Yuhanna'nin incili. 1:1",
			"Yuhanna'nin ıncili 1:1",
			"Yuhanna'nin ıncili. 1:1",
			"Yuhanna'nın İncili 1:1",
			"Yuhanna'nın İncili. 1:1",
			"Yuhanna'nın incili 1:1",
			"Yuhanna'nın incili. 1:1",
			"Yuhanna'nın ıncili 1:1",
			"Yuhanna'nın ıncili. 1:1",
			"Yuhanna'nun İncili 1:1",
			"Yuhanna'nun İncili. 1:1",
			"Yuhanna'nun incili 1:1",
			"Yuhanna'nun incili. 1:1",
			"Yuhanna'nun ıncili 1:1",
			"Yuhanna'nun ıncili. 1:1",
			"Yuhannaİncili 1:1",
			"Yuhannaİncili. 1:1",
			"Yuhannaincili 1:1",
			"Yuhannaincili. 1:1",
			"Yuhannaıncili 1:1",
			"Yuhannaıncili. 1:1",
			"Yuhanna 1:1",
			"John 1:1",
			"Yuh 1:1",
			"Yu 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Acts (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tur)", () => {
		expect(p.parse("Elçİlerİn İşlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerİn İşleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerİn İşlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerİn işlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerİn işleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerİn işlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerİn ışlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerİn ışleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerİn ışlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerin İşlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerin İşleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerin İşlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerin işlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerin işleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerin işlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerin ışlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerin ışleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerin ışlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerın İşlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerın İşleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerın İşlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerın işlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerın işleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerın işlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerın ışlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerın ışleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçİlerın ışlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerİn İşlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerİn İşleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerİn İşlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerİn işlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerİn işleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerİn işlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerİn ışlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerİn ışleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerİn ışlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerin İşlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerin İşleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerin İşlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerin işlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerin işleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerin işlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerin ışlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerin ışleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerin ışlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerın İşlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerın İşleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerın İşlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerın işlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerın işleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerın işlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerın ışlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerın ışleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçilerın ışlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerİn İşlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerİn İşleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerİn İşlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerİn işlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerİn işleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerİn işlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerİn ışlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerİn ışleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerİn ışlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerin İşlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerin İşleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerin İşlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerin işlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerin işleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerin işlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerin ışlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerin ışleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerin ışlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerın İşlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerın İşleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerın İşlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerın işlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerın işleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerın işlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerın ışlerİ 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerın ışleri 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elçılerın ışlerı 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Acts 1:1").osis()).toEqual("Acts.1.1");
		expect(p.parse("Elç 1:1").osis()).toEqual("Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tur)", () => {
		const samples = [
			"Elçİlerİn İşlerİ 1:1",
			"Elçİlerİn İşleri 1:1",
			"Elçİlerİn İşlerı 1:1",
			"Elçİlerİn işlerİ 1:1",
			"Elçİlerİn işleri 1:1",
			"Elçİlerİn işlerı 1:1",
			"Elçİlerİn ışlerİ 1:1",
			"Elçİlerİn ışleri 1:1",
			"Elçİlerİn ışlerı 1:1",
			"Elçİlerin İşlerİ 1:1",
			"Elçİlerin İşleri 1:1",
			"Elçİlerin İşlerı 1:1",
			"Elçİlerin işlerİ 1:1",
			"Elçİlerin işleri 1:1",
			"Elçİlerin işlerı 1:1",
			"Elçİlerin ışlerİ 1:1",
			"Elçİlerin ışleri 1:1",
			"Elçİlerin ışlerı 1:1",
			"Elçİlerın İşlerİ 1:1",
			"Elçİlerın İşleri 1:1",
			"Elçİlerın İşlerı 1:1",
			"Elçİlerın işlerİ 1:1",
			"Elçİlerın işleri 1:1",
			"Elçİlerın işlerı 1:1",
			"Elçİlerın ışlerİ 1:1",
			"Elçİlerın ışleri 1:1",
			"Elçİlerın ışlerı 1:1",
			"Elçilerİn İşlerİ 1:1",
			"Elçilerİn İşleri 1:1",
			"Elçilerİn İşlerı 1:1",
			"Elçilerİn işlerİ 1:1",
			"Elçilerİn işleri 1:1",
			"Elçilerİn işlerı 1:1",
			"Elçilerİn ışlerİ 1:1",
			"Elçilerİn ışleri 1:1",
			"Elçilerİn ışlerı 1:1",
			"Elçilerin İşlerİ 1:1",
			"Elçilerin İşleri 1:1",
			"Elçilerin İşlerı 1:1",
			"Elçilerin işlerİ 1:1",
			"Elçilerin işleri 1:1",
			"Elçilerin işlerı 1:1",
			"Elçilerin ışlerİ 1:1",
			"Elçilerin ışleri 1:1",
			"Elçilerin ışlerı 1:1",
			"Elçilerın İşlerİ 1:1",
			"Elçilerın İşleri 1:1",
			"Elçilerın İşlerı 1:1",
			"Elçilerın işlerİ 1:1",
			"Elçilerın işleri 1:1",
			"Elçilerın işlerı 1:1",
			"Elçilerın ışlerİ 1:1",
			"Elçilerın ışleri 1:1",
			"Elçilerın ışlerı 1:1",
			"Elçılerİn İşlerİ 1:1",
			"Elçılerİn İşleri 1:1",
			"Elçılerİn İşlerı 1:1",
			"Elçılerİn işlerİ 1:1",
			"Elçılerİn işleri 1:1",
			"Elçılerİn işlerı 1:1",
			"Elçılerİn ışlerİ 1:1",
			"Elçılerİn ışleri 1:1",
			"Elçılerİn ışlerı 1:1",
			"Elçılerin İşlerİ 1:1",
			"Elçılerin İşleri 1:1",
			"Elçılerin İşlerı 1:1",
			"Elçılerin işlerİ 1:1",
			"Elçılerin işleri 1:1",
			"Elçılerin işlerı 1:1",
			"Elçılerin ışlerİ 1:1",
			"Elçılerin ışleri 1:1",
			"Elçılerin ışlerı 1:1",
			"Elçılerın İşlerİ 1:1",
			"Elçılerın İşleri 1:1",
			"Elçılerın İşlerı 1:1",
			"Elçılerın işlerİ 1:1",
			"Elçılerın işleri 1:1",
			"Elçılerın işlerı 1:1",
			"Elçılerın ışlerİ 1:1",
			"Elçılerın ışleri 1:1",
			"Elçılerın ışlerı 1:1",
			"Acts 1:1",
			"Elç 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Rom (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tur)", () => {
		expect(p.parse("Romalİlar 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Romalilar 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Romalılar 1:1").osis()).toEqual("Rom.1.1");
		expect(p.parse("Rom 1:1").osis()).toEqual("Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tur)", () => {
		const samples = [
			"Romalİlar 1:1",
			"Romalilar 1:1",
			"Romalılar 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Cor (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tur)", () => {
		expect(p.parse("1 Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("I. Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir. Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir. Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir. Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir. Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir. Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir. Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir. Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir. Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir. Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir. Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir. Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Bir. Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci. Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci. Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci. Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci. Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci. Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci. Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci. Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci. Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci. Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci. Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci. Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("Birinci. Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk. Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk. Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk. Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk. Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk. Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk. Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk. Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk. Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk. Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk. Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk. Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("İlk. Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk. Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk. Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk. Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk. Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk. Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk. Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk. Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk. Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk. Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk. Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk. Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ilk. Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk. Korİntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk. Korintoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk. Korıntoslular 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk. Korİntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk. Korİntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk. Korİntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk. Korintlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk. Korintliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk. Korintlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk. Korıntlİler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk. Korıntliler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("ılk. Korıntlıler 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1. Ko 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1 Ko 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Cor 1:1").osis()).toEqual("1Cor.1.1");
		expect(p.parse("1Ko 1:1").osis()).toEqual("1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tur)", () => {
		const samples = [
			"1 Korİntoslular 1:1",
			"1 Korintoslular 1:1",
			"1 Korıntoslular 1:1",
			"1 Korİntlİler 1:1",
			"1 Korİntliler 1:1",
			"1 Korİntlıler 1:1",
			"1 Korintlİler 1:1",
			"1 Korintliler 1:1",
			"1 Korintlıler 1:1",
			"1 Korıntlİler 1:1",
			"1 Korıntliler 1:1",
			"1 Korıntlıler 1:1",
			"1. Korİntoslular 1:1",
			"1. Korintoslular 1:1",
			"1. Korıntoslular 1:1",
			"1. Korİntlİler 1:1",
			"1. Korİntliler 1:1",
			"1. Korİntlıler 1:1",
			"1. Korintlİler 1:1",
			"1. Korintliler 1:1",
			"1. Korintlıler 1:1",
			"1. Korıntlİler 1:1",
			"1. Korıntliler 1:1",
			"1. Korıntlıler 1:1",
			"I Korİntoslular 1:1",
			"I Korintoslular 1:1",
			"I Korıntoslular 1:1",
			"I Korİntlİler 1:1",
			"I Korİntliler 1:1",
			"I Korİntlıler 1:1",
			"I Korintlİler 1:1",
			"I Korintliler 1:1",
			"I Korintlıler 1:1",
			"I Korıntlİler 1:1",
			"I Korıntliler 1:1",
			"I Korıntlıler 1:1",
			"I. Korİntoslular 1:1",
			"I. Korintoslular 1:1",
			"I. Korıntoslular 1:1",
			"I. Korİntlİler 1:1",
			"I. Korİntliler 1:1",
			"I. Korİntlıler 1:1",
			"I. Korintlİler 1:1",
			"I. Korintliler 1:1",
			"I. Korintlıler 1:1",
			"I. Korıntlİler 1:1",
			"I. Korıntliler 1:1",
			"I. Korıntlıler 1:1",
			"Bir Korİntoslular 1:1",
			"Bir Korintoslular 1:1",
			"Bir Korıntoslular 1:1",
			"Bir Korİntlİler 1:1",
			"Bir Korİntliler 1:1",
			"Bir Korİntlıler 1:1",
			"Bir Korintlİler 1:1",
			"Bir Korintliler 1:1",
			"Bir Korintlıler 1:1",
			"Bir Korıntlİler 1:1",
			"Bir Korıntliler 1:1",
			"Bir Korıntlıler 1:1",
			"Bir. Korİntoslular 1:1",
			"Bir. Korintoslular 1:1",
			"Bir. Korıntoslular 1:1",
			"Bir. Korİntlİler 1:1",
			"Bir. Korİntliler 1:1",
			"Bir. Korİntlıler 1:1",
			"Bir. Korintlİler 1:1",
			"Bir. Korintliler 1:1",
			"Bir. Korintlıler 1:1",
			"Bir. Korıntlİler 1:1",
			"Bir. Korıntliler 1:1",
			"Bir. Korıntlıler 1:1",
			"Birinci Korİntoslular 1:1",
			"Birinci Korintoslular 1:1",
			"Birinci Korıntoslular 1:1",
			"Birinci Korİntlİler 1:1",
			"Birinci Korİntliler 1:1",
			"Birinci Korİntlıler 1:1",
			"Birinci Korintlİler 1:1",
			"Birinci Korintliler 1:1",
			"Birinci Korintlıler 1:1",
			"Birinci Korıntlİler 1:1",
			"Birinci Korıntliler 1:1",
			"Birinci Korıntlıler 1:1",
			"Birinci. Korİntoslular 1:1",
			"Birinci. Korintoslular 1:1",
			"Birinci. Korıntoslular 1:1",
			"Birinci. Korİntlİler 1:1",
			"Birinci. Korİntliler 1:1",
			"Birinci. Korİntlıler 1:1",
			"Birinci. Korintlİler 1:1",
			"Birinci. Korintliler 1:1",
			"Birinci. Korintlıler 1:1",
			"Birinci. Korıntlİler 1:1",
			"Birinci. Korıntliler 1:1",
			"Birinci. Korıntlıler 1:1",
			"İlk Korİntoslular 1:1",
			"İlk Korintoslular 1:1",
			"İlk Korıntoslular 1:1",
			"İlk Korİntlİler 1:1",
			"İlk Korİntliler 1:1",
			"İlk Korİntlıler 1:1",
			"İlk Korintlİler 1:1",
			"İlk Korintliler 1:1",
			"İlk Korintlıler 1:1",
			"İlk Korıntlİler 1:1",
			"İlk Korıntliler 1:1",
			"İlk Korıntlıler 1:1",
			"İlk. Korİntoslular 1:1",
			"İlk. Korintoslular 1:1",
			"İlk. Korıntoslular 1:1",
			"İlk. Korİntlİler 1:1",
			"İlk. Korİntliler 1:1",
			"İlk. Korİntlıler 1:1",
			"İlk. Korintlİler 1:1",
			"İlk. Korintliler 1:1",
			"İlk. Korintlıler 1:1",
			"İlk. Korıntlİler 1:1",
			"İlk. Korıntliler 1:1",
			"İlk. Korıntlıler 1:1",
			"ilk Korİntoslular 1:1",
			"ilk Korintoslular 1:1",
			"ilk Korıntoslular 1:1",
			"ilk Korİntlİler 1:1",
			"ilk Korİntliler 1:1",
			"ilk Korİntlıler 1:1",
			"ilk Korintlİler 1:1",
			"ilk Korintliler 1:1",
			"ilk Korintlıler 1:1",
			"ilk Korıntlİler 1:1",
			"ilk Korıntliler 1:1",
			"ilk Korıntlıler 1:1",
			"ilk. Korİntoslular 1:1",
			"ilk. Korintoslular 1:1",
			"ilk. Korıntoslular 1:1",
			"ilk. Korİntlİler 1:1",
			"ilk. Korİntliler 1:1",
			"ilk. Korİntlıler 1:1",
			"ilk. Korintlİler 1:1",
			"ilk. Korintliler 1:1",
			"ilk. Korintlıler 1:1",
			"ilk. Korıntlİler 1:1",
			"ilk. Korıntliler 1:1",
			"ilk. Korıntlıler 1:1",
			"ılk Korİntoslular 1:1",
			"ılk Korintoslular 1:1",
			"ılk Korıntoslular 1:1",
			"ılk Korİntlİler 1:1",
			"ılk Korİntliler 1:1",
			"ılk Korİntlıler 1:1",
			"ılk Korintlİler 1:1",
			"ılk Korintliler 1:1",
			"ılk Korintlıler 1:1",
			"ılk Korıntlİler 1:1",
			"ılk Korıntliler 1:1",
			"ılk Korıntlıler 1:1",
			"ılk. Korİntoslular 1:1",
			"ılk. Korintoslular 1:1",
			"ılk. Korıntoslular 1:1",
			"ılk. Korİntlİler 1:1",
			"ılk. Korİntliler 1:1",
			"ılk. Korİntlıler 1:1",
			"ılk. Korintlİler 1:1",
			"ılk. Korintliler 1:1",
			"ılk. Korintlıler 1:1",
			"ılk. Korıntlİler 1:1",
			"ılk. Korıntliler 1:1",
			"ılk. Korıntlıler 1:1",
			"1. Ko 1:1",
			"1 Ko 1:1",
			"1Cor 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Cor (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tur)", () => {
		expect(p.parse("2 Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("II. Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki. Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki. Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki. Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki. Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki. Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki. Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki. Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki. Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki. Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki. Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki. Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İki. Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki. Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki. Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki. Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki. Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki. Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki. Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki. Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki. Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki. Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki. Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki. Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("iki. Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki. Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki. Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki. Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki. Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki. Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki. Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki. Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki. Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki. Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki. Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki. Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıki. Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci. Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci. Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci. Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci. Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci. Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci. Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci. Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci. Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci. Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci. Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci. Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("İkinci. Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci. Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci. Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci. Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci. Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci. Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci. Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci. Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci. Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci. Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci. Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci. Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ikinci. Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci. Korİntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci. Korintoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci. Korıntoslular 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci. Korİntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci. Korİntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci. Korİntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci. Korintlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci. Korintliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci. Korintlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci. Korıntlİler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci. Korıntliler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("ıkinci. Korıntlıler 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2. Ko 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2 Ko 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Cor 1:1").osis()).toEqual("2Cor.1.1");
		expect(p.parse("2Ko 1:1").osis()).toEqual("2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tur)", () => {
		const samples = [
			"2 Korİntoslular 1:1",
			"2 Korintoslular 1:1",
			"2 Korıntoslular 1:1",
			"2 Korİntlİler 1:1",
			"2 Korİntliler 1:1",
			"2 Korİntlıler 1:1",
			"2 Korintlİler 1:1",
			"2 Korintliler 1:1",
			"2 Korintlıler 1:1",
			"2 Korıntlİler 1:1",
			"2 Korıntliler 1:1",
			"2 Korıntlıler 1:1",
			"2. Korİntoslular 1:1",
			"2. Korintoslular 1:1",
			"2. Korıntoslular 1:1",
			"2. Korİntlİler 1:1",
			"2. Korİntliler 1:1",
			"2. Korİntlıler 1:1",
			"2. Korintlİler 1:1",
			"2. Korintliler 1:1",
			"2. Korintlıler 1:1",
			"2. Korıntlİler 1:1",
			"2. Korıntliler 1:1",
			"2. Korıntlıler 1:1",
			"II Korİntoslular 1:1",
			"II Korintoslular 1:1",
			"II Korıntoslular 1:1",
			"II Korİntlİler 1:1",
			"II Korİntliler 1:1",
			"II Korİntlıler 1:1",
			"II Korintlİler 1:1",
			"II Korintliler 1:1",
			"II Korintlıler 1:1",
			"II Korıntlİler 1:1",
			"II Korıntliler 1:1",
			"II Korıntlıler 1:1",
			"II. Korİntoslular 1:1",
			"II. Korintoslular 1:1",
			"II. Korıntoslular 1:1",
			"II. Korİntlİler 1:1",
			"II. Korİntliler 1:1",
			"II. Korİntlıler 1:1",
			"II. Korintlİler 1:1",
			"II. Korintliler 1:1",
			"II. Korintlıler 1:1",
			"II. Korıntlİler 1:1",
			"II. Korıntliler 1:1",
			"II. Korıntlıler 1:1",
			"İki Korİntoslular 1:1",
			"İki Korintoslular 1:1",
			"İki Korıntoslular 1:1",
			"İki Korİntlİler 1:1",
			"İki Korİntliler 1:1",
			"İki Korİntlıler 1:1",
			"İki Korintlİler 1:1",
			"İki Korintliler 1:1",
			"İki Korintlıler 1:1",
			"İki Korıntlİler 1:1",
			"İki Korıntliler 1:1",
			"İki Korıntlıler 1:1",
			"İki. Korİntoslular 1:1",
			"İki. Korintoslular 1:1",
			"İki. Korıntoslular 1:1",
			"İki. Korİntlİler 1:1",
			"İki. Korİntliler 1:1",
			"İki. Korİntlıler 1:1",
			"İki. Korintlİler 1:1",
			"İki. Korintliler 1:1",
			"İki. Korintlıler 1:1",
			"İki. Korıntlİler 1:1",
			"İki. Korıntliler 1:1",
			"İki. Korıntlıler 1:1",
			"iki Korİntoslular 1:1",
			"iki Korintoslular 1:1",
			"iki Korıntoslular 1:1",
			"iki Korİntlİler 1:1",
			"iki Korİntliler 1:1",
			"iki Korİntlıler 1:1",
			"iki Korintlİler 1:1",
			"iki Korintliler 1:1",
			"iki Korintlıler 1:1",
			"iki Korıntlİler 1:1",
			"iki Korıntliler 1:1",
			"iki Korıntlıler 1:1",
			"iki. Korİntoslular 1:1",
			"iki. Korintoslular 1:1",
			"iki. Korıntoslular 1:1",
			"iki. Korİntlİler 1:1",
			"iki. Korİntliler 1:1",
			"iki. Korİntlıler 1:1",
			"iki. Korintlİler 1:1",
			"iki. Korintliler 1:1",
			"iki. Korintlıler 1:1",
			"iki. Korıntlİler 1:1",
			"iki. Korıntliler 1:1",
			"iki. Korıntlıler 1:1",
			"ıki Korİntoslular 1:1",
			"ıki Korintoslular 1:1",
			"ıki Korıntoslular 1:1",
			"ıki Korİntlİler 1:1",
			"ıki Korİntliler 1:1",
			"ıki Korİntlıler 1:1",
			"ıki Korintlİler 1:1",
			"ıki Korintliler 1:1",
			"ıki Korintlıler 1:1",
			"ıki Korıntlİler 1:1",
			"ıki Korıntliler 1:1",
			"ıki Korıntlıler 1:1",
			"ıki. Korİntoslular 1:1",
			"ıki. Korintoslular 1:1",
			"ıki. Korıntoslular 1:1",
			"ıki. Korİntlİler 1:1",
			"ıki. Korİntliler 1:1",
			"ıki. Korİntlıler 1:1",
			"ıki. Korintlİler 1:1",
			"ıki. Korintliler 1:1",
			"ıki. Korintlıler 1:1",
			"ıki. Korıntlİler 1:1",
			"ıki. Korıntliler 1:1",
			"ıki. Korıntlıler 1:1",
			"İkinci Korİntoslular 1:1",
			"İkinci Korintoslular 1:1",
			"İkinci Korıntoslular 1:1",
			"İkinci Korİntlİler 1:1",
			"İkinci Korİntliler 1:1",
			"İkinci Korİntlıler 1:1",
			"İkinci Korintlİler 1:1",
			"İkinci Korintliler 1:1",
			"İkinci Korintlıler 1:1",
			"İkinci Korıntlİler 1:1",
			"İkinci Korıntliler 1:1",
			"İkinci Korıntlıler 1:1",
			"İkinci. Korİntoslular 1:1",
			"İkinci. Korintoslular 1:1",
			"İkinci. Korıntoslular 1:1",
			"İkinci. Korİntlİler 1:1",
			"İkinci. Korİntliler 1:1",
			"İkinci. Korİntlıler 1:1",
			"İkinci. Korintlİler 1:1",
			"İkinci. Korintliler 1:1",
			"İkinci. Korintlıler 1:1",
			"İkinci. Korıntlİler 1:1",
			"İkinci. Korıntliler 1:1",
			"İkinci. Korıntlıler 1:1",
			"ikinci Korİntoslular 1:1",
			"ikinci Korintoslular 1:1",
			"ikinci Korıntoslular 1:1",
			"ikinci Korİntlİler 1:1",
			"ikinci Korİntliler 1:1",
			"ikinci Korİntlıler 1:1",
			"ikinci Korintlİler 1:1",
			"ikinci Korintliler 1:1",
			"ikinci Korintlıler 1:1",
			"ikinci Korıntlİler 1:1",
			"ikinci Korıntliler 1:1",
			"ikinci Korıntlıler 1:1",
			"ikinci. Korİntoslular 1:1",
			"ikinci. Korintoslular 1:1",
			"ikinci. Korıntoslular 1:1",
			"ikinci. Korİntlİler 1:1",
			"ikinci. Korİntliler 1:1",
			"ikinci. Korİntlıler 1:1",
			"ikinci. Korintlİler 1:1",
			"ikinci. Korintliler 1:1",
			"ikinci. Korintlıler 1:1",
			"ikinci. Korıntlİler 1:1",
			"ikinci. Korıntliler 1:1",
			"ikinci. Korıntlıler 1:1",
			"ıkinci Korİntoslular 1:1",
			"ıkinci Korintoslular 1:1",
			"ıkinci Korıntoslular 1:1",
			"ıkinci Korİntlİler 1:1",
			"ıkinci Korİntliler 1:1",
			"ıkinci Korİntlıler 1:1",
			"ıkinci Korintlİler 1:1",
			"ıkinci Korintliler 1:1",
			"ıkinci Korintlıler 1:1",
			"ıkinci Korıntlİler 1:1",
			"ıkinci Korıntliler 1:1",
			"ıkinci Korıntlıler 1:1",
			"ıkinci. Korİntoslular 1:1",
			"ıkinci. Korintoslular 1:1",
			"ıkinci. Korıntoslular 1:1",
			"ıkinci. Korİntlİler 1:1",
			"ıkinci. Korİntliler 1:1",
			"ıkinci. Korİntlıler 1:1",
			"ıkinci. Korintlİler 1:1",
			"ıkinci. Korintliler 1:1",
			"ıkinci. Korintlıler 1:1",
			"ıkinci. Korıntlİler 1:1",
			"ıkinci. Korıntliler 1:1",
			"ıkinci. Korıntlıler 1:1",
			"2. Ko 1:1",
			"2 Ko 1:1",
			"2Cor 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Gal (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tur)", () => {
		expect(p.parse("Galatyalİlar 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatyalilar 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Galatyalılar 1:1").osis()).toEqual("Gal.1.1");
		expect(p.parse("Gal 1:1").osis()).toEqual("Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tur)", () => {
		const samples = [
			"Galatyalİlar 1:1",
			"Galatyalilar 1:1",
			"Galatyalılar 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Eph (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tur)", () => {
		expect(p.parse("Efeslİler 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efesliler 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efeslıler 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Efe 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Eph 1:1").osis()).toEqual("Eph.1.1");
		expect(p.parse("Ef 1:1").osis()).toEqual("Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tur)", () => {
		const samples = [
			"Efeslİler 1:1",
			"Efesliler 1:1",
			"Efeslıler 1:1",
			"Efe 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phil (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tur)", () => {
		expect(p.parse("Fİlİpİlİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlİpİliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlİpİlıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlİpilİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlİpililer 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlİpilıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlİpılİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlİpıliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlİpılıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlipİlİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlipİliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlipİlıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlipilİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlipililer 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlipilıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlipılİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlipıliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlipılıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlıpİlİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlıpİliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlıpİlıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlıpilİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlıpililer 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlıpilıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlıpılİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlıpıliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fİlıpılıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filİpİlİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filİpİliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filİpİlıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filİpilİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filİpililer 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filİpilıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filİpılİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filİpıliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filİpılıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipİlİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipİliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipİlıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipilİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipililer 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipilıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipılİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipıliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filipılıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filıpİlİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filıpİliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filıpİlıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filıpilİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filıpililer 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filıpilıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filıpılİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filıpıliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Filıpılıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılİpİlİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılİpİliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılİpİlıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılİpilİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılİpililer 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılİpilıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılİpılİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılİpıliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılİpılıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılipİlİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılipİliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılipİlıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılipilİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılipililer 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılipilıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılipılİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılipıliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılipılıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılıpİlİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılıpİliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılıpİlıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılıpilİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılıpililer 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılıpilıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılıpılİler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılıpıliler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Fılıpılıler 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Phil 1:1").osis()).toEqual("Phil.1.1");
		expect(p.parse("Flp 1:1").osis()).toEqual("Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tur)", () => {
		const samples = [
			"Fİlİpİlİler 1:1",
			"Fİlİpİliler 1:1",
			"Fİlİpİlıler 1:1",
			"Fİlİpilİler 1:1",
			"Fİlİpililer 1:1",
			"Fİlİpilıler 1:1",
			"Fİlİpılİler 1:1",
			"Fİlİpıliler 1:1",
			"Fİlİpılıler 1:1",
			"Fİlipİlİler 1:1",
			"Fİlipİliler 1:1",
			"Fİlipİlıler 1:1",
			"Fİlipilİler 1:1",
			"Fİlipililer 1:1",
			"Fİlipilıler 1:1",
			"Fİlipılİler 1:1",
			"Fİlipıliler 1:1",
			"Fİlipılıler 1:1",
			"Fİlıpİlİler 1:1",
			"Fİlıpİliler 1:1",
			"Fİlıpİlıler 1:1",
			"Fİlıpilİler 1:1",
			"Fİlıpililer 1:1",
			"Fİlıpilıler 1:1",
			"Fİlıpılİler 1:1",
			"Fİlıpıliler 1:1",
			"Fİlıpılıler 1:1",
			"Filİpİlİler 1:1",
			"Filİpİliler 1:1",
			"Filİpİlıler 1:1",
			"Filİpilİler 1:1",
			"Filİpililer 1:1",
			"Filİpilıler 1:1",
			"Filİpılİler 1:1",
			"Filİpıliler 1:1",
			"Filİpılıler 1:1",
			"Filipİlİler 1:1",
			"Filipİliler 1:1",
			"Filipİlıler 1:1",
			"Filipilİler 1:1",
			"Filipililer 1:1",
			"Filipilıler 1:1",
			"Filipılİler 1:1",
			"Filipıliler 1:1",
			"Filipılıler 1:1",
			"Filıpİlİler 1:1",
			"Filıpİliler 1:1",
			"Filıpİlıler 1:1",
			"Filıpilİler 1:1",
			"Filıpililer 1:1",
			"Filıpilıler 1:1",
			"Filıpılİler 1:1",
			"Filıpıliler 1:1",
			"Filıpılıler 1:1",
			"Fılİpİlİler 1:1",
			"Fılİpİliler 1:1",
			"Fılİpİlıler 1:1",
			"Fılİpilİler 1:1",
			"Fılİpililer 1:1",
			"Fılİpilıler 1:1",
			"Fılİpılİler 1:1",
			"Fılİpıliler 1:1",
			"Fılİpılıler 1:1",
			"Fılipİlİler 1:1",
			"Fılipİliler 1:1",
			"Fılipİlıler 1:1",
			"Fılipilİler 1:1",
			"Fılipililer 1:1",
			"Fılipilıler 1:1",
			"Fılipılİler 1:1",
			"Fılipıliler 1:1",
			"Fılipılıler 1:1",
			"Fılıpİlİler 1:1",
			"Fılıpİliler 1:1",
			"Fılıpİlıler 1:1",
			"Fılıpilİler 1:1",
			"Fılıpililer 1:1",
			"Fılıpilıler 1:1",
			"Fılıpılİler 1:1",
			"Fılıpıliler 1:1",
			"Fılıpılıler 1:1",
			"Phil 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Col (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tur)", () => {
		expect(p.parse("Koloselİler 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Koloseliler 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Koloselıler 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Col 1:1").osis()).toEqual("Col.1.1");
		expect(p.parse("Kol 1:1").osis()).toEqual("Col.1.1");
	});
	it("should report the position of the whole reference: Col (tur)", () => {
		const samples = [
			"Koloselİler 1:1",
			"Koloseliler 1:1",
			"Koloselıler 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Thess (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tur)", () => {
		expect(p.parse("1 Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("I. Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir. Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir. Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir. Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir. Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir. Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir. Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir. Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir. Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Bir. Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci. Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci. Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci. Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci. Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci. Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci. Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci. Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci. Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("Birinci. Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk. Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk. Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk. Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk. Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk. Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk. Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk. Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk. Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("İlk. Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk. Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk. Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk. Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk. Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk. Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk. Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk. Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk. Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ilk. Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk. Selanİklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk. Selanİkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk. Selanİklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk. Selaniklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk. Selanikliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk. Selaniklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk. Selanıklİler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk. Selanıkliler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("ılk. Selanıklıler 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Thess 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1. Se 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1 Se 1:1").osis()).toEqual("1Thess.1.1");
		expect(p.parse("1Se 1:1").osis()).toEqual("1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tur)", () => {
		const samples = [
			"1 Selanİklİler 1:1",
			"1 Selanİkliler 1:1",
			"1 Selanİklıler 1:1",
			"1 Selaniklİler 1:1",
			"1 Selanikliler 1:1",
			"1 Selaniklıler 1:1",
			"1 Selanıklİler 1:1",
			"1 Selanıkliler 1:1",
			"1 Selanıklıler 1:1",
			"1. Selanİklİler 1:1",
			"1. Selanİkliler 1:1",
			"1. Selanİklıler 1:1",
			"1. Selaniklİler 1:1",
			"1. Selanikliler 1:1",
			"1. Selaniklıler 1:1",
			"1. Selanıklİler 1:1",
			"1. Selanıkliler 1:1",
			"1. Selanıklıler 1:1",
			"I Selanİklİler 1:1",
			"I Selanİkliler 1:1",
			"I Selanİklıler 1:1",
			"I Selaniklİler 1:1",
			"I Selanikliler 1:1",
			"I Selaniklıler 1:1",
			"I Selanıklİler 1:1",
			"I Selanıkliler 1:1",
			"I Selanıklıler 1:1",
			"I. Selanİklİler 1:1",
			"I. Selanİkliler 1:1",
			"I. Selanİklıler 1:1",
			"I. Selaniklİler 1:1",
			"I. Selanikliler 1:1",
			"I. Selaniklıler 1:1",
			"I. Selanıklİler 1:1",
			"I. Selanıkliler 1:1",
			"I. Selanıklıler 1:1",
			"Bir Selanİklİler 1:1",
			"Bir Selanİkliler 1:1",
			"Bir Selanİklıler 1:1",
			"Bir Selaniklİler 1:1",
			"Bir Selanikliler 1:1",
			"Bir Selaniklıler 1:1",
			"Bir Selanıklİler 1:1",
			"Bir Selanıkliler 1:1",
			"Bir Selanıklıler 1:1",
			"Bir. Selanİklİler 1:1",
			"Bir. Selanİkliler 1:1",
			"Bir. Selanİklıler 1:1",
			"Bir. Selaniklİler 1:1",
			"Bir. Selanikliler 1:1",
			"Bir. Selaniklıler 1:1",
			"Bir. Selanıklİler 1:1",
			"Bir. Selanıkliler 1:1",
			"Bir. Selanıklıler 1:1",
			"Birinci Selanİklİler 1:1",
			"Birinci Selanİkliler 1:1",
			"Birinci Selanİklıler 1:1",
			"Birinci Selaniklİler 1:1",
			"Birinci Selanikliler 1:1",
			"Birinci Selaniklıler 1:1",
			"Birinci Selanıklİler 1:1",
			"Birinci Selanıkliler 1:1",
			"Birinci Selanıklıler 1:1",
			"Birinci. Selanİklİler 1:1",
			"Birinci. Selanİkliler 1:1",
			"Birinci. Selanİklıler 1:1",
			"Birinci. Selaniklİler 1:1",
			"Birinci. Selanikliler 1:1",
			"Birinci. Selaniklıler 1:1",
			"Birinci. Selanıklİler 1:1",
			"Birinci. Selanıkliler 1:1",
			"Birinci. Selanıklıler 1:1",
			"İlk Selanİklİler 1:1",
			"İlk Selanİkliler 1:1",
			"İlk Selanİklıler 1:1",
			"İlk Selaniklİler 1:1",
			"İlk Selanikliler 1:1",
			"İlk Selaniklıler 1:1",
			"İlk Selanıklİler 1:1",
			"İlk Selanıkliler 1:1",
			"İlk Selanıklıler 1:1",
			"İlk. Selanİklİler 1:1",
			"İlk. Selanİkliler 1:1",
			"İlk. Selanİklıler 1:1",
			"İlk. Selaniklİler 1:1",
			"İlk. Selanikliler 1:1",
			"İlk. Selaniklıler 1:1",
			"İlk. Selanıklİler 1:1",
			"İlk. Selanıkliler 1:1",
			"İlk. Selanıklıler 1:1",
			"ilk Selanİklİler 1:1",
			"ilk Selanİkliler 1:1",
			"ilk Selanİklıler 1:1",
			"ilk Selaniklİler 1:1",
			"ilk Selanikliler 1:1",
			"ilk Selaniklıler 1:1",
			"ilk Selanıklİler 1:1",
			"ilk Selanıkliler 1:1",
			"ilk Selanıklıler 1:1",
			"ilk. Selanİklİler 1:1",
			"ilk. Selanİkliler 1:1",
			"ilk. Selanİklıler 1:1",
			"ilk. Selaniklİler 1:1",
			"ilk. Selanikliler 1:1",
			"ilk. Selaniklıler 1:1",
			"ilk. Selanıklİler 1:1",
			"ilk. Selanıkliler 1:1",
			"ilk. Selanıklıler 1:1",
			"ılk Selanİklİler 1:1",
			"ılk Selanİkliler 1:1",
			"ılk Selanİklıler 1:1",
			"ılk Selaniklİler 1:1",
			"ılk Selanikliler 1:1",
			"ılk Selaniklıler 1:1",
			"ılk Selanıklİler 1:1",
			"ılk Selanıkliler 1:1",
			"ılk Selanıklıler 1:1",
			"ılk. Selanİklİler 1:1",
			"ılk. Selanİkliler 1:1",
			"ılk. Selanİklıler 1:1",
			"ılk. Selaniklİler 1:1",
			"ılk. Selanikliler 1:1",
			"ılk. Selaniklıler 1:1",
			"ılk. Selanıklİler 1:1",
			"ılk. Selanıkliler 1:1",
			"ılk. Selanıklıler 1:1",
			"1Thess 1:1",
			"1. Se 1:1",
			"1 Se 1:1",
			"1Se 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Thess (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tur)", () => {
		expect(p.parse("2 Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("II. Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki. Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki. Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki. Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki. Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki. Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki. Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki. Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki. Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İki. Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki. Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki. Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki. Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki. Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki. Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki. Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki. Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki. Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("iki. Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki. Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki. Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki. Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki. Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki. Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki. Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki. Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki. Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıki. Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci. Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci. Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci. Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci. Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci. Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci. Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci. Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci. Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("İkinci. Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci. Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci. Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci. Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci. Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci. Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci. Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci. Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci. Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ikinci. Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci. Selanİklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci. Selanİkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci. Selanİklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci. Selaniklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci. Selanikliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci. Selaniklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci. Selanıklİler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci. Selanıkliler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("ıkinci. Selanıklıler 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Thess 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2. Se 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2 Se 1:1").osis()).toEqual("2Thess.1.1");
		expect(p.parse("2Se 1:1").osis()).toEqual("2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tur)", () => {
		const samples = [
			"2 Selanİklİler 1:1",
			"2 Selanİkliler 1:1",
			"2 Selanİklıler 1:1",
			"2 Selaniklİler 1:1",
			"2 Selanikliler 1:1",
			"2 Selaniklıler 1:1",
			"2 Selanıklİler 1:1",
			"2 Selanıkliler 1:1",
			"2 Selanıklıler 1:1",
			"2. Selanİklİler 1:1",
			"2. Selanİkliler 1:1",
			"2. Selanİklıler 1:1",
			"2. Selaniklİler 1:1",
			"2. Selanikliler 1:1",
			"2. Selaniklıler 1:1",
			"2. Selanıklİler 1:1",
			"2. Selanıkliler 1:1",
			"2. Selanıklıler 1:1",
			"II Selanİklİler 1:1",
			"II Selanİkliler 1:1",
			"II Selanİklıler 1:1",
			"II Selaniklİler 1:1",
			"II Selanikliler 1:1",
			"II Selaniklıler 1:1",
			"II Selanıklİler 1:1",
			"II Selanıkliler 1:1",
			"II Selanıklıler 1:1",
			"II. Selanİklİler 1:1",
			"II. Selanİkliler 1:1",
			"II. Selanİklıler 1:1",
			"II. Selaniklİler 1:1",
			"II. Selanikliler 1:1",
			"II. Selaniklıler 1:1",
			"II. Selanıklİler 1:1",
			"II. Selanıkliler 1:1",
			"II. Selanıklıler 1:1",
			"İki Selanİklİler 1:1",
			"İki Selanİkliler 1:1",
			"İki Selanİklıler 1:1",
			"İki Selaniklİler 1:1",
			"İki Selanikliler 1:1",
			"İki Selaniklıler 1:1",
			"İki Selanıklİler 1:1",
			"İki Selanıkliler 1:1",
			"İki Selanıklıler 1:1",
			"İki. Selanİklİler 1:1",
			"İki. Selanİkliler 1:1",
			"İki. Selanİklıler 1:1",
			"İki. Selaniklİler 1:1",
			"İki. Selanikliler 1:1",
			"İki. Selaniklıler 1:1",
			"İki. Selanıklİler 1:1",
			"İki. Selanıkliler 1:1",
			"İki. Selanıklıler 1:1",
			"iki Selanİklİler 1:1",
			"iki Selanİkliler 1:1",
			"iki Selanİklıler 1:1",
			"iki Selaniklİler 1:1",
			"iki Selanikliler 1:1",
			"iki Selaniklıler 1:1",
			"iki Selanıklİler 1:1",
			"iki Selanıkliler 1:1",
			"iki Selanıklıler 1:1",
			"iki. Selanİklİler 1:1",
			"iki. Selanİkliler 1:1",
			"iki. Selanİklıler 1:1",
			"iki. Selaniklİler 1:1",
			"iki. Selanikliler 1:1",
			"iki. Selaniklıler 1:1",
			"iki. Selanıklİler 1:1",
			"iki. Selanıkliler 1:1",
			"iki. Selanıklıler 1:1",
			"ıki Selanİklİler 1:1",
			"ıki Selanİkliler 1:1",
			"ıki Selanİklıler 1:1",
			"ıki Selaniklİler 1:1",
			"ıki Selanikliler 1:1",
			"ıki Selaniklıler 1:1",
			"ıki Selanıklİler 1:1",
			"ıki Selanıkliler 1:1",
			"ıki Selanıklıler 1:1",
			"ıki. Selanİklİler 1:1",
			"ıki. Selanİkliler 1:1",
			"ıki. Selanİklıler 1:1",
			"ıki. Selaniklİler 1:1",
			"ıki. Selanikliler 1:1",
			"ıki. Selaniklıler 1:1",
			"ıki. Selanıklİler 1:1",
			"ıki. Selanıkliler 1:1",
			"ıki. Selanıklıler 1:1",
			"İkinci Selanİklİler 1:1",
			"İkinci Selanİkliler 1:1",
			"İkinci Selanİklıler 1:1",
			"İkinci Selaniklİler 1:1",
			"İkinci Selanikliler 1:1",
			"İkinci Selaniklıler 1:1",
			"İkinci Selanıklİler 1:1",
			"İkinci Selanıkliler 1:1",
			"İkinci Selanıklıler 1:1",
			"İkinci. Selanİklİler 1:1",
			"İkinci. Selanİkliler 1:1",
			"İkinci. Selanİklıler 1:1",
			"İkinci. Selaniklİler 1:1",
			"İkinci. Selanikliler 1:1",
			"İkinci. Selaniklıler 1:1",
			"İkinci. Selanıklİler 1:1",
			"İkinci. Selanıkliler 1:1",
			"İkinci. Selanıklıler 1:1",
			"ikinci Selanİklİler 1:1",
			"ikinci Selanİkliler 1:1",
			"ikinci Selanİklıler 1:1",
			"ikinci Selaniklİler 1:1",
			"ikinci Selanikliler 1:1",
			"ikinci Selaniklıler 1:1",
			"ikinci Selanıklİler 1:1",
			"ikinci Selanıkliler 1:1",
			"ikinci Selanıklıler 1:1",
			"ikinci. Selanİklİler 1:1",
			"ikinci. Selanİkliler 1:1",
			"ikinci. Selanİklıler 1:1",
			"ikinci. Selaniklİler 1:1",
			"ikinci. Selanikliler 1:1",
			"ikinci. Selaniklıler 1:1",
			"ikinci. Selanıklİler 1:1",
			"ikinci. Selanıkliler 1:1",
			"ikinci. Selanıklıler 1:1",
			"ıkinci Selanİklİler 1:1",
			"ıkinci Selanİkliler 1:1",
			"ıkinci Selanİklıler 1:1",
			"ıkinci Selaniklİler 1:1",
			"ıkinci Selanikliler 1:1",
			"ıkinci Selaniklıler 1:1",
			"ıkinci Selanıklİler 1:1",
			"ıkinci Selanıkliler 1:1",
			"ıkinci Selanıklıler 1:1",
			"ıkinci. Selanİklİler 1:1",
			"ıkinci. Selanİkliler 1:1",
			"ıkinci. Selanİklıler 1:1",
			"ıkinci. Selaniklİler 1:1",
			"ıkinci. Selanikliler 1:1",
			"ıkinci. Selaniklıler 1:1",
			"ıkinci. Selanıklİler 1:1",
			"ıkinci. Selanıkliler 1:1",
			"ıkinci. Selanıklıler 1:1",
			"2Thess 1:1",
			"2. Se 1:1",
			"2 Se 1:1",
			"2Se 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Tim (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tur)", () => {
		expect(p.parse("1 Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("I. Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Bir Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Bir Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Bir Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Bir. Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Bir. Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Bir. Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Birinci Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Birinci Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Birinci Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Birinci. Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Birinci. Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("Birinci. Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("İlk Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("İlk Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("İlk Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("İlk. Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("İlk. Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("İlk. Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("ilk Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("ilk Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("ilk Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("ilk. Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("ilk. Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("ilk. Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("ılk Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("ılk Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("ılk Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("ılk. Tİmoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("ılk. Timoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("ılk. Tımoteos 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tİ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1. Tı 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tİ 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Ti 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1 Tı 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Tim 1:1").osis()).toEqual("1Tim.1.1");
		expect(p.parse("1Ti 1:1").osis()).toEqual("1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tur)", () => {
		const samples = [
			"1 Tİmoteos 1:1",
			"1 Timoteos 1:1",
			"1 Tımoteos 1:1",
			"1. Tİmoteos 1:1",
			"1. Timoteos 1:1",
			"1. Tımoteos 1:1",
			"I Tİmoteos 1:1",
			"I Timoteos 1:1",
			"I Tımoteos 1:1",
			"I. Tİmoteos 1:1",
			"I. Timoteos 1:1",
			"I. Tımoteos 1:1",
			"Bir Tİmoteos 1:1",
			"Bir Timoteos 1:1",
			"Bir Tımoteos 1:1",
			"Bir. Tİmoteos 1:1",
			"Bir. Timoteos 1:1",
			"Bir. Tımoteos 1:1",
			"Birinci Tİmoteos 1:1",
			"Birinci Timoteos 1:1",
			"Birinci Tımoteos 1:1",
			"Birinci. Tİmoteos 1:1",
			"Birinci. Timoteos 1:1",
			"Birinci. Tımoteos 1:1",
			"İlk Tİmoteos 1:1",
			"İlk Timoteos 1:1",
			"İlk Tımoteos 1:1",
			"İlk. Tİmoteos 1:1",
			"İlk. Timoteos 1:1",
			"İlk. Tımoteos 1:1",
			"ilk Tİmoteos 1:1",
			"ilk Timoteos 1:1",
			"ilk Tımoteos 1:1",
			"ilk. Tİmoteos 1:1",
			"ilk. Timoteos 1:1",
			"ilk. Tımoteos 1:1",
			"ılk Tİmoteos 1:1",
			"ılk Timoteos 1:1",
			"ılk Tımoteos 1:1",
			"ılk. Tİmoteos 1:1",
			"ılk. Timoteos 1:1",
			"ılk. Tımoteos 1:1",
			"1. Tİ 1:1",
			"1. Ti 1:1",
			"1. Tı 1:1",
			"1 Tİ 1:1",
			"1 Ti 1:1",
			"1 Tı 1:1",
			"1Tim 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Tim (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tur)", () => {
		expect(p.parse("2 Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("II. Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("İki Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("İki Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("İki Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("İki. Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("İki. Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("İki. Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("iki Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("iki Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("iki Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("iki. Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("iki. Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("iki. Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ıki Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ıki Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ıki Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ıki. Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ıki. Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ıki. Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("İkinci Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("İkinci Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("İkinci Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("İkinci. Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("İkinci. Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("İkinci. Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ikinci Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ikinci Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ikinci Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ikinci. Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ikinci. Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ikinci. Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ıkinci Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ıkinci Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ıkinci Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ıkinci. Tİmoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ıkinci. Timoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("ıkinci. Tımoteos 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tİ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2. Tı 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tİ 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Ti 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2 Tı 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Tim 1:1").osis()).toEqual("2Tim.1.1");
		expect(p.parse("2Ti 1:1").osis()).toEqual("2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tur)", () => {
		const samples = [
			"2 Tİmoteos 1:1",
			"2 Timoteos 1:1",
			"2 Tımoteos 1:1",
			"2. Tİmoteos 1:1",
			"2. Timoteos 1:1",
			"2. Tımoteos 1:1",
			"II Tİmoteos 1:1",
			"II Timoteos 1:1",
			"II Tımoteos 1:1",
			"II. Tİmoteos 1:1",
			"II. Timoteos 1:1",
			"II. Tımoteos 1:1",
			"İki Tİmoteos 1:1",
			"İki Timoteos 1:1",
			"İki Tımoteos 1:1",
			"İki. Tİmoteos 1:1",
			"İki. Timoteos 1:1",
			"İki. Tımoteos 1:1",
			"iki Tİmoteos 1:1",
			"iki Timoteos 1:1",
			"iki Tımoteos 1:1",
			"iki. Tİmoteos 1:1",
			"iki. Timoteos 1:1",
			"iki. Tımoteos 1:1",
			"ıki Tİmoteos 1:1",
			"ıki Timoteos 1:1",
			"ıki Tımoteos 1:1",
			"ıki. Tİmoteos 1:1",
			"ıki. Timoteos 1:1",
			"ıki. Tımoteos 1:1",
			"İkinci Tİmoteos 1:1",
			"İkinci Timoteos 1:1",
			"İkinci Tımoteos 1:1",
			"İkinci. Tİmoteos 1:1",
			"İkinci. Timoteos 1:1",
			"İkinci. Tımoteos 1:1",
			"ikinci Tİmoteos 1:1",
			"ikinci Timoteos 1:1",
			"ikinci Tımoteos 1:1",
			"ikinci. Tİmoteos 1:1",
			"ikinci. Timoteos 1:1",
			"ikinci. Tımoteos 1:1",
			"ıkinci Tİmoteos 1:1",
			"ıkinci Timoteos 1:1",
			"ıkinci Tımoteos 1:1",
			"ıkinci. Tİmoteos 1:1",
			"ıkinci. Timoteos 1:1",
			"ıkinci. Tımoteos 1:1",
			"2. Tİ 1:1",
			"2. Ti 1:1",
			"2. Tı 1:1",
			"2 Tİ 1:1",
			"2 Ti 1:1",
			"2 Tı 1:1",
			"2Tim 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Titus (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tur)", () => {
		expect(p.parse("Tİtus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Titus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tıtus 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tİt 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tit 1:1").osis()).toEqual("Titus.1.1");
		expect(p.parse("Tıt 1:1").osis()).toEqual("Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tur)", () => {
		const samples = [
			"Tİtus 1:1",
			"Titus 1:1",
			"Tıtus 1:1",
			"Tİt 1:1",
			"Tit 1:1",
			"Tıt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Phlm (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tur)", () => {
		expect(p.parse("Fİlİmon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fİlimon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fİlımon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filİmon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filimon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Filımon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fılİmon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fılimon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Fılımon 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Phlm 1:1").osis()).toEqual("Phlm.1.1");
		expect(p.parse("Flm 1:1").osis()).toEqual("Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tur)", () => {
		const samples = [
			"Fİlİmon 1:1",
			"Fİlimon 1:1",
			"Fİlımon 1:1",
			"Filİmon 1:1",
			"Filimon 1:1",
			"Filımon 1:1",
			"Fılİmon 1:1",
			"Fılimon 1:1",
			"Fılımon 1:1",
			"Phlm 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Heb (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tur)", () => {
		expect(p.parse("İbranİler 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("İbraniler 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("İbranıler 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ibranİler 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ibraniler 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ibranıler 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ıbranİler 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ıbraniler 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ıbranıler 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("Heb 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("İbr 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ibr 1:1").osis()).toEqual("Heb.1.1");
		expect(p.parse("ıbr 1:1").osis()).toEqual("Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tur)", () => {
		const samples = [
			"İbranİler 1:1",
			"İbraniler 1:1",
			"İbranıler 1:1",
			"ibranİler 1:1",
			"ibraniler 1:1",
			"ibranıler 1:1",
			"ıbranİler 1:1",
			"ıbraniler 1:1",
			"ıbranıler 1:1",
			"Heb 1:1",
			"İbr 1:1",
			"ibr 1:1",
			"ıbr 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jas (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tur)", () => {
		expect(p.parse("Yakup 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Jas 1:1").osis()).toEqual("Jas.1.1");
		expect(p.parse("Yak 1:1").osis()).toEqual("Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tur)", () => {
		const samples = [
			"Yakup 1:1",
			"Jas 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Pet (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tur)", () => {
		expect(p.parse("1 Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("I. Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Bir Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Bir. Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Birinci Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("Birinci. Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("İlk Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("İlk. Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("ilk Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("ilk. Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("ılk Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("ılk. Petrus 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1. Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1 Pe 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pet 1:1").osis()).toEqual("1Pet.1.1");
		expect(p.parse("1Pe 1:1").osis()).toEqual("1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tur)", () => {
		const samples = [
			"1 Petrus 1:1",
			"1. Petrus 1:1",
			"I Petrus 1:1",
			"I. Petrus 1:1",
			"Bir Petrus 1:1",
			"Bir. Petrus 1:1",
			"Birinci Petrus 1:1",
			"Birinci. Petrus 1:1",
			"İlk Petrus 1:1",
			"İlk. Petrus 1:1",
			"ilk Petrus 1:1",
			"ilk. Petrus 1:1",
			"ılk Petrus 1:1",
			"ılk. Petrus 1:1",
			"1. Pe 1:1",
			"1 Pe 1:1",
			"1Pet 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Pet (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tur)", () => {
		expect(p.parse("2 Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("II. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("İki Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("İki. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("iki Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("iki. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("ıki Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("ıki. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("İkinci Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("İkinci. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("ikinci Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("ikinci. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("ıkinci Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("ıkinci. Petrus 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2. Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2 Pe 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pet 1:1").osis()).toEqual("2Pet.1.1");
		expect(p.parse("2Pe 1:1").osis()).toEqual("2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tur)", () => {
		const samples = [
			"2 Petrus 1:1",
			"2. Petrus 1:1",
			"II Petrus 1:1",
			"II. Petrus 1:1",
			"İki Petrus 1:1",
			"İki. Petrus 1:1",
			"iki Petrus 1:1",
			"iki. Petrus 1:1",
			"ıki Petrus 1:1",
			"ıki. Petrus 1:1",
			"İkinci Petrus 1:1",
			"İkinci. Petrus 1:1",
			"ikinci Petrus 1:1",
			"ikinci. Petrus 1:1",
			"ıkinci Petrus 1:1",
			"ıkinci. Petrus 1:1",
			"2. Pe 1:1",
			"2 Pe 1:1",
			"2Pet 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jude (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tur)", () => {
		expect(p.parse("Yahuda 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Jude 1:1").osis()).toEqual("Jude.1.1");
		expect(p.parse("Yah 1:1").osis()).toEqual("Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tur)", () => {
		const samples = [
			"Yahuda 1:1",
			"Jude 1:1",
			"Yah 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Tob (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (tur)", () => {
		expect(p.parse("Tobİt 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tobit 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tobıt 1:1").osis()).toEqual("Tob.1.1");
		expect(p.parse("Tob 1:1").osis()).toEqual("Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (tur)", () => {
		const samples = [
			"Tobİt 1:1",
			"Tobit 1:1",
			"Tobıt 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Jdt (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (tur)", () => {
		expect(p.parse("Yudİt 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Yudit 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Yudıt 1:1").osis()).toEqual("Jdt.1.1");
		expect(p.parse("Jdt 1:1").osis()).toEqual("Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (tur)", () => {
		const samples = [
			"Yudİt 1:1",
			"Yudit 1:1",
			"Yudıt 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Bar (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (tur)", () => {
		expect(p.parse("Baruk 1:1").osis()).toEqual("Bar.1.1");
		expect(p.parse("Bar 1:1").osis()).toEqual("Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (tur)", () => {
		const samples = [
			"Baruk 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book Sus (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (tur)", () => {
		expect(p.parse("Suzanna 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Sus 1:1").osis()).toEqual("Sus.1.1");
		expect(p.parse("Suz 1:1").osis()).toEqual("Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (tur)", () => {
		const samples = [
			"Suzanna 1:1",
			"Sus 1:1",
			"Suz 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 1Macc (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (tur)", () => {
		expect(p.parse("1 Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1. Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("I. Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Bir Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Bir. Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Birinci Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("Birinci. Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("İlk Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("İlk. Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("ilk Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("ilk. Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("ılk Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("ılk. Makabeler 1:1").osis()).toEqual("1Macc.1.1");
		expect(p.parse("1Macc 1:1").osis()).toEqual("1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (tur)", () => {
		const samples = [
			"1 Makabeler 1:1",
			"1. Makabeler 1:1",
			"I Makabeler 1:1",
			"I. Makabeler 1:1",
			"Bir Makabeler 1:1",
			"Bir. Makabeler 1:1",
			"Birinci Makabeler 1:1",
			"Birinci. Makabeler 1:1",
			"İlk Makabeler 1:1",
			"İlk. Makabeler 1:1",
			"ilk Makabeler 1:1",
			"ilk. Makabeler 1:1",
			"ılk Makabeler 1:1",
			"ılk. Makabeler 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 2Macc (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (tur)", () => {
		expect(p.parse("2 Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2. Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("II. Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("İki Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("İki. Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("iki Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("iki. Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("ıki Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("ıki. Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("İkinci Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("İkinci. Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("ikinci Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("ikinci. Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("ıkinci Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("ıkinci. Makabeler 1:1").osis()).toEqual("2Macc.1.1");
		expect(p.parse("2Macc 1:1").osis()).toEqual("2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (tur)", () => {
		const samples = [
			"2 Makabeler 1:1",
			"2. Makabeler 1:1",
			"II Makabeler 1:1",
			"II. Makabeler 1:1",
			"İki Makabeler 1:1",
			"İki. Makabeler 1:1",
			"iki Makabeler 1:1",
			"iki. Makabeler 1:1",
			"ıki Makabeler 1:1",
			"ıki. Makabeler 1:1",
			"İkinci Makabeler 1:1",
			"İkinci. Makabeler 1:1",
			"ikinci Makabeler 1:1",
			"ikinci. Makabeler 1:1",
			"ıkinci Makabeler 1:1",
			"ıkinci. Makabeler 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 3Macc (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (tur)", () => {
		expect(p.parse("3 Makabeler 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3. Makabeler 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III Makabeler 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("III. Makabeler 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Üç Makabeler 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Üç. Makabeler 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Üçüncü Makabeler 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("Üçüncü. Makabeler 1:1").osis()).toEqual("3Macc.1.1");
		expect(p.parse("3Macc 1:1").osis()).toEqual("3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (tur)", () => {
		const samples = [
			"3 Makabeler 1:1",
			"3. Makabeler 1:1",
			"III Makabeler 1:1",
			"III. Makabeler 1:1",
			"Üç Makabeler 1:1",
			"Üç. Makabeler 1:1",
			"Üçüncü Makabeler 1:1",
			"Üçüncü. Makabeler 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Localized book 4Macc (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (tur)", () => {
		expect(p.parse("4 Makabeler 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4. Makabeler 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV Makabeler 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("IV. Makabeler 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Dört Makabeler 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Dört. Makabeler 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Dördüncü Makabeler 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("Dördüncü. Makabeler 1:1").osis()).toEqual("4Macc.1.1");
		expect(p.parse("4Macc 1:1").osis()).toEqual("4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (tur)", () => {
		const samples = [
			"4 Makabeler 1:1",
			"4. Makabeler 1:1",
			"IV Makabeler 1:1",
			"IV. Makabeler 1:1",
			"Dört Makabeler 1:1",
			"Dört. Makabeler 1:1",
			"Dördüncü Makabeler 1:1",
			"Dördüncü. Makabeler 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			expect(p.parse(text).osis_and_indices().map((found) => found.indices)).withContext(text).toEqual([[0, text.length]]);
		}
	});
});
describe("Parser helper should handle ranges (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (tur)", () => {
		expect(p.parse("Titus 1:1 ile 2").osis()).toEqual("Titus.1.1-Titus.1.2");
		expect(p.parse("Matt 1ile2").osis()).toEqual("Matt.1-Matt.2");
		expect(p.parse("Phlm 2 ile 3").osis()).toEqual("Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (tur)", () => {
		expect(p.parse("Titus 1:1, baplar 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 baplar 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, bap 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 bap 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, bp. 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 bp. 6").osis()).toEqual("Matt.3.4,Matt.6");
		expect(p.parse("Titus 1:1, bp 2").osis()).toEqual("Titus.1.1,Titus.2");
		expect(p.parse("Matt 3:4 bp 6").osis()).toEqual("Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (tur)", () => {
		expect(p.parse("Exod 1:1 a. 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm a. 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 ayeti 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm ayeti 6").osis()).toEqual("Phlm.1.6");
		expect(p.parse("Exod 1:1 ayet 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm ayet 6").osis()).toEqual("Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (tur)", () => {
		expect(p.parse("Exod 1:1 ve 3").osis()).toEqual("Exod.1.1,Exod.1.3");
		expect(p.parse("Phlm 2 ve 6").osis()).toEqual("Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (tur)", () => {
		expect(p.parse("Ps 3 başlİk, 4:2, 5:başlİk").osis()).toEqual("Ps.3.1,Ps.4.2,Ps.5.1");
		expect(p.parse("Ps 3 başlik, 4:2, 5:başlik").osis()).toEqual("Ps.3.1,Ps.4.2,Ps.5.1");
		expect(p.parse("Ps 3 başlık, 4:2, 5:başlık").osis()).toEqual("Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (tur)", () => {
		expect(p.parse("Rev 3vs, 4:2vs").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
		expect(p.parse("Rev 3vd, 4:2vd").osis()).toEqual("Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (tur)", () => {
		expect(p.parse("Lev 1 (YC)").osis_and_translations()).toEqual([["Lev.1","YC"]]);
		expect(p.parse("Lev 1 (YC1998)").osis_and_translations()).toEqual([["Lev.1","YC"]]);
		expect(p.parse("Lev 1 (YC2001)").osis_and_translations()).toEqual([["Lev.1","YC"]]);
		expect(p.parse("Lev 1 (YC2008)").osis_and_translations()).toEqual([["Lev.1","YC"]]);
		expect(p.parse("Lev 1 (YC2009)").osis_and_translations()).toEqual([["Lev.1","YC"]]);
		expect(p.parse("Lev 1 (KM)").osis_and_translations()).toEqual([["Lev.1","KM"]]);
		expect(p.parse("Lev 1 (TC)").osis_and_translations()).toEqual([["Lev.1","TC"]]);
		expect(p.parse("Lev 1 (COS)").osis_and_translations()).toEqual([["Lev.1","TC"]]);
		expect(p.parse("Lev 1 (CAN)").osis_and_translations()).toEqual([["Lev.1","CAN"]]);
		expect(p.parse("Lev 1 (TSV)").osis_and_translations()).toEqual([["Lev.1","TSV"]]);
		expect(p.parse("Lev 1 (HADI)").osis_and_translations()).toEqual([["Lev.1","HADI"]]);
	});
});
describe("Parser helper should handle book ranges (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tur)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		expect(p.parse("1. Yuhanna ile 3. Yuhanna").osis()).toEqual("1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (tur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (tur)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("—Matt—").osis()).toEqual("Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		expect(p.parse("“Matt 1:1”").osis()).toEqual("Matt.1.1");
	});
});
