/* ============================================
   Evolution & Genetics — Interactive Features
   ============================================ */

window.EvolutionPage = (function() {
  'use strict';

  const { quiz } = GeneticsApp;

  // ==========================================
  // Allele Frequency Simulation
  // ==========================================
  function initSimulation() {
    const runBtn = document.getElementById('simRunBtn');
    const resetBtn = document.getElementById('simResetBtn');
    const results = document.getElementById('simResults');
    const mechSelect = document.getElementById('simMechanism');
    const freqSlider = document.getElementById('simStartFreq');
    const freqLabel = document.getElementById('simStartFreqLabel');
    const extraControls = document.getElementById('simExtraControls');

    if (!runBtn || !results) return;

    freqSlider.addEventListener('input', () => {
      freqLabel.textContent = freqSlider.value + '%';
    });

    mechSelect.addEventListener('change', updateExtraControls);
    updateExtraControls();

    function updateExtraControls() {
      const mech = mechSelect.value;
      if (mech === 'selection') {
        extraControls.innerHTML = `
          <div class="evo-sim-group">
            <label class="form-label">Fitness advantage of allele A</label>
            <select class="form-select" id="simFitness">
              <option value="0.05">Slight (5%)</option>
              <option value="0.15" selected>Moderate (15%)</option>
              <option value="0.30">Strong (30%)</option>
            </select>
          </div>
        `;
      } else if (mech === 'flow') {
        extraControls.innerHTML = `
          <div class="evo-sim-group">
            <label class="form-label">Migration rate (per generation)</label>
            <select class="form-select" id="simMigRate">
              <option value="0.01">Low (1%)</option>
              <option value="0.05" selected>Medium (5%)</option>
              <option value="0.15">High (15%)</option>
            </select>
          </div>
          <div class="evo-sim-group">
            <label class="form-label">Source population allele A freq</label>
            <select class="form-select" id="simSourceFreq">
              <option value="0.9">90% (mostly A)</option>
              <option value="0.5">50% (equal)</option>
              <option value="0.1">10% (mostly a)</option>
            </select>
          </div>
        `;
      } else {
        extraControls.innerHTML = '';
      }
    }

    function runSimulation() {
      const mech = mechSelect.value;
      const popSize = parseInt(document.getElementById('simPopSize').value);
      const startFreq = parseInt(freqSlider.value) / 100;
      const generations = 50;
      const numTrials = 5;

      const allTrials = [];

      for (let t = 0; t < numTrials; t++) {
        const freqs = [startFreq];
        let freq = startFreq;

        for (let g = 0; g < generations; g++) {
          if (mech === 'drift') {
            freq = simulateDrift(freq, popSize);
          } else if (mech === 'selection') {
            const fitness = parseFloat((document.getElementById('simFitness') || {}).value || 0.15);
            freq = simulateSelection(freq, popSize, fitness);
          } else if (mech === 'flow') {
            const migRate = parseFloat((document.getElementById('simMigRate') || {}).value || 0.05);
            const sourceFreq = parseFloat((document.getElementById('simSourceFreq') || {}).value || 0.9);
            freq = simulateFlow(freq, popSize, migRate, sourceFreq);
          }
          freqs.push(freq);
        }
        allTrials.push(freqs);
      }

      renderGraph(allTrials, generations, mech, popSize);
    }

    function simulateDrift(freq, popSize) {
      // Binomial sampling
      let count = 0;
      for (let i = 0; i < 2 * popSize; i++) {
        if (Math.random() < freq) count++;
      }
      return count / (2 * popSize);
    }

    function simulateSelection(freq, popSize, advantage) {
      // Selection on allele A with fitness advantage
      const pAA = freq * freq * (1 + advantage);
      const pAa = 2 * freq * (1 - freq) * (1 + advantage / 2);
      const paa = (1 - freq) * (1 - freq);
      const total = pAA + pAa + paa;
      const newFreq = (pAA + pAa / 2) / total;
      // Add drift
      return simulateDrift(newFreq, popSize);
    }

    function simulateFlow(freq, popSize, migRate, sourceFreq) {
      // Migration introduces alleles from source population
      const newFreq = (1 - migRate) * freq + migRate * sourceFreq;
      return simulateDrift(newFreq, popSize);
    }

    function renderGraph(allTrials, generations, mech, popSize) {
      const width = 600;
      const height = 300;
      const pad = { top: 30, right: 20, bottom: 40, left: 50 };
      const gw = width - pad.left - pad.right;
      const gh = height - pad.top - pad.bottom;

      const colors = ['#14b8a6', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];
      const mechNames = { drift: 'Genetic Drift', selection: 'Natural Selection', flow: 'Gene Flow' };

      let svg = `<svg viewBox="0 0 ${width} ${height}" class="evo-sim-graph" aria-label="Allele frequency simulation graph">`;

      // Grid lines
      for (let i = 0; i <= 4; i++) {
        const y = pad.top + (gh * i / 4);
        svg += `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="#e5e7eb" stroke-width="1"/>`;
        svg += `<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6b7280">${Math.round((1 - i / 4) * 100)}%</text>`;
      }

      // X-axis labels
      for (let i = 0; i <= 5; i++) {
        const x = pad.left + (gw * i / 5);
        const gen = Math.round(generations * i / 5);
        svg += `<text x="${x}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b7280">${gen}</text>`;
      }

      // Axis labels
      svg += `<text x="${pad.left + gw / 2}" y="${height}" text-anchor="middle" font-size="12" fill="#374151">Generation</text>`;
      svg += `<text x="12" y="${pad.top + gh / 2}" text-anchor="middle" font-size="12" fill="#374151" transform="rotate(-90, 12, ${pad.top + gh / 2})">Allele A Frequency</text>`;

      // Plot lines
      allTrials.forEach((freqs, t) => {
        const points = freqs.map((f, i) => {
          const x = pad.left + (i / generations) * gw;
          const y = pad.top + (1 - f) * gh;
          return `${x},${y}`;
        }).join(' ');
        svg += `<polyline points="${points}" fill="none" stroke="${colors[t % colors.length]}" stroke-width="2" stroke-opacity="0.8"/>`;
      });

      // 50% line
      const halfY = pad.top + gh * 0.5;
      svg += `<line x1="${pad.left}" y1="${halfY}" x2="${width - pad.right}" y2="${halfY}" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4"/>`;

      svg += '</svg>';

      // Summary
      const finalFreqs = allTrials.map(t => t[t.length - 1]);
      const avgFinal = finalFreqs.reduce((a, b) => a + b, 0) / finalFreqs.length;
      const fixedA = finalFreqs.filter(f => f >= 0.99).length;
      const lostA = finalFreqs.filter(f => f <= 0.01).length;

      let insight = '';
      if (mech === 'drift') {
        insight = `With a population of ${popSize}, genetic drift ${popSize <= 20 ? 'causes large random fluctuations' : popSize >= 500 ? 'has very little effect' : 'causes moderate fluctuations'}. Allele A was fixed in ${fixedA}/${allTrials.length} trials and lost in ${lostA}/${allTrials.length} trials.`;
      } else if (mech === 'selection') {
        insight = `Natural selection pushes allele A frequency ${avgFinal > 0.5 ? 'upward' : 'downward'}. Average final frequency: ${Math.round(avgFinal * 100)}%. Selection is more predictable than drift.`;
      } else {
        insight = `Gene flow moves the population toward the source population's allele frequency. Average final frequency: ${Math.round(avgFinal * 100)}%.`;
      }

      results.innerHTML = `
        <div class="evo-sim-result">
          <h3 style="margin-bottom:var(--space-sm)">${mechNames[mech]} &mdash; ${allTrials.length} Trials</h3>
          ${svg}
          <div class="evo-sim-legend">
            ${allTrials.map((_, i) => `<span style="color:${colors[i]}">&#9644; Trial ${i + 1}</span>`).join(' ')}
          </div>
          <p class="evo-sim-insight">${insight}</p>
        </div>
      `;
    }

    runBtn.addEventListener('click', runSimulation);
    resetBtn.addEventListener('click', () => {
      freqSlider.value = 50;
      freqLabel.textContent = '50%';
      document.getElementById('simPopSize').value = '100';
      mechSelect.value = 'drift';
      updateExtraControls();
      results.innerHTML = '';
    });

    // Run initial simulation
    runSimulation();
  }

  // ==========================================
  // Mechanism Identifier Challenge
  // ==========================================
  function initMechChallenge() {
    const container = document.getElementById('mechChallenge');
    if (!container) return;

    const scenarios = [
      {
        text: 'A hurricane wipes out most of a small island bird population. The surviving birds happen to all have short beaks.',
        answer: 'Genetic Drift',
        explanation: 'This is genetic drift (specifically a bottleneck event). The change was caused by random chance, not because short beaks were better suited to the environment.'
      },
      {
        text: 'Dark-colored mice on dark volcanic rock survive better because predators cannot see them. Over time, the population becomes mostly dark-colored.',
        answer: 'Natural Selection',
        explanation: 'This is natural selection. Dark coloring provides a survival advantage (camouflage) in the volcanic rock environment, so dark-colored mice reproduce more.'
      },
      {
        text: 'A group of wolves from one forest moves to join a wolf pack in a neighboring forest, bringing new alleles for coat color.',
        answer: 'Gene Flow',
        explanation: 'This is gene flow. The wolves migrating between populations introduce new alleles, making the populations more similar over time.'
      },
      {
        text: 'In a region where malaria is common, people who are heterozygous for the sickle cell allele (carriers) survive better than people who are homozygous for either allele.',
        answer: 'Natural Selection',
        explanation: 'This is natural selection — specifically heterozygous advantage. The heterozygous genotype has the highest fitness in malaria regions.'
      },
      {
        text: 'A small group of finches is blown by a storm to a new island. This small founding population has different allele frequencies than the original population.',
        answer: 'Genetic Drift',
        explanation: 'This is genetic drift (specifically the founder effect). The small sample of finches doesn\'t represent the full genetic diversity of the original population.'
      },
      {
        text: 'Seeds from plants in a meadow are carried by wind to a neighboring meadow, introducing new flower color alleles.',
        answer: 'Gene Flow',
        explanation: 'This is gene flow. Pollen or seeds moving between populations transfer alleles, making the populations more genetically similar.'
      },
      {
        text: 'Bacteria in a hospital that are resistant to antibiotics survive and reproduce when antibiotics are used, while non-resistant bacteria die.',
        answer: 'Natural Selection',
        explanation: 'This is natural selection. The antibiotic creates an environmental pressure that favors resistant bacteria. They survive and pass on their resistance genes.'
      },
      {
        text: 'In a small population of flowers, a rare allele for yellow petals disappears from the population purely by chance over several generations.',
        answer: 'Genetic Drift',
        explanation: 'This is genetic drift. In small populations, alleles can be lost purely by random chance, regardless of whether they are beneficial or harmful.'
      },
      {
        text: 'People moving from one country to another and having children with members of the local population.',
        answer: 'Gene Flow',
        explanation: 'This is gene flow. Human migration and interbreeding between populations is one of the most common examples of gene flow.'
      },
      {
        text: 'Grasshoppers that match the color of their environment are less likely to be eaten by birds. Over time, the population shifts toward the camouflaged color.',
        answer: 'Natural Selection',
        explanation: 'This is natural selection. The environment (predation by birds) selects for grasshoppers whose color provides better camouflage.'
      }
    ];

    let shuffled = shuffle([...scenarios]);
    let current = 0;
    let score = 0;

    function render() {
      if (current >= shuffled.length) {
        const pct = Math.round(score / shuffled.length * 100);
        container.innerHTML = `
          <div class="quiz-results" style="padding:var(--space-xl)">
            <div class="quiz-results-score">${pct}%</div>
            <div class="quiz-results-label">${score} out of ${shuffled.length} correct</div>
            <button class="btn btn-primary btn-sm" id="mechRetry" style="background:var(--color-evolution)">Try Again</button>
          </div>`;
        container.querySelector('#mechRetry').addEventListener('click', () => {
          shuffled = shuffle([...scenarios]);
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
          <div class="progress-bar"><div class="progress-bar-fill" style="width:${(current / shuffled.length) * 100}%;background:var(--color-evolution)"></div></div>
        </div>
        <div class="evo-scenario-box">
          <p>${s.text}</p>
        </div>
        <p style="font-weight:600;margin:var(--space-md) 0">Which evolutionary mechanism is this?</p>
        <div class="quiz-options">
          ${['Gene Flow', 'Genetic Drift', 'Natural Selection'].map(opt =>
            `<button class="quiz-option" data-opt="${opt}">${opt}</button>`
          ).join('')}
        </div>
        <div id="mechFeedback"></div>
      `;

      container.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', () => {
          const chosen = btn.dataset.opt;
          const correct = chosen === s.answer;
          if (correct) score++;

          container.querySelectorAll('.quiz-option').forEach(b => {
            b.classList.add('disabled');
            if (b.dataset.opt === s.answer) b.classList.add('correct');
            if (b.dataset.opt === chosen && !correct) b.classList.add('incorrect');
          });

          document.getElementById('mechFeedback').innerHTML = `
            <div class="quiz-feedback ${correct ? 'correct' : 'incorrect'}" style="margin-top:var(--space-md)">
              ${correct ? 'Correct!' : 'Incorrect. This is <strong>' + s.answer + '</strong>.'}
              <br><small>${s.explanation}</small>
            </div>
            <button class="btn btn-primary btn-sm" id="mechNext" style="margin-top:var(--space-md);background:var(--color-evolution)">
              ${current < shuffled.length - 1 ? 'Next' : 'See Results'}
            </button>
          `;

          document.getElementById('mechNext').addEventListener('click', () => {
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
      question: "What is gene flow?",
      options: [
        "Random changes in allele frequency",
        "Movement of alleles between populations due to migration",
        "Survival of the fittest",
        "Mutations in DNA"
      ],
      correct: 1,
      explanation: "Gene flow is the movement of alleles between populations caused by emigration and immigration."
    },
    {
      question: "How does gene flow affect populations?",
      options: [
        "Makes populations more different",
        "Has no effect on populations",
        "Makes populations more similar",
        "Always decreases genetic diversity"
      ],
      correct: 2,
      explanation: "Gene flow causes populations to become more similar as they share more alleles."
    },
    {
      question: "What is genetic drift?",
      options: [
        "The movement of organisms between populations",
        "Selection of the best-suited alleles",
        "Random changes in allele frequency in a population",
        "Intentional breeding for desired traits"
      ],
      correct: 2,
      explanation: "Genetic drift is a random change in allele frequencies, with the biggest effects in small populations."
    },
    {
      question: "Genetic drift has the biggest effect in:",
      options: [
        "Large populations",
        "Small populations",
        "Populations with no mutations",
        "Populations with high gene flow"
      ],
      correct: 1,
      explanation: "Genetic drift has the greatest impact in small populations, where random chance can dramatically change allele frequencies."
    },
    {
      question: "How does genetic drift affect populations?",
      options: [
        "Makes populations more similar",
        "Makes populations more different and can eliminate alleles",
        "Always increases genetic diversity",
        "Only affects large populations"
      ],
      correct: 1,
      explanation: "Genetic drift causes populations to become more different from each other and can randomly eliminate alleles."
    },
    {
      question: "What is the difference between gene flow and genetic drift?",
      options: [
        "Gene flow makes populations more similar; genetic drift makes them more different",
        "Gene flow is random; genetic drift is based on fitness",
        "They are the same thing",
        "Gene flow only affects plants; genetic drift only affects animals"
      ],
      correct: 0,
      explanation: "Gene flow (migration) makes populations more similar by sharing alleles. Genetic drift (random chance) makes populations more different."
    },
    {
      question: "Variation for natural selection in sexual reproduction comes from:",
      options: [
        "Only mutations",
        "Only crossing over",
        "Recombination, crossing over, and mutations",
        "Gene flow only"
      ],
      correct: 2,
      explanation: "In sexual reproduction, variation comes from recombination, crossing over, and mutations."
    },
    {
      question: "In asexual reproduction, the only source of variation is:",
      options: [
        "Crossing over",
        "Recombination",
        "Gene flow",
        "Mutations"
      ],
      correct: 3,
      explanation: "In asexual reproduction, mutations are the only source of genetic variation."
    },
    {
      question: "What is heterozygous advantage?",
      options: [
        "When homozygous dominant is the most fit",
        "When the heterozygous genotype has a survival advantage over both homozygous genotypes",
        "When recessive alleles are always beneficial",
        "When two populations merge"
      ],
      correct: 1,
      explanation: "Heterozygous advantage occurs when carriers (heterozygotes) are more fit than either homozygous genotype — like sickle cell carriers in malaria regions."
    },
    {
      question: "Sickle cell trait provides an advantage in regions with malaria because:",
      options: [
        "Homozygous sickle cell individuals are immune to malaria",
        "Heterozygous individuals (carriers) have some protection against malaria",
        "The sickle cell allele kills the malaria parasite",
        "Malaria only affects people without any sickle cell alleles"
      ],
      correct: 1,
      explanation: "Heterozygous individuals (HbAS) have some protection against malaria without the full effects of sickle cell disease — this is heterozygous advantage."
    },
    {
      question: "Recessive genes can 'hide' for many generations because:",
      options: [
        "They are always lethal",
        "Carriers (heterozygotes) don't show the recessive trait",
        "Recessive genes mutate frequently",
        "They only appear in males"
      ],
      correct: 1,
      explanation: "Carriers are heterozygous and don't show the recessive phenotype, so the allele can persist in a population without being selected against."
    },
    {
      question: "Which is an example of natural selection?",
      options: [
        "A flood randomly kills most of a population",
        "Seeds blowing to a neighboring field",
        "Antibiotic-resistant bacteria surviving and reproducing when antibiotics are used",
        "A small group founding a new population on an island"
      ],
      correct: 2,
      explanation: "Antibiotic resistance is natural selection: the environment (antibiotics) selects for resistant bacteria, which survive and reproduce."
    },
    {
      question: "How does antibiotic resistance develop in bacteria?",
      options: [
        "Bacteria learn to resist antibiotics",
        "Antibiotics cause mutations that make bacteria resistant",
        "Resistant bacteria survive antibiotics and reproduce, passing on resistance genes",
        "All bacteria are naturally resistant"
      ],
      correct: 2,
      explanation: "Some bacteria have random mutations for resistance. When antibiotics kill non-resistant bacteria, the resistant ones survive and multiply."
    },
    {
      question: "The grasshopper population data shows allele G frequency dropping from 0.85 to 0.6 between 1975-1980. This is most likely caused by:",
      options: [
        "Mutation",
        "Gene flow",
        "Selection against green grasshoppers",
        "Selection against yellow grasshoppers"
      ],
      correct: 2,
      explanation: "The frequency of the green allele (G) decreased, indicating selection against green grasshoppers during that period."
    },
    {
      question: "A biologist finds mouse-like creatures on an island — some brown, some white. After 20 years, some black ones appear. The black phenotype was introduced by:",
      options: [
        "Mutation",
        "Migration",
        "Random mating",
        "Chromosomal recombination"
      ],
      correct: 0,
      explanation: "Since the island is isolated (no migration), and the black allele is a new trait, it must have arisen from a mutation."
    },
    {
      question: "What consequences would natural selection have if every organism in a population were genetically identical?",
      options: [
        "The population would evolve faster",
        "All survive or all die — no differential selection possible",
        "Only the strongest would survive",
        "Mutations would stop occurring"
      ],
      correct: 1,
      explanation: "Without genetic variation, natural selection cannot act. If a threat arises, either all organisms can survive it or none can."
    },
    {
      question: "Epigenetics allows organisms to:",
      options: [
        "Change their DNA sequence rapidly",
        "Adjust gene expression to fit their environment without changing DNA code",
        "Create new genes in response to stress",
        "Eliminate harmful mutations instantly"
      ],
      correct: 1,
      explanation: "Epigenetic changes adjust gene expression (turning genes on/off) in response to the environment without altering the DNA sequence."
    },
    {
      question: "The Dutch Famine study showed that offspring of mothers who experienced famine had higher rates of heart disease and obesity. This is an example of:",
      options: [
        "Mutation",
        "Polygenic inheritance",
        "Epigenetic inheritance",
        "Natural selection"
      ],
      correct: 2,
      explanation: "The mothers' environmental experience (famine) affected gene expression in offspring through epigenetic changes, not DNA mutations."
    },
    {
      question: "How does the epigenome differ from the genome in terms of evolution?",
      options: [
        "The epigenome never changes",
        "The genome changes rapidly while the epigenome is stable",
        "The epigenome can change rapidly in response to environment; the genome changes slowly over many generations",
        "They change at the same rate"
      ],
      correct: 2,
      explanation: "The genome changes slowly through mutation and selection over many generations. The epigenome can change rapidly in response to environmental signals."
    },
    {
      question: "Which factor controls the development of coronary heart disease and obesity seen in children of the Dutch Famine?",
      options: [
        "Epigenetics",
        "Polygenics",
        "Mutation",
        "Natural selection"
      ],
      correct: 0,
      explanation: "Epigenetic changes from the mother's famine experience were passed to offspring, affecting their disease risk."
    }
  ];

  // ==========================================
  // Quiz Tab
  // ==========================================
  function initQuizTab() {
    quiz.render('quizContainer', quizQuestions, 'evolution');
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
    initSimulation();
    initMechChallenge();
    initQuizTab();
  }

  return { init };
})();
