/* ============================================
   Genetic Advances — Interactive Features
   ============================================ */

window.AdvancesPage = (function() {
  'use strict';

  const { quiz } = GeneticsApp;

  // ==========================================
  // CRISPR Step Ordering Challenge
  // ==========================================
  function initCrisprChallenge() {
    const container = document.getElementById('crisprChallenge');
    if (!container) return;

    const correctSteps = [
      { id: 'guide', name: 'Design a guide RNA that matches the target DNA sequence' },
      { id: 'find', name: 'Guide RNA leads Cas9 protein to scan DNA and find the matching sequence' },
      { id: 'cut', name: 'Cas9 makes a precise double-stranded cut at the target location' },
      { id: 'repair', name: 'Cell repairs the break — gene can be deleted, replaced, or a new gene inserted' }
    ];

    let state = { current: shuffle([...correctSteps]), submitted: false, selectedIdx: null };

    function render() {
      let html = `
        <div class="mitosis-ordering">
          <p style="font-weight:600;margin-bottom:var(--space-md);color:#f97316">
            Put the CRISPR-Cas9 steps in the correct order:
          </p>
          <div class="mitosis-ordering-list">
      `;

      state.current.forEach((step, i) => {
        let cls = 'mitosis-ordering-item';
        if (state.submitted) {
          cls += state.current[i].id === correctSteps[i].id ? ' correct' : ' incorrect';
        }
        if (state.selectedIdx === i) cls += ' selected';

        html += `
          <div class="${cls}" data-index="${i}" draggable="true">
            <span class="mitosis-ordering-num">${i + 1}</span>
            <div class="mitosis-ordering-content"><strong>${step.name}</strong></div>
            <span class="mitosis-ordering-handle">&#x2195;</span>
          </div>
        `;
      });

      html += `</div>`;

      if (state.submitted) {
        const allCorrect = state.current.every((s, i) => s.id === correctSteps[i].id);
        html += `
          <div class="quiz-feedback ${allCorrect ? 'correct' : 'incorrect'}" style="margin-top:var(--space-md)">
            ${allCorrect ? 'Perfect! You know the CRISPR process.' : 'Not quite. Review the correct order above (green = correct position, red = wrong position).'}
          </div>
        `;
      }

      html += `
        <div style="display:flex;gap:var(--space-sm);margin-top:var(--space-md)">
          ${!state.submitted ? `<button class="btn btn-primary btn-sm" id="crisprCheck" style="background:#f97316">Check Order</button>` : ''}
          <button class="btn btn-secondary btn-sm" id="crisprReset">${state.submitted ? 'Try Again' : 'Shuffle'}</button>
        </div>
      `;

      container.innerHTML = html;

      if (!state.submitted) {
        container.querySelectorAll('.mitosis-ordering-item').forEach(item => {
          item.addEventListener('click', () => {
            const idx = parseInt(item.dataset.index);
            if (state.selectedIdx === null) {
              state.selectedIdx = idx;
              render();
            } else if (state.selectedIdx === idx) {
              state.selectedIdx = null;
              render();
            } else {
              const temp = state.current[state.selectedIdx];
              state.current[state.selectedIdx] = state.current[idx];
              state.current[idx] = temp;
              state.selectedIdx = null;
              render();
            }
          });

          item.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', item.dataset.index);
          });
          item.addEventListener('dragover', (e) => {
            e.preventDefault();
            item.classList.add('drag-over');
          });
          item.addEventListener('dragleave', () => item.classList.remove('drag-over'));
          item.addEventListener('drop', (e) => {
            e.preventDefault();
            item.classList.remove('drag-over');
            const from = parseInt(e.dataTransfer.getData('text/plain'));
            const to = parseInt(item.dataset.index);
            if (from !== to) {
              const temp = state.current[from];
              state.current[from] = state.current[to];
              state.current[to] = temp;
              state.selectedIdx = null;
              render();
            }
          });
        });

        const checkBtn = container.querySelector('#crisprCheck');
        if (checkBtn) checkBtn.addEventListener('click', () => { state.submitted = true; render(); });
      }

      const resetBtn = container.querySelector('#crisprReset');
      if (resetBtn) resetBtn.addEventListener('click', () => {
        state = { current: shuffle([...correctSteps]), submitted: false, selectedIdx: null };
        render();
      });
    }

    render();
  }

  // ==========================================
  // PCR Cycle Simulator
  // ==========================================
  function initPcrSimulator() {
    const container = document.getElementById('pcrSimulator');
    if (!container) return;

    let cycle = 0;
    let step = 0; // 0=ready, 1=denature, 2=anneal, 3=extend
    const maxCycles = 10;

    const stepInfo = [
      { name: 'Ready', temp: '25', color: '#6b7280', desc: 'Double-stranded DNA is ready. Click "Next Step" to begin.' },
      { name: 'Denature', temp: '95', color: '#ef4444', desc: 'DNA is heated to 95\u00B0C. The two strands separate as hydrogen bonds break.' },
      { name: 'Anneal', temp: '55', color: '#3b82f6', desc: 'Cooled to 55\u00B0C. Short primers bind to the beginning of target sequences on each strand.' },
      { name: 'Extend', temp: '72', color: '#22c55e', desc: 'Heated to 72\u00B0C. Taq polymerase builds new complementary strands. DNA is doubled!' }
    ];

    function getCopies() {
      return Math.pow(2, cycle);
    }

    function render() {
      const info = stepInfo[step];
      const copies = getCopies();
      const displayCopies = step === 3 ? copies : (cycle > 0 ? Math.pow(2, cycle - (step === 0 ? 0 : 1)) : 1);
      const actualCopies = step === 3 || step === 0 ? copies : Math.pow(2, Math.max(0, cycle - 1));

      // DNA visual — show some strands
      const strandCount = Math.min(copies, 16);
      let strandsHtml = '';
      for (let i = 0; i < strandCount; i++) {
        let cls = 'adv-pcr-strand';
        if (step === 1) cls += ' separated';
        if (step === 2) cls += ' primed';
        if (step === 3) cls += ' extended';
        strandsHtml += `<div class="${cls}"><span class="adv-pcr-s1"></span><span class="adv-pcr-s2"></span></div>`;
      }
      if (copies > 16) {
        strandsHtml += `<div class="adv-pcr-more">+${copies - 16} more...</div>`;
      }

      container.innerHTML = `
        <div class="adv-pcr-sim">
          <div class="adv-pcr-status">
            <div class="adv-pcr-thermo" style="--temp-color:${info.color}">
              <div class="adv-pcr-temp">${info.temp}&deg;C</div>
              <div class="adv-pcr-step-name">${info.name}</div>
            </div>
            <div class="adv-pcr-info">
              <div class="adv-pcr-cycle-label">Cycle ${cycle} of ${maxCycles}</div>
              <div class="adv-pcr-copies">${copies.toLocaleString()} ${copies === 1 ? 'copy' : 'copies'}</div>
              <p class="adv-pcr-desc">${info.desc}</p>
            </div>
          </div>

          <div class="adv-pcr-strands-area">
            ${strandsHtml}
          </div>

          <div class="progress-bar" style="margin:var(--space-md) 0">
            <div class="progress-bar-fill" style="width:${(cycle / maxCycles) * 100}%;background:#f97316"></div>
          </div>

          <div style="display:flex;gap:var(--space-sm);flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" id="pcrNext" style="background:#f97316" ${cycle >= maxCycles && step === 0 ? 'disabled style="opacity:0.5;background:#f97316"' : ''}>
              ${step === 0 && cycle === 0 ? 'Start PCR' : step === 3 ? 'Complete Cycle' : 'Next Step'}
            </button>
            <button class="btn btn-secondary btn-sm" id="pcrReset">Reset</button>
            ${cycle < maxCycles ? `<button class="btn btn-secondary btn-sm" id="pcrAuto">Auto-Run All</button>` : ''}
          </div>
        </div>
      `;

      container.querySelector('#pcrNext').addEventListener('click', () => {
        if (cycle >= maxCycles && step === 0) return;
        if (step === 0) {
          // Start new cycle
          cycle++;
          step = 1;
        } else if (step < 3) {
          step++;
        } else {
          // Cycle complete
          step = 0;
        }
        render();
      });

      container.querySelector('#pcrReset').addEventListener('click', () => {
        cycle = 0;
        step = 0;
        render();
      });

      const autoBtn = container.querySelector('#pcrAuto');
      if (autoBtn) {
        autoBtn.addEventListener('click', () => {
          cycle = maxCycles;
          step = 0;
          render();
        });
      }
    }

    render();
  }

  // ==========================================
  // Quiz Questions (from PDF review sections)
  // ==========================================
  const quizQuestions = [
    {
      question: "What is recombinant DNA?",
      options: [
        "DNA that has been damaged by radiation",
        "DNA made by mixing the DNA of two or more different species",
        "DNA that has undergone natural mutation",
        "DNA found only in bacteria"
      ],
      correct: 1,
      explanation: "Recombinant DNA is made by combining DNA from two or more different species."
    },
    {
      question: "What is the role of restriction enzymes in genetic engineering?",
      options: [
        "They prevent RNA deterioration",
        "They splice together two segments of DNA",
        "They speed up the polymerase chain reaction",
        "They cut DNA at specific recognition sequences"
      ],
      correct: 3,
      explanation: "Restriction enzymes are 'molecular scissors' that cut DNA at specific recognition sequences."
    },
    {
      question: "What is routinely produced using recombinant DNA technology?",
      options: [
        "Insulin",
        "Maltose",
        "Amylase",
        "Glycogen"
      ],
      correct: 0,
      explanation: "Human insulin is produced by inserting the insulin gene into E. coli or yeast using recombinant DNA technology."
    },
    {
      question: "Into what organism do scientists transplant genetic material during recombinant DNA procedures?",
      options: [
        "Amoeba",
        "Euglena",
        "Bacteria",
        "Paramecium"
      ],
      correct: 2,
      explanation: "Recombinant plasmids are typically inserted into bacteria, which then reproduce and produce the desired compound."
    },
    {
      question: "What is the name of the laboratory technique used to make multiple copies of a segment of DNA?",
      options: [
        "Polymerase chain reaction (PCR)",
        "Gel electrophoresis",
        "DNA sequencing",
        "Gene therapy"
      ],
      correct: 0,
      explanation: "PCR (Polymerase Chain Reaction) is used to create many copies of a specific DNA segment."
    },
    {
      question: "One cycle of PCR takes one minute. Starting with one DNA strand, what is the minimum time to produce at least one million copies?",
      options: [
        "5 minutes",
        "10 minutes",
        "20 minutes",
        "30 minutes"
      ],
      correct: 2,
      explanation: "Each cycle doubles the DNA. 2^20 = 1,048,576 (over 1 million). So 20 cycles = 20 minutes."
    },
    {
      question: "What factor determines the rate of migration of DNA in agarose gel electrophoresis?",
      options: [
        "Negative charge of DNA",
        "Size of the wells of the gel",
        "Size of the DNA fragments",
        "Number of DNA fragments"
      ],
      correct: 2,
      explanation: "DNA fragments are separated by size. Smaller fragments move faster and travel farther through the gel."
    },
    {
      question: "How does biotechnology offer potential ways of curing genetic diseases?",
      options: [
        "Introducing mutated genes",
        "Transplanting the affected tissue",
        "Removing the affected gene sequence",
        "Correcting the affected gene sequence"
      ],
      correct: 3,
      explanation: "Gene therapy aims to correct the affected gene sequence, using tools like CRISPR to fix faulty genes."
    },
    {
      question: "What is CRISPR-Cas9 used for?",
      options: [
        "Making copies of DNA",
        "Separating DNA fragments by size",
        "Precisely editing (cutting and replacing) segments of DNA",
        "Staining chromosomes for karyotyping"
      ],
      correct: 2,
      explanation: "CRISPR-Cas9 is a gene editing tool that can precisely cut and replace segments of DNA."
    },
    {
      question: "What is a potential concern with gene therapy in human patients?",
      options: [
        "The introduced gene can become an inheritable gene",
        "The introduced gene may disrupt normal gene expression",
        "The engineered virus could be transmitted from person to person",
        "The procedure contributes to antibiotic-resistant bacteria"
      ],
      correct: 1,
      explanation: "A major concern is that the introduced gene may disrupt normal gene expression at the insertion site."
    },
    {
      question: "Stem cells are cells which can:",
      options: [
        "Only divide a fixed number of times",
        "Continuously divide and differentiate into specialized cell types",
        "Only become one type of cell",
        "Only be found in adult bone marrow"
      ],
      correct: 1,
      explanation: "Stem cells can continuously divide and replicate AND can differentiate (change) into specialized cell types."
    },
    {
      question: "Which of the following is NOT associated with stem cell technology?",
      options: [
        "Using cells from a 4-5 day old blastocyst",
        "Using undifferentiated cells to create specialized cells",
        "Taking cells from the stem of a plant to differentiate them into human tissues",
        "Use of body cells that can self-renew indefinitely"
      ],
      correct: 2,
      explanation: "Plant stems have nothing to do with stem cell technology. The name 'stem cell' refers to cells that can give rise to other cell types."
    },
    {
      question: "What does 'pluripotent' mean in the context of stem cells?",
      options: [
        "Can only become one cell type",
        "Can become many different cell types",
        "Cannot divide any further",
        "Can only be found in embryos"
      ],
      correct: 1,
      explanation: "Pluripotent means able to become many different specialized cell types."
    },
    {
      question: "The development of insulin-producing bacteria in the early 1970s highlights which technology?",
      options: [
        "Synthetic biology",
        "Selective breeding",
        "Genetic engineering",
        "Survival of the fittest"
      ],
      correct: 2,
      explanation: "Inserting the human insulin gene into bacteria is an example of genetic engineering (recombinant DNA technology)."
    },
    {
      question: "New genetic sequences designed by scientists for vaccines, biofuels, or amino acids refers to:",
      options: [
        "Synthetic biology",
        "Selective breeding",
        "Genetic engineering",
        "Convergent evolution"
      ],
      correct: 0,
      explanation: "Synthetic biology involves designing and constructing new biological parts, devices, and systems not found in nature."
    },
    {
      question: "What is an important consequence of decoding the human genome?",
      options: [
        "Competition in genetic research",
        "Advances in biology and medicine",
        "Technological advances in genomics",
        "Increased accuracy in gene mapping"
      ],
      correct: 1,
      explanation: "The most important consequence of the Human Genome Project is advances in biology and medicine."
    },
    {
      question: "The advantage of studying DNA sequence variations (HapMap project) is:",
      options: [
        "Development of new antibiotics",
        "Understanding of human diseases",
        "Synthesis of new proteins",
        "Clarification of evolutionary sources of mutation"
      ],
      correct: 1,
      explanation: "The HapMap project studies DNA variations to help understand human diseases and individual susceptibility."
    },
    {
      question: "What is a negative effect of introducing genetically modified agricultural seeds?",
      options: [
        "Increased crop yield leading to increased demand on the farmer",
        "Decreased availability of chemical treatments",
        "Increased resistance to chemical treatments leading to increased costs",
        "Decreased initial costs as GM seeds are less expensive"
      ],
      correct: 2,
      explanation: "Over time, weeds and pests can develop resistance to the chemicals that GM crops are designed to withstand, increasing costs."
    },
    {
      question: "DNA ligase is used in recombinant DNA technology to:",
      options: [
        "Cut DNA at specific sequences",
        "Separate DNA fragments by size",
        "Bind DNA ends together",
        "Copy DNA strands"
      ],
      correct: 2,
      explanation: "DNA ligase is 'molecular glue' that binds DNA ends together, joining the desired gene into the plasmid."
    },
    {
      question: "The three steps of one PCR cycle in order are:",
      options: [
        "Anneal, Denature, Extend",
        "Denature, Anneal, Extend",
        "Extend, Denature, Anneal",
        "Denature, Extend, Anneal"
      ],
      correct: 1,
      explanation: "PCR cycles: Denature (95\u00B0C, separate strands) \u2192 Anneal (55\u00B0C, primers bind) \u2192 Extend (72\u00B0C, polymerase builds new strands)."
    }
  ];

  // ==========================================
  // Quiz Tab
  // ==========================================
  function initQuizTab() {
    quiz.render('quizContainer', quizQuestions, 'advances');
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
    initCrisprChallenge();
    initPcrSimulator();
    initQuizTab();
  }

  return { init };
})();
