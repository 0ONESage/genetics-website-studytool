/* ============================================
   Review & Quizzes — Flashcards, Quiz, Progress
   ============================================ */

window.ReviewPage = (function() {
  'use strict';

  const { quiz, progress } = GeneticsApp;

  // ==========================================
  // Vocabulary Flashcard Data (from PDFs)
  // ==========================================
  const flashcards = [
    // Punnett Squares & Inheritance
    { term: 'Allele', def: 'Different versions of the same gene (e.g., B for brown hair, b for blond hair).', topic: 'punnett' },
    { term: 'Genotype', def: 'The genetic makeup of an organism — the combination of alleles it carries (e.g., Bb, BB, bb).', topic: 'punnett' },
    { term: 'Phenotype', def: 'The physical expression of genes — what the organism looks like (e.g., brown hair, blue eyes).', topic: 'punnett' },
    { term: 'Homozygous', def: 'Having two of the same allele for a trait (e.g., BB or bb). Also called purebred.', topic: 'punnett' },
    { term: 'Heterozygous', def: 'Having two different alleles for a trait (e.g., Bb). Also called hybrid or carrier (for recessive traits).', topic: 'punnett' },
    { term: 'Dominant', def: 'A trait that masks or hides another trait. Represented by a capital letter (e.g., B). Only one copy needed to show.', topic: 'punnett' },
    { term: 'Recessive', def: 'A trait that is hidden by a dominant trait. Represented by a lowercase letter (e.g., b). Needs two copies to show.', topic: 'punnett' },
    { term: 'Monohybrid Cross', def: 'A cross examining only ONE trait (e.g., Bb x Bb). Uses a 2x2 Punnett square.', topic: 'punnett' },
    { term: 'Dihybrid Cross', def: 'A cross examining TWO traits at once (e.g., BbTt x BbTt). Uses a 4x4 Punnett square.', topic: 'punnett' },
    { term: 'Incomplete Dominance', def: 'Neither allele is fully dominant — heterozygous shows a BLEND (e.g., red + white = pink snapdragons).', topic: 'punnett' },
    { term: 'Codominance', def: 'Both alleles are fully expressed — heterozygous shows BOTH traits (e.g., AB blood type shows both A and B).', topic: 'punnett' },
    { term: 'Multiple Alleles', def: 'More than two allele options exist for a gene in a population (e.g., ABO blood type has I^A, I^B, and i).', topic: 'punnett' },
    { term: 'Polygenic Inheritance', def: 'A trait controlled by many genes (e.g., skin color, height, eye color). Shows a range of phenotypes.', topic: 'punnett' },
    { term: 'X-linked Trait', def: 'A trait whose gene is located on the X chromosome. Males (XY) are more commonly affected because they have only one X.', topic: 'punnett' },
    { term: 'Autosomal', def: 'A gene located on one of the 22 non-sex chromosomes (autosomes). Affects males and females equally.', topic: 'punnett' },
    { term: 'Mendel\'s Law of Segregation', def: 'Each organism has two alleles per trait, and they separate during gamete formation so each gamete gets one.', topic: 'punnett' },
    { term: 'Mendel\'s Law of Dominance', def: 'One trait can mask or hide another — the dominant trait is expressed over the recessive trait.', topic: 'punnett' },
    { term: 'Mendel\'s Law of Independent Assortment', def: 'Genes for different traits are inherited independently of each other (unless on the same chromosome).', topic: 'punnett' },
    { term: 'Carrier', def: 'A person who is heterozygous for a recessive trait — they carry the allele but do not show the phenotype.', topic: 'punnett' },

    // Pedigrees
    { term: 'Pedigree', def: 'A family tree diagram showing the inheritance of a trait across generations. Uses shapes and shading.', topic: 'pedigree' },
    { term: 'Pedigree: Circle', def: 'Represents a female in a pedigree chart.', topic: 'pedigree' },
    { term: 'Pedigree: Square', def: 'Represents a male in a pedigree chart.', topic: 'pedigree' },
    { term: 'Pedigree: Filled Shape', def: 'Represents an affected individual (shows the trait/disorder).', topic: 'pedigree' },
    { term: 'Pedigree: Half-filled Shape', def: 'Represents a carrier — heterozygous, carries the allele but not affected.', topic: 'pedigree' },
    { term: 'Pedigree: Horizontal Line', def: 'Connects two individuals who mate (a mating pair).', topic: 'pedigree' },
    { term: 'Pedigree: Vertical Line', def: 'Connects parents to their offspring.', topic: 'pedigree' },

    // Karyotypes
    { term: 'Karyotype', def: 'A photograph of all chromosomes in a cell, arranged by size and banding pattern. Used to detect abnormalities.', topic: 'karyotype' },
    { term: 'Autosome', def: 'Any chromosome that is NOT a sex chromosome. Humans have 22 pairs of autosomes (44 total).', topic: 'karyotype' },
    { term: 'Sex Chromosome', def: 'The 23rd pair of chromosomes that determines sex: XX = female, XY = male.', topic: 'karyotype' },
    { term: 'Nondisjunction', def: 'Failure of chromosomes to separate properly during meiosis, resulting in cells with too many or too few chromosomes.', topic: 'karyotype' },
    { term: 'Trisomy 21 (Down Syndrome)', def: 'Three copies of chromosome 21 instead of two. Caused by nondisjunction. Karyotype: 47,XX,+21 or 47,XY,+21.', topic: 'karyotype' },
    { term: 'Turner Syndrome (XO)', def: 'A female with only one X chromosome (45,X). Caused by nondisjunction. Features include short stature.', topic: 'karyotype' },
    { term: 'Klinefelter Syndrome (XXY)', def: 'A male with an extra X chromosome (47,XXY). Caused by nondisjunction.', topic: 'karyotype' },

    // DNA & Mutations
    { term: 'DNA', def: 'Deoxyribonucleic acid — a polymer of nucleotides that carries genetic information. Has a double helix structure.', topic: 'dna' },
    { term: 'Nucleotide', def: 'The building block of DNA: a sugar + phosphate group + nitrogenous base.', topic: 'dna' },
    { term: 'Double Helix', def: 'The twisted ladder shape of DNA, with sugar-phosphate backbone on the outside and bases on the inside.', topic: 'dna' },
    { term: 'Chargaff\'s Rules', def: 'A always equals T, and G always equals C in DNA. The ratios differ between species.', topic: 'dna' },
    { term: 'Base Pairing', def: 'Adenine (A) pairs with Thymine (T) via 2 hydrogen bonds. Guanine (G) pairs with Cytosine (C) via 3 hydrogen bonds.', topic: 'dna' },
    { term: 'Mutation', def: 'A change in the order of base pairs in DNA. Can be harmful, neutral, or beneficial.', topic: 'dna' },
    { term: 'Substitution', def: 'A point mutation where one base is swapped for another (e.g., A→G). May be silent, missense, or nonsense.', topic: 'dna' },
    { term: 'Insertion', def: 'A mutation where extra nucleotides are added into the sequence, causing a frameshift.', topic: 'dna' },
    { term: 'Deletion', def: 'A mutation where nucleotides are removed from the sequence, causing a frameshift.', topic: 'dna' },
    { term: 'Frameshift Mutation', def: 'Caused by insertion or deletion — shifts the reading frame of all subsequent codons, changing every amino acid downstream.', topic: 'dna' },
    { term: 'Inversion', def: 'A segment of DNA is reversed in order. Usually not a frameshift.', topic: 'dna' },
    { term: 'Translocation', def: 'A section of one chromosome breaks off and attaches to a different chromosome.', topic: 'dna' },

    // Mitosis & Meiosis
    { term: 'Mitosis', def: 'Cell division producing 2 genetically identical diploid (2n) daughter cells. Used for growth, repair, and asexual reproduction.', topic: 'mitosis' },
    { term: 'Meiosis', def: 'Cell division producing 4 genetically unique haploid (n) daughter cells (gametes). Occurs in ovaries and testes.', topic: 'mitosis' },
    { term: 'Diploid (2n)', def: 'A cell with two complete sets of chromosomes. Human body cells are diploid: 2n = 46.', topic: 'mitosis' },
    { term: 'Haploid (n)', def: 'A cell with one set of chromosomes. Human gametes are haploid: n = 23.', topic: 'mitosis' },
    { term: 'Homologous Chromosomes', def: 'Matching chromosome pairs — one from each parent. Same genes, but may have different alleles.', topic: 'mitosis' },
    { term: 'Sister Chromatids', def: 'Two identical copies of a chromosome joined at the centromere after DNA replication.', topic: 'mitosis' },
    { term: 'Crossing Over', def: 'Exchange of genetic material between homologous chromosomes during Prophase I of meiosis. Increases genetic diversity.', topic: 'mitosis' },
    { term: 'Independent Assortment', def: 'Random orientation of homologous pairs at Metaphase I. Creates 2^23 = 8+ million possible combinations in humans.', topic: 'mitosis' },
    { term: 'Cytokinesis', def: 'Division of the cytoplasm after nuclear division, producing separate daughter cells.', topic: 'mitosis' },
    { term: 'Prophase', def: 'First phase: chromosomes condense, nuclear membrane breaks down, spindle fibers form.', topic: 'mitosis' },
    { term: 'Metaphase', def: 'Chromosomes line up at the middle (metaphase plate). M = Middle.', topic: 'mitosis' },
    { term: 'Anaphase', def: 'Sister chromatids (or homologs in Meiosis I) are pulled apart to opposite poles. A = Apart.', topic: 'mitosis' },
    { term: 'Telophase', def: 'Chromosomes decondense, nuclear membranes re-form. T = Two cells (after cytokinesis).', topic: 'mitosis' },

    // Evolution
    { term: 'Gene Flow', def: 'Movement of alleles between populations due to migration. Makes populations more SIMILAR.', topic: 'evolution' },
    { term: 'Genetic Drift', def: 'Random changes in allele frequency. Biggest effect in small populations. Makes populations more DIFFERENT.', topic: 'evolution' },
    { term: 'Natural Selection', def: 'Alleles best suited to the environment are passed on. Harmful alleles decrease; beneficial alleles increase.', topic: 'evolution' },
    { term: 'Heterozygous Advantage', def: 'When carriers (heterozygotes) have a survival advantage — e.g., sickle cell carriers are protected from malaria.', topic: 'evolution' },
    { term: 'Epigenetics', def: 'Changes in gene expression without changing DNA sequence. Can be caused by diet, stress, pollution. Some changes are heritable.', topic: 'evolution' },
    { term: 'Epigenome', def: 'The set of chemical modifications on DNA/histones that regulate gene expression. Can change rapidly in response to environment.', topic: 'evolution' },

    // Genetic Advances
    { term: 'CRISPR-Cas9', def: 'A gene editing tool that uses guide RNA to direct the Cas9 protein to cut DNA at a specific location, allowing genes to be deleted, replaced, or inserted.', topic: 'advances' },
    { term: 'Recombinant DNA', def: 'DNA made by combining genetic material from two or more different species (e.g., human insulin gene in E. coli).', topic: 'advances' },
    { term: 'Restriction Enzyme', def: 'Molecular scissors that cut DNA at specific recognition sequences. Used to cut out desired genes and open plasmids.', topic: 'advances' },
    { term: 'DNA Ligase', def: 'Molecular glue that binds DNA ends together. Used to paste desired genes into plasmids.', topic: 'advances' },
    { term: 'Plasmid', def: 'Small circular DNA found in bacteria. Used as a vector to carry recombinant DNA into host cells.', topic: 'advances' },
    { term: 'PCR (Polymerase Chain Reaction)', def: 'Technique to make millions of copies of a specific DNA segment. Three steps per cycle: Denature (95C), Anneal (55C), Extend (72C).', topic: 'advances' },
    { term: 'Gel Electrophoresis', def: 'Separates DNA/RNA/proteins by size. Smallest fragments move fastest. Creates a DNA "fingerprint."', topic: 'advances' },
    { term: 'Stem Cell', def: 'An undifferentiated cell that can continuously divide and differentiate into specialized cell types.', topic: 'advances' },
    { term: 'Pluripotent', def: 'Able to become many different cell types. Embryonic stem cells are pluripotent.', topic: 'advances' },
    { term: 'GMO', def: 'Genetically Modified Organism — an organism whose DNA has been altered using genetic engineering (e.g., Golden Rice, Bt crops).', topic: 'advances' }
  ];

  // ==========================================
  // Comprehensive Quiz Questions (from all topics)
  // ==========================================
  const allQuizQuestions = [
    // Punnett / Inheritance
    { question: "What did Gregor Mendel conclude from his pea plant experiments?", options: ["DNA determines physical traits", "Physical traits in pea plants are passed down through generations", "Bacteria carry chromosomes", "Genes are located on chromosomes"], correct: 1, explanation: "Mendel concluded that physical traits are inherited — passed from parents to offspring.", topic: 'punnett' },
    { question: "What is the difference between genotype and phenotype?", options: ["They are the same thing", "Genotype is the physical trait; phenotype is the genetic makeup", "Genotype is the genetic makeup; phenotype is the physical expression", "Genotype only applies to dominant traits"], correct: 2, explanation: "Genotype = allele combination (e.g., Bb). Phenotype = physical appearance (e.g., brown hair).", topic: 'punnett' },
    { question: "In guinea pigs, black (B) hair is dominant to white (b). What are the genotypes of homozygous and heterozygous black guinea pigs?", options: ["BB and BB", "BB and Bb", "Both black", "Black and grey"], correct: 1, explanation: "Homozygous black = BB. Heterozygous black = Bb. Both appear black because B is dominant.", topic: 'punnett' },
    { question: "A purebred red snapdragon is crossed with a purebred white snapdragon. If color shows incomplete dominance, the offspring will be:", options: ["Red", "White", "Pink (blend)", "Red and white spots"], correct: 2, explanation: "Incomplete dominance produces a blend — red + white = pink.", topic: 'punnett' },
    { question: "If the same snapdragon cross showed codominance, the offspring would be:", options: ["Red", "White", "Pink (blend)", "Red and white (both colors shown)"], correct: 3, explanation: "Codominance shows BOTH traits — red and white patches on the same flower.", topic: 'punnett' },

    // Pedigrees
    { question: "In a pedigree, what does a filled-in square represent?", options: ["An unaffected female", "An affected male", "A carrier female", "An unaffected male"], correct: 1, explanation: "Square = male, filled = affected. So a filled square is an affected male.", topic: 'pedigree' },
    { question: "How do you recognize autosomal recessive inheritance in a pedigree?", options: ["Affected individuals in every generation", "Two unaffected parents can have affected children", "Only males are affected", "The trait skips exactly two generations"], correct: 1, explanation: "Autosomal recessive: carriers (unaffected heterozygotes) can have affected children. The trait can skip generations.", topic: 'pedigree' },
    { question: "How do you recognize X-linked recessive inheritance in a pedigree?", options: ["More males affected than females", "Only females are affected", "All children of affected fathers are affected", "The trait appears in every generation equally"], correct: 0, explanation: "X-linked recessive affects more males because they only need one copy of the recessive allele (XY).", topic: 'pedigree' },

    // Karyotypes
    { question: "What is a karyotype?", options: ["A type of mutation", "A photograph of chromosomes arranged by size and banding pattern", "A type of cell division", "A genetic test for allergies"], correct: 1, explanation: "A karyotype is a photograph of all chromosomes arranged by size, used to detect abnormalities.", topic: 'karyotype' },
    { question: "What is nondisjunction?", options: ["Normal chromosome separation", "Failure of chromosomes to separate properly during meiosis", "A type of gene mutation", "Crossing over between chromosomes"], correct: 1, explanation: "Nondisjunction is the failure of chromosomes to separate properly, resulting in too many or too few chromosomes.", topic: 'karyotype' },
    { question: "Down Syndrome is caused by:", options: ["A missing chromosome 21", "Three copies of chromosome 21 (trisomy 21)", "An extra X chromosome", "A deletion on chromosome 21"], correct: 1, explanation: "Down Syndrome = trisomy 21 (three copies of chromosome 21), caused by nondisjunction.", topic: 'karyotype' },

    // DNA & Mutations
    { question: "What did Erwin Chargaff discover?", options: ["DNA is a double helix", "A = T and G = C in all DNA", "DNA is in the nucleus", "DNA can replicate"], correct: 1, explanation: "Chargaff discovered that A = T and G = C, giving hints about base pairing.", topic: 'dna' },
    { question: "What did Rosalind Franklin contribute?", options: ["Base pairing rules", "Built the first DNA model", "X-ray crystallography showed DNA was likely a helix with phosphates outside", "Sequenced human DNA"], correct: 2, explanation: "Franklin's X-ray images showed phosphates on the outside and that DNA was probably a helix.", topic: 'dna' },
    { question: "The sickle cell mutation (GAG to GTG) is an example of:", options: ["Deletion", "Insertion", "Inversion", "Substitution"], correct: 3, explanation: "One base (A) is substituted for another (T), changing glutamic acid to valine.", topic: 'dna' },
    { question: "What is a frameshift mutation?", options: ["A substitution of one base", "An insertion or deletion that shifts the reading frame of all subsequent codons", "A reversal of a DNA segment", "A mutation with no effect"], correct: 1, explanation: "Insertions or deletions shift the reading frame, changing every amino acid downstream.", topic: 'dna' },

    // Mitosis & Meiosis
    { question: "What is the correct order of mitosis phases?", options: ["Metaphase, Anaphase, Prophase, Telophase", "Prophase, Metaphase, Anaphase, Telophase", "Anaphase, Prophase, Telophase, Metaphase", "Telophase, Metaphase, Prophase, Anaphase"], correct: 1, explanation: "PMAT: Prophase, Metaphase, Anaphase, Telophase.", topic: 'mitosis' },
    { question: "What is the difference between chromatin, chromatids, and chromosomes?", options: ["They are all the same thing", "Chromatin is loose DNA, chromosomes are coiled DNA, chromatids are copies of chromosomes", "Chromatids are in the cytoplasm, chromosomes are in the nucleus", "Chromatin is only found in gametes"], correct: 1, explanation: "Chromatin = loose/uncoiled DNA. Chromosomes = coiled, condensed DNA. Sister chromatids = two identical copies joined at the centromere.", topic: 'mitosis' },
    { question: "What is a tetrad?", options: ["Four chromosomes in a row", "A group of four chromatids formed when homologous pairs synapse during Meiosis I", "Four daughter cells after meiosis", "A type of mutation"], correct: 1, explanation: "A tetrad is a group of 4 chromatids formed when two homologous chromosomes (each with 2 sister chromatids) pair up during Prophase I.", topic: 'mitosis' },
    { question: "What are the pros of sexual reproduction?", options: ["Faster and simpler", "Only one parent needed", "Creates genetic variation, inherited diseases less likely to show", "Offspring are identical to parents"], correct: 2, explanation: "Sexual reproduction creates variation in offspring (evolution), and inherited diseases are less likely to show because two copies of genes are needed.", topic: 'mitosis' },
    { question: "What are the pros of asexual reproduction?", options: ["Genetic variation in offspring", "Only one parent needed, faster, less energy", "Offspring are different from parents", "Best in changing environments"], correct: 1, explanation: "Asexual reproduction needs only one parent, is faster, uses less energy, and offspring survive well in stable environments.", topic: 'mitosis' },

    // Evolution
    { question: "What is the difference between gene flow and genetic drift?", options: ["Gene flow makes populations more similar; drift makes them more different", "They are the same thing", "Gene flow is random; drift is based on fitness", "Drift only affects large populations"], correct: 0, explanation: "Gene flow (migration) makes populations more similar. Genetic drift (random chance) makes them more different.", topic: 'evolution' },
    { question: "How is natural selection related to crossing over?", options: ["They are unrelated", "Crossing over provides the variation that natural selection acts upon", "Natural selection causes crossing over", "Crossing over prevents natural selection"], correct: 1, explanation: "Crossing over creates new allele combinations (variation). Natural selection then acts on this variation, favoring beneficial traits.", topic: 'evolution' },
    { question: "What is epigenetics?", options: ["Changes to DNA sequence", "Changes in gene expression WITHOUT changing DNA code", "A type of mutation", "Gene editing technology"], correct: 1, explanation: "Epigenetics = changes in gene expression caused by chemical modifications (like methyl groups) without altering the DNA sequence.", topic: 'evolution' },
    { question: "What three things can cause epigenetic changes?", options: ["Only radiation", "Diet, stress, and pollution/pesticides", "Only inherited mutations", "Only during embryonic development"], correct: 1, explanation: "Epigenetic changes can be caused by diet, stress, pollution, pesticides, and other environmental factors.", topic: 'evolution' },

    // Advances
    { question: "What is recombinant DNA?", options: ["DNA damaged by radiation", "DNA combining genetic material from two or more different species", "Naturally mutated DNA", "DNA found only in viruses"], correct: 1, explanation: "Recombinant DNA is made by mixing DNA from different species.", topic: 'advances' },
    { question: "How is recombinant DNA made?", options: ["By exposing DNA to radiation", "Cut desired gene with restriction enzymes, paste into a plasmid with DNA ligase, insert into bacteria", "By crossing two different species", "By using PCR to copy genes"], correct: 1, explanation: "Cut the gene out, cut a plasmid open, paste the gene in with DNA ligase, put the plasmid into bacteria.", topic: 'advances' },
    { question: "What are some real examples of recombinant DNA?", options: ["Human insulin, golden rice, Bt crops, growth hormone", "Only insulin", "Only in research labs", "Selective breeding of dogs"], correct: 0, explanation: "Real examples include human insulin in E. coli, golden rice (vitamin A), Bt insect-resistant crops, and human growth hormone.", topic: 'advances' },
    { question: "What is gel electrophoresis and which molecules move fastest?", options: ["Separates by color; largest move fastest", "Separates charged molecules by size; smallest move fastest", "Separates by weight; heaviest move fastest", "Combines DNA fragments; none move"], correct: 1, explanation: "Gel electrophoresis separates charged molecules (DNA, RNA, proteins) by size. Smallest fragments move fastest through the gel.", topic: 'advances' },
    { question: "What is PCR and what is it good for?", options: ["Protein Chain Reaction — makes proteins", "Polymerase Chain Reaction — makes many copies of a specific DNA segment", "Plasmid Copying Reaction — copies plasmids", "Primary Cell Replication — grows cells"], correct: 1, explanation: "PCR = Polymerase Chain Reaction. It amplifies (copies) a specific DNA segment millions of times. Used in forensics, diagnosis, and research.", topic: 'advances' },
    { question: "What are stem cells and what are they used for?", options: ["Dead cells used for research only", "Cells that can divide and differentiate into specialized types; used for burns, diabetes, heart disease, blindness", "Cells found only in plants", "Cells that cannot divide"], correct: 1, explanation: "Stem cells can continuously divide and differentiate into specialized cell types. Used to treat burns, diabetes, heart disease, and blindness.", topic: 'advances' }
  ];

  // ==========================================
  // Flashcard System
  // ==========================================
  function initFlashcards() {
    const area = document.getElementById('flashcardArea');
    const filters = document.getElementById('flashcardFilters');
    const countEl = document.getElementById('fcCount');
    const shuffleBtn = document.getElementById('fcShuffle');
    if (!area || !filters) return;

    let currentTopic = 'all';
    let cards = [...flashcards];

    function getFiltered() {
      return currentTopic === 'all' ? cards : cards.filter(c => c.topic === currentTopic);
    }

    function render() {
      const filtered = getFiltered();
      countEl.textContent = `${filtered.length} cards`;

      const topicColors = {
        punnett: '#3b82f6', pedigree: '#8b5cf6', karyotype: '#ec4899',
        dna: '#06b6d4', mitosis: '#6366f1', evolution: '#14b8a6', advances: '#f97316'
      };

      area.innerHTML = filtered.map((c, i) => `
        <div class="rev-flashcard" tabindex="0" data-idx="${i}">
          <div class="rev-flashcard-inner">
            <div class="rev-flashcard-front" style="border-top:3px solid ${topicColors[c.topic] || '#6b7280'}">
              <span class="rev-flashcard-topic" style="color:${topicColors[c.topic]}">${c.topic}</span>
              <strong>${c.term}</strong>
              <span class="rev-flashcard-hint">Click to flip</span>
            </div>
            <div class="rev-flashcard-back" style="border-top:3px solid ${topicColors[c.topic] || '#6b7280'}">
              <span class="rev-flashcard-topic" style="color:${topicColors[c.topic]}">${c.term}</span>
              <p>${c.def}</p>
            </div>
          </div>
        </div>
      `).join('');

      area.querySelectorAll('.rev-flashcard').forEach(card => {
        card.addEventListener('click', () => card.classList.toggle('flipped'));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.classList.toggle('flipped'); }
        });
      });
    }

    // Filter buttons
    filters.querySelectorAll('.rev-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.querySelectorAll('.rev-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTopic = btn.dataset.topic;
        render();
      });
    });

    // Shuffle
    shuffleBtn.addEventListener('click', () => {
      cards = shuffle([...flashcards]);
      render();
    });

    render();
  }

  // ==========================================
  // Comprehensive Quiz
  // ==========================================
  function initQuiz() {
    const container = document.getElementById('quizContainer');
    const filters = document.getElementById('quizFilters');
    if (!container || !filters) return;

    let currentTopic = 'all';

    function getFiltered() {
      return currentTopic === 'all' ? allQuizQuestions : allQuizQuestions.filter(q => q.topic === currentTopic);
    }

    function renderQuiz() {
      const questions = getFiltered();
      if (questions.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:var(--color-text-secondary);padding:var(--space-xl)">No questions available for this topic.</p>';
        return;
      }
      quiz.render('quizContainer', questions, 'review');
    }

    filters.querySelectorAll('.rev-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.querySelectorAll('.rev-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTopic = btn.dataset.topic;
        renderQuiz();
      });
    });

    renderQuiz();
  }

  // ==========================================
  // Progress Dashboard
  // ==========================================
  function initProgress() {
    const topicGrid = document.getElementById('topicProgress');
    const scoreHistory = document.getElementById('scoreHistory');
    const resetBtn = document.getElementById('resetProgress');
    const progressCircle = document.getElementById('progressCircle');
    const overallPct = document.getElementById('overallPct');
    if (!topicGrid) return;

    const topics = [
      { id: 'punnett', name: 'Punnett Squares', color: '#3b82f6', href: 'punnett.html' },
      { id: 'pedigree', name: 'Pedigrees', color: '#8b5cf6', href: 'pedigrees.html' },
      { id: 'karyotype', name: 'Karyotypes', color: '#ec4899', href: 'karyotypes.html' },
      { id: 'dna', name: 'DNA & Mutations', color: '#06b6d4', href: 'dna.html' },
      { id: 'mitosis', name: 'Mitosis/Meiosis', color: '#6366f1', href: 'mitosis.html' },
      { id: 'evolution', name: 'Evolution', color: '#14b8a6', href: 'evolution.html' },
      { id: 'advances', name: 'Advances', color: '#f97316', href: 'advances.html' },
      { id: 'review', name: 'Review', color: '#f87171', href: 'review.html' }
    ];

    function render() {
      // Overall
      const overall = progress.getOverallPercent();
      if (progressCircle) {
        const circumference = 327;
        progressCircle.style.strokeDashoffset = circumference - (circumference * overall / 100);
      }
      if (overallPct) overallPct.textContent = overall + '%';

      // Per topic
      topicGrid.innerHTML = topics.map(t => {
        const pct = progress.getTopicPercent(t.id);
        const sections = progress.getTopicSections(t.id);
        const topicData = progress.get(t.id);

        return `
          <a href="${t.href}" class="rev-topic-card" style="--tc:${t.color}">
            <div class="rev-topic-header">
              <strong>${t.name}</strong>
              <span class="rev-topic-pct" style="color:${t.color}">${pct}%</span>
            </div>
            <div class="progress-bar" style="margin:var(--space-sm) 0">
              <div class="progress-bar-fill" style="width:${pct}%;background:${t.color}"></div>
            </div>
            <div class="rev-topic-sections">
              ${sections.map(s => {
                const done = topicData[s] === true;
                return `<span class="rev-section-tag ${done ? 'done' : ''}">${s}</span>`;
              }).join('')}
            </div>
          </a>
        `;
      }).join('');

      // Score history
      if (scoreHistory) {
        const allTopicIds = topics.map(t => t.id);
        let hasScores = false;
        let html = '';

        allTopicIds.forEach(tid => {
          const scores = progress.getQuizScores(tid);
          if (scores.length > 0) {
            hasScores = true;
            const t = topics.find(x => x.id === tid);
            const recent = scores.slice(-5).reverse();
            html += `
              <div class="rev-score-topic">
                <h4 style="color:${t.color};margin-bottom:var(--space-sm)">${t.name}</h4>
                <div class="rev-score-list">
                  ${recent.map(s => `
                    <div class="rev-score-item">
                      <span class="rev-score-pct" style="color:${s.percent >= 70 ? '#15803d' : '#b91c1c'}">${s.percent}%</span>
                      <span class="rev-score-detail">${s.score}/${s.total} (${s.mode})</span>
                      <span class="rev-score-date">${new Date(s.date).toLocaleDateString()}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          }
        });

        scoreHistory.innerHTML = hasScores ? html : '<p style="text-align:center;color:var(--color-text-secondary);padding:var(--space-lg)">No quiz scores yet. Take some quizzes to see your history!</p>';
      }
    }

    render();
    window.addEventListener('progress-updated', render);

    // Reset
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
          progress.reset();
          render();
        }
      });
    }
  }

  // ==========================================
  // Utility
  // ==========================================
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // ==========================================
  // Initialize
  // ==========================================
  function init() {
    initFlashcards();
    initQuiz();
    initProgress();
  }

  return { init };
})();
