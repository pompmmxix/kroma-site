---
title: A saree is not one thing
subtitle: What we lose when wardrobe apps flatten a Banarasi and a power-loomed export into the same row of a database.
description: A saree carries at least five distinct kinds of information at once — tradition, region, loom, sub-school, and personal story. Most wardrobe apps catalogue exactly none of them. Here's what we built instead, and why.
date: 2026-05-14 09:00:00 +0100
tags: [textile-traditions, cultural-attribution, product]
---

Tell a master weaver in Varanasi that the gold-zari Banarasi he hand-looms over six months and a nylon power-loomed copy churned out for export are the "same" garment, and he'll politely (or not) correct you. They're not. One is the inheritance of a tradition with a registered Geographical Indication and a labour cost measured in human years; the other is a product. Both can be beautiful. They aren't the same object.

Most wardrobe apps don't know the difference, and most don't want to. They'll catalogue both as **Dress** or, generously, as **Saree** — a single field, five characters, the heritage flattened to a category. This isn't a small problem. It's the surface of a deeper one that runs through the cataloguing of non-Western dress in general: the schemas Western retail uses to describe clothing were never built for textiles whose meaning is layered.

We made a different schema. This post walks through it using the saree as the worked example — but the same approach holds for Hanbok, Cheongsam, Tatreez, Kente, Aran, Huipil, and every other tradition where what the garment *is* and where the garment *comes from* aren't the same question.

## Five things a saree carries at once

A saree carries at least five distinct kinds of information simultaneously. Reducing it to one of them loses the others.

### 1. Tradition — the textile school

A Banarasi and a Kanjeevaram are both sarees, but they're as different from each other as a Donegal tweed is from a Harris tweed. Each tradition is a centuries-old craft with its own characteristic techniques, motifs, material preferences, and home community.

- **Banarasi** — silk-and-zari, Mughal-influenced, woven on pit looms in Varanasi. The signature is brocaded gold work over richly coloured silk.
- **Kanjeevaram** — pure mulberry silk with contrast borders, woven in Kanchipuram, Tamil Nadu. Built to last generations; weight measured in grams of silk and weight of obligation.
- **Chanderi** — sheer silk-cotton blends from Madhya Pradesh, lightweight and glossy, GI-tagged.
- **Patola** — double-ikat (warp *and* weft pre-dyed before weaving) from Patan, Gujarat. So technically demanding that one saree can take six months to a year.
- **Paithani** — pure silk with the characteristic peacock-and-lotus pallu, woven in Paithan, Maharashtra.
- **Jamdani** — supplementary-weft figured muslin from Bengal, where the motifs are inlaid into the cloth as it's being woven, not printed on after.

These aren't styles you pick from a dropdown labelled "Saree". They're geographies of craft. The app catalogues each as a distinct **tradition** value — not as flavour-text on the side, but as a first-class field with its own dropdown.

### 2. Region — where the cloth was actually made

A *Banarasi* that was hand-woven by a guild weaver in Varanasi is not the same object as a *Banarasi-style* that was power-loomed in Surat for the export market. The first carries the lineage; the second carries the look. Region tracks the place of making; tradition tracks the lineage being claimed.

In the app, **region** is a freeform field — country last, comma-separated. *Varanasi, Uttar Pradesh, India.* *Kanchipuram, Tamil Nadu, India.* *Patan, Gujarat, India.* When the AI tags a garment, it reads region off the product copy when explicitly stated ("hand-woven in Aran Islands") and leaves it empty otherwise. We don't guess.

### 3. Loom type — the act of making

Whether a cloth was made on a handloom, a power-loom, or an industrial machine matters because it's the difference between a textile that's a living document of human hours and one that came off a factory floor. Both can be beautiful. They aren't the same.

The distinction also matters legally. GI (Geographical Indication) tags in India — Banarasi, Kanjeevaram, Chanderi, Pochampally, Patola — are tied to handloom origin in their home region. A label that says "GI-tagged Banarasi" is making a specific legal-and-craft claim, not a marketing flourish.

**Loom type** is a four-option field: Handloom, Power-loom, Industrial, Unknown. The AI reads it off product copy when stated; for a mass-market T-shirt it defaults to Industrial; for a saree where the question is meaningful but the photo doesn't tell, it leaves it as Unknown rather than guessing.

### 4. Tradition specifier — the school within the school

Banarasi is the tradition. **Jangla**, **Tanchoi**, **Cutwork**, **Tissue**, **Butidar** are weaving sub-styles *within* it. Each has its own characteristic motif vocabulary, density, and use-case. The specifier is where the textile gets personal-and-political — where the village, clan, or weaving family enters the story.

The same pattern holds across traditions:

