/* ============================================
   Karyotypes Page — Interactive Features
   ============================================ */

window.KaryotypePage = (function() {
  'use strict';

  const { quiz } = GeneticsApp;

  // ==========================================
  // Chromosome Data
  // ==========================================
  // Simplified chromosome representations with relative sizes and band patterns
  const chromosomeData = [
    { pair: 1,  size: 100, bands: [20,35,50,70,85], centromere: 48, type: 'metacentric' },
    { pair: 2,  size: 96,  bands: [15,30,55,75],     centromere: 40, type: 'submetacentric' },
    { pair: 3,  size: 88,  bands: [18,40,60,78],     centromere: 45, type: 'metacentric' },
    { pair: 4,  size: 82,  bands: [12,35,58,72],     centromere: 32, type: 'submetacentric' },
    { pair: 5,  size: 78,  bands: [20,45,65],         centromere: 35, type: 'submetacentric' },
    { pair: 6,  size: 74,  bands: [15,38,55,68],     centromere: 38, type: 'submetacentric' },
    { pair: 7,  size: 70,  bands: [18,42,60],         centromere: 36, type: 'submetacentric' },
    { pair: 8,  size: 66,  bands: [14,35,52],         centromere: 34, type: 'submetacentric' },
    { pair: 9,  size: 62,  bands: [20,40,55],         centromere: 35, type: 'submetacentric' },
    { pair: 10, size: 60,  bands: [15,38,50],         centromere: 32, type: 'submetacentric' },
    { pair: 11, size: 58,  bands: [18,40,52],         centromere: 30, type: 'submetacentric' },
    { pair: 12, size: 56,  bands: [12,32,48],         centromere: 28, type: 'submetacentric' },
    { pair: 13, size: 50,  bands: [10,28,42],         centromere: 15, type: 'acrocentric' },
    { pair: 14, size: 46,  bands: [12,30,40],         centromere: 14, type: 'acrocentric' },
    { pair: 15, size: 42,  bands: [10,25,36],         centromere: 13, type: 'acrocentric' },
    { pair: 16, size: 40,  bands: [12,28,35],         centromere: 20, type: 'metacentric' },
    { pair: 17, size: 38,  bands: [10,22,32],         centromere: 18, type: 'submetacentric' },
    { pair: 18, size: 36,  bands: [8,20,30],          centromere: 10, type: 'submetacentric' },
    { pair: 19, size: 30,  bands: [10,22],             centromere: 15, type: 'metacentric' },
    { pair: 20, size: 28,  bands: [8,20],              centromere: 14, type: 'metacentric' },
    { pair: 21, size: 22,  bands: [8,16],              centromere: 8,  type: 'acrocentric' },
    { pair: 22, size: 20,  bands: [6,14],              centromere: 7,  type: 'acrocentric' },
    { pair: 'X', size: 64, bands: [15,32,48,58],     centromere: 32, type: 'submetacentric' },
    { pair: 'Y', size: 16, bands: [6,12],              centromere: 5,  type: 'acrocentric' }
  ];

  // ==========================================
  // SVG Chromosome Renderer
  // ==========================================
  function renderChromosomeSVG(chrom, id, scale) {
    scale = scale || 1;
    const w = 14 * scale;
    const h = chrom.size * scale;
    const cx = chrom.centromere * scale;
    const r = 3 * scale;

    let svg = `<svg class="karyo-chrom-svg" data-pair="${chrom.pair}" data-id="${id}" width="${w + 4}" height="${h + 4}" viewBox="-2 -2 ${w + 4} ${h + 4}">`;

    // Main body
    svg += `<rect x="0" y="0" width="${w}" height="${h}" rx="${r}" ry="${r}" fill="#f8e8f0" stroke="#be185d" stroke-width="1.5"/>`;

    // Bands
    chrom.bands.forEach(b => {
      const by = b * scale;
      const bh = 4 * scale;
      svg += `<rect x="1" y="${by}" width="${w - 2}" height="${bh}" rx="1" fill="rgba(190,24,93,0.3)" />`;
    });

    // Centromere notch
    svg += `<path d="M0 ${cx - 2 * scale} Q${w / 2} ${cx} 0 ${cx + 2 * scale}" fill="none" stroke="#be185d" stroke-width="1"/>`;
    svg += `<path d="M${w} ${cx - 2 * scale} Q${w / 2} ${cx} ${w} ${cx + 2 * scale}" fill="none" stroke="#be185d" stroke-width="1"/>`;

    // Pair label
    svg += `<text x="${w / 2}" y="${h + 2}" text-anchor="middle" font-size="${8 * scale}" fill="#64748b" font-family="sans-serif">${chrom.pair}</text>`;

    svg += `</svg>`;
    return svg;
  }

  // ==========================================
  // Practice Tab — Chromosome Pairing
  // ==========================================
  function initPracticeTab() {
    const grid = document.getElementById('karyoGrid');
    const bank = document.getElementById('karyoBank');
    if (!grid || !bank) return;

    let gameState = {};

    function newGame() {
      // Pick 8 random autosome pairs + sex chromosomes for a simplified game
      const autosomePairs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
      const selected = shuffle(autosomePairs).slice(0, 8);
      selected.sort((a, b) => a - b);

      // Add sex pair
      const isMale = Math.random() > 0.5;

      gameState = {
        pairs: selected,
        isMale: isMale,
        placed: {},
        answered: false
      };

      renderGrid();
      renderBank();
      document.getElementById('karyoScore').textContent = '';
    }

    function renderGrid() {
      const allPairs = [...gameState.pairs, 'sex'];
      let html = '';

      allPairs.forEach((pair, i) => {
        const pairNum = pair === 'sex' ? 23 : pair;
        const chromData = pair === 'sex'
          ? chromosomeData.find(c => c.pair === 'X')
          : chromosomeData.find(c => c.pair === pair);

        html += `<div class="karyo-pair-slot" data-pair="${pair}">
          <div class="karyo-pair-label">Pair ${pairNum}${pair === 'sex' ? ' (Sex)' : ''}</div>
          <div class="karyo-pair-chroms">
            <div class="karyo-fixed-chrom">
              ${renderChromosomeSVG(chromData, 'fixed-' + pair, 0.9)}
            </div>
            <div class="karyo-drop-zone" data-target="${pair}" id="dropZone-${pair}">
              ${gameState.placed[pair]
                ? renderChromosomeSVG(getChromForPlaced(pair), 'placed-' + pair, 0.9)
                : '<span class="karyo-drop-placeholder">?</span>'}
            </div>
          </div>
        </div>`;
      });

      grid.innerHTML = html;

      // Drop zone event listeners
      grid.querySelectorAll('.karyo-drop-zone').forEach(zone => {
        zone.addEventListener('dragover', (e) => {
          e.preventDefault();
          zone.classList.add('drag-over');
        });
        zone.addEventListener('dragleave', () => {
          zone.classList.remove('drag-over');
        });
        zone.addEventListener('drop', (e) => {
          e.preventDefault();
          zone.classList.remove('drag-over');
          const draggedPair = e.dataTransfer.getData('text/plain');
          if (draggedPair) {
            // Remove from any previous placement
            Object.keys(gameState.placed).forEach(k => {
              if (gameState.placed[k] === draggedPair) delete gameState.placed[k];
            });
            // Remove previous occupant of this zone
            const target = zone.dataset.target;
            if (gameState.placed[target]) {
              // Put it back in bank
              delete gameState.placed[target];
            }
            gameState.placed[target] = draggedPair;
            renderGrid();
            renderBank();
          }
        });
      });
    }

    function getChromForPlaced(slotPair) {
      const placedValue = gameState.placed[slotPair];
      if (!placedValue) return null;
      if (placedValue === 'X' || placedValue === 'Y') {
        return chromosomeData.find(c => c.pair === placedValue);
      }
      return chromosomeData.find(c => c.pair === parseInt(placedValue));
    }

    function renderBank() {
      // Build list of chromosomes to place
      const toPlace = [];

      gameState.pairs.forEach(pair => {
        toPlace.push({ pair: pair, bankId: '' + pair });
      });

      // Sex chromosome to place
      if (gameState.isMale) {
        toPlace.push({ pair: 'Y', bankId: 'Y' });
      } else {
        toPlace.push({ pair: 'X', bankId: 'X2' });
      }

      // Filter out already placed
      const placedValues = new Set(Object.values(gameState.placed));
      const remaining = toPlace.filter(t => {
        const val = t.pair === 'X' ? 'X2' : '' + t.pair;
        return !placedValues.has('' + t.pair) && !placedValues.has(val);
      });

      // Shuffle remaining
      const shuffled = shuffle([...remaining]);

      let html = '';
      shuffled.forEach(item => {
        const chromData = typeof item.pair === 'number'
          ? chromosomeData.find(c => c.pair === item.pair)
          : chromosomeData.find(c => c.pair === item.pair.replace('2', ''));

        if (!chromData) return;

        html += `<div class="karyo-bank-item" draggable="true" data-bank-pair="${item.pair}" title="Chromosome ${item.pair}">
          ${renderChromosomeSVG(chromData, 'bank-' + item.pair, 0.8)}
        </div>`;
      });

      bank.innerHTML = html || '<p class="text-muted text-center" style="padding:var(--space-md);width:100%">All chromosomes placed!</p>';

      // Drag start
      bank.querySelectorAll('.karyo-bank-item').forEach(item => {
        item.addEventListener('dragstart', (e) => {
          e.dataTransfer.setData('text/plain', item.dataset.bankPair);
          item.classList.add('dragging');
        });
        item.addEventListener('dragend', () => {
          item.classList.remove('dragging');
        });

        // Touch support
        item.addEventListener('click', () => {
          // On click, find first empty drop zone and place
          const emptyZone = grid.querySelector('.karyo-drop-zone:not(.filled)');
          if (emptyZone) {
            const target = emptyZone.dataset.target;
            Object.keys(gameState.placed).forEach(k => {
              if (gameState.placed[k] === item.dataset.bankPair) delete gameState.placed[k];
            });
            gameState.placed[target] = item.dataset.bankPair;
            renderGrid();
            renderBank();
          }
        });
      });
    }

    function checkAnswers() {
      if (gameState.answered) return;
      let correct = 0;
      let total = 0;

      grid.querySelectorAll('.karyo-drop-zone').forEach(zone => {
        const target = zone.dataset.target;
        const placed = gameState.placed[target];
        total++;

        if (target === 'sex') {
          const expectedSex = gameState.isMale ? 'Y' : 'X2';
          const isCorrect = placed === expectedSex || placed === 'Y' && gameState.isMale || (placed === 'X' || placed === 'X2') && !gameState.isMale;
          if (isCorrect) {
            zone.classList.add('correct');
            correct++;
          } else {
            zone.classList.add('incorrect');
          }
        } else {
          if (placed === '' + target) {
            zone.classList.add('correct');
            correct++;
          } else {
            zone.classList.add('incorrect');
          }
        }
      });

      document.getElementById('karyoScore').textContent = `${correct}/${total} correct`;
      gameState.answered = true;
    }

    function showAnswers() {
      // Place all correctly
      gameState.pairs.forEach(pair => {
        gameState.placed[pair] = '' + pair;
      });
      gameState.placed['sex'] = gameState.isMale ? 'Y' : 'X2';
      gameState.answered = true;
      renderGrid();
      renderBank();

      grid.querySelectorAll('.karyo-drop-zone').forEach(zone => {
        zone.classList.add('correct');
      });

      document.getElementById('karyoScore').textContent = `Answers shown (${gameState.isMale ? 'Male' : 'Female'} karyotype)`;
    }

    document.getElementById('karyoNewGame').addEventListener('click', newGame);
    document.getElementById('karyoCheckBtn').addEventListener('click', checkAnswers);
    document.getElementById('karyoShowBtn').addEventListener('click', showAnswers);

    newGame();
  }

  // ==========================================
  // Abnormalities Tab — Mini karyotype visuals
  // ==========================================
  function initAbnormalitiesTab() {
    // Render mini karyotype summaries for each condition
    renderMiniKaryotype('karyoDown', 21, 'trisomy');
    renderMiniKaryotype('karyoTurner', 'X', 'monosomy');
    renderMiniKaryotype('karyoKlinefelter', 'X', 'trisomy-sex-xxy');

    // Abnormality identification quiz
    initAbnormalityIdQuiz();
  }

  function renderMiniKaryotype(containerId, targetPair, type) {
    const el = document.getElementById(containerId);
    if (!el) return;

    let html = '<div class="karyo-mini">';

    // Show pair 21 or sex pair with anomaly
    if (type === 'trisomy' && targetPair === 21) {
      const chrom = chromosomeData.find(c => c.pair === 21);
      html += `<div class="karyo-mini-pair">`;
      html += renderChromosomeSVG(chrom, 'mini-21a', 0.7);
      html += renderChromosomeSVG(chrom, 'mini-21b', 0.7);
      html += renderChromosomeSVG(chrom, 'mini-21c', 0.7);
      html += `</div>`;
      html += `<p class="karyo-mini-label">Three copies of chromosome 21</p>`;
    } else if (type === 'monosomy') {
      const chrom = chromosomeData.find(c => c.pair === 'X');
      html += `<div class="karyo-mini-pair">`;
      html += renderChromosomeSVG(chrom, 'mini-X', 0.7);
      html += `<div class="karyo-missing">&#x2205;</div>`;
      html += `</div>`;
      html += `<p class="karyo-mini-label">Single X, no second sex chromosome</p>`;
    } else if (type === 'trisomy-sex-xxy') {
      const chromX = chromosomeData.find(c => c.pair === 'X');
      const chromY = chromosomeData.find(c => c.pair === 'Y');
      html += `<div class="karyo-mini-pair">`;
      html += renderChromosomeSVG(chromX, 'mini-X1', 0.7);
      html += renderChromosomeSVG(chromX, 'mini-X2', 0.7);
      html += renderChromosomeSVG(chromY, 'mini-Y', 0.7);
      html += `</div>`;
      html += `<p class="karyo-mini-label">Two X + one Y chromosome</p>`;
    }

    html += '</div>';
    el.innerHTML = html;
  }

  function initAbnormalityIdQuiz() {
    const container = document.getElementById('abnormalityQuiz');
    if (!container) return;

    const scenarios = [
      {
        desc: 'A karyotype shows 47 chromosomes with three copies of chromosome 21. The sex chromosomes are XX.',
        answer: 'Down Syndrome (Trisomy 21) — Female',
        options: ['Down Syndrome (Trisomy 21) — Female', 'Klinefelter Syndrome (XXY)', 'Turner Syndrome (XO)', 'Normal Female']
      },
      {
        desc: 'A karyotype shows 45 chromosomes. There is only one X chromosome and no Y chromosome.',
        answer: 'Turner Syndrome (45, XO)',
        options: ['Down Syndrome', 'Turner Syndrome (45, XO)', 'Klinefelter Syndrome', 'Normal Male']
      },
      {
        desc: 'A karyotype shows 47 chromosomes. The sex chromosomes are XXY.',
        answer: 'Klinefelter Syndrome (47, XXY)',
        options: ['Turner Syndrome', 'Down Syndrome', 'Klinefelter Syndrome (47, XXY)', 'Trisomy X (XXX)']
      },
      {
        desc: 'A karyotype shows 46 chromosomes with 22 pairs of autosomes and XY sex chromosomes.',
        answer: 'Normal Male',
        options: ['Normal Female', 'Normal Male', 'Klinefelter Syndrome', 'XYY Syndrome']
      },
      {
        desc: 'A karyotype shows 47 chromosomes. The sex chromosomes are XYY.',
        answer: 'XYY Syndrome',
        options: ['Klinefelter Syndrome', 'Turner Syndrome', 'XYY Syndrome', 'Down Syndrome']
      },
      {
        desc: 'A karyotype shows 47 chromosomes. The sex chromosomes are XXX.',
        answer: 'Trisomy X (47, XXX)',
        options: ['Turner Syndrome', 'Trisomy X (47, XXX)', 'Klinefelter Syndrome', 'Normal Female']
      }
    ];

    let current = 0;
    let score = 0;
    const shuffled = shuffle([...scenarios]);

    function render() {
      if (current >= shuffled.length) {
        container.innerHTML = `
          <div class="quiz-results" style="padding:var(--space-xl)">
            <div class="quiz-results-score">${Math.round(score / shuffled.length * 100)}%</div>
            <div class="quiz-results-label">${score} out of ${shuffled.length} correct</div>
            <button class="btn btn-primary" id="abnormRetry" style="background:var(--color-karyotype)">Try Again</button>
          </div>`;
        container.querySelector('#abnormRetry').addEventListener('click', () => {
          current = 0;
          score = 0;
          render();
        });
        return;
      }

      const s = shuffled[current];
      const opts = shuffle([...s.options]);

      container.innerHTML = `
        <div style="margin-bottom:var(--space-lg)">
          <p class="quiz-progress-text" style="margin-bottom:var(--space-sm)">${current + 1} of ${shuffled.length}</p>
          <div class="progress-bar"><div class="progress-bar-fill" style="width:${(current / shuffled.length) * 100}%;background:var(--color-karyotype)"></div></div>
        </div>
        <div class="concept-box karyo-accent">
          <p style="font-size:1rem;font-weight:600">${s.desc}</p>
        </div>
        <div class="quiz-options" style="margin-top:var(--space-md)">
          ${opts.map(o => `<button class="quiz-option" data-opt="${o}">${o}</button>`).join('')}
        </div>
        <div id="abnormFeedback"></div>
      `;

      container.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', () => {
          const chosen = btn.dataset.opt;
          const isCorrect = chosen === s.answer;
          if (isCorrect) score++;

          container.querySelectorAll('.quiz-option').forEach(b => {
            b.classList.add('disabled');
            if (b.dataset.opt === s.answer) b.classList.add('correct');
            if (b.dataset.opt === chosen && !isCorrect) b.classList.add('incorrect');
          });

          document.getElementById('abnormFeedback').innerHTML = `
            <div class="quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}" style="margin-top:var(--space-md)">
              ${isCorrect ? 'Correct!' : 'Incorrect. The answer is: ' + s.answer}
            </div>
            <button class="btn btn-primary btn-sm" id="abnormNext" style="margin-top:var(--space-md);background:var(--color-karyotype)">${current < shuffled.length - 1 ? 'Next' : 'See Results'}</button>
          `;
          document.getElementById('abnormNext').addEventListener('click', () => {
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
      question: "What is a karyotype?",
      options: [
        "A picture of a single chromosome",
        "A picture of a complete set of chromosomes arranged in pairs",
        "A diagram of DNA base pairs",
        "A family pedigree chart"
      ],
      correct: 1,
      explanation: "A karyotype is a picture of a complete set of chromosomes for an organism, arranged in homologous pairs by size."
    },
    {
      question: "How many chromosomes do normal humans have?",
      options: [
        "22",
        "23",
        "44",
        "46"
      ],
      correct: 3,
      explanation: "Humans have 46 chromosomes (23 pairs) — 22 pairs of autosomes plus 1 pair of sex chromosomes."
    },
    {
      question: "How are chromosomes organized in a karyotype?",
      options: [
        "Randomly",
        "By color",
        "By size from largest to smallest, with sex chromosomes last",
        "Alphabetically by gene name"
      ],
      correct: 2,
      explanation: "Chromosomes are arranged by size (pair 1 is largest, pair 22 is smallest) with sex chromosomes placed last."
    },
    {
      question: "What can be concluded about an individual with a karyotype showing 46 chromosomes with XX sex chromosomes?",
      options: [
        "This is a normal male",
        "This is a normal female",
        "This is a female with Turner Syndrome",
        "This is a male with Klinefelter Syndrome"
      ],
      correct: 1,
      explanation: "46 chromosomes with XX = normal female. Males have XY."
    },
    {
      question: "What chromosomal abnormality is responsible for Down Syndrome?",
      options: [
        "Deletion of chromosome 21",
        "Inversion of chromosome 21",
        "Trisomy 21 (three copies of chromosome 21)",
        "Monosomy 21"
      ],
      correct: 2,
      explanation: "Down Syndrome is caused by trisomy 21 — three copies of chromosome 21 due to nondisjunction."
    },
    {
      question: "Which type of individual would have a karyotype showing 45 chromosomes with only one X?",
      options: [
        "Normal male",
        "Normal female",
        "Individual with Down Syndrome",
        "Individual with Turner Syndrome"
      ],
      correct: 3,
      explanation: "45,XO (only one X chromosome, 45 total) = Turner Syndrome. This is the only viable monosomy."
    },
    {
      question: "Klinefelter Syndrome is characterized by which karyotype?",
      options: [
        "45, XO",
        "47, XXY",
        "47, XYY",
        "46, XX"
      ],
      correct: 1,
      explanation: "Klinefelter Syndrome = 47, XXY — a male with an extra X chromosome."
    },
    {
      question: "What is nondisjunction?",
      options: [
        "Normal chromosome separation during meiosis",
        "When chromosomes fail to separate equally during gamete formation",
        "When DNA fails to replicate",
        "A type of crossing over"
      ],
      correct: 1,
      explanation: "Nondisjunction is when chromosomes fail to separate equally during meiosis, resulting in gametes with abnormal chromosome numbers."
    },
    {
      question: "What is the name of the process that causes an individual to have an irregular number of chromosomes?",
      options: [
        "Deletion",
        "Crossing over",
        "Nondisjunction",
        "Translocation"
      ],
      correct: 2,
      explanation: "Nondisjunction during meiosis results in gametes with too many or too few chromosomes."
    },
    {
      question: "Turner's Syndrome (45, XO) is caused by:",
      options: [
        "Deletion",
        "Inversion",
        "Translocation",
        "Nondisjunction"
      ],
      correct: 3,
      explanation: "Turner Syndrome is caused by nondisjunction — the second sex chromosome fails to be included in the gamete."
    },
    {
      question: "Turner Syndrome is the only viable monosomy. What does this mean?",
      options: [
        "It's the only condition caused by an extra chromosome",
        "It's the only condition where a missing chromosome doesn't cause death",
        "It only affects males",
        "It's the most common genetic condition"
      ],
      correct: 1,
      explanation: "Monosomy (missing a chromosome) is usually lethal. Turner Syndrome (missing one sex chromosome) is the only monosomy where the individual survives."
    },
    {
      question: "Which chromosomes are sex chromosomes?",
      options: [
        "Chromosomes 1 and 2",
        "Chromosomes 21 and 22",
        "The X and Y chromosomes",
        "All 46 chromosomes"
      ],
      correct: 2,
      explanation: "The X and Y chromosomes are the sex chromosomes (pair 23). XX = female, XY = male."
    },
    {
      question: "In general, the larger the extra chromosome in a trisomy, the effects are:",
      options: [
        "Less severe",
        "More severe",
        "The same regardless of size",
        "Only affect males"
      ],
      correct: 1,
      explanation: "Larger chromosomes contain more genes, so having an extra copy of a larger chromosome disrupts more biological processes."
    },
    {
      question: "What percentage of miscarriages are estimated to be genetically caused?",
      options: [
        "5-10%",
        "15-25%",
        "40-75%",
        "90-100%"
      ],
      correct: 2,
      explanation: "40-75% of miscarriages are genetically caused, mostly those in the first trimester."
    },
    {
      question: "Homologous chromosomes are:",
      options: [
        "Chromosomes that look completely different",
        "Chromosomes of the same size with the same genes, one from each parent",
        "Only found in gametes",
        "The same as sister chromatids"
      ],
      correct: 1,
      explanation: "Homologous chromosomes are matching pairs — same size, same genes, one inherited from each parent."
    },
    {
      question: "What is the difference between autosomes and sex chromosomes?",
      options: [
        "Autosomes are larger than sex chromosomes",
        "Autosomes are chromosomes 1-22; sex chromosomes are the 23rd pair (X and Y)",
        "Sex chromosomes are found only in males",
        "There is no difference"
      ],
      correct: 1,
      explanation: "Autosomes are the 22 pairs of non-sex chromosomes. Sex chromosomes (pair 23) determine biological sex."
    },
    {
      question: "An individual with 47 chromosomes and XXX sex chromosomes has:",
      options: [
        "Klinefelter Syndrome",
        "Turner Syndrome",
        "Trisomy X",
        "Down Syndrome"
      ],
      correct: 2,
      explanation: "47,XXX = Trisomy X. This affects females and often has mild or no visible symptoms."
    },
    {
      question: "Extra sex chromosomes usually result in:",
      options: [
        "Immediate death",
        "No effects at all",
        "Reproductive issues",
        "Enhanced abilities"
      ],
      correct: 2,
      explanation: "Extra sex chromosomes (XXY, XXX, XYY) typically result in reproductive issues and are generally less severe than extra autosomes."
    },
    {
      question: "Diploid (2n) means:",
      options: [
        "Having one set of chromosomes",
        "Having two complete sets of chromosomes",
        "Having three sets of chromosomes",
        "Missing a chromosome"
      ],
      correct: 1,
      explanation: "Diploid (2n) means two complete sets of chromosomes. In humans, 2n = 46."
    },
    {
      question: "At what stage are chromosomes photographed for a karyotype?",
      options: [
        "Interphase",
        "Prophase",
        "Metaphase",
        "Telophase"
      ],
      correct: 2,
      explanation: "Chromosomes are photographed during metaphase when they are most condensed, making them easiest to see and identify."
    }
  ];

  // ==========================================
  // Quiz Tab
  // ==========================================
  function initQuizTab() {
    quiz.render('quizContainer', quizQuestions, 'karyotype');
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
    initPracticeTab();
    initAbnormalitiesTab();
    initQuizTab();
  }

  return { init };
})();
