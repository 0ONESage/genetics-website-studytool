/* ============================================
   Genetics Teaching Website — Shared Utilities
   ============================================ */

window.GeneticsApp = (function() {
  'use strict';

  // ==========================================
  // Progress Tracker (localStorage)
  // ==========================================
  const progress = {
    _key: 'genetics_progress',

    _load() {
      try {
        return JSON.parse(localStorage.getItem(this._key)) || {};
      } catch { return {}; }
    },

    _save(data) {
      localStorage.setItem(this._key, JSON.stringify(data));
    },

    get(topic, section) {
      const data = this._load();
      if (section) {
        return (data[topic] && data[topic][section]) || false;
      }
      return data[topic] || {};
    },

    set(topic, section, value) {
      const data = this._load();
      if (!data[topic]) data[topic] = {};
      data[topic][section] = value;
      this._save(data);
      this._dispatchUpdate();
    },

    getTopicPercent(topic) {
      const sections = this.getTopicSections(topic);
      if (!sections.length) return 0;
      const data = this._load();
      const topicData = data[topic] || {};
      const completed = sections.filter(s => topicData[s] === true).length;
      return Math.round((completed / sections.length) * 100);
    },

    getTopicSections(topic) {
      const sectionMap = {
        punnett: ['learn-laws', 'learn-vocab', 'learn-walkthrough', 'practice', 'patterns', 'quiz'],
        pedigree: ['learn', 'practice', 'build', 'quiz'],
        karyotype: ['learn', 'practice', 'abnormalities', 'quiz'],
        dna: ['learn', 'base-pairing', 'mutations', 'quiz'],
        mitosis: ['learn', 'phases', 'comparison', 'quiz'],
        evolution: ['learn', 'mechanisms', 'quiz'],
        advances: ['learn', 'crispr', 'pcr', 'quiz'],
        review: ['flashcards', 'quiz']
      };
      return sectionMap[topic] || [];
    },

    getOverallPercent() {
      const topics = ['punnett', 'pedigree', 'karyotype', 'dna', 'mitosis', 'evolution', 'advances', 'review'];
      let total = 0, completed = 0;
      topics.forEach(t => {
        const sections = this.getTopicSections(t);
        total += sections.length;
        const data = this._load();
        const td = data[t] || {};
        completed += sections.filter(s => td[s] === true).length;
      });
      return total ? Math.round((completed / total) * 100) : 0;
    },

    saveQuizScore(topic, score, total, mode) {
      const data = this._load();
      if (!data._quizScores) data._quizScores = {};
      if (!data._quizScores[topic]) data._quizScores[topic] = [];
      data._quizScores[topic].push({
        score, total, mode,
        date: new Date().toISOString(),
        percent: Math.round((score / total) * 100)
      });
      this._save(data);
      // Mark quiz section complete if >=70%
      if (score / total >= 0.7) {
        this.set(topic, 'quiz', true);
      }
    },

    getQuizScores(topic) {
      const data = this._load();
      return (data._quizScores && data._quizScores[topic]) || [];
    },

    _dispatchUpdate() {
      window.dispatchEvent(new CustomEvent('progress-updated'));
    },

    reset() {
      localStorage.removeItem(this._key);
      this._dispatchUpdate();
    }
  };

  // ==========================================
  // SVG Icons (Lucide-style, 24x24 viewBox)
  // ==========================================
  const icons = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    dna: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="M17 6l-2.5-2.5"/><path d="M14 8l-1-1"/><path d="M7 18l2.5 2.5"/><path d="M3.5 14.5l.5.5"/><path d="M20 9l.5.5"/><path d="M6.5 12.6l1 .9"/><path d="M16.5 10.4l1 .9"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    barChart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 9V3"/><path d="M14 9V3"/><path d="M10 9l-4.5 7.5A2 2 0 0 0 7.2 20h9.6a2 2 0 0 0 1.7-2.5L14 9"/></svg>',
    microscope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    clipboardList: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>'
  };

  // Icon getter
  function getIcon(name) {
    return icons[name] || icons.dna;
  }

  // ==========================================
  // Navigation
  // ==========================================
  const pageIcons = {
    home: 'home', punnett: 'grid', pedigree: 'users', karyotype: 'barChart',
    dna: 'dna', mitosis: 'microscope', evolution: 'globe', advances: 'zap', review: 'clipboardList'
  };

  const nav = {
    pages: [
      { id: 'home', label: 'Home', href: 'index.html' },
      { id: 'punnett', label: 'Punnett Squares', href: 'punnett.html' },
      { id: 'pedigree', label: 'Pedigrees', href: 'pedigrees.html' },
      { id: 'karyotype', label: 'Karyotypes', href: 'karyotypes.html' },
      { id: 'dna', label: 'DNA & Mutations', href: 'dna.html' },
      { id: 'mitosis', label: 'Mitosis/Meiosis', href: 'mitosis.html' },
      { id: 'evolution', label: 'Evolution', href: 'evolution.html' },
      { id: 'advances', label: 'Advances', href: 'advances.html' },
      { id: 'review', label: 'Review', href: 'review.html' }
    ],

    render(activeId) {
      const navEl = document.createElement('nav');
      navEl.className = 'nav';
      navEl.setAttribute('role', 'navigation');
      navEl.setAttribute('aria-label', 'Main navigation');
      navEl.innerHTML = `
        <a href="index.html" class="nav-brand">
          <span class="nav-icon">${getIcon('dna')}</span>
          <span>Genetics Lab</span>
        </a>
        <div class="nav-links" id="navLinks">
          ${this.pages.map(p => {
            if (p.disabled) {
              return `<span class="nav-link" style="opacity:0.4;cursor:default" title="Coming Soon">${p.label}</span>`;
            }
            return `<a href="${p.href}" class="nav-link ${p.id === activeId ? 'active' : ''}">${p.label}</a>`;
          }).join('')}
        </div>
        <button class="nav-hamburger" id="navHamburger" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      `;
      document.body.prepend(navEl);

      // Mobile hamburger toggle
      const hamburger = document.getElementById('navHamburger');
      const links = document.getElementById('navLinks');
      if (hamburger && links) {
        hamburger.addEventListener('click', () => {
          links.classList.toggle('open');
        });
        // Close on link click
        links.querySelectorAll('a.nav-link').forEach(a => {
          a.addEventListener('click', () => links.classList.remove('open'));
        });
      }
    }
  };

  // ==========================================
  // Tab Switcher
  // ==========================================
  const tabs = {
    init(containerSelector) {
      const container = document.querySelector(containerSelector);
      if (!container) return;

      const buttons = container.querySelectorAll('.tab-btn');
      const panels = document.querySelectorAll('.tab-panel');

      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.tab;
          buttons.forEach(b => b.classList.remove('active'));
          panels.forEach(p => p.classList.remove('active'));
          btn.classList.add('active');
          const panel = document.getElementById(target);
          if (panel) panel.classList.add('active');
        });
      });

      // Activate first tab by default (or from hash)
      const hash = window.location.hash.replace('#', '');
      const targetBtn = hash
        ? Array.from(buttons).find(b => b.dataset.tab === hash)
        : buttons[0];
      if (targetBtn) targetBtn.click();
    }
  };

  // ==========================================
  // Scroll Animation (IntersectionObserver)
  // ==========================================
  const animate = {
    init() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.1 });

      document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));
    }
  };

  // ==========================================
  // Punnett Square Computation Engine
  // ==========================================
  const punnett = {
    // Get gametes for a genotype (single trait)
    getGametes(genotype) {
      // genotype is a string like "Bb", "XNXn", "IAIB", etc.
      // Returns array of gamete strings
      if (genotype.length === 2) {
        // Simple: Bb -> [B, b]
        const alleles = [genotype[0], genotype[1]];
        return [...new Set(alleles)]; // unique
      }
      // Handle X-linked: XNXn, XNY, etc.
      if (genotype.startsWith('X') && (genotype.includes('Y') || genotype.charAt(2) === 'X')) {
        return this._getXLinkedGametes(genotype);
      }
      // Handle superscript alleles like IAIB, IAi, etc.
      return this._getMultiAlleleGametes(genotype);
    },

    _getXLinkedGametes(genotype) {
      // XNXn -> [XN, Xn], XNY -> [XN, Y], XnY -> [Xn, Y]
      const parts = [];
      let i = 0;
      while (i < genotype.length) {
        if (genotype[i] === 'X') {
          // X followed by superscript letter(s)
          let allele = 'X';
          i++;
          while (i < genotype.length && genotype[i] !== 'X' && genotype[i] !== 'Y') {
            allele += genotype[i];
            i++;
          }
          parts.push(allele);
        } else if (genotype[i] === 'Y') {
          parts.push('Y');
          i++;
        } else {
          i++;
        }
      }
      return [...new Set(parts)];
    },

    _getMultiAlleleGametes(genotype) {
      // IAIB -> [IA, IB], IAi -> [IA, i], etc.
      const parts = [];
      let i = 0;
      while (i < genotype.length) {
        if (genotype[i] === 'I') {
          let allele = 'I';
          i++;
          if (i < genotype.length && (genotype[i] === 'A' || genotype[i] === 'B')) {
            allele += genotype[i];
            i++;
          }
          parts.push(allele);
        } else if (genotype[i] === 'i') {
          parts.push('i');
          i++;
        } else {
          // Generic: take one char
          parts.push(genotype[i]);
          i++;
        }
      }
      return [...new Set(parts)];
    },

    // Cross two single-trait genotypes
    cross(parent1, parent2) {
      const gametes1 = this.getGametes(parent1);
      const gametes2 = this.getGametes(parent2);

      // Always make it 2x2 even if gametes are same
      const g1 = gametes1.length === 1 ? [gametes1[0], gametes1[0]] : gametes1;
      const g2 = gametes2.length === 1 ? [gametes2[0], gametes2[0]] : gametes2;

      const grid = [];
      for (let r = 0; r < g1.length; r++) {
        const row = [];
        for (let c = 0; c < g2.length; c++) {
          row.push(this._combineAlleles(g1[r], g2[c]));
        }
        grid.push(row);
      }

      return {
        parentTop: g2,
        parentLeft: g1,
        grid: grid,
        genotypeCounts: this._countGenotypes(grid),
      };
    },

    _combineAlleles(a1, a2) {
      // Sort: uppercase before lowercase, X before Y
      if (a1 === 'Y' || (a2 !== 'Y' && a1 > a2 && !(a1 === a1.toUpperCase() && a2 === a2.toLowerCase()))) {
        // Check if we need to swap for conventional ordering
        if (this._shouldSwap(a1, a2)) {
          return a2 + a1;
        }
      }
      return a1 + a2;
    },

    _shouldSwap(a1, a2) {
      // Capital before lowercase
      if (a1 === a1.toLowerCase() && a2 === a2.toUpperCase()) return true;
      // For X-linked, X before Y
      if (a1 === 'Y' && a2.startsWith('X')) return true;
      // For multi-allele: IA before IB before i
      if (a1 === 'i' && a2.startsWith('I')) return true;
      if (a1 === 'IB' && a2 === 'IA') return true;
      return false;
    },

    _countGenotypes(grid) {
      const counts = {};
      grid.forEach(row => {
        row.forEach(g => {
          // Normalize genotype for counting
          const key = g;
          counts[key] = (counts[key] || 0) + 1;
        });
      });
      return counts;
    },

    // Dihybrid cross gametes
    getDihybridGametes(genotype) {
      // e.g., "AaBb" -> ["AB", "Ab", "aB", "ab"]
      if (genotype.length !== 4) return [genotype];
      const a1 = genotype[0], a2 = genotype[1];
      const b1 = genotype[2], b2 = genotype[3];
      const gametes = [
        a1 + b1,
        a1 + b2,
        a2 + b1,
        a2 + b2
      ];
      return [...new Set(gametes)];
    },

    crossDihybrid(parent1, parent2) {
      const gametes1 = this.getDihybridGametes(parent1);
      const gametes2 = this.getDihybridGametes(parent2);

      // Pad to 4 if needed
      const g1 = this._padGametes(gametes1, 4);
      const g2 = this._padGametes(gametes2, 4);

      const grid = [];
      for (let r = 0; r < g1.length; r++) {
        const row = [];
        for (let c = 0; c < g2.length; c++) {
          row.push(this._combineDihybrid(g1[r], g2[c]));
        }
        grid.push(row);
      }

      return {
        parentTop: g2,
        parentLeft: g1,
        grid: grid,
        genotypeCounts: this._countGenotypes(grid),
      };
    },

    _padGametes(gametes, size) {
      if (gametes.length >= size) return gametes.slice(0, size);
      const result = [...gametes];
      while (result.length < size) {
        result.push(gametes[result.length % gametes.length]);
      }
      return result;
    },

    _combineDihybrid(g1, g2) {
      // g1 = "AB", g2 = "ab" -> "AaBb"
      const a1 = g1[0], b1 = g1[1];
      const a2 = g2[0], b2 = g2[1];
      const trait1 = this._orderPair(a1, a2);
      const trait2 = this._orderPair(b1, b2);
      return trait1 + trait2;
    },

    _orderPair(a, b) {
      // Uppercase first
      if (a === a.toLowerCase() && b === b.toUpperCase()) return b + a;
      return a + b;
    },

    // Classify phenotype based on inheritance type
    classifyPhenotype(genotype, traitConfig) {
      const type = traitConfig.type;

      switch (type) {
        case 'autosomal-dominant':
          return this._hasCapitalAllele(genotype, traitConfig)
            ? traitConfig.dominant
            : traitConfig.recessive;

        case 'autosomal-recessive':
          return this._isHomozygousRecessive(genotype, traitConfig)
            ? traitConfig.affected
            : (this._isCarrier(genotype, traitConfig) ? traitConfig.carrier || traitConfig.unaffected : traitConfig.unaffected);

        case 'x-linked-recessive': {
          if (genotype.includes('Y')) {
            // Male
            return genotype.includes(traitConfig.recessiveAllele || 'Xn')
              ? traitConfig.affected
              : traitConfig.unaffected;
          }
          // Female
          const alleles = genotype.replace(/X/g, '').replace('Y', '');
          const lower = alleles.split('').filter(c => c === c.toLowerCase()).length;
          if (lower >= 2) return traitConfig.affected;
          if (lower === 1) return traitConfig.carrier || traitConfig.unaffected + ' (carrier)';
          return traitConfig.unaffected;
        }

        case 'x-linked-dominant': {
          if (genotype.includes('Y') && !genotype.includes('X')) {
            return traitConfig.unaffected;
          }
          return genotype.includes(traitConfig.dominantAllele || 'XA')
            ? traitConfig.affected
            : traitConfig.unaffected;
        }

        case 'codominance': {
          const g = genotype.replace(/I/g, '');
          if (g.includes('A') && g.includes('B')) return traitConfig.both || 'AB';
          if (g.includes('A')) return traitConfig.alleleA || 'A';
          if (g.includes('B')) return traitConfig.alleleB || 'B';
          return traitConfig.neither || 'O';
        }

        case 'incomplete-dominance': {
          const chars = genotype.split('');
          const upper = chars.filter(c => c === c.toUpperCase()).length;
          if (upper === 2) return traitConfig.homoDominant;
          if (upper === 0) return traitConfig.homoRecessive;
          return traitConfig.heterozygous;
        }

        case 'multiple-alleles': {
          // ABO blood type
          if (genotype.includes('IA') && genotype.includes('IB')) return 'Type AB';
          if (genotype.includes('IA')) return 'Type A';
          if (genotype.includes('IB')) return 'Type B';
          return 'Type O';
        }

        default:
          return genotype;
      }
    },

    _hasCapitalAllele(genotype) {
      return genotype.split('').some(c => c === c.toUpperCase() && c !== c.toLowerCase());
    },

    _isHomozygousRecessive(genotype) {
      return genotype === genotype.toLowerCase();
    },

    _isCarrier(genotype) {
      const chars = genotype.split('');
      return chars.some(c => c === c.toUpperCase()) && chars.some(c => c === c.toLowerCase());
    },

    // Format genotype for display with superscripts
    formatGenotype(genotype) {
      // Handle X-linked: XN -> X<sup>N</sup>
      let formatted = genotype;
      formatted = formatted.replace(/X([A-Za-z])/g, 'X<sup>$1</sup>');
      // Handle blood type alleles: IA -> I<sup>A</sup>, IB -> I<sup>B</sup>
      formatted = formatted.replace(/I([AB])/g, 'I<sup>$1</sup>');
      return formatted;
    }
  };

  // ==========================================
  // Quiz Engine
  // ==========================================
  const quiz = {
    render(containerId, questions, topic) {
      const container = document.getElementById(containerId);
      if (!container) return;

      let state = {
        mode: null, // 'practice' or 'test'
        current: 0,
        answers: [],
        score: 0,
        submitted: false,
        questions: this._shuffle([...questions])
      };

      const renderModeSelect = () => {
        container.innerHTML = `
          <div class="quiz-container">
            <h2 style="text-align:center;margin-bottom:var(--space-lg)">Choose Quiz Mode</h2>
            <div class="quiz-mode-select">
              <button class="quiz-mode-btn" data-mode="practice">
                <strong>Practice Mode</strong>
                <span>Get immediate feedback after each question</span>
              </button>
              <button class="quiz-mode-btn" data-mode="test">
                <strong>Test Mode</strong>
                <span>See your score at the end</span>
              </button>
            </div>
            ${this._renderPastScores(topic)}
          </div>
        `;
        container.querySelectorAll('.quiz-mode-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            state.mode = btn.dataset.mode;
            state.questions = this._shuffle([...questions]);
            state.current = 0;
            state.answers = [];
            state.score = 0;
            renderQuestion();
          });
        });
      };

      const renderQuestion = () => {
        const q = state.questions[state.current];
        const answered = state.answers[state.current] !== undefined;

        container.innerHTML = `
          <div class="quiz-container">
            <div class="quiz-header">
              <span class="quiz-progress-text">Question ${state.current + 1} of ${state.questions.length}</span>
              ${state.mode === 'practice' ? `<span class="quiz-score">Score: ${state.score}/${state.current}</span>` : ''}
            </div>
            <div class="progress-bar" style="margin-bottom:var(--space-lg)">
              <div class="progress-bar-fill" style="width:${((state.current) / state.questions.length) * 100}%;background:var(--color-punnett)"></div>
            </div>
            <div class="quiz-question">
              <p class="quiz-question-text">${q.question}</p>
              <div class="quiz-options">
                ${q.options.map((opt, i) => {
                  let cls = 'quiz-option';
                  if (answered) {
                    cls += ' disabled';
                    if (i === q.correct) cls += ' correct';
                    if (state.answers[state.current] === i && i !== q.correct) cls += ' incorrect';
                    if (state.answers[state.current] === i) cls += ' selected';
                  }
                  return `<button class="${cls}" data-index="${i}">${opt}</button>`;
                }).join('')}
              </div>
              ${answered && state.mode === 'practice' ? `
                <div class="quiz-feedback ${state.answers[state.current] === q.correct ? 'correct' : 'incorrect'}">
                  ${state.answers[state.current] === q.correct
                    ? 'Correct!'
                    : `Incorrect. The correct answer is: ${q.options[q.correct]}`}
                  ${q.explanation ? `<br><small>${q.explanation}</small>` : ''}
                </div>
              ` : ''}
            </div>
            <div class="quiz-nav">
              <button class="btn btn-secondary" id="quizBack" ${state.current === 0 ? 'disabled style="opacity:0.4"' : ''}>Back</button>
              ${answered
                ? `<button class="btn btn-primary" id="quizNext">${state.current === state.questions.length - 1 ? 'See Results' : 'Next'}</button>`
                : ''}
            </div>
          </div>
        `;

        // Option click
        if (!answered) {
          container.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', () => {
              const idx = parseInt(btn.dataset.index);
              state.answers[state.current] = idx;
              if (idx === q.correct) state.score++;
              renderQuestion();
            });
          });
        }

        // Navigation
        const backBtn = container.querySelector('#quizBack');
        const nextBtn = container.querySelector('#quizNext');

        if (backBtn && state.current > 0) {
          backBtn.addEventListener('click', () => {
            state.current--;
            renderQuestion();
          });
        }

        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            if (state.current >= state.questions.length - 1) {
              renderResults();
            } else {
              state.current++;
              renderQuestion();
            }
          });
        }
      };

      const renderResults = () => {
        const percent = Math.round((state.score / state.questions.length) * 100);
        progress.saveQuizScore(topic, state.score, state.questions.length, state.mode);

        let message = '';
        if (percent >= 90) message = 'Excellent work!';
        else if (percent >= 70) message = 'Good job! Keep practicing to improve.';
        else if (percent >= 50) message = 'Not bad, but review the material and try again.';
        else message = 'Keep studying and try again. You\'ll get there!';

        container.innerHTML = `
          <div class="quiz-container">
            <div class="quiz-results card">
              <div class="quiz-results-score">${percent}%</div>
              <div class="quiz-results-label">${state.score} out of ${state.questions.length} correct</div>
              <p style="margin-bottom:var(--space-xl);color:var(--color-text-secondary)">${message}</p>
              <div style="display:flex;gap:var(--space-md);justify-content:center;flex-wrap:wrap">
                <button class="btn btn-primary" id="quizRetry">Try Again</button>
                <button class="btn btn-secondary" id="quizReview">Review Answers</button>
              </div>
            </div>
          </div>
        `;

        container.querySelector('#quizRetry').addEventListener('click', renderModeSelect);
        container.querySelector('#quizReview').addEventListener('click', () => {
          state.current = 0;
          state.mode = 'practice'; // Show feedback in review
          renderQuestion();
        });
      };

      renderModeSelect();
    },

    _shuffle(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    },

    _renderPastScores(topic) {
      const scores = progress.getQuizScores(topic);
      if (!scores.length) return '';
      const recent = scores.slice(-5).reverse();
      return `
        <div style="margin-top:var(--space-xl);text-align:center">
          <h4 style="margin-bottom:var(--space-sm);color:var(--color-text-secondary)">Recent Scores</h4>
          <div style="display:flex;gap:var(--space-sm);justify-content:center;flex-wrap:wrap">
            ${recent.map(s => `
              <span style="background:var(--color-surface-alt);padding:var(--space-xs) var(--space-md);border-radius:var(--radius-sm);font-size:0.8125rem">
                ${s.percent}% (${s.mode})
              </span>
            `).join('')}
          </div>
        </div>
      `;
    }
  };

  // ==========================================
  // Mark Complete Helper
  // ==========================================
  function renderMarkComplete(containerId, topic, section, label) {
    const el = document.getElementById(containerId);
    if (!el) return;

    const isComplete = progress.get(topic, section) === true;

    el.innerHTML = `
      <button class="mark-complete-btn ${isComplete ? 'completed' : ''}" id="mc-${section}">
        ${isComplete ? '\u2705 Completed' : '\u2B1C Mark as Complete'}
      </button>
    `;

    el.querySelector(`#mc-${section}`).addEventListener('click', function() {
      const current = progress.get(topic, section) === true;
      progress.set(topic, section, !current);
      renderMarkComplete(containerId, topic, section, label);
    });
  }

  // ==========================================
  // Public API
  // ==========================================
  return {
    progress,
    nav,
    tabs,
    animate,
    punnett,
    quiz,
    renderMarkComplete
  };
})();
