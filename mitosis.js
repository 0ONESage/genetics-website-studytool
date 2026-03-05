/* ============================================
   Mitosis vs Meiosis — Interactive Features
   ============================================ */

window.MitosisPage = (function() {
  'use strict';

  const { quiz } = GeneticsApp;

  // ==========================================
  // Phase Data
  // ==========================================
  const PHASES = {
    mitosis: {
      label: 'Mitosis',
      color: '#6366f1',
      phases: [
        { id: 'pro', name: 'Prophase', desc: 'Chromosomes condense, nuclear membrane breaks down, spindle fibers form.' },
        { id: 'meta', name: 'Metaphase', desc: 'Chromosomes line up single-file at the middle (metaphase plate). Spindle fibers attach to centromeres.' },
        { id: 'ana', name: 'Anaphase', desc: 'Sister chromatids are pulled apart to opposite poles of the cell.' },
        { id: 'telo', name: 'Telophase & Cytokinesis', desc: 'Chromosomes decondense, nuclear membranes re-form, cytoplasm divides. Result: 2 identical diploid cells.' }
      ]
    },
    meiosis1: {
      label: 'Meiosis I',
      color: '#8b5cf6',
      phases: [
        { id: 'pro1', name: 'Prophase I', desc: 'Chromosomes condense. Crossing over occurs between homologous chromosomes. Nuclear membrane breaks down.' },
        { id: 'meta1', name: 'Metaphase I', desc: 'Homologous pairs (tetrads) line up at the middle. Independent assortment occurs.' },
        { id: 'ana1', name: 'Anaphase I', desc: 'Homologous chromosomes are pulled apart (NOT sister chromatids). One from each pair goes to each pole.' },
        { id: 'telo1', name: 'Telophase I & Cytokinesis', desc: 'Two haploid cells form. Each chromosome still has two sister chromatids.' }
      ]
    },
    meiosis2: {
      label: 'Meiosis II',
      color: '#a78bfa',
      phases: [
        { id: 'pro2', name: 'Prophase II', desc: 'Chromosomes condense again. New spindle fibers form. No crossing over.' },
        { id: 'meta2', name: 'Metaphase II', desc: 'Chromosomes line up single-file at the middle (like mitosis).' },
        { id: 'ana2', name: 'Anaphase II', desc: 'Sister chromatids are pulled apart to opposite poles.' },
        { id: 'telo2', name: 'Telophase II & Cytokinesis', desc: 'Nuclear membranes re-form. Cytoplasm divides. Result: 4 unique haploid cells.' }
      ]
    }
  };

  // ==========================================
  // Phase Ordering Activity
  // ==========================================
  function initPhaseOrdering() {
    const area = document.getElementById('phasesArea');
    const modeSelect = document.getElementById('phasesModeSelect');
    if (!area || !modeSelect) return;

    let currentMode = 'mitosis';
    let state = {};

    function newChallenge() {
      const data = PHASES[currentMode];
      const shuffled = shuffle([...data.phases]);
      state = {
        correct: data.phases.map(p => p.id),
        current: shuffled,
        submitted: false,
        selectedIdx: null
      };
      render();
    }

    function render() {
      const data = PHASES[currentMode];

      let html = `
        <div class="mitosis-ordering">
          <p style="font-weight:600;margin-bottom:var(--space-sm);color:${data.color}">
            Put the phases of ${data.label} in the correct order:
          </p>
          <p style="font-size:0.8125rem;color:var(--color-text-secondary);margin-bottom:var(--space-md)">
            Click two phases to swap them, or drag and drop to reorder.
          </p>
          <div class="mitosis-ordering-list" id="orderingList">
      `;

      state.current.forEach((phase, i) => {
        let cls = 'mitosis-ordering-item';
        if (state.submitted) {
          cls += state.current[i].id === state.correct[i] ? ' correct' : ' incorrect';
        }
        if (state.selectedIdx === i) {
          cls += ' selected';
        }
        html += `
          <div class="${cls}" data-index="${i}" draggable="true">
            <span class="mitosis-ordering-num">${i + 1}</span>
            <div class="mitosis-ordering-content">
              <strong>${phase.name}</strong>
              ${state.submitted ? `<p style="font-size:0.8125rem;margin-top:4px;opacity:0.8">${phase.desc}</p>` : ''}
            </div>
            <span class="mitosis-ordering-handle">&#x2195;</span>
          </div>
        `;
      });

      html += `</div>`;

      if (state.submitted) {
        const allCorrect = state.current.every((p, i) => p.id === state.correct[i]);
        html += `
          <div class="quiz-feedback ${allCorrect ? 'correct' : 'incorrect'}" style="margin-top:var(--space-md)">
            ${allCorrect
              ? 'Perfect! All phases are in the correct order.'
              : 'Not quite. The correct order is shown by the green/red indicators. Review and try again!'}
          </div>
        `;
      }

      html += `
        <div style="display:flex;gap:var(--space-sm);margin-top:var(--space-md);flex-wrap:wrap">
          ${!state.submitted ? `<button class="btn btn-primary btn-sm" id="checkOrder" style="background:${data.color}">Check Order</button>` : ''}
          <button class="btn btn-secondary btn-sm" id="resetOrder">${state.submitted ? 'Try Again' : 'Shuffle'}</button>
        </div>
      `;

      area.innerHTML = html;

      // Event listeners
      if (!state.submitted) {
        area.querySelectorAll('.mitosis-ordering-item').forEach(item => {
          // Click to swap
          item.addEventListener('click', () => {
            const idx = parseInt(item.dataset.index);
            if (state.selectedIdx === null) {
              state.selectedIdx = idx;
              render();
            } else if (state.selectedIdx === idx) {
              state.selectedIdx = null;
              render();
            } else {
              // Swap
              const temp = state.current[state.selectedIdx];
              state.current[state.selectedIdx] = state.current[idx];
              state.current[idx] = temp;
              state.selectedIdx = null;
              render();
            }
          });

          // Drag and drop
          item.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', item.dataset.index);
            item.classList.add('dragging');
          });
          item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
          });
          item.addEventListener('dragover', (e) => {
            e.preventDefault();
            item.classList.add('drag-over');
          });
          item.addEventListener('dragleave', () => {
            item.classList.remove('drag-over');
          });
          item.addEventListener('drop', (e) => {
            e.preventDefault();
            item.classList.remove('drag-over');
            const fromIdx = parseInt(e.dataTransfer.getData('text/plain'));
            const toIdx = parseInt(item.dataset.index);
            if (fromIdx !== toIdx) {
              const temp = state.current[fromIdx];
              state.current[fromIdx] = state.current[toIdx];
              state.current[toIdx] = temp;
              state.selectedIdx = null;
              render();
            }
          });
        });

        const checkBtn = area.querySelector('#checkOrder');
        if (checkBtn) {
          checkBtn.addEventListener('click', () => {
            state.submitted = true;
            render();
          });
        }
      }

      const resetBtn = area.querySelector('#resetOrder');
      if (resetBtn) {
        resetBtn.addEventListener('click', newChallenge);
      }
    }

    // Mode switching
    modeSelect.querySelectorAll('.mitosis-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modeSelect.querySelectorAll('.mitosis-mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMode = btn.dataset.mode;
        newChallenge();
      });
    });

    newChallenge();
  }

  // ==========================================
  // Phase Flashcards
  // ==========================================
  function initFlashcards() {
    const container = document.getElementById('phaseFlashcards');
    if (!container) return;

    const allPhases = [
      ...PHASES.mitosis.phases.map(p => ({ ...p, group: 'Mitosis', color: '#6366f1' })),
      ...PHASES.meiosis1.phases.map(p => ({ ...p, group: 'Meiosis I', color: '#8b5cf6' })),
      ...PHASES.meiosis2.phases.map(p => ({ ...p, group: 'Meiosis II', color: '#a78bfa' }))
    ];

    container.innerHTML = allPhases.map(p => `
      <div class="mitosis-flashcard" tabindex="0">
        <div class="mitosis-flashcard-inner">
          <div class="mitosis-flashcard-front" style="border-top: 3px solid ${p.color}">
            <span class="mitosis-flashcard-group" style="color:${p.color}">${p.group}</span>
            <strong>${p.name}</strong>
            <span style="font-size:0.75rem;color:var(--color-text-secondary);margin-top:var(--space-xs)">Click to flip</span>
          </div>
          <div class="mitosis-flashcard-back" style="border-top: 3px solid ${p.color}">
            <span class="mitosis-flashcard-group" style="color:${p.color}">${p.group}</span>
            <p>${p.desc}</p>
          </div>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.mitosis-flashcard').forEach(card => {
      card.addEventListener('click', () => card.classList.toggle('flipped'));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.classList.toggle('flipped');
        }
      });
    });
  }

  // ==========================================
  // Differences Quiz (Mitosis / Meiosis / Both)
  // ==========================================
  function initDiffQuiz() {
    const container = document.getElementById('diffQuiz');
    if (!container) return;

    const statements = [
      { text: 'Produces genetically identical cells', answer: 'Mitosis' },
      { text: 'Involves crossing over', answer: 'Meiosis' },
      { text: 'Includes prophase, metaphase, anaphase, and telophase', answer: 'Both' },
      { text: 'Produces haploid cells', answer: 'Meiosis' },
      { text: 'Results in 4 daughter cells', answer: 'Meiosis' },
      { text: 'Results in 2 daughter cells', answer: 'Mitosis' },
      { text: 'Occurs in somatic (body) cells', answer: 'Mitosis' },
      { text: 'Used to make gametes (sperm and eggs)', answer: 'Meiosis' },
      { text: 'Involves DNA replication before division', answer: 'Both' },
      { text: 'Homologous chromosomes pair up in tetrads', answer: 'Meiosis' },
      { text: 'Sister chromatids are separated', answer: 'Both' },
      { text: 'Independent assortment occurs', answer: 'Meiosis' },
      { text: 'Daughter cells are diploid (2n)', answer: 'Mitosis' },
      { text: 'Has two rounds of division', answer: 'Meiosis' },
      { text: 'Used for growth and repair', answer: 'Mitosis' },
      { text: 'Increases genetic variation', answer: 'Meiosis' }
    ];

    let shuffled = shuffle([...statements]);
    let current = 0;
    let score = 0;

    function render() {
      if (current >= shuffled.length) {
        const pct = Math.round(score / shuffled.length * 100);
        container.innerHTML = `
          <div class="quiz-results" style="padding:var(--space-xl)">
            <div class="quiz-results-score">${pct}%</div>
            <div class="quiz-results-label">${score} out of ${shuffled.length} correct</div>
            <button class="btn btn-primary btn-sm" id="diffRetry" style="background:var(--color-mitosis)">Try Again</button>
          </div>`;
        container.querySelector('#diffRetry').addEventListener('click', () => {
          shuffled = shuffle([...statements]);
          current = 0;
          score = 0;
          render();
        });
        return;
      }

      const s = shuffled[current];
      container.innerHTML = `
        <div style="margin-bottom:var(--space-lg)">
          <p class="quiz-progress-text">${current + 1} of ${shuffled.length}</p>
          <div class="progress-bar"><div class="progress-bar-fill" style="width:${(current / shuffled.length) * 100}%;background:var(--color-mitosis)"></div></div>
        </div>
        <p class="quiz-question-text" style="margin-bottom:var(--space-lg)">&ldquo;${s.text}&rdquo;</p>
        <div class="mitosis-diff-options">
          ${['Mitosis', 'Meiosis', 'Both'].map(opt => `
            <button class="btn mitosis-diff-btn" data-opt="${opt}" style="flex:1;min-width:100px">${opt}</button>
          `).join('')}
        </div>
        <div id="diffFeedback"></div>
      `;

      container.querySelectorAll('.mitosis-diff-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const chosen = btn.dataset.opt;
          const correct = chosen === s.answer;
          if (correct) score++;

          container.querySelectorAll('.mitosis-diff-btn').forEach(b => {
            b.disabled = true;
            if (b.dataset.opt === s.answer) b.classList.add('correct');
            if (b.dataset.opt === chosen && !correct) b.classList.add('incorrect');
          });

          document.getElementById('diffFeedback').innerHTML = `
            <div class="quiz-feedback ${correct ? 'correct' : 'incorrect'}" style="margin-top:var(--space-md)">
              ${correct ? 'Correct!' : 'Incorrect. The answer is <strong>' + s.answer + '</strong>.'}
            </div>
            <button class="btn btn-primary btn-sm" id="diffNext" style="margin-top:var(--space-md);background:var(--color-mitosis)">
              ${current < shuffled.length - 1 ? 'Next' : 'See Results'}
            </button>
          `;

          document.getElementById('diffNext').addEventListener('click', () => {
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
      question: "How many daughter cells does mitosis produce?",
      options: ["1", "2", "3", "4"],
      correct: 1,
      explanation: "Mitosis produces 2 genetically identical daughter cells."
    },
    {
      question: "How many daughter cells does meiosis produce?",
      options: ["1", "2", "3", "4"],
      correct: 3,
      explanation: "Meiosis produces 4 genetically unique haploid daughter cells."
    },
    {
      question: "What is the chromosome number of daughter cells after mitosis?",
      options: ["Haploid (n)", "Diploid (2n)", "Triploid (3n)", "Tetraploid (4n)"],
      correct: 1,
      explanation: "Mitosis produces diploid (2n) cells with the same chromosome number as the parent."
    },
    {
      question: "What is the chromosome number of daughter cells after meiosis?",
      options: ["Haploid (n)", "Diploid (2n)", "Triploid (3n)", "Tetraploid (4n)"],
      correct: 0,
      explanation: "Meiosis reduces the chromosome number by half, producing haploid (n) cells."
    },
    {
      question: "What is the purpose of mitosis?",
      options: [
        "To produce gametes",
        "Growth, repair, and asexual reproduction",
        "To create genetic variation",
        "To reduce chromosome number"
      ],
      correct: 1,
      explanation: "Mitosis is used for growth, tissue repair, and asexual reproduction."
    },
    {
      question: "What is the purpose of meiosis?",
      options: [
        "Growth and repair",
        "To replace dead cells",
        "To produce gametes (sex cells)",
        "To make identical copies"
      ],
      correct: 2,
      explanation: "Meiosis produces gametes (sperm and eggs) for sexual reproduction."
    },
    {
      question: "During which phase do chromosomes line up at the middle of the cell?",
      options: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
      correct: 1,
      explanation: "During metaphase, chromosomes line up at the metaphase plate (middle of the cell). M = Middle."
    },
    {
      question: "During which phase are sister chromatids pulled apart?",
      options: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
      correct: 2,
      explanation: "During anaphase, sister chromatids are pulled apart to opposite poles. A = Apart/Away."
    },
    {
      question: "Crossing over occurs during which phase?",
      options: ["Prophase I of meiosis", "Metaphase I of meiosis", "Prophase of mitosis", "Anaphase I of meiosis"],
      correct: 0,
      explanation: "Crossing over occurs during Prophase I of meiosis, when homologous chromosomes exchange DNA segments."
    },
    {
      question: "What is crossing over?",
      options: [
        "Chromosomes moving to opposite poles",
        "Exchange of genetic material between homologous chromosomes",
        "Chromosomes lining up at the middle",
        "The splitting of the cytoplasm"
      ],
      correct: 1,
      explanation: "Crossing over is the exchange of DNA segments between homologous chromosomes during Prophase I."
    },
    {
      question: "Independent assortment occurs during:",
      options: ["Prophase I", "Metaphase I", "Anaphase II", "Telophase II"],
      correct: 1,
      explanation: "Independent assortment occurs during Metaphase I when homologous pairs orient randomly at the metaphase plate."
    },
    {
      question: "Which type of cell division produces genetically identical cells?",
      options: ["Meiosis only", "Mitosis only", "Both mitosis and meiosis", "Neither"],
      correct: 1,
      explanation: "Mitosis produces genetically identical daughter cells (clones). Meiosis produces genetically unique cells."
    },
    {
      question: "Where does meiosis occur in humans?",
      options: [
        "In all body cells",
        "Only in the brain",
        "In the ovaries and testes",
        "In the bone marrow"
      ],
      correct: 2,
      explanation: "Meiosis occurs in the reproductive organs — ovaries (females) and testes (males)."
    },
    {
      question: "What is a diploid cell?",
      options: [
        "A cell with one set of chromosomes",
        "A cell with two complete sets of chromosomes",
        "A cell that is dividing",
        "A cell with no nucleus"
      ],
      correct: 1,
      explanation: "A diploid (2n) cell has two complete sets of chromosomes. In humans, 2n = 46."
    },
    {
      question: "What is a haploid cell?",
      options: [
        "A cell with two complete sets of chromosomes",
        "A cell with one set of chromosomes",
        "A cell that cannot divide",
        "A cell with extra chromosomes"
      ],
      correct: 1,
      explanation: "A haploid (n) cell has one set of chromosomes. In humans, n = 23."
    },
    {
      question: "How many divisions occur in meiosis?",
      options: ["1", "2", "3", "4"],
      correct: 1,
      explanation: "Meiosis involves 2 divisions: Meiosis I (separates homologs) and Meiosis II (separates sister chromatids)."
    },
    {
      question: "What are homologous chromosomes?",
      options: [
        "Identical copies of a chromosome",
        "Chromosomes from the same parent",
        "Matching pairs of chromosomes, one from each parent",
        "Chromosomes that have mutated"
      ],
      correct: 2,
      explanation: "Homologous chromosomes are matching pairs — one inherited from each parent. They carry the same genes but may have different alleles."
    },
    {
      question: "What is separated during Anaphase I of meiosis?",
      options: [
        "Sister chromatids",
        "Homologous chromosomes",
        "Individual bases",
        "The cell membrane"
      ],
      correct: 1,
      explanation: "During Anaphase I, homologous chromosomes are pulled apart. Sister chromatids stay together until Anaphase II."
    },
    {
      question: "What is separated during Anaphase II of meiosis?",
      options: [
        "Homologous chromosomes",
        "The nuclear membrane",
        "Sister chromatids",
        "DNA strands"
      ],
      correct: 2,
      explanation: "During Anaphase II, sister chromatids are pulled apart (similar to anaphase of mitosis)."
    },
    {
      question: "Cytokinesis is:",
      options: [
        "The division of the nucleus",
        "The division of the cytoplasm to form separate cells",
        "The condensation of chromosomes",
        "The replication of DNA"
      ],
      correct: 1,
      explanation: "Cytokinesis is the division of the cytoplasm, producing two separate daughter cells."
    },
    {
      question: "Which of these is NOT a source of genetic variation in meiosis?",
      options: [
        "Crossing over",
        "Independent assortment",
        "Random fertilization",
        "Cytokinesis"
      ],
      correct: 3,
      explanation: "Cytokinesis is just the splitting of cytoplasm. Crossing over, independent assortment, and random fertilization all create genetic variation."
    },
    {
      question: "Sister chromatids are:",
      options: [
        "Different chromosomes that look similar",
        "Two identical copies of a chromosome joined at the centromere",
        "Chromosomes from different parents",
        "Chromosomes that have undergone crossing over"
      ],
      correct: 1,
      explanation: "Sister chromatids are two identical copies of one chromosome, joined at the centromere after DNA replication."
    },
    {
      question: "The correct order of mitosis phases is:",
      options: [
        "Metaphase, Anaphase, Prophase, Telophase",
        "Prophase, Metaphase, Anaphase, Telophase",
        "Anaphase, Prophase, Telophase, Metaphase",
        "Telophase, Metaphase, Prophase, Anaphase"
      ],
      correct: 1,
      explanation: "The correct order is PMAT: Prophase, Metaphase, Anaphase, Telophase."
    },
    {
      question: "During Metaphase I, what lines up at the center of the cell?",
      options: [
        "Individual chromosomes in single file",
        "Homologous pairs (tetrads)",
        "Only the sex chromosomes",
        "Sister chromatids after separation"
      ],
      correct: 1,
      explanation: "During Metaphase I, homologous pairs (tetrads of 4 chromatids) line up at the center. In regular metaphase (mitosis), individual chromosomes line up."
    },
    {
      question: "A human somatic cell has 46 chromosomes. After meiosis, each gamete has:",
      options: ["46 chromosomes", "23 chromosomes", "92 chromosomes", "12 chromosomes"],
      correct: 1,
      explanation: "Meiosis halves the chromosome number. Human gametes have 23 chromosomes (haploid)."
    }
  ];

  // ==========================================
  // Quiz Tab
  // ==========================================
  function initQuizTab() {
    quiz.render('quizContainer', quizQuestions, 'mitosis');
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
    initPhaseOrdering();
    initFlashcards();
    initDiffQuiz();
    initQuizTab();
  }

  return { init };
})();
