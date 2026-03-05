/* ============================================
   Pedigrees Page — Interactive Features
   ============================================ */

window.PedigreePage = (function () {
  'use strict';

  const { quiz, progress } = GeneticsApp;

  // ==========================================
  // Pedigree Data Structures for Practice
  // ==========================================
  const practicePedigrees = [
    {
      id: 'albinism',
      title: 'Albinism (Autosomal Recessive)',
      description: 'Albinism causes a lack of pigment in skin and hair, resulting in a very pale appearance and white hair. Two unaffected parents can have affected children if both are carriers.',
      pattern: 'Autosomal Recessive',
      allele: { dominant: 'A', recessive: 'a', traitName: 'Albinism' },
      generations: [
        {
          individuals: [
            { id: 'I-1', sex: 'male', affected: false, genotype: 'Aa', x: 200, y: 60 },
            { id: 'I-2', sex: 'female', affected: false, genotype: 'Aa', x: 350, y: 60 }
          ],
          matings: [{ p1: 'I-1', p2: 'I-2' }]
        },
        {
          individuals: [
            { id: 'II-1', sex: 'female', affected: false, genotype: 'AA or Aa', x: 100, y: 200 },
            { id: 'II-2', sex: 'male', affected: false, genotype: 'Aa', x: 200, y: 200 },
            { id: 'II-3', sex: 'male', affected: true, genotype: 'aa', x: 300, y: 200 },
            { id: 'II-4', sex: 'female', affected: false, genotype: 'Aa', x: 400, y: 200 },
            { id: 'II-5', sex: 'male', affected: false, genotype: 'Aa', x: 500, y: 200 }
          ],
          matings: [{ p1: 'II-4', p2: 'II-5' }],
          parents: { matingIndex: 0, genIndex: 0 }
        },
        {
          individuals: [
            { id: 'III-1', sex: 'male', affected: false, genotype: 'Aa', x: 400, y: 340 },
            { id: 'III-2', sex: 'female', affected: true, genotype: 'aa', x: 500, y: 340 },
            { id: 'III-3', sex: 'male', affected: false, genotype: 'AA or Aa', x: 600, y: 340 }
          ],
          parents: { matingIndex: 0, genIndex: 1 }
        }
      ]
    },
    {
      id: 'achoo',
      title: 'ACHOO Syndrome (Autosomal Dominant)',
      description: 'ACHOO syndrome (sun sneezing) causes uncontrollable sneezing when exposed to bright light. It is an autosomal dominant trait — only one copy of the allele is needed.',
      pattern: 'Autosomal Dominant',
      allele: { dominant: 'A', recessive: 'a', traitName: 'ACHOO Syndrome' },
      generations: [
        {
          individuals: [
            { id: 'I-1', sex: 'male', affected: true, genotype: 'Aa', x: 200, y: 60 },
            { id: 'I-2', sex: 'female', affected: false, genotype: 'aa', x: 350, y: 60 }
          ],
          matings: [{ p1: 'I-1', p2: 'I-2' }]
        },
        {
          individuals: [
            { id: 'II-1', sex: 'male', affected: true, genotype: 'Aa', x: 100, y: 200 },
            { id: 'II-2', sex: 'female', affected: false, genotype: 'aa', x: 230, y: 200 },
            { id: 'II-3', sex: 'female', affected: false, genotype: 'aa', x: 350, y: 200 },
            { id: 'II-4', sex: 'male', affected: true, genotype: 'Aa', x: 480, y: 200 }
          ],
          matings: [
            { p1: 'II-1', p2: 'II-2' },
            { p1: 'II-3', p2: 'II-4' }
          ],
          parents: { matingIndex: 0, genIndex: 0 }
        },
        {
          individuals: [
            { id: 'III-1', sex: 'female', affected: true, genotype: 'Aa', x: 80, y: 340 },
            { id: 'III-2', sex: 'male', affected: false, genotype: 'aa', x: 180, y: 340 },
            { id: 'III-3', sex: 'female', affected: false, genotype: 'aa', x: 350, y: 340 },
            { id: 'III-4', sex: 'male', affected: true, genotype: 'Aa', x: 450, y: 340 },
            { id: 'III-5', sex: 'female', affected: true, genotype: 'Aa', x: 550, y: 340 }
          ],
          parents: { matingIndex: 0, genIndex: 1 }
        }
      ]
    },
    {
      id: 'colorblind',
      title: 'Red-Green Color Blindness (X-linked Recessive)',
      description: 'Red-green color blindness is an X-linked recessive trait. Males are more often affected (7-10% of men vs 0.5-1% of women) because they only have one X chromosome.',
      pattern: 'X-linked Recessive',
      allele: { dominant: 'X<sup>N</sup>', recessive: 'X<sup>n</sup>', traitName: 'Color Blindness' },
      generations: [
        {
          individuals: [
            { id: 'I-1', sex: 'male', affected: false, genotype: 'X<sup>N</sup>Y', x: 200, y: 60 },
            { id: 'I-2', sex: 'female', affected: false, carrier: true, genotype: 'X<sup>N</sup>X<sup>n</sup>', x: 350, y: 60 }
          ],
          matings: [{ p1: 'I-1', p2: 'I-2' }]
        },
        {
          individuals: [
            { id: 'II-1', sex: 'female', affected: false, genotype: 'X<sup>N</sup>X<sup>N</sup> or X<sup>N</sup>X<sup>n</sup>', x: 100, y: 200 },
            { id: 'II-2', sex: 'male', affected: true, genotype: 'X<sup>n</sup>Y', x: 230, y: 200 },
            { id: 'II-3', sex: 'female', affected: false, genotype: 'X<sup>N</sup>X<sup>N</sup> or X<sup>N</sup>X<sup>n</sup>', x: 360, y: 200 },
            { id: 'II-4', sex: 'male', affected: false, genotype: 'X<sup>N</sup>Y', x: 490, y: 200 }
          ],
          matings: [{ p1: 'II-3', p2: 'II-4' }],
          parents: { matingIndex: 0, genIndex: 0 }
        },
        {
          individuals: [
            { id: 'III-1', sex: 'male', affected: true, genotype: 'X<sup>n</sup>Y', x: 360, y: 340 },
            { id: 'III-2', sex: 'female', affected: false, genotype: 'X<sup>N</sup>X<sup>n</sup>', x: 490, y: 340 }
          ],
          parents: { matingIndex: 0, genIndex: 1 }
        }
      ]
    },
    {
      id: 'twitch',
      title: 'Fast-Twitch Muscles (Autosomal Dominant)',
      description: 'Fast-twitch (F) muscle type is dominant to slow-twitch (f). Individuals with at least one F allele have fast-twitch muscles.',
      pattern: 'Autosomal Dominant',
      allele: { dominant: 'F', recessive: 'f', traitName: 'Fast-Twitch Muscles' },
      generations: [
        {
          individuals: [
            { id: 'I-1', sex: 'male', affected: true, genotype: 'Ff', x: 200, y: 60 },
            { id: 'I-2', sex: 'female', affected: true, genotype: 'Ff', x: 350, y: 60 }
          ],
          matings: [{ p1: 'I-1', p2: 'I-2' }]
        },
        {
          individuals: [
            { id: 'II-1', sex: 'male', affected: true, genotype: 'Ff', x: 100, y: 200 },
            { id: 'II-2', sex: 'female', affected: false, genotype: 'ff', x: 230, y: 200 },
            { id: 'II-3', sex: 'female', affected: true, genotype: 'Ff', x: 370, y: 200 },
            { id: 'II-4', sex: 'male', affected: false, genotype: 'ff', x: 500, y: 200 }
          ],
          matings: [
            { p1: 'II-1', p2: 'II-2' },
            { p1: 'II-3', p2: 'II-4' }
          ],
          parents: { matingIndex: 0, genIndex: 0 }
        },
        {
          individuals: [
            { id: 'III-1', sex: 'male', affected: true, genotype: 'Ff', x: 100, y: 340 },
            { id: 'III-2', sex: 'female', affected: false, genotype: 'ff', x: 200, y: 340 },
            { id: 'III-3', sex: 'male', affected: true, genotype: 'Ff', x: 370, y: 340 },
            { id: 'III-4', sex: 'female', affected: false, genotype: 'ff', x: 470, y: 340 }
          ],
          parents: null
        }
      ]
    },
    {
      id: 'huntington',
      title: 'Huntington\'s Disease (Autosomal Dominant)',
      description: 'Huntington\'s disease is a neurodegenerative disorder that typically appears in middle age. It is autosomal dominant — only one copy of the allele (H) is needed to be affected.',
      pattern: 'Autosomal Dominant',
      allele: { dominant: 'H', recessive: 'h', traitName: 'Huntington\'s Disease' },
      generations: [
        {
          individuals: [
            { id: 'I-1', sex: 'male', affected: true, genotype: 'Hh', x: 275, y: 60 },
            { id: 'I-2', sex: 'female', affected: false, genotype: 'hh', x: 425, y: 60 }
          ],
          matings: [{ p1: 'I-1', p2: 'I-2' }]
        },
        {
          individuals: [
            { id: 'II-1', sex: 'female', affected: true, genotype: 'Hh', x: 200, y: 200 },
            { id: 'II-2', sex: 'male', affected: false, genotype: 'hh', x: 330, y: 200 },
            { id: 'II-3', sex: 'male', affected: false, genotype: 'hh', x: 450, y: 200 },
            { id: 'II-4', sex: 'female', affected: true, genotype: 'Hh', x: 560, y: 200 }
          ],
          matings: [{ p1: 'II-1', p2: 'II-2' }],
          parents: { matingIndex: 0, genIndex: 0 }
        },
        {
          individuals: [
            { id: 'III-1', sex: 'male', affected: true, genotype: 'Hh', x: 170, y: 340 },
            { id: 'III-2', sex: 'female', affected: false, genotype: 'hh', x: 270, y: 340 },
            { id: 'III-3', sex: 'male', affected: false, genotype: 'hh', x: 370, y: 340 }
          ],
          parents: { matingIndex: 0, genIndex: 1 }
        }
      ]
    }
  ];

  // ==========================================
  // Quiz Questions (from PDF review sections)
  // ==========================================
  const quizQuestions = [
    {
      question: "In a pedigree, what does a filled-in (shaded) symbol represent?",
      options: [
        "An unaffected individual",
        "An affected individual",
        "A carrier",
        "A deceased individual"
      ],
      correct: 1,
      explanation: "Filled/shaded symbols represent individuals who show the trait (affected)."
    },
    {
      question: "In a pedigree chart, circles represent:",
      options: [
        "Males",
        "Females",
        "Carriers",
        "Affected individuals"
      ],
      correct: 1,
      explanation: "Circles represent females. Squares represent males."
    },
    {
      question: "A horizontal line connecting a square and circle in a pedigree represents:",
      options: [
        "Siblings",
        "A mating/marriage",
        "Parent-child relationship",
        "Identical twins"
      ],
      correct: 1,
      explanation: "A horizontal line between a male (square) and female (circle) indicates a mating pair."
    },
    {
      question: "Roman numerals in a pedigree represent:",
      options: [
        "Individual identification numbers",
        "The number of children",
        "Generations",
        "Chromosome numbers"
      ],
      correct: 2,
      explanation: "Roman numerals (I, II, III) label generations. Arabic numbers identify individuals within each generation."
    },
    {
      question: "In humans, albinism causes a lack of pigment in the skin and hair. The pedigree shows two unaffected parents having an affected child. This condition would be best described as:",
      options: [
        "Autosomal dominant",
        "Autosomal recessive",
        "Sex-linked recessive",
        "Sex-linked dominant"
      ],
      correct: 1,
      explanation: "Two unaffected parents producing an affected child indicates a recessive trait. Since it affects males and females equally, it's autosomal recessive."
    },
    {
      question: "If a trait is autosomal recessive, two carrier parents (Aa x Aa) have what chance of producing an affected child?",
      options: [
        "0%",
        "25%",
        "50%",
        "100%"
      ],
      correct: 1,
      explanation: "Aa x Aa produces 1 AA : 2 Aa : 1 aa. Only aa (1/4 = 25%) is affected."
    },
    {
      question: "Which is a key characteristic of autosomal recessive pedigrees?",
      options: [
        "The trait appears in every generation",
        "Two unaffected parents can have affected children",
        "Only males are affected",
        "The trait is always lethal"
      ],
      correct: 1,
      explanation: "In autosomal recessive inheritance, two unaffected carrier parents (Aa) can produce affected children (aa)."
    },
    {
      question: "Which is a key characteristic of autosomal dominant pedigrees?",
      options: [
        "Trait skips generations",
        "Two unaffected parents have affected children",
        "At least one parent must be affected for children to be affected",
        "Only females are affected"
      ],
      correct: 2,
      explanation: "In autosomal dominant inheritance, the trait does NOT skip generations — at least one parent must be affected."
    },
    {
      question: "In X-linked recessive pedigrees, which of the following is TRUE?",
      options: [
        "Affected fathers pass the trait to all sons",
        "Males and females are equally affected",
        "Males are more often affected than females",
        "The trait never skips generations"
      ],
      correct: 2,
      explanation: "Males are more often affected because they only have one X chromosome. Affected fathers do NOT pass to sons (sons get Y from father)."
    },
    {
      question: "A female is born color blind (X-linked recessive). What must be true about her father?",
      options: [
        "He is unaffected",
        "He is a carrier",
        "He is color blind",
        "His genotype cannot be determined"
      ],
      correct: 2,
      explanation: "A color blind female is X<sup>n</sup>X<sup>n</sup>. She gets one X<sup>n</sup> from her father, so he must be X<sup>n</sup>Y (color blind)."
    },
    {
      question: "ACHOO syndrome (sun sneezing) shows the following pedigree pattern: an affected father has both affected and unaffected children. What inheritance pattern is this?",
      options: [
        "Autosomal recessive",
        "Autosomal dominant",
        "X-linked recessive",
        "X-linked dominant"
      ],
      correct: 1,
      explanation: "ACHOO syndrome is autosomal dominant. The trait appears in every generation, and an affected parent can pass it to roughly half of their children."
    },
    {
      question: "In a pedigree, a half-filled symbol indicates:",
      options: [
        "An affected individual",
        "An unaffected individual",
        "A carrier of a recessive trait",
        "An individual whose status is unknown"
      ],
      correct: 2,
      explanation: "Half-filled symbols represent carriers — individuals who carry one copy of a recessive allele but don't show the trait."
    },
    {
      question: "The fast-twitch muscle pedigree shows Fast twitch (F) is dominant to slow twitch (f). Two fast-twitch parents (Ff x Ff) have a slow-twitch child. What is that child's genotype?",
      options: [
        "FF",
        "Ff",
        "ff",
        "XFXf"
      ],
      correct: 2,
      explanation: "Slow-twitch is recessive, so the child must be homozygous recessive (ff)."
    },
    {
      question: "What are the genotypes of the parents in generation II of the ACHOO pedigree, if parent 2 is affected (Aa) and parent 3 is unaffected (aa)?",
      options: [
        "Aa and aa",
        "Aa and AA",
        "aa and AA",
        "Aa and Aa"
      ],
      correct: 0,
      explanation: "An affected parent with ACHOO (autosomal dominant) is Aa. An unaffected parent is aa."
    },
    {
      question: "If individuals 7 (carrier female) and 8 (color blind male) had a daughter that was unaffected, what would her genotype be?",
      options: [
        "X<sup>N</sup>X<sup>N</sup>",
        "X<sup>N</sup>X<sup>n</sup>",
        "X<sup>n</sup>X<sup>n</sup>",
        "X<sup>n</sup>Y"
      ],
      correct: 1,
      explanation: "Mother (X<sup>N</sup>X<sup>n</sup>) can pass X<sup>N</sup> or X<sup>n</sup>. Father (X<sup>n</sup>Y) passes X<sup>n</sup>. An unaffected daughter must be X<sup>N</sup>X<sup>n</sup> (carrier)."
    },
    {
      question: "How can you distinguish an autosomal recessive from an X-linked recessive trait in a pedigree?",
      options: [
        "Autosomal recessive only affects females",
        "X-linked recessive shows equal frequency in males and females",
        "X-linked recessive shows more affected males; autosomal affects both sexes equally",
        "There is no way to distinguish them"
      ],
      correct: 2,
      explanation: "X-linked recessive traits affect males more frequently since they only need one copy of the recessive allele. Autosomal recessive affects both sexes equally."
    },
    {
      question: "In a pedigree for X-linked dominant inheritance, an affected father will pass the trait to:",
      options: [
        "All sons only",
        "All daughters only",
        "All children",
        "No children"
      ],
      correct: 1,
      explanation: "An affected father (X<sup>A</sup>Y) passes his X to all daughters and Y to all sons. So all daughters will be affected, no sons will inherit from him."
    },
    {
      question: "Two parents are both unaffected, but they have an affected son and an unaffected daughter. What is the most likely inheritance pattern?",
      options: [
        "Autosomal dominant",
        "Autosomal recessive",
        "X-linked dominant",
        "Y-linked"
      ],
      correct: 1,
      explanation: "Two unaffected parents having affected children = recessive trait. With limited info (only one affected child), autosomal recessive is most likely, though X-linked recessive is also possible."
    },
    {
      question: "What is the first step in analyzing a pedigree?",
      options: [
        "Assign genotypes to all individuals",
        "Determine if the trait is dominant or recessive",
        "Count the number of generations",
        "Identify which individuals are carriers"
      ],
      correct: 1,
      explanation: "The first step is to determine whether the trait is dominant or recessive by checking if unaffected parents can have affected children (recessive) or not (dominant)."
    },
    {
      question: "A trait that appears in every generation of a pedigree is most likely:",
      options: [
        "Recessive",
        "Dominant",
        "X-linked recessive",
        "Mitochondrial"
      ],
      correct: 1,
      explanation: "Dominant traits don't skip generations — at least one parent is always affected when children are affected."
    }
  ];

  // ==========================================
  // Practice Tab — Interactive Pedigree Viewer
  // ==========================================
  function initPracticeTab() {
    const nav = document.getElementById('practicePedNav');
    const area = document.getElementById('practicePedArea');
    if (!nav || !area) return;

    nav.innerHTML = practicePedigrees.map((p, i) => `
      <button class="preset-btn ${i === 0 ? 'active' : ''}" data-ped="${p.id}" style="border-color: ${i === 0 ? 'var(--color-pedigree)' : ''}">
        <strong>${p.title}</strong>
        <span>${p.pattern}</span>
      </button>
    `).join('');

    function renderPedigree(ped) {
      const revealedSet = new Set();
      const svgWidth = 700;
      const svgHeight = 420;
      const symbolSize = 22;

      let html = `
        <div class="ped-practice-container" style="margin-top:var(--space-lg)">
          <div class="concept-box ped-accent">
            <h3>${ped.title}</h3>
            <p>${ped.description}</p>
            <p style="margin-top:var(--space-sm)"><strong>Inheritance Pattern:</strong> <span class="key-term ped-term">${ped.pattern}</span></p>
          </div>

          <div class="ped-svg-wrapper">
            <svg id="practiceSvg" viewBox="0 0 ${svgWidth} ${svgHeight}" class="ped-practice-svg">
              <style>
                .ped-ind { cursor: pointer; }
                .ped-ind:hover .ped-shape { filter: brightness(0.85); }
                .ped-genotype { font-size: 13px; font-family: -apple-system, sans-serif; text-anchor: middle; fill: #64748b; pointer-events: none; }
                .ped-genotype.revealed { fill: var(--color-pedigree-dark, #6d28d9); font-weight: 600; }
                .ped-gen-label { font-size: 14px; font-weight: 700; fill: #94a3b8; font-family: serif; }
                .ped-connector { stroke: #94a3b8; stroke-width: 2; fill: none; }
              </style>
      `;

      // Draw generation labels
      const genYs = [60, 200, 340];
      ['I', 'II', 'III'].forEach((label, i) => {
        if (i < ped.generations.length) {
          html += `<text x="30" y="${genYs[i] + 5}" class="ped-gen-label">${label}</text>`;
        }
      });

      // Collect all individuals for lookup
      const allIndividuals = {};
      ped.generations.forEach(gen => {
        gen.individuals.forEach(ind => {
          allIndividuals[ind.id] = ind;
        });
      });

      // Draw mating lines and offspring lines
      ped.generations.forEach((gen, gi) => {
        if (gen.matings) {
          gen.matings.forEach(mating => {
            const p1 = allIndividuals[mating.p1];
            const p2 = allIndividuals[mating.p2];
            if (p1 && p2) {
              // Horizontal mating line
              html += `<line x1="${p1.x + symbolSize}" y1="${p1.y}" x2="${p2.x - symbolSize}" y2="${p2.y}" class="ped-connector" />`;

              // Vertical line down to offspring level
              const midX = (p1.x + p2.x) / 2;
              const nextGen = ped.generations[gi + 1];
              if (nextGen) {
                const childY = nextGen.individuals[0].y;
                html += `<line x1="${midX}" y1="${p1.y}" x2="${midX}" y2="${childY - symbolSize - 15}" class="ped-connector" />`;

                // Find children of this mating (simple: all individuals in next gen that are under the range)
                const children = nextGen.individuals;
                if (children.length > 1) {
                  const leftChild = children[0];
                  const rightChild = children[children.length - 1];
                  // Sibship line
                  html += `<line x1="${leftChild.x}" y1="${childY - symbolSize - 15}" x2="${rightChild.x}" y2="${childY - symbolSize - 15}" class="ped-connector" />`;
                  // Individual drop lines
                  children.forEach(c => {
                    html += `<line x1="${c.x}" y1="${childY - symbolSize - 15}" x2="${c.x}" y2="${childY - symbolSize}" class="ped-connector" />`;
                  });
                } else if (children.length === 1) {
                  html += `<line x1="${midX}" y1="${childY - symbolSize - 15}" x2="${children[0].x}" y2="${childY - symbolSize}" class="ped-connector" />`;
                }
              }
            }
          });
        }
      });

      // Draw individuals
      ped.generations.forEach(gen => {
        gen.individuals.forEach(ind => {
          html += `<g class="ped-ind" data-id="${ind.id}">`;

          if (ind.sex === 'male') {
            html += `<rect class="ped-shape" x="${ind.x - symbolSize}" y="${ind.y - symbolSize}" width="${symbolSize * 2}" height="${symbolSize * 2}"
              fill="${ind.affected ? '#1e293b' : '#ffffff'}" stroke="#1e293b" stroke-width="2.5" rx="2" />`;
          } else {
            html += `<circle class="ped-shape" cx="${ind.x}" cy="${ind.y}" r="${symbolSize}"
              fill="${ind.affected ? '#1e293b' : (ind.carrier ? 'url(#carrierGrad)' : '#ffffff')}" stroke="#1e293b" stroke-width="2.5" />`;
            if (ind.carrier && !ind.affected) {
              html += `<path d="M${ind.x} ${ind.y} L${ind.x} ${ind.y - symbolSize} A${symbolSize} ${symbolSize} 0 0 1 ${ind.x} ${ind.y + symbolSize} Z" fill="#1e293b" />`;
            }
          }

          // Genotype label (hidden initially)
          html += `<text x="${ind.x}" y="${ind.y + symbolSize + 18}" class="ped-genotype" data-genotype="${ind.id}">?</text>`;

          // ID label
          html += `<text x="${ind.x}" y="${ind.y - symbolSize - 6}" style="font-size:11px;text-anchor:middle;fill:#94a3b8;font-family:sans-serif">${ind.id}</text>`;

          html += `</g>`;
        });
      });

      html += `
            </svg>
          </div>

          <div style="display:flex;gap:var(--space-sm);flex-wrap:wrap;justify-content:center;margin-top:var(--space-md)">
            <button class="btn btn-primary btn-sm" id="revealAllBtn" style="background:var(--color-pedigree)">Reveal All Genotypes</button>
            <button class="btn btn-secondary btn-sm" id="hideAllBtn">Hide All Genotypes</button>
          </div>
          <p class="text-muted text-center mt-sm" style="font-size:0.8125rem">Click any individual to reveal their genotype</p>

          <div class="ped-legend" style="margin-top:var(--space-lg)">
            <div class="ped-legend-row">
              <svg width="24" height="24"><rect x="2" y="2" width="20" height="20" fill="none" stroke="#1e293b" stroke-width="2"/></svg>
              <span>Unaffected Male</span>
            </div>
            <div class="ped-legend-row">
              <svg width="24" height="24"><circle cx="12" cy="12" r="10" fill="none" stroke="#1e293b" stroke-width="2"/></svg>
              <span>Unaffected Female</span>
            </div>
            <div class="ped-legend-row">
              <svg width="24" height="24"><rect x="2" y="2" width="20" height="20" fill="#1e293b" stroke="#1e293b" stroke-width="2"/></svg>
              <span>Affected Male</span>
            </div>
            <div class="ped-legend-row">
              <svg width="24" height="24"><circle cx="12" cy="12" r="10" fill="#1e293b" stroke="#1e293b" stroke-width="2"/></svg>
              <span>Affected Female</span>
            </div>
          </div>
        </div>
      `;

      area.innerHTML = html;

      // Click handlers for individuals
      area.querySelectorAll('.ped-ind').forEach(g => {
        g.addEventListener('click', () => {
          const id = g.dataset.id;
          const textEl = area.querySelector(`[data-genotype="${id}"]`);
          if (!textEl) return;
          const ind = allIndividuals[id];
          if (revealedSet.has(id)) {
            textEl.textContent = '?';
            textEl.classList.remove('revealed');
            revealedSet.delete(id);
          } else {
            textEl.innerHTML = ind.genotype;
            textEl.classList.add('revealed');
            revealedSet.add(id);
          }
        });
      });

      // Reveal all
      area.querySelector('#revealAllBtn').addEventListener('click', () => {
        ped.generations.forEach(gen => {
          gen.individuals.forEach(ind => {
            const textEl = area.querySelector(`[data-genotype="${ind.id}"]`);
            if (textEl) {
              textEl.innerHTML = ind.genotype;
              textEl.classList.add('revealed');
              revealedSet.add(ind.id);
            }
          });
        });
      });

      // Hide all
      area.querySelector('#hideAllBtn').addEventListener('click', () => {
        area.querySelectorAll('.ped-genotype').forEach(el => {
          el.textContent = '?';
          el.classList.remove('revealed');
        });
        revealedSet.clear();
      });
    }

    // Render first pedigree
    renderPedigree(practicePedigrees[0]);

    // Nav click handlers
    nav.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        nav.querySelectorAll('.preset-btn').forEach(b => {
          b.classList.remove('active');
          b.style.borderColor = '';
        });
        btn.classList.add('active');
        btn.style.borderColor = 'var(--color-pedigree)';
        const ped = practicePedigrees.find(p => p.id === btn.dataset.ped);
        if (ped) renderPedigree(ped);
      });
    });
  }

  // ==========================================
  // Build Tab — Pedigree Builder
  // ==========================================
  function initBuildTab() {
    const canvas = document.getElementById('builderCanvas');
    if (!canvas) return;

    const SYMBOL_SIZE = 22;
    const GRID_SNAP = 25; // snap-to-grid interval
    const GEN_ROWS = [60, 185, 310, 435]; // generation guide Y positions

    const state = {
      tool: null,
      individuals: [],
      connections: [],
      nextId: 1,
      connectFirst: null,
      dragTarget: null,
      dragOffset: { x: 0, y: 0 },
      history: [], // undo stack
      labelInput: null // active inline label input
    };

    function snap(v) {
      return Math.round(v / GRID_SNAP) * GRID_SNAP;
    }

    function pushUndo() {
      state.history.push({
        individuals: state.individuals.map(i => ({ ...i })),
        connections: state.connections.map(c => ({ ...c })),
        nextId: state.nextId
      });
      if (state.history.length > 40) state.history.shift();
    }

    function undo() {
      if (!state.history.length) return;
      const prev = state.history.pop();
      state.individuals = prev.individuals;
      state.connections = prev.connections;
      state.nextId = prev.nextId;
      state.connectFirst = null;
      redraw();
    }

    function getSvgCoords(e) {
      const rect = canvas.getBoundingClientRect();
      const svgBox = canvas.viewBox.baseVal;
      const scaleX = svgBox.width / rect.width;
      const scaleY = svgBox.height / rect.height;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY
      };
    }

    function setTool(toolName) {
      closeLabel();
      state.tool = state.tool === toolName ? null : toolName;
      state.connectFirst = null;
      document.querySelectorAll('.ped-tool-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.tool === state.tool);
      });
      updateCursor();
      redraw();
    }

    function updateCursor() {
      canvas.style.cursor = (state.tool === 'male' || state.tool === 'female') ? 'crosshair'
        : (state.tool === 'mate' || state.tool === 'child') ? 'pointer'
          : (state.tool === 'delete') ? 'not-allowed'
            : (state.tool === 'toggle' || state.tool === 'carrier' || state.tool === 'label') ? 'pointer'
              : 'grab';
    }

    // Toolbar buttons
    document.querySelectorAll('.ped-tool-btn').forEach(btn => {
      btn.addEventListener('click', () => setTool(btn.dataset.tool));
    });

    // Undo button
    const undoBtn = document.getElementById('builderUndo');
    if (undoBtn) undoBtn.addEventListener('click', undo);

    // Keyboard undo
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        const activeTab = document.getElementById('tab-build');
        if (activeTab && activeTab.classList.contains('active')) {
          e.preventDefault();
          undo();
        }
      }
    });

    document.getElementById('builderClear').addEventListener('click', () => {
      if (state.individuals.length === 0) return;
      pushUndo();
      state.individuals = [];
      state.connections = [];
      state.nextId = 1;
      state.connectFirst = null;
      redraw();
    });

    document.getElementById('builderExport').addEventListener('click', () => {
      const svgData = canvas.outerHTML;
      const blob = new Blob([svgData], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'pedigree.svg';
      a.click();
      URL.revokeObjectURL(url);
    });

    function handleCanvasAction(e) {
      e.preventDefault();
      closeLabel();
      const { x, y } = getSvgCoords(e);

      if (state.tool === 'male' || state.tool === 'female') {
        pushUndo();
        state.individuals.push({
          id: state.nextId++,
          sex: state.tool,
          affected: false,
          carrier: false,
          label: '',
          x: snap(x),
          y: snap(y)
        });
        redraw();
        return;
      }

      const clicked = findElementAt(x, y);
      if (!clicked) {
        // Clicked empty space
        if (state.connectFirst && (state.tool === 'mate' || state.tool === 'child')) {
          // Auto-create a new individual (default male) and connect them
          pushUndo();
          const newInd = {
            id: state.nextId++,
            sex: 'male',
            affected: false,
            carrier: false,
            label: '',
            x: snap(x),
            y: snap(y)
          };
          state.individuals.push(newInd);

          if (state.connectFirst.type === 'mating') {
            // We're connecting a mating line to a new child
            // The convention in state.connections is from: parent to: child
            // To be safe, just use the 'from' of the mating as the nominal parent. 
            // The drawing logic will see they are mated.
            state.connections.push({
              from: state.connectFirst.from,
              to: newInd.id,
              type: 'child'
            });
          } else {
            state.connections.push({
              from: state.connectFirst.id,
              to: newInd.id,
              type: state.tool
            });
          }
          state.connectFirst = null;
          redraw();
        } else if (state.connectFirst) {
          // Deselect
          state.connectFirst = null;
          redraw();
        }
        return;
      }

      if (state.tool === 'toggle') {
        if (clicked.type === 'mating') return; // Can't toggle a mating line
        pushUndo();
        clicked.affected = !clicked.affected;
        if (clicked.affected) clicked.carrier = false;
        redraw();
      } else if (state.tool === 'carrier') {
        if (clicked.type === 'mating') return;
        pushUndo();
        if (!clicked.affected) {
          clicked.carrier = !clicked.carrier;
          redraw();
        }
      } else if (state.tool === 'label') {
        if (clicked.type === 'mating') return;
        showLabelInput(clicked);
      } else if (state.tool === 'delete') {
        pushUndo();
        if (clicked.type === 'mating') {
          // Delete this specific mating connection
          state.connections = state.connections.filter(c => !(c.type === 'mate' && c.from === clicked.from && c.to === clicked.to));
        } else {
          state.individuals = state.individuals.filter(i => i.id !== clicked.id);
          state.connections = state.connections.filter(c => c.from !== clicked.id && c.to !== clicked.id);
        }
        redraw();
      } else if (state.tool === 'mate') {
        if (clicked.type === 'mating') return; // Can't mate a mating line
        if (!state.connectFirst) {
          state.connectFirst = clicked;
          redraw();
        } else {
          if (state.connectFirst.id !== clicked.id && state.connectFirst.type !== 'mating') {
            pushUndo();
            state.connections.push({
              from: state.connectFirst.id,
              to: clicked.id,
              type: state.tool
            });
          }
          state.connectFirst = null;
          redraw();
        }
      } else if (state.tool === 'child') {
        if (!state.connectFirst) {
          state.connectFirst = clicked;
          redraw();
        } else {
          // Don't connect an individual to itself, or a mating line to a mating line
          if (state.connectFirst !== clicked && clicked.type !== 'mating') {
            // Prevent forming a loop or drawing a bracket above if the child is above/level with parent
            const childY = clicked.y;
            const parentY = state.connectFirst.type === 'mating' ? state.connectFirst.y : state.connectFirst.y;
            if (childY > parentY + 20) {
              pushUndo();
              const parentId = state.connectFirst.type === 'mating' ? state.connectFirst.from : state.connectFirst.id;
              state.connections.push({
                from: parentId,
                to: clicked.id,
                type: state.tool
              });
            }
          }
          state.connectFirst = null;
          redraw();
        }
      }
    }

    // Inline label input (replaces prompt())
    function showLabelInput(ind) {
      closeLabel();
      const wrapper = canvas.parentElement;
      const rect = canvas.getBoundingClientRect();
      const svgBox = canvas.viewBox.baseVal;
      const scaleX = rect.width / svgBox.width;
      const scaleY = rect.height / svgBox.height;

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'ped-label-input';
      input.value = ind.label || '';
      input.placeholder = 'e.g. Aa';
      input.style.position = 'absolute';
      input.style.left = (ind.x * scaleX - 36) + 'px';
      input.style.top = ((ind.y + SYMBOL_SIZE + 6) * scaleY) + 'px';
      input.style.width = '72px';
      input.style.textAlign = 'center';
      input.style.fontSize = '13px';
      input.style.fontWeight = '600';
      input.style.padding = '2px 4px';
      input.style.border = '2px solid var(--color-pedigree)';
      input.style.borderRadius = '4px';
      input.style.zIndex = '10';
      input.style.background = 'var(--color-surface, #fff)';
      input.style.color = 'var(--color-text, #0f172a)';

      function commit() {
        pushUndo();
        ind.label = input.value.trim();
        closeLabel();
        redraw();
      }

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') commit();
        if (e.key === 'Escape') { closeLabel(); redraw(); }
      });
      input.addEventListener('blur', commit);

      wrapper.style.position = 'relative';
      wrapper.appendChild(input);
      state.labelInput = input;
      requestAnimationFrame(() => input.focus());
    }

    function closeLabel() {
      if (state.labelInput) {
        state.labelInput.remove();
        state.labelInput = null;
      }
    }

    // Mouse events
    canvas.addEventListener('click', handleCanvasAction);

    // Touch events
    canvas.addEventListener('touchend', (e) => {
      if (e.touches.length === 0 && e.changedTouches.length === 1) {
        // Simulate coordinates from changedTouches for click
        const touch = e.changedTouches[0];
        const synth = { preventDefault() { }, touches: [touch], clientX: touch.clientX, clientY: touch.clientY };
        handleCanvasAction(synth);
      }
    });

    // Drag support (mouse + touch)
    let dragging = false;

    function startDrag(e) {
      if (state.tool) return; // Only drag when no tool selected
      const { x, y } = getSvgCoords(e);
      const clicked = findElementAt(x, y);
      if (clicked && clicked.type !== 'mating') {
        dragging = true;
        state.dragTarget = clicked;
        state.dragOffset = { x: x - clicked.x, y: y - clicked.y };
        canvas.style.cursor = 'grabbing';
        pushUndo();
        e.preventDefault();
      }
    }

    function moveDrag(e) {
      if (!dragging || !state.dragTarget) return;
      e.preventDefault();
      const { x, y } = getSvgCoords(e);
      state.dragTarget.x = snap(x - state.dragOffset.x);
      state.dragTarget.y = snap(y - state.dragOffset.y);
      redraw();
    }

    function endDrag() {
      if (dragging) {
        dragging = false;
        state.dragTarget = null;
        updateCursor();
      }
    }

    canvas.addEventListener('mousedown', startDrag);
    canvas.addEventListener('mousemove', moveDrag);
    canvas.addEventListener('mouseup', endDrag);
    canvas.addEventListener('mouseleave', endDrag);

    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) startDrag(e);
    }, { passive: false });
    canvas.addEventListener('touchmove', (e) => {
      if (e.touches.length === 1) moveDrag(e);
    }, { passive: false });
    canvas.addEventListener('touchend', endDrag);
    canvas.addEventListener('touchcancel', endDrag);

    function findElementAt(x, y) {
      const threshold = SYMBOL_SIZE + 8;
      // 1. Check individuals
      const ind = state.individuals.find(i =>
        Math.abs(i.x - x) < threshold && Math.abs(i.y - y) < threshold
      );
      if (ind) return ind;

      // 2. Check mating lines (midpoints)
      const matings = state.connections.filter(c => c.type === 'mate');
      for (const m of matings) {
        const p1 = state.individuals.find(i => i.id === m.from);
        const p2 = state.individuals.find(i => i.id === m.to);
        if (p1 && p2) {
          const midX = (p1.x + p2.x) / 2;
          const midY = (p1.y + p2.y) / 2;
          // Use slightly larger hit area for the mating line
          if (Math.abs(midX - x) < threshold * 1.5 && Math.abs(midY - y) < threshold) {
            return { type: 'mating', from: m.from, to: m.to, x: midX, y: midY };
          }
        }
      }
      return null;
    }

    function redraw() {
      const fillColor = getComputedStyle(document.documentElement).getPropertyValue('--ped-symbol-fill').trim() || '#1e293b';
      const emptyFill = getComputedStyle(document.documentElement).getPropertyValue('--ped-symbol-empty').trim() || '#ffffff';
      let svg = '';

      // Generation guide lines
      svg += '<g class="ped-guides" opacity="0.15">';
      GEN_ROWS.forEach((gy, i) => {
        svg += `<line x1="50" y1="${gy}" x2="870" y2="${gy}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="6 4" />`;
        svg += `<text x="20" y="${gy + 5}" style="font-size:13px;font-weight:700;fill:#94a3b8;font-family:serif">${['I', 'II', 'III', 'IV'][i]}</text>`;
      });
      svg += '</g>';

      // Draw connections
      const indMap = {};
      state.individuals.forEach(i => { indMap[i.id] = i; });

      // 1. First Pass: Find all matings & draw mating lines
      const matings = state.connections.filter(c => c.type === 'mate');
      const childrenConns = state.connections.filter(c => c.type === 'child');

      matings.forEach(conn => {
        const from = indMap[conn.from];
        const to = indMap[conn.to];
        if (!from || !to) return;

        const leftInd = from.x <= to.x ? from : to;
        const rightInd = from.x <= to.x ? to : from;
        svg += `<line x1="${leftInd.x + SYMBOL_SIZE}" y1="${leftInd.y}" x2="${rightInd.x - SYMBOL_SIZE}" y2="${rightInd.y}" stroke="#94a3b8" stroke-width="2" />`;
      });

      // 2. Second Pass: Draw children lines dropping from matings
      childrenConns.forEach(conn => {
        const parent = indMap[conn.from];
        const child = indMap[conn.to];
        if (!parent || !child) return;

        // Try to find if this parent is mated to anyone
        const parentMating = matings.find(m => m.from === parent.id || m.to === parent.id);

        let startX = parent.x;
        let startY = parent.y; // Default: drop from center of parent

        // Find the specific mating this child belongs to
        // If the user clicked a mating line, conn.from is one of the parents.
        // We find the mating they share.
        let targetMating = null;
        if (parentMating) {
          // If there are multiple matings, ideally we'd know which one.
          // For now, if we clicked a mating line, we can check if it matches.
          // Since we just auto-link to ONE of the parents, try to find the mating that involves parent.
          targetMating = parentMating;
        }

        if (targetMating) {
          const mateObj = indMap[targetMating.from === parent.id ? targetMating.to : targetMating.from];
          if (mateObj) {
            // Drop from the exact midpoint of the mating line
            startX = (parent.x + mateObj.x) / 2;
            startY = (parent.y + mateObj.y) / 2;
          }
        }

        const dropY = child.y - SYMBOL_SIZE - 15; // standard drop elbow

        svg += `<path d="M${startX} ${startY} L${startX} ${dropY} L${child.x} ${dropY} L${child.x} ${child.y - SYMBOL_SIZE}" stroke="#94a3b8" stroke-width="2" fill="none" />`;
      });

      // Highlight active connection target if it's a mating line
      if (state.connectFirst && state.connectFirst.type === 'mating') {
        svg += `<circle cx="${state.connectFirst.x}" cy="${state.connectFirst.y}" r="8" fill="#8b5cf6" opacity="0.8" />`;
      }

      // Draw individuals
      state.individuals.forEach(ind => {
        const isSelected = state.connectFirst && state.connectFirst.id === ind.id && state.connectFirst.type !== 'mating';
        const strokeColor = isSelected ? '#8b5cf6' : fillColor;
        const strokeWidth = isSelected ? '4' : '2.5';

        svg += `<g data-build-id="${ind.id}" style="cursor:${state.tool ? 'pointer' : 'grab'}">`;

        const fill = ind.affected ? fillColor : emptyFill;

        if (ind.sex === 'male') {
          svg += `<rect class="build-shape" x="${ind.x - SYMBOL_SIZE}" y="${ind.y - SYMBOL_SIZE}" width="${SYMBOL_SIZE * 2}" height="${SYMBOL_SIZE * 2}" fill="${fill}" stroke="${strokeColor}" stroke-width="${strokeWidth}" rx="2" />`;
          if (ind.carrier && !ind.affected) {
            svg += `<rect x="${ind.x - SYMBOL_SIZE}" y="${ind.y - SYMBOL_SIZE}" width="${SYMBOL_SIZE}" height="${SYMBOL_SIZE * 2}" fill="${fillColor}" stroke="none" />`;
          }
        } else {
          svg += `<circle class="build-shape" cx="${ind.x}" cy="${ind.y}" r="${SYMBOL_SIZE}" fill="${fill}" stroke="${strokeColor}" stroke-width="${strokeWidth}" />`;
          if (ind.carrier && !ind.affected) {
            svg += `<path d="M${ind.x} ${ind.y} L${ind.x} ${ind.y - SYMBOL_SIZE} A${SYMBOL_SIZE} ${SYMBOL_SIZE} 0 0 1 ${ind.x} ${ind.y + SYMBOL_SIZE} Z" fill="${fillColor}" />`;
          }
        }

        // Label
        if (ind.label) {
          svg += `<text x="${ind.x}" y="${ind.y + SYMBOL_SIZE + 16}" style="font-size:12px;text-anchor:middle;fill:var(--color-pedigree-dark, #6d28d9);font-weight:600;font-family:sans-serif">${ind.label}</text>`;
        }

        svg += `</g>`;
      });

      // Status text for connect mode
      if (state.connectFirst && (state.tool === 'mate' || state.tool === 'child')) {
        svg += `<text x="450" y="490" style="font-size:13px;text-anchor:middle;fill:var(--color-pedigree);font-weight:600;font-family:sans-serif">Click the second individual to connect</text>`;
      }

      canvas.innerHTML = svg;
    }

    updateCursor();
    redraw();
  }

  // ==========================================
  // Quiz Tab
  // ==========================================
  function initQuizTab() {
    quiz.render('quizContainer', quizQuestions, 'pedigree');
  }

  // ==========================================
  // Initialize
  // ==========================================
  function init() {
    initPracticeTab();
    initBuildTab();
    initQuizTab();
  }

  return { init };
})();
