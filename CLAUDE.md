# Genetics Teaching Website — Project Brief

## What We're Building
An interactive, self-contained genetics teaching website for high school / intro college students. The site should function as a **self-study tool, teaching aid, AND assessment tool** — all three. It should be engaging, visually clear, and educationally sound.

## Source Material
All content comes from two guided notes PDFs in this folder:
- `GN_Answer_Genetics_Key_Part_1.pdf` — Mitosis/meiosis, Mendel's laws, Punnett squares, inheritance patterns
- `GN_Answer_Genetics_Key_Part_2.pdf` — Pedigrees, evolution/genetics, DNA structure, mutations, epigenetics, genetic advances (CRISPR, PCR, stem cells)

**Read these PDFs thoroughly before building anything.** They define all vocabulary, concepts, examples, and review questions the site should teach and test.

---

## Topic Priority Order
Build in this order:

1. **Punnett Squares & Inheritance Patterns** ← Start here
2. **Pedigrees**
3. **Karyotypes**
4. **DNA Structure & Mutations**
5. **Mitosis vs Meiosis**
6. **Evolution & Genetics**
7. **Genetic Advances** (CRISPR, PCR, recombinant DNA, stem cells)
8. **Review / Quizzes / Progress Tracker**

---

## Required Interactive Features (by topic)

### Punnett Squares & Inheritance Patterns
- Drag-and-drop or click-to-fill Punnett square builder
- Supports monohybrid and dihybrid crosses
- Instant phenotype/genotype ratio feedback
- Covers all inheritance types: autosomal dominant, autosomal recessive, X-linked dominant, X-linked recessive, codominance, incomplete dominance, multiple alleles (ABO blood type), polygenic, multifactorial
- Inheritance pattern identifier: given a scenario or pedigree snippet, student identifies the pattern

### Pedigrees
- Interactive pedigree chart viewer
- Student can click symbols to assign/reveal genotypes
- Build-a-pedigree tool: drag shapes, connect them, label genotypes
- Pattern identification quiz: given a pedigree, identify inheritance pattern

### Karyotypes
- Drag-and-drop chromosome pairing activity
- Match homologous pairs, identify sex chromosomes
- Identify common chromosomal abnormalities (trisomy 21, Turner, Klinefelter)

### DNA Structure & Mutations
- Base pairing practice (A-T, G-C)
- Mutation type identifier: show a before/after DNA sequence, student identifies deletion / insertion / substitution / inversion / frameshift
- Visual diff highlighting of mutations

### Mitosis vs Meiosis
- Animated or step-through comparison of phases
- Drag-and-drop phase ordering activity
- Key differences quiz

### Review / Assessment
- Flashcard decks for vocabulary (all terms from the PDFs)
- Quiz bank drawn from review questions in the PDFs
- Progress tracker (localStorage) — shows which topics are completed/mastered

---

## Design Guidelines
- **Clean, modern, approachable** — not childish, not dry. Think Khan Academy meets a well-designed textbook.
- Color-code by topic section for easy navigation
- Mobile-friendly (students use phones)
- No external dependencies that require a server — this should run as a **static site** (plain HTML/CSS/JS, or React compiled to static)
- Dark mode optional but not required

## Architecture Recommendation
Use a **multi-page static site** or a **single-page app with tab/section navigation**. Suggested structure:

```
/index.html          ← Landing page / topic menu
/punnett.html        ← Punnett square builder
/pedigrees.html      ← Pedigree tools
/karyotypes.html     ← Karyotype activity
/dna.html            ← DNA & mutations
/mitosis.html        ← Mitosis vs meiosis
/evolution.html      ← Evolution & genetics
/advances.html       ← Genetic advances
/review.html         ← Flashcards, quizzes, progress
/styles.css          ← Shared styles
/utils.js            ← Shared logic
```

Or consolidate into fewer files if that's cleaner — use your judgment.

---

## Key Concepts to Cover (from source material)

### Inheritance Patterns
- Autosomal dominant (Huntington's, achondroplasia)
- Autosomal recessive (cystic fibrosis, PKU, albinism, sickle cell)
- X-linked recessive (hemophilia, color blindness, Duchenne MD)
- X-linked dominant (hypophosphatemia)
- Codominance (ABO blood type, sickle cell trait)
- Incomplete dominance (snapdragon color)
- Multiple alleles (ABO: I^A, I^B, i)
- Polygenic (skin color, height)
- Multifactorial (diabetes, heart disease)

### Pedigree Symbols
- Circle = female, Square = male
- Filled = affected, Half-filled = carrier
- Horizontal line = mating, Vertical line = offspring
- Roman numerals = generations, Arabic = individuals

### DNA Scientists
- Watson & Crick (double helix model)
- Rosalind Franklin (X-ray crystallography)
- Chargaff (base pairing rules)

### Mutation Types
- Base/point mutations: substitution, insertion, deletion
- Gene mutations: frameshift (insertion/deletion shifts reading frame)
- Chromosomal mutations: inversion, translocation, duplication, deletion

### Genetic Advances
- CRISPR-Cas9: gene editing
- Recombinant DNA / GMOs
- PCR (Polymerase Chain Reaction): amplify DNA
- Stem cells: pluripotent, embryonic vs adult

---

## Review Questions to Include
Pull all review questions directly from the PDFs and build them into the quiz bank. Do not make up questions — use the source material.

---

## How to Resume Work
If continuing from a previous session, check git history or read existing source files to understand current state before adding new features. Always preserve working functionality when adding new sections.
