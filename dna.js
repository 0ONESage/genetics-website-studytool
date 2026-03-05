/* ============================================
   DNA Structure & Mutations — Interactive Features
   ============================================ */

window.DNAPage = (function() {
  'use strict';

  const { quiz } = GeneticsApp;

  const COMPLEMENT = { A: 'T', T: 'A', G: 'C', C: 'G' };
  const BASES = ['A', 'T', 'G', 'C'];

  // ==========================================
  // Base Pairing Practice
  // ==========================================
  function initBasePairing() {
    const area = document.getElementById('bpArea');
    if (!area) return;

    let state = {};

    function newSequence() {
      const len = 12 + Math.floor(Math.random() * 5); // 12-16 bases
      const template = [];
      for (let i = 0; i < len; i++) {
        template.push(BASES[Math.floor(Math.random() * 4)]);
      }
      state = {
        template: template,
        answers: new Array(len).fill(''),
        checked: false
      };
      render();
      document.getElementById('bpScore').textContent = '';
    }

    function render() {
      let html = `
        <div class="dna-bp-container">
          <div class="dna-bp-header">
            <span class="dna-bp-strand-label">5' &rarr; 3' (Template strand)</span>
            <span class="dna-bp-strand-label">3' &larr; 5' (Complementary strand)</span>
          </div>
      `;

      state.template.forEach((base, i) => {
        const answer = state.answers[i];
        const correct = COMPLEMENT[base];
        let inputClass = 'dna-bp-input';
        if (state.checked) {
          inputClass += answer.toUpperCase() === correct ? ' correct' : ' incorrect';
        }

        html += `
          <div class="dna-bp-pair">
            <div class="dna-bp-base ${base.toLowerCase()}">${base}</div>
            <div class="dna-bp-bond">${state.checked && answer.toUpperCase() === correct ? '=' : '&ndash;'}</div>
            <input type="text" class="${inputClass}" maxlength="1" data-index="${i}"
              value="${state.checked ? correct : answer}"
              ${state.checked ? 'readonly' : ''}>
          </div>
        `;
      });

      html += `</div>`;

      // Base pairing reference
      html += `
        <div class="dna-bp-ref">
          <span><span class="dna-base adenine">A</span> = <span class="dna-base thymine">T</span></span>
          <span><span class="dna-base guanine">G</span> &equiv; <span class="dna-base cytosine">C</span></span>
        </div>
      `;

      area.innerHTML = html;

      // Input handlers
      if (!state.checked) {
        area.querySelectorAll('.dna-bp-input').forEach(input => {
          input.addEventListener('input', (e) => {
            const idx = parseInt(input.dataset.index);
            const val = e.target.value.toUpperCase();
            if (BASES.includes(val) || val === '') {
              state.answers[idx] = val;
              // Auto-advance to next input
              if (val && idx < state.template.length - 1) {
                const next = area.querySelector(`[data-index="${idx + 1}"]`);
                if (next) next.focus();
              }
            } else {
              e.target.value = state.answers[idx];
            }
          });

          input.addEventListener('keydown', (e) => {
            const idx = parseInt(input.dataset.index);
            if (e.key === 'Backspace' && !input.value && idx > 0) {
              const prev = area.querySelector(`[data-index="${idx - 1}"]`);
              if (prev) prev.focus();
            }
          });
        });

        // Focus first empty input
        const firstEmpty = area.querySelector('.dna-bp-input:not([readonly])');
        if (firstEmpty) setTimeout(() => firstEmpty.focus(), 100);
      }
    }

    function check() {
      if (state.checked) return;
      let correct = 0;
      state.template.forEach((base, i) => {
        if (state.answers[i].toUpperCase() === COMPLEMENT[base]) correct++;
      });
      state.checked = true;
      render();
      document.getElementById('bpScore').textContent = `${correct}/${state.template.length} correct`;
    }

    function showAnswers() {
      state.template.forEach((base, i) => {
        state.answers[i] = COMPLEMENT[base];
      });
      state.checked = true;
      render();
      document.getElementById('bpScore').textContent = 'Answers shown';
    }

    document.getElementById('bpNewBtn').addEventListener('click', newSequence);
    document.getElementById('bpCheckBtn').addEventListener('click', check);
    document.getElementById('bpShowBtn').addEventListener('click', showAnswers);

    newSequence();
  }

  // ==========================================
  // Mutation Identifier Challenge
  // ==========================================
  function initMutationChallenge() {
    const container = document.getElementById('mutationChallenge');
    if (!container) return;

    const challenges = [
      {
        original:  'ATT CAT GAT CCT AAA GGT',
        mutated:   'ATT CAT GGT CCT AAA GGT',
        answer:    'Substitution',
        highlight: [8],
        explanation: 'The A at position 9 was replaced with a G. This is a substitution — one base swapped for another.'
      },
      {
        original:  'ATT CAT GAT CCT AAA GGT',
        mutated:   'ATC ATG ATC CTA AAG GT_',
        answer:    'Deletion',
        highlight: [2],
        explanation: 'The T at position 3 was deleted, causing all subsequent bases to shift left — a frameshift mutation.'
      },
      {
        original:  'ATT CAT GAT CCT AAA GGT',
        mutated:   'ATT CAA TGA TCC TAA AGG T',
        answer:    'Insertion',
        highlight: [5],
        explanation: 'An extra A was inserted after position 5, shifting all bases after it — a frameshift mutation.'
      },
      {
        original:  'ATT CAT GAT CCT AAA GGT',
        mutated:   'ATT TAC GAT CCT AAA GGT',
        answer:    'Inversion',
        highlight: [3,4,5],
        explanation: 'The sequence CAT was reversed to TAC. This is an inversion — a segment is flipped in place.'
      },
      {
        original:  'GAG CTT ACG TTA',
        mutated:   'GTG CTT ACG TTA',
        answer:    'Substitution',
        highlight: [1],
        explanation: 'The A at position 2 was replaced with T. This specific substitution (GAG→GTG) causes sickle cell anemia.'
      },
      {
        original:  'AAA CGG TTT GCA',
        mutated:   'AAA CGG GTT TGC A__',
        answer:    'Insertion',
        highlight: [6],
        explanation: 'An extra G was inserted at position 7, shifting the reading frame for all downstream codons.'
      },
      {
        original:  'TAC GCA TTG AAC',
        mutated:   'TAC GCA TGA AC_',
        answer:    'Deletion',
        highlight: [7],
        explanation: 'The T at position 8 was deleted, causing a frameshift. Note TGA could become a stop codon in mRNA.'
      },
      {
        original:  'ATG CCA GGT TAC',
        mutated:   'ATG CCG GAT TAC',
        answer:    'Inversion',
        highlight: [5,6,7],
        explanation: 'The sequence AGG was reversed to GGA. This is an inversion within the gene.'
      }
    ];

    let current = 0;
    let score = 0;
    const shuffled = shuffle([...challenges]);

    function render() {
      if (current >= shuffled.length) {
        container.innerHTML = `
          <div class="quiz-results" style="padding:var(--space-xl)">
            <div class="quiz-results-score">${Math.round(score / shuffled.length * 100)}%</div>
            <div class="quiz-results-label">${score} out of ${shuffled.length} correct</div>
            <button class="btn btn-primary" id="mutRetry" style="background:var(--color-dna)">Try Again</button>
          </div>`;
        container.querySelector('#mutRetry').addEventListener('click', () => {
          current = 0;
          score = 0;
          render();
        });
        return;
      }

      const ch = shuffled[current];

      container.innerHTML = `
        <div style="margin-bottom:var(--space-lg)">
          <p class="quiz-progress-text">${current + 1} of ${shuffled.length}</p>
          <div class="progress-bar"><div class="progress-bar-fill" style="width:${(current / shuffled.length) * 100}%;background:var(--color-dna)"></div></div>
        </div>
        <div class="dna-seq-compare" style="margin-bottom:var(--space-lg)">
          <div class="dna-seq-row">
            <span class="dna-seq-label">Original:</span>
            <span class="dna-seq">${ch.original}</span>
          </div>
          <div class="dna-seq-row">
            <span class="dna-seq-label">Mutated:</span>
            <span class="dna-seq">${ch.mutated}</span>
          </div>
        </div>
        <p style="font-weight:600;margin-bottom:var(--space-md)">What type of mutation is this?</p>
        <div class="quiz-options">
          ${['Substitution', 'Deletion', 'Insertion', 'Inversion'].map(opt =>
            `<button class="quiz-option" data-opt="${opt}">${opt}</button>`
          ).join('')}
        </div>
        <div id="mutFeedback"></div>
      `;

      container.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', () => {
          const chosen = btn.dataset.opt;
          const isCorrect = chosen === ch.answer;
          if (isCorrect) score++;

          container.querySelectorAll('.quiz-option').forEach(b => {
            b.classList.add('disabled');
            if (b.dataset.opt === ch.answer) b.classList.add('correct');
            if (b.dataset.opt === chosen && !isCorrect) b.classList.add('incorrect');
          });

          document.getElementById('mutFeedback').innerHTML = `
            <div class="quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}" style="margin-top:var(--space-md)">
              ${isCorrect ? 'Correct!' : 'Incorrect. This is a ' + ch.answer + '.'}
              <br><small>${ch.explanation}</small>
            </div>
            <button class="btn btn-primary btn-sm" id="mutNext" style="margin-top:var(--space-md);background:var(--color-dna)">${current < shuffled.length - 1 ? 'Next' : 'See Results'}</button>
          `;

          document.getElementById('mutNext').addEventListener('click', () => {
            current++;
            render();
          });
        });
      });
    }

    render();
  }

  // ==========================================
  // Quiz Questions (from PDF review sections)
  // ==========================================
  const quizQuestions = [
    {
      question: "What did Erwin Chargaff discover about DNA?",
      options: [
        "DNA is a double helix",
        "The amount of adenine equals thymine, and guanine equals cytosine",
        "DNA is located in the nucleus",
        "DNA can be replicated"
      ],
      correct: 1,
      explanation: "Chargaff discovered that A = T and G = C in all DNA, giving hints about base pairing."
    },
    {
      question: "What did Rosalind Franklin contribute to the discovery of DNA structure?",
      options: [
        "She discovered base pairing rules",
        "She built the first DNA model",
        "Her X-ray crystallography showed DNA was likely a helix with phosphates on the outside",
        "She determined the sequence of human DNA"
      ],
      correct: 2,
      explanation: "Franklin's X-ray crystallography images showed that phosphates were on the outside and DNA was probably a helix."
    },
    {
      question: "Watson and Crick are credited with:",
      options: [
        "Discovering DNA exists",
        "Determining the double helix structure of DNA",
        "Inventing X-ray crystallography",
        "Discovering base pairing rules"
      ],
      correct: 1,
      explanation: "Watson and Crick determined the double helix structure of DNA, based on the work of Chargaff, Franklin, Wilkins, and others."
    },
    {
      question: "A nucleotide consists of:",
      options: [
        "Just a nitrogenous base",
        "A sugar and a phosphate group only",
        "A sugar, a phosphate group, and a nitrogenous base",
        "Two complementary bases"
      ],
      correct: 2,
      explanation: "A nucleotide is the building block of DNA: sugar + phosphate group + nitrogenous base."
    },
    {
      question: "Which base pairs with Adenine (A)?",
      options: [
        "Cytosine (C)",
        "Guanine (G)",
        "Thymine (T)",
        "Uracil (U)"
      ],
      correct: 2,
      explanation: "Adenine (A) always pairs with Thymine (T) in DNA."
    },
    {
      question: "Which base pairs with Guanine (G)?",
      options: [
        "Adenine (A)",
        "Thymine (T)",
        "Cytosine (C)",
        "Guanine (G)"
      ],
      correct: 2,
      explanation: "Guanine (G) always pairs with Cytosine (C)."
    },
    {
      question: "The sugar-phosphate backbone of DNA is located:",
      options: [
        "On the inside of the double helix",
        "On the outside of the double helix",
        "Only at the ends of the molecule",
        "In the nucleus membrane"
      ],
      correct: 1,
      explanation: "The sugar-phosphate backbone forms the outside 'rails' of the DNA ladder. The bases are on the inside."
    },
    {
      question: "What is a mutation?",
      options: [
        "Normal DNA replication",
        "A change in the order of base pairs in DNA",
        "The process of meiosis",
        "A type of protein"
      ],
      correct: 1,
      explanation: "A mutation is a change in the order of base pairs in DNA. It can be a single base or entire chromosomes."
    },
    {
      question: "The mutation that causes sickle cell anemia (GAG → GTG) is an example of:",
      options: [
        "Deletion",
        "Insertion",
        "Inversion",
        "Substitution"
      ],
      correct: 3,
      explanation: "One base (A) is substituted for another (T), changing glutamic acid to valine in the hemoglobin protein."
    },
    {
      question: "What kind of mutation is produced if a base is removed from a DNA sequence?",
      options: [
        "An insertion mutation",
        "A frameshift mutation (deletion)",
        "A duplication mutation",
        "A substitution mutation"
      ],
      correct: 1,
      explanation: "Removing a base causes a deletion, which shifts the reading frame — a frameshift mutation."
    },
    {
      question: "What is a frameshift mutation?",
      options: [
        "A substitution of one base for another",
        "A change caused by insertion or deletion that shifts the reading frame of all subsequent codons",
        "A reversal of a DNA segment",
        "A mutation that has no effect"
      ],
      correct: 1,
      explanation: "Insertions or deletions shift the 'reading frame' of triplet codons, changing every amino acid downstream."
    },
    {
      question: "Which type of point mutation is usually LEAST harmful?",
      options: [
        "Deletion",
        "Insertion",
        "Inversion",
        "Frameshift"
      ],
      correct: 2,
      explanation: "Inversions reverse a small segment but don't shift the reading frame. They often affect only one amino acid."
    },
    {
      question: "A mutation that occurs in gametes (sperm or egg) can:",
      options: [
        "Only affect the parent",
        "Be passed on to offspring",
        "Never cause disease",
        "Only occur during childhood"
      ],
      correct: 1,
      explanation: "Mutations in gametes are present in all cells of the offspring and can be passed to the next generation."
    },
    {
      question: "A mutation that occurs after fertilization (somatic mutation) will:",
      options: [
        "Be in all cells of the organism",
        "Be passed to offspring",
        "Only be present in some cells and NOT be passed to offspring",
        "Always cause cancer"
      ],
      correct: 2,
      explanation: "Somatic mutations occur after conception, so they're only in some cells and are not inherited by offspring."
    },
    {
      question: "In chromosomal mutations, translocation means:",
      options: [
        "A section of chromosome is deleted",
        "A section breaks off and attaches to a different chromosome",
        "A section is duplicated",
        "A section is inverted"
      ],
      correct: 1,
      explanation: "Translocation occurs when a piece of one chromosome breaks off and attaches to another chromosome."
    },
    {
      question: "Gene duplication is usually considered:",
      options: [
        "Always lethal",
        "Harmless because no genetic information is lost",
        "A type of frameshift mutation",
        "The same as deletion"
      ],
      correct: 1,
      explanation: "Duplication copies a gene section without losing information. It can be advantageous and drive evolution."
    },
    {
      question: "How many hydrogen bonds hold Adenine and Thymine together?",
      options: [
        "1",
        "2",
        "3",
        "4"
      ],
      correct: 1,
      explanation: "A-T pairs are held by 2 hydrogen bonds. G-C pairs have 3 hydrogen bonds (stronger)."
    },
    {
      question: "A 'silent' mutation is one that:",
      options: [
        "Kills the organism",
        "Codes for the same amino acid despite the base change",
        "Occurs silently during sleep",
        "Cannot be detected by any means"
      ],
      correct: 1,
      explanation: "Silent mutations change a base but still code for the same amino acid due to redundancy in the genetic code."
    },
    {
      question: "A 'nonsense' mutation results in:",
      options: [
        "A different amino acid",
        "The same amino acid",
        "A premature stop codon, truncating the protein",
        "An extra-long protein"
      ],
      correct: 2,
      explanation: "Nonsense mutations create a stop codon, causing the protein to end prematurely."
    },
    {
      question: "If a DNA template strand reads 5'-ATCGGA-3', what is the complementary strand?",
      options: [
        "5'-ATCGGA-3'",
        "3'-TAGCCT-5'",
        "3'-ATCGGA-5'",
        "5'-TAGCCT-3'"
      ],
      correct: 1,
      explanation: "Using base pairing rules: A→T, T→A, C→G, G→C. The complementary strand reads 3'-TAGCCT-5'."
    }
  ];

  // ==========================================
  // Quiz Tab
  // ==========================================
  function initQuizTab() {
    quiz.render('quizContainer', quizQuestions, 'dna');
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
    initBasePairing();
    initMutationChallenge();
    initQuizTab();
  }

  return { init };
})();