- **Tartan** is a tradition; *Black Watch*, *Royal Stewart*, *MacGregor Hunting* are specifiers (each tied to a clan).
- **Kente** is a tradition; *Ashanti* and *Ewe* variants are specifiers (each tied to a kingdom-and-people).
- **Tatreez** is a tradition; *Bethlehem*, *Hebron*, *Ramallah* are specifiers (each tied to a village's motif registry).
- **Huipil** is a tradition; *San Antonio Aguas Calientes*, *Chichicastenango*, *Santiago Atitlán* are specifiers (each tied to a Maya community).

In the app, the **tradition specifier** field only appears *after* you've picked a tradition. The dropdown is populated with the established sub-schools we know about — and it's a freeform input too, because no list is ever complete and weavers know more than we do.

### 5. Story — yours

Who gave it to you. When it was worn. What it cost — in money and in everything else. Why you keep it.

This isn't a textile property. It's the layer that turns a catalogued object into something you'd notice missing. We surface a **story** field only when you've ticked "sentimental" in the **keep reasons** — so the field doesn't shout at you for every garment, just for the ones you want to remember the story of. There's an ⓘ next to the field that says, in effect: *this is for the personal history. Use Notes for care, alterations, storage.*

## The pattern problem

A modern T-shirt with a printed Madhubani-style motif is not a Madhubani saree. The motif is the visual; the tradition is the cultural lineage. Conflating the two is what produces the maddening retail copy you've seen everywhere: *Aztec-print leggings, tribal-pattern jumpsuit, ethnic-look midi*. The motif was lifted. The tradition stayed home.

We keep **pattern** (what you can see on the cloth) and **tradition** (what the garment culturally belongs to) as separate fields. A T-shirt with a printed Madhubani-style motif has pattern=Madhubani and tradition=empty. The motif on the print is real; the lineage isn't being claimed. A hand-stitched Madhubani saree from Bihar has pattern=Madhubani AND tradition=Madhubani. Both fields populated, because both claims are true.

The same separation rescues Kente from being painted onto every "Pan-African" T-shirt, Sashiko from being printed on every "Japanese-inspired" denim jacket, and Shibori from being faked with every chemical resist. The motif is the visual fact. The tradition is the cultural fact. Wardrobe apps that collapse the two are part of the problem.

## What it looks like in the app

When you photograph a saree and tap **Add to wardrobe**:

1. The AI reads the photo and suggests a **type**, **colour**, **pattern**, **weave**, and (when visible) a **tradition**, **region**, and **loom type**. You can accept or edit any of them. If the photo is a retailer product page with text on it, the AI reads the text too — it'll pick up "handwoven in Varanasi" or "100% Mulberry Silk" or "GI-tagged Kanjeevaram" when they're written there.
2. If you tag a tradition, a **tradition specifier** field appears below it with a dropdown of known sub-schools for that tradition.
3. **Region** is freeform — type "Varanasi, Uttar Pradesh, India" or "Patan, Gujarat, India" and the app trusts you.
4. **Loom type** is one of four: Handloom, Power-loom, Industrial, Unknown.
5. If you tick **sentimental** in the keep-reasons chips below, a **story** field appears with an ⓘ explaining what it's for.
6. If we got the tradition wrong, the cultural-info screen for that tradition has a feedback button that opens a pre-filled email straight to us. We'd rather hear about it from you than guess.

We don't pretend we always get it right. AI mis-classifies. Communities know their textiles better than any classifier. The schema is what we can ship; the corrections are what makes it accurate over time.

## Beyond saree

The same multi-axis schema holds for every cultural textile in the app. Hanbok has its dynastic embroidery (Saekdong stripes, Nubi quilting, Bojagi wrapping cloth). Cheongsam carries the Yunjin-vs-Suzhou-vs-Hunan-vs-Cantonese embroidery lineages, each with its home province and its own master-recognised studios. Tatreez has its village-by-village motif registries, painstakingly documented in books that exist precisely because the embroidery was at risk of being erased. Kente has its Ashanti and Ewe strip-weave traditions, each with sacred motifs and royal-vs-everyday colourways. Aran has its clan-knit Irish heritage. Huipil has its Maya community-specific weft-faced banding.

Every cultural textile catalogued in Kroma carries the same five fields: **tradition**, **region**, **loom type**, **specifier**, **story**. The schema isn't saree-specific. It's textile-honest.

## A note on "Sari" vs "Saree"

We catalogue this garment as **Saree**. The older spelling "Sari" is also widely used, especially in older English-language sources, but we use the more contemporary "Saree" spelling consistently across the app, the AI prompts, and these notes. If you imported data from a wardrobe app that used "Sari", Kroma silently migrates it on first launch — a one-time, reversible-via-backup change. Same garment, single canonical name.

## The paisley footnote

The homepage already tells the paisley story — the teardrop motif refined in Mughal-era Kashmiri shawls, given an English name because 19th-century Scottish mills mass-produced cheap copies. The point of telling it isn't to score a "well, actually" against people who say *paisley*. The point is that the names by which we know textile motifs are often artefacts of who mass-produced the copies, not who originated the form. The mass-produced version isn't more legitimate than the source. It's just better-documented in English.

The app catalogues 70+ patterns and textile traditions, each credited to its home region and people. The schema is the start. The cataloguing is what comes after.
