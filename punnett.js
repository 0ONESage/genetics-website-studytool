/* ============================================
   Punnett Squares Page — Interactive Features
   ============================================ */

window.PunnettPage = (function() {
  'use strict';

  const { punnett, quiz, progress } = GeneticsApp;

  // ==========================================
  // Preset Problems (from PDF)
  // ==========================================
  const presets = [
    {
      id: 'dimples',
      title: 'Dimples',
      desc: 'Dd × Dd — Heterozygous × Heterozygous',
      type: 'mono',
      parent1: 'Dd',
      parent2: 'Dd',
      traitName: 'Dimples',
      dominant: 'Dimples',
      recessive: 'No dimples',
      dominantAllele: 'D'
    },
    {
      id: 'hitchhiker',
      title: "Hitchhiker's Thumb",
      desc: 'hh × hh — Homozygous recessive × Homozygous recessive',
      type: 'mono',
      parent1: 'hh',
      parent2: 'hh',
      traitName: "Hitchhiker's Thumb",
      dominant: 'Straight thumb',
      recessive: "Hitchhiker's thumb",
      dominantAllele: 'H'
    },
    {
      id: 'doghair',
      title: 'Dog Hair Length',
      desc: 'Ll × ll — Heterozygous × Homozygous recessive',
      type: 'mono',
      parent1: 'Ll',
      parent2: 'll',
      traitName: 'Hair Length',
      dominant: 'Short hair',
      recessive: 'Long hair',
      dominantAllele: 'L'
    },
    {
      id: 'fruitfly',
      title: 'Fruit Fly Wings',
      desc: 'Vv × Vv — Heterozygous × Heterozygous',
      type: 'mono',
      parent1: 'Vv',
      parent2: 'Vv',
      traitName: 'Wing Type',
      dominant: 'Normal wings',
      recessive: 'Short wings',
      dominantAllele: 'V'
    },
    {
      id: 'watermelon',
      title: 'Watermelon Shape',
      desc: 'Rr × rr — Heterozygous × Homozygous recessive',
      type: 'mono',
      parent1: 'Rr',
      parent2: 'rr',
      traitName: 'Watermelon Shape',
      dominant: 'Short shape',
      recessive: 'Long shape',
      dominantAllele: 'R'
    },
    {
      id: 'guineapig',
      title: 'Guinea Pig Color',
      desc: 'Bb × Bb — Heterozygous × Heterozygous',
      type: 'mono',
      parent1: 'Bb',
      parent2: 'Bb',
      traitName: 'Hair Color',
      dominant: 'Black',
      recessive: 'White',
      dominantAllele: 'B'
    },
    {
      id: 'snapdragon',
      title: 'Snapdragon Color',
      desc: 'RW × RW — Incomplete dominance',
      type: 'mono',
      parent1: 'RW',
      parent2: 'RW',
      traitName: 'Flower Color',
      inheritanceType: 'incomplete-dominance',
      note: 'RR = Red, RW = Pink, WW = White'
    },
    {
      id: 'dihybrid',
      title: 'Pea Dihybrid',
      desc: 'RrYy × RrYy — Round/Wrinkled & Yellow/Green',
      type: 'di',
      parent1: 'RrYy',
      parent2: 'RrYy',
      traitName: 'Pea Seed',
      note: 'R = Round, r = wrinkled, Y = Yellow, y = green. Expected: 9:3:3:1'
    }
  ];

  // ==========================================
  // Inheritance Patterns Data
  // ==========================================
  const patterns = [
    {
      id: 'auto-dominant',
      name: '1. Autosomal Dominant',
      description: `
        <p>Located on chromosomes 1-22 (autosomes). Only need <strong>one copy</strong> of the dominant allele for the trait to appear. Either you have it or you don't — <strong>no carriers</strong>.</p>
        <ul>
          <li><strong>Traits:</strong> Freckles, cheek dimples, widow's peak, brown eyes</li>
          <li><strong>Diseases:</strong> Huntington's disease (neurodegenerative, appears middle age), Polydactyly (extra fingers/toes)</li>
        </ul>
        <p><strong>Allele setup:</strong> H = Huntington's, h = normal</p>
        <p>HH = affected, Hh = affected, hh = unaffected</p>
      `,
      example: { parent1: 'Hh', parent2: 'hh', label: 'Affected (Hh) × Unaffected (hh)' },
      tryIt: { prompt: 'What would happen if two heterozygous individuals (Hh × Hh) had children?', parent1: 'Hh', parent2: 'Hh' }
    },
    {
      id: 'auto-recessive',
      name: '2. Autosomal Recessive',
      description: `
        <p>Located on chromosomes 1-22. Need <strong>two copies</strong> of the recessive allele for the trait to appear. You can be a <strong>carrier</strong> — have the gene but not show it.</p>
        <ul>
          <li><strong>Traits:</strong> Cleft chin, attached earlobes, blue eyes</li>
          <li><strong>Diseases:</strong> Cystic fibrosis (thick mucus in lungs/digestive system, 1/25 Canadians carry it), Albinism (no melanin production), PKU, Sickle cell disease</li>
        </ul>
        <p><strong>Allele setup:</strong> C = normal, c = cystic fibrosis</p>
        <p>CC = unaffected, Cc = carrier (unaffected), cc = affected</p>
      `,
      example: { parent1: 'Cc', parent2: 'Cc', label: 'Carrier × Carrier' },
      tryIt: { prompt: 'Cross a carrier (Cc) with an affected individual (cc). What percentage of offspring will be affected?', parent1: 'Cc', parent2: 'cc' }
    },
    {
      id: 'x-recessive',
      name: '3. X-linked Recessive',
      description: `
        <p>Located on the X chromosome. Much more common in <strong>males</strong> because they only have one X (XY). Males either have the trait or they don't — no carriers. Females can be carriers.</p>
        <ul>
          <li><strong>Diseases:</strong> Red-green color blindness (7-10% of men, 0.5-1% of women), Hemophilia A (blood doesn't clot), Duchenne muscular dystrophy</li>
        </ul>
        <p><strong>Allele setup:</strong> X<sup>N</sup> = normal, X<sup>n</sup> = color blind, Y = no allele for this gene</p>
        <p>X<sup>N</sup>X<sup>N</sup> = normal female, X<sup>N</sup>X<sup>n</sup> = carrier female, X<sup>n</sup>X<sup>n</sup> = color blind female</p>
        <p>X<sup>N</sup>Y = normal male, X<sup>n</sup>Y = color blind male</p>
      `,
      example: { parent1: 'XNXn', parent2: 'XNY', label: 'Carrier Female × Normal Male', isXLinked: true },
      tryIt: { prompt: 'Cross a carrier female (X<sup>N</sup>X<sup>n</sup>) with a color blind male (X<sup>n</sup>Y). What are the possible offspring?', parent1: 'XNXn', parent2: 'XnY', isXLinked: true }
    },
    {
      id: 'x-dominant',
      name: '4. X-linked Dominant',
      description: `
        <p>Located on the X chromosome. Very rare pattern. Only need <strong>one copy</strong> of the dominant allele on the X chromosome.</p>
        <ul>
          <li><strong>Diseases:</strong> Rett syndrome, Hypophosphatemia (vitamin D-resistant rickets)</li>
        </ul>
        <p><strong>Allele setup:</strong> X<sup>R</sup> = Rett syndrome, X<sup>r</sup> = normal</p>
        <p>Affected father passes to ALL daughters but NO sons</p>
      `,
      example: { parent1: 'XRXr', parent2: 'XrY', label: 'Affected Female (heterozygous) × Normal Male', isXLinked: true },
      tryIt: { prompt: 'Cross an affected male (X<sup>R</sup>Y) with a normal female (X<sup>r</sup>X<sup>r</sup>). Who will be affected?', parent1: 'XrXr', parent2: 'XRY', isXLinked: true }
    },
    {
      id: 'y-linked',
      name: '5. Y-linked',
      description: `
        <p>Located on the Y chromosome. <strong>Only passed from father to son</strong>. Females can never have or carry these traits.</p>
        <ul>
          <li><strong>Diseases:</strong> Y-chromosome infertility (rare)</li>
        </ul>
        <p>There are many "maybes" with Y-linked traits — very few confirmed examples.</p>
      `,
      example: null,
      tryIt: null
    },
    {
      id: 'multiple-alleles',
      name: '6. Multiple Alleles (ABO Blood Type)',
      description: `
        <p>Some traits have <strong>more than 2 alleles</strong> in the population (though each person still only has 2). Also called <strong>polymorphic</strong> ("poly" = many, "morphic" = forms).</p>
        <p><strong>Human ABO Blood Type has 3 alleles:</strong></p>
        <ul>
          <li>I<sup>A</sup> — produces A-type proteins on red blood cells</li>
          <li>I<sup>B</sup> — produces B-type proteins on red blood cells</li>
          <li>i — produces no proteins on red blood cells</li>
        </ul>
        <p>I<sup>A</sup> and I<sup>B</sup> are <strong>codominant</strong> to each other, both are <strong>dominant</strong> over i.</p>
        <table class="ratio-table" style="max-width:400px">
          <tr><th>Genotype</th><th>Blood Type</th></tr>
          <tr><td>I<sup>A</sup>I<sup>A</sup> or I<sup>A</sup>i</td><td>Type A</td></tr>
          <tr><td>I<sup>B</sup>I<sup>B</sup> or I<sup>B</sup>i</td><td>Type B</td></tr>
          <tr><td>I<sup>A</sup>I<sup>B</sup></td><td>Type AB</td></tr>
          <tr><td>ii</td><td>Type O</td></tr>
        </table>
      `,
      example: { parent1: 'IAi', parent2: 'IBi', label: 'Type A (I<sup>A</sup>i) × Type B (I<sup>B</sup>i)', isBloodType: true },
      tryIt: { prompt: 'Cross a Type AB parent (I<sup>A</sup>I<sup>B</sup>) with a Type O parent (ii). What blood types are possible?', parent1: 'IAIB', parent2: 'ii', isBloodType: true }
    },
    {
      id: 'codominance',
      name: '7. Codominance',
      description: `
        <p><strong>Both</strong> alleles show up at the same time — no blending. Use <strong>two different capital letters</strong>.</p>
        <ul>
          <li><strong>Examples:</strong> Blood type AB, roan coat in cattle (red + white hairs = roan), speckled flowers</li>
          <li>Speckle Park cattle show both black and white patches</li>
        </ul>
        <p>In codominance, the heterozygous individual shows <strong>both phenotypes simultaneously</strong> (not a blend).</p>
      `,
      example: { parent1: 'BW', parent2: 'BW', label: 'Roan (BW) × Roan (BW) cattle' },
      tryIt: null
    },
    {
      id: 'incomplete-dominance',
      name: '8. Incomplete Dominance',
      description: `
        <p>Neither allele is completely dominant. The heterozygous individual shows an <strong>intermediate (blended) phenotype</strong>. Use two different capital letters.</p>
        <ul>
          <li>Red flower (RR) × White flower (WW) = <strong>Pink</strong> flower (RW)</li>
          <li>Curly hair × Straight hair = Wavy hair</li>
          <li>Black feathers × White feathers = Blue/grey feathers in chickens</li>
          <li>Long fur × Short fur = Medium fur in rabbits</li>
        </ul>
      `,
      example: { parent1: 'RW', parent2: 'RW', label: 'Pink Snapdragon (RW) × Pink Snapdragon (RW)' },
      tryIt: { prompt: 'Cross a red snapdragon (RR) with a white snapdragon (WW). What color will the offspring be?', parent1: 'RR', parent2: 'WW' }
    },
    {
      id: 'polygenic',
      name: '9. Polygenic Inheritance',
      description: `
        <p>"Poly" = many, "genic" = genes. Trait is controlled by <strong>more than one gene</strong>, producing a range of phenotypes (bell curve distribution).</p>
        <ul>
          <li><strong>Human skin tone:</strong> controlled by at least 3 genes — more dominant alleles = darker skin</li>
          <li><strong>Human height:</strong> ~400 genes involved</li>
          <li><strong>Eye color:</strong> ~16 genes</li>
        </ul>
        <p>Polygenic traits show <strong>continuous variation</strong> — many shades/sizes rather than distinct categories.</p>
        <div style="text-align:center;padding:var(--space-lg);background:var(--color-surface-alt);border-radius:var(--radius-sm);margin-top:var(--space-md)">
          <p style="font-family:monospace;font-size:0.8rem;line-height:1.2">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.&bull;&bull;&bull;.<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&bull;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&bull;<br>
            &nbsp;&nbsp;&nbsp;&bull;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&bull;<br>
            &nbsp;&bull;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&bull;<br>
            &#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;&#9604;<br>
            Light &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Dark
          </p>
          <p style="font-size:0.8rem;color:var(--color-text-muted);margin-top:var(--space-sm)">Bell curve distribution of skin tone (polygenic trait)</p>
        </div>
      `,
      example: null,
      tryIt: null
    },
    {
      id: 'multifactorial',
      name: '10. Multifactorial',
      description: `
        <p>Traits that are partly <strong>inherited</strong> and partly <strong>environmental</strong> (nutrition, lifestyle, pollution, alcohol, tobacco).</p>
        <ul>
          <li><strong>Height:</strong> ~90% genes, ~10% environment</li>
          <li><strong>Diabetes:</strong> genetic predisposition + diet/lifestyle</li>
          <li><strong>Asthma:</strong> genetic + environmental triggers</li>
          <li><strong>Alzheimer's disease</strong></li>
          <li><strong>Some cancers:</strong> BRCA1 and BRCA2 genes (autosomal dominant) — ~60% chance of breast cancer by age 50</li>
          <li><strong>Schizophrenia</strong></li>
        </ul>
        <div style="display:flex;align-items:center;justify-content:center;gap:var(--space-lg);margin-top:var(--space-lg);flex-wrap:wrap">
          <div style="text-align:center;padding:var(--space-md);background:var(--color-punnett-light);border-radius:var(--radius-sm);min-width:120px">
            <strong>Genes</strong><br><span style="font-size:0.875rem;color:var(--color-text-secondary)">DNA you inherit</span>
          </div>
          <span style="font-size:1.5rem">+</span>
          <div style="text-align:center;padding:var(--space-md);background:var(--color-success-light);border-radius:var(--radius-sm);min-width:120px">
            <strong>Environment</strong><br><span style="font-size:0.875rem;color:var(--color-text-secondary)">Diet, lifestyle, exposure</span>
          </div>
          <span style="font-size:1.5rem">=</span>
          <div style="text-align:center;padding:var(--space-md);background:var(--color-warning-light);border-radius:var(--radius-sm);min-width:120px">
            <strong>Phenotype</strong><br><span style="font-size:0.875rem;color:var(--color-text-secondary)">Observable trait</span>
          </div>
        </div>
      `,
      example: null,
      tryIt: null
    },
    {
      id: 'nondisjunction',
      name: '11. Nondisjunction',
      description: `
        <p>An <strong>incorrect number of chromosomes</strong> ends up in the sperm or egg due to chromosomes failing to separate properly during meiosis.</p>
        <ul>
          <li><strong>Trisomy 21 (Down Syndrome):</strong> Three copies of chromosome 21</li>
          <li><strong>Turner Syndrome (XO):</strong> Female with only one X chromosome (45 total)</li>
          <li><strong>Klinefelter Syndrome (XXY):</strong> Male with extra X chromosome (47 total)</li>
          <li><strong>Trisomy X (XXX):</strong> Female with extra X chromosome</li>
          <li><strong>XYY Syndrome:</strong> Male with extra Y chromosome</li>
        </ul>
        <p>Normal humans have <strong>46 chromosomes (23 pairs)</strong>. Nondisjunction results in cells with too many or too few.</p>
      `,
      example: null,
      tryIt: null
    },
    {
      id: 'mitochondrial',
      name: '12. Mitochondrial Inheritance',
      description: `
        <p>Mitochondria contain their own DNA (~16,500 base pairs). Mitochondrial DNA is <strong>always inherited from the mother</strong> — all children receive it.</p>
        <ul>
          <li>Discovered by Margulis (endosymbiont theory)</li>
          <li>Smallest chromosome: 48 million base pairs; mtDNA: only 16,500</li>
          <li>New research suggests some paternal contribution may be possible</li>
        </ul>
        <p><strong>Examples:</strong></p>
        <ul>
          <li>Maternally inherited diabetes</li>
          <li>Mitochondrial myopathies (muscle weakness)</li>
          <li>Leber hereditary optic neuropathy</li>
        </ul>
        <div style="text-align:center;margin-top:var(--space-lg);padding:var(--space-md);background:var(--color-surface-alt);border-radius:var(--radius-sm)">
          <p><strong>Mother (affected)</strong> &rarr; All children inherit mtDNA</p>
          <p><strong>Father (affected)</strong> &rarr; No children inherit mtDNA</p>
        </div>
      `,
      example: null,
      tryIt: null
    }
  ];

  // ==========================================
  // Quiz Questions (from PDF review sections)
  // ==========================================
  const quizQuestions = [
    {
      question: "What conclusion was made based on the results of Gregor Mendel's research?",
      options: [
        "Physical traits in pea plants are determined by DNA.",
        "Physical traits in bacteria are determined by chromosomes.",
        "Physical traits in bacteria are passed down through generations.",
        "Physical traits in pea plants are passed down through generations."
      ],
      correct: 3,
      explanation: "Mendel concluded that physical traits in pea plants are passed from one generation to the next through 'units of inheritance' (genes)."
    },
    {
      question: "In Mendel's first experiment, pure-breeding yellow-seeded plants were crossed with pure-breeding green-seeded plants. All F1 plants had yellow seeds. What do these results demonstrate?",
      options: [
        "The traits separate during mitosis.",
        "The parents were not pure-breeding.",
        "One form was dominant over the other.",
        "The traits separate during gamete formation."
      ],
      correct: 2,
      explanation: "Yellow is dominant over green. All F1 plants showed the dominant phenotype."
    },
    {
      question: "When purebred pea plants that produce yellow seeds are crossed with plants that produce green seeds, what alleles will the F1 plants inherit?",
      options: [
        "Two alleles for green seed colour",
        "Two alleles for yellow seed colour",
        "Alleles from only the plant producing yellow seeds",
        "An allele for yellow seed colour and an allele for green seed colour"
      ],
      correct: 3,
      explanation: "F1 gets one allele from each parent: one yellow (dominant) and one green (recessive), making them all Yy."
    },
    {
      question: "What did Gregor Mendel conclude about genetics after performing his experiments on pea plants?",
      options: [
        "Recessive units of inheritance disappear in the F1 plants.",
        "Units of inheritance blend in the offspring to produce new variations.",
        "Units of inheritance fail to segregate during gamete formation.",
        "Biological inheritance is determined by units passed from one generation to the next."
      ],
      correct: 3,
      explanation: "Mendel's key conclusion was that discrete 'units' (genes) are passed unchanged through generations."
    },
    {
      question: "An individual's genotype for an inherited trait is the:",
      options: [
        "Family pedigree for the trait",
        "Set of alleles carried for the trait",
        "Physical appearance caused by the trait",
        "Sex of the individual in relation to the trait"
      ],
      correct: 1,
      explanation: "Genotype refers to the genetic makeup — the specific alleles an organism carries."
    },
    {
      question: "In mice, black fur is dominant to white fur. A cross between homozygous black and homozygous white results in a 3:1 ratio in F2. What does this ratio represent?",
      options: [
        "Alleles",
        "Genotype",
        "Phenotype",
        "Segregation"
      ],
      correct: 2,
      explanation: "The 3:1 ratio is a phenotype ratio — 3 showing the dominant trait to 1 showing the recessive."
    },
    {
      question: "A florist has blue flowers (B dominant, b violet recessive) but doesn't know if they're BB or Bb. What genotype should they cross with to determine the unknown?",
      options: [
        "bb",
        "BB",
        "BB or Bb",
        "BB or bb"
      ],
      correct: 0,
      explanation: "A test cross uses homozygous recessive (bb). If any offspring are violet (bb), the parent must be Bb."
    },
    {
      question: "In Mendel's experiments, purple flower colour is dominant to white. In a cross between homozygous purple and white pea plants, what is the probability the F1 will be purple?",
      options: [
        "1/4",
        "1/2",
        "3/4",
        "4/4"
      ],
      correct: 3,
      explanation: "PP × pp = all Pp offspring. Since purple is dominant, 100% (4/4) will be purple."
    },
    {
      question: "The polled (hornless) trait in cattle is dominant (P) and horned is recessive (p). A polled bull mates with polled Cow B, who produces a horned calf. What is Cow B's genotype?",
      options: [
        "pp",
        "Pp",
        "PP",
        "Unknown"
      ],
      correct: 1,
      explanation: "Since Cow B is polled but produced a horned (pp) calf, she must carry a recessive allele: Pp."
    },
    {
      question: "Lactose intolerance results from absence of a lactase gene. Two lactose-intolerant parents always have lactose-intolerant children. If at least one parent can digest lactose, children usually can too. What inheritance pattern is this?",
      options: [
        "Recessive",
        "Sex-linked",
        "Dominance",
        "Incomplete dominance"
      ],
      correct: 0,
      explanation: "Both parents must be homozygous recessive (ll) to always have affected children. One dominant allele (L) is enough to digest lactose."
    },
    {
      question: "What chromosome carries sex-linked genes?",
      options: [
        "Only the X chromosome",
        "Only the Y chromosome",
        "Either the X or the Y chromosome",
        "Neither the X nor the Y chromosome"
      ],
      correct: 2,
      explanation: "Sex-linked genes can be on either the X or Y chromosome, though most are on the X since it's much larger."
    },
    {
      question: "A female is born color blind (sex-linked recessive). What is the genotype of her father?",
      options: [
        "X<sup>N</sup>Y",
        "X<sup>n</sup>Y",
        "X<sup>N</sup>X<sup>n</sup>",
        "X<sup>N</sup>X<sup>N</sup>"
      ],
      correct: 1,
      explanation: "A color blind female must be X<sup>n</sup>X<sup>n</sup>. She gets one X<sup>n</sup> from her father, so he must be X<sup>n</sup>Y (color blind)."
    },
    {
      question: "Human ABO blood type has three alleles. I<sup>A</sup> and I<sup>B</sup> are codominant, both dominant over i. Which genotypes give a Type A man and Type B woman?",
      options: [
        "I<sup>A</sup>I<sup>A</sup> and ii",
        "I<sup>A</sup>i and I<sup>B</sup>i",
        "I<sup>A</sup>i and I<sup>B</sup>I<sup>B</sup>",
        "I<sup>A</sup>I<sup>B</sup> and I<sup>B</sup>I<sup>B</sup>"
      ],
      correct: 1,
      explanation: "Type A can be I<sup>A</sup>I<sup>A</sup> or I<sup>A</sup>i. Type B can be I<sup>B</sup>I<sup>B</sup> or I<sup>B</sup>i. The pair I<sup>A</sup>i and I<sup>B</sup>i correctly matches."
    },
    {
      question: "In a cross between a black mouse (BB) and white mouse (WW), all offspring are grey (BW). What inheritance mechanism is this?",
      options: [
        "Codominance",
        "Complete dominance",
        "Incomplete dominance",
        "Multiple allelic inheritance"
      ],
      correct: 2,
      explanation: "Grey is an intermediate blend of black and white — characteristic of incomplete dominance."
    },
    {
      question: "A person with genotype I<sup>A</sup>I<sup>B</sup> has blood type AB. What mechanism does this illustrate?",
      options: [
        "Codominance",
        "Complete dominance",
        "Incomplete dominance",
        "Multiple allelic inheritance"
      ],
      correct: 0,
      explanation: "Both A and B antigens are expressed simultaneously on the red blood cells — this is codominance."
    },
    {
      question: "What is the difference between codominance and incomplete dominance?",
      options: [
        "They are the same thing",
        "Codominance produces a blend; incomplete dominance shows both traits",
        "Codominance shows both traits simultaneously; incomplete dominance produces a blend",
        "Both only apply to autosomal traits"
      ],
      correct: 2,
      explanation: "Codominance: both phenotypes appear together (e.g., AB blood type). Incomplete dominance: a blended intermediate appears (e.g., pink flowers)."
    },
    {
      question: "In guinea pigs, black (B) hair is dominant to white (b). What are the genotypes of homozygous and heterozygous black guinea pigs?",
      options: [
        "BB and BB",
        "BB and Bb",
        "Both black",
        "Black and grey"
      ],
      correct: 1,
      explanation: "Homozygous black = BB, heterozygous black = Bb. Both show the black phenotype."
    },
    {
      question: "Which of the following is an example of a polygenic trait?",
      options: [
        "ABO blood type",
        "Huntington's disease",
        "Human skin color",
        "Color blindness"
      ],
      correct: 2,
      explanation: "Human skin color is controlled by at least 3 genes, producing a continuous range of phenotypes — a hallmark of polygenic inheritance."
    },
    {
      question: "Multifactorial traits are influenced by:",
      options: [
        "Only genes",
        "Only the environment",
        "Both genes and environmental factors",
        "Only mutations"
      ],
      correct: 2,
      explanation: "Multifactorial traits (like height, diabetes, some cancers) are determined by a combination of genetic and environmental factors."
    },
    {
      question: "Down Syndrome (trisomy 21) is caused by:",
      options: [
        "A point mutation in chromosome 21",
        "Nondisjunction resulting in 3 copies of chromosome 21",
        "Deletion of chromosome 21",
        "X-linked recessive inheritance"
      ],
      correct: 1,
      explanation: "Nondisjunction during meiosis results in a gamete with an extra copy of chromosome 21, leading to trisomy 21."
    },
    {
      question: "Mitochondrial DNA is inherited from:",
      options: [
        "The father only",
        "Both parents equally",
        "The mother only",
        "Neither parent — it arises spontaneously"
      ],
      correct: 2,
      explanation: "Mitochondria (and their DNA) are inherited maternally — all children get their mtDNA from their mother."
    },
    {
      question: "What is a test cross?",
      options: [
        "Crossing two heterozygous organisms",
        "Crossing two homozygous dominant organisms",
        "Crossing an unknown genotype with a homozygous recessive",
        "Crossing organisms from different species"
      ],
      correct: 2,
      explanation: "A test cross breeds an unknown genotype with homozygous recessive (e.g., bb) to determine whether the unknown is homozygous or heterozygous."
    },
    {
      question: "What is the expected phenotype ratio of a monohybrid cross between two heterozygous parents (Bb × Bb)?",
      options: [
        "1:1",
        "2:1",
        "3:1",
        "1:2:1"
      ],
      correct: 2,
      explanation: "Bb × Bb produces BB, Bb, Bb, bb. Three show dominant phenotype, one shows recessive: 3:1 phenotype ratio."
    },
    {
      question: "What is the expected genotype ratio of a monohybrid cross between two heterozygous parents (Bb × Bb)?",
      options: [
        "3:1",
        "1:2:1",
        "1:1",
        "4:0"
      ],
      correct: 1,
      explanation: "Bb × Bb produces 1 BB : 2 Bb : 1 bb = 1:2:1 genotype ratio."
    },
    {
      question: "What is the expected phenotype ratio for a dihybrid cross (AaBb × AaBb)?",
      options: [
        "3:1",
        "1:2:1",
        "9:3:3:1",
        "1:1:1:1"
      ],
      correct: 2,
      explanation: "A dihybrid cross between two double heterozygotes produces a 9:3:3:1 phenotype ratio."
    },
    {
      question: "Turner Syndrome results from:",
      options: [
        "An extra chromosome 21",
        "A female with only one X chromosome (XO)",
        "A male with an extra X chromosome (XXY)",
        "A deletion on chromosome 7"
      ],
      correct: 1,
      explanation: "Turner Syndrome occurs when a female has only one X chromosome (45,X or XO) instead of the normal XX."
    },
    {
      question: "Klinefelter Syndrome (XXY) affects:",
      options: [
        "Only females",
        "Only males",
        "Both sexes equally",
        "Neither sex"
      ],
      correct: 1,
      explanation: "Klinefelter Syndrome (XXY) affects males — they have an extra X chromosome, resulting in 47 chromosomes."
    },
    {
      question: "Which trait is NOT an example of autosomal recessive inheritance?",
      options: [
        "Cystic fibrosis",
        "Albinism",
        "Huntington's disease",
        "PKU (phenylketonuria)"
      ],
      correct: 2,
      explanation: "Huntington's disease is autosomal DOMINANT — only one copy of the allele is needed for the trait to appear."
    },
    {
      question: "A carrier for a recessive trait has the genotype:",
      options: [
        "Homozygous dominant (AA)",
        "Heterozygous (Aa)",
        "Homozygous recessive (aa)",
        "No specific genotype"
      ],
      correct: 1,
      explanation: "A carrier is heterozygous (Aa) — they carry one copy of the recessive allele but don't show the trait."
    },
    {
      question: "In a cross between Tt × Tt, what fraction of offspring would you expect to be homozygous recessive (tt)?",
      options: [
        "0/4 (0%)",
        "1/4 (25%)",
        "2/4 (50%)",
        "3/4 (75%)"
      ],
      correct: 1,
      explanation: "Tt × Tt produces TT, Tt, Tt, tt. Only 1 out of 4 (25%) is homozygous recessive."
    }
  ];

  // ==========================================
  // Practice Tab — Interactive Punnett Builder
  // ==========================================
  function initPracticeTab() {
    renderPresets();

    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
      generateBtn.addEventListener('click', () => {
        const type = document.getElementById('crossType').value;
        const p1 = document.getElementById('parent1Input').value.trim();
        const p2 = document.getElementById('parent2Input').value.trim();
        if (!p1 || !p2) return;
        generatePunnettGrid(p1, p2, type);
      });
    }
  }

  function renderPresets() {
    const grid = document.getElementById('presetGrid');
    if (!grid) return;

    grid.innerHTML = presets.map(p => `
      <button class="preset-btn" data-preset="${p.id}">
        <strong>${p.title}</strong>
        <span>${p.desc}</span>
      </button>
    `).join('');

    grid.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const preset = presets.find(p => p.id === btn.dataset.preset);
        if (!preset) return;

        document.getElementById('crossType').value = preset.type;
        document.getElementById('parent1Input').value = preset.parent1;
        document.getElementById('parent2Input').value = preset.parent2;
        generatePunnettGrid(preset.parent1, preset.parent2, preset.type, preset);
      });
    });
  }

  function generatePunnettGrid(p1, p2, type, presetData) {
    const area = document.getElementById('punnettArea');
    const resultsArea = document.getElementById('resultsArea');
    if (!area) return;
    resultsArea.innerHTML = '';

    let crossResult;
    if (type === 'di') {
      crossResult = punnett.crossDihybrid(p1, p2);
    } else {
      crossResult = punnett.cross(p1, p2);
    }

    const size = type === 'di' ? 4 : 2;
    const gridClass = type === 'di' ? 'di' : 'mono';

    let html = `
      <div class="punnett-grid-container" style="margin-top:var(--space-xl)">
        <p style="margin-bottom:var(--space-md);font-weight:600;font-size:1.05rem">
          ${punnett.formatGenotype(p1)} &times; ${punnett.formatGenotype(p2)}
        </p>
        <div class="punnett-grid ${gridClass}" id="activeGrid">
          <div class="punnett-cell corner">&times;</div>
    `;

    // Top headers (parent 2 gametes)
    crossResult.parentTop.forEach(g => {
      html += `<div class="punnett-cell parent-top">${punnett.formatGenotype(g)}</div>`;
    });

    // Rows
    for (let r = 0; r < size; r++) {
      html += `<div class="punnett-cell parent-left">${punnett.formatGenotype(crossResult.parentLeft[r])}</div>`;
      for (let c = 0; c < size; c++) {
        const correctAnswer = crossResult.grid[r][c];
        html += `<div class="punnett-cell offspring" data-row="${r}" data-col="${c}" data-answer="${correctAnswer}"></div>`;
      }
    }

    html += `</div>
      <p class="text-muted mt-md" style="font-size:0.8125rem">Click each cell to fill in the offspring genotype</p>
      <div style="margin-top:var(--space-md);display:flex;gap:var(--space-sm);flex-wrap:wrap;justify-content:center">
        <button class="btn btn-secondary btn-sm" id="showAnswersBtn">Show Answers</button>
        <button class="btn btn-secondary btn-sm" id="resetGridBtn">Reset</button>
      </div>
    </div>`;

    area.innerHTML = html;

    // Track fill state
    let filledCount = 0;
    const totalCells = size * size;

    // Cell click handlers
    area.querySelectorAll('.punnett-cell.offspring').forEach(cell => {
      cell.addEventListener('click', () => {
        if (cell.classList.contains('filled')) return;
        showAllelePicker(cell, crossResult, type, () => {
          filledCount++;
          if (filledCount === totalCells) {
            showResults(crossResult, type, presetData);
          }
        });
      });
    });

    // Show answers button
    document.getElementById('showAnswersBtn').addEventListener('click', () => {
      area.querySelectorAll('.punnett-cell.offspring').forEach(cell => {
        const answer = cell.dataset.answer;
        cell.innerHTML = punnett.formatGenotype(answer);
        cell.classList.add('filled', 'correct');
      });
      filledCount = totalCells;
      showResults(crossResult, type, presetData);
    });

    // Reset button
    document.getElementById('resetGridBtn').addEventListener('click', () => {
      generatePunnettGrid(p1, p2, type, presetData);
    });
  }

  function showAllelePicker(cell, crossResult, type, onFill) {
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);
    const correctAnswer = cell.dataset.answer;

    // Generate possible choices
    const size = type === 'di' ? 4 : 2;
    const allAnswers = new Set();
    for (let r = 0; r < crossResult.grid.length; r++) {
      for (let c = 0; c < crossResult.grid[r].length; c++) {
        allAnswers.add(crossResult.grid[r][c]);
      }
    }

    // Add some wrong answers for variety
    const choices = [...allAnswers];

    const overlay = document.createElement('div');
    overlay.className = 'allele-picker';
    overlay.innerHTML = `
      <div class="allele-picker-content">
        <p class="allele-picker-title">Select the offspring genotype</p>
        <p style="font-size:0.8125rem;color:var(--color-text-secondary);margin-bottom:var(--space-md)">
          ${punnett.formatGenotype(crossResult.parentLeft[row])} &times; ${punnett.formatGenotype(crossResult.parentTop[col])}
        </p>
        <div class="allele-choices">
          ${choices.map(c => `<button class="allele-choice" data-value="${c}">${punnett.formatGenotype(c)}</button>`).join('')}
        </div>
        <button class="btn btn-secondary btn-sm" style="margin-top:var(--space-md)" id="pickerCancel">Cancel</button>
      </div>
    `;

    document.body.appendChild(overlay);

    // Close on background click
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });

    overlay.querySelector('#pickerCancel').addEventListener('click', () => overlay.remove());

    overlay.querySelectorAll('.allele-choice').forEach(btn => {
      btn.addEventListener('click', () => {
        const value = btn.dataset.value;
        cell.innerHTML = punnett.formatGenotype(value);
        cell.classList.add('filled');

        if (value === correctAnswer) {
          cell.classList.add('correct');
        } else {
          cell.classList.add('incorrect');
          // Show correct answer after a moment
          setTimeout(() => {
            cell.innerHTML = punnett.formatGenotype(correctAnswer) + ' <small style="color:#b91c1c">(' + punnett.formatGenotype(value) + ')</small>';
          }, 800);
        }

        overlay.remove();
        if (onFill) onFill();
      });
    });
  }

  function showResults(crossResult, type, presetData) {
    const resultsArea = document.getElementById('resultsArea');
    if (!resultsArea) return;

    const counts = crossResult.genotypeCounts;
    const total = Object.values(counts).reduce((a, b) => a + b, 0);

    // Build genotype table
    let genotypeRows = Object.entries(counts)
      .sort(([,a], [,b]) => b - a)
      .map(([genotype, count]) => {
        let phenotype = genotype;
        if (presetData) {
          if (presetData.inheritanceType === 'incomplete-dominance') {
            const upper = genotype.split('').filter(c => c === c.toUpperCase() && c !== c.toLowerCase()).length;
            if (upper === 2) phenotype = 'Red';
            else if (upper === 0) phenotype = 'White';
            else phenotype = 'Pink';
          } else if (presetData.dominant) {
            const hasUpper = genotype.split('').some(c => c === c.toUpperCase() && c !== c.toLowerCase());
            phenotype = hasUpper ? presetData.dominant : presetData.recessive;
          }
        } else {
          // Generic: uppercase = dominant trait present
          const hasUpper = genotype.split('').some(c => c === c.toUpperCase() && c !== c.toLowerCase());
          phenotype = hasUpper ? 'Dominant' : 'Recessive';
        }
        return `<tr>
          <td>${punnett.formatGenotype(genotype)}</td>
          <td>${count}</td>
          <td>${count}/${total}</td>
          <td>${phenotype}</td>
        </tr>`;
      })
      .join('');

    // Phenotype summary
    const phenotypeMap = {};
    Object.entries(counts).forEach(([genotype, count]) => {
      let phenotype;
      if (presetData && presetData.inheritanceType === 'incomplete-dominance') {
        const upper = genotype.split('').filter(c => c === c.toUpperCase() && c !== c.toLowerCase()).length;
        if (upper === 2) phenotype = 'Red';
        else if (upper === 0) phenotype = 'White';
        else phenotype = 'Pink';
      } else if (presetData && presetData.dominant) {
        const hasUpper = genotype.split('').some(c => c === c.toUpperCase() && c !== c.toLowerCase());
        phenotype = hasUpper ? presetData.dominant : presetData.recessive;
      } else {
        const hasUpper = genotype.split('').some(c => c === c.toUpperCase() && c !== c.toLowerCase());
        phenotype = hasUpper ? 'Dominant phenotype' : 'Recessive phenotype';
      }
      phenotypeMap[phenotype] = (phenotypeMap[phenotype] || 0) + count;
    });

    const phenoRatio = Object.entries(phenotypeMap)
      .sort(([,a], [,b]) => b - a)
      .map(([p, c]) => `${c} ${p}`)
      .join(' : ');

    // GCD for simplified ratio
    const phenoValues = Object.values(phenotypeMap);
    const gcd = phenoValues.reduce((a, b) => gcdCalc(a, b));
    const simplifiedRatio = Object.entries(phenotypeMap)
      .sort(([,a], [,b]) => b - a)
      .map(([p, c]) => `${c/gcd} ${p}`)
      .join(' : ');

    resultsArea.innerHTML = `
      <div class="results-panel">
        <h3>Results</h3>
        <table class="ratio-table">
          <thead>
            <tr><th>Genotype</th><th>Count</th><th>Fraction</th><th>Phenotype</th></tr>
          </thead>
          <tbody>${genotypeRows}</tbody>
        </table>
        <p style="margin-top:var(--space-lg);font-weight:600">
          Phenotype Ratio: ${simplifiedRatio}
        </p>
      </div>
    `;
  }

  function gcdCalc(a, b) {
    return b === 0 ? a : gcdCalc(b, a % b);
  }

  // ==========================================
  // Inheritance Patterns Tab
  // ==========================================
  function initPatternsTab() {
    const nav = document.getElementById('patternNav');
    const details = document.getElementById('patternDetails');
    if (!nav || !details) return;

    // Render navigation buttons
    nav.innerHTML = patterns.map((p, i) => `
      <button class="pattern-nav-btn ${i === 0 ? 'active' : ''}" data-pattern="${p.id}">${p.name}</button>
    `).join('');

    // Render detail panels
    details.innerHTML = patterns.map((p, i) => {
      let exampleHtml = '';
      if (p.example) {
        const result = punnett.cross(p.example.parent1, p.example.parent2);
        exampleHtml = `
          <div class="example-cross">
            <h4 class="example-cross-title">Worked Example: ${p.example.label}</h4>
            ${renderStaticGrid(result, 'mono')}
          </div>
        `;
      }

      let tryItHtml = '';
      if (p.tryIt) {
        tryItHtml = `
          <div class="practice-inline" style="margin-top:var(--space-lg)">
            <h4 style="margin-bottom:var(--space-sm)">Try It Yourself</h4>
            <p style="margin-bottom:var(--space-md)">${p.tryIt.prompt}</p>
            <button class="btn btn-primary btn-sm" data-tryit="${p.id}">Show Answer</button>
            <div id="tryit-${p.id}" style="margin-top:var(--space-md)"></div>
          </div>
        `;
      }

      return `
        <div class="pattern-detail ${i === 0 ? 'active' : ''}" id="pattern-${p.id}">
          <div class="concept-box">
            ${p.description}
          </div>
          ${exampleHtml}
          ${tryItHtml}
        </div>
      `;
    }).join('');

    // Navigation click handlers
    nav.querySelectorAll('.pattern-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        nav.querySelectorAll('.pattern-nav-btn').forEach(b => b.classList.remove('active'));
        details.querySelectorAll('.pattern-detail').forEach(d => d.classList.remove('active'));
        btn.classList.add('active');
        const panel = document.getElementById('pattern-' + btn.dataset.pattern);
        if (panel) panel.classList.add('active');
      });
    });

    // Try-it buttons
    details.querySelectorAll('[data-tryit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const patternId = btn.dataset.tryit;
        const pattern = patterns.find(p => p.id === patternId);
        if (!pattern || !pattern.tryIt) return;

        const result = punnett.cross(pattern.tryIt.parent1, pattern.tryIt.parent2);
        const container = document.getElementById('tryit-' + patternId);
        if (container) {
          container.innerHTML = renderStaticGrid(result, 'mono');
          // Add genotype counts
          const counts = result.genotypeCounts;
          const total = Object.values(counts).reduce((a, b) => a + b, 0);
          let summary = '<p style="margin-top:var(--space-sm);font-size:0.875rem"><strong>Results:</strong> ';
          summary += Object.entries(counts).map(([g, c]) => `${punnett.formatGenotype(g)} (${c}/${total})`).join(', ');
          summary += '</p>';
          container.innerHTML += summary;
        }
        btn.textContent = 'Answer Shown';
        btn.disabled = true;
        btn.style.opacity = '0.6';
      });
    });
  }

  function renderStaticGrid(result, type) {
    const size = type === 'di' ? 4 : 2;
    let html = `<div class="punnett-grid-container"><div class="punnett-grid ${type === 'di' ? 'di' : 'mono'}" style="pointer-events:none">`;
    html += `<div class="punnett-cell corner">&times;</div>`;

    result.parentTop.forEach(g => {
      html += `<div class="punnett-cell parent-top">${punnett.formatGenotype(g)}</div>`;
    });

    for (let r = 0; r < result.grid.length; r++) {
      html += `<div class="punnett-cell parent-left">${punnett.formatGenotype(result.parentLeft[r])}</div>`;
      for (let c = 0; c < result.grid[r].length; c++) {
        html += `<div class="punnett-cell offspring filled correct">${punnett.formatGenotype(result.grid[r][c])}</div>`;
      }
    }

    html += `</div></div>`;
    return html;
  }

  // ==========================================
  // Quiz Tab
  // ==========================================
  function initQuizTab() {
    quiz.render('quizContainer', quizQuestions, 'punnett');
  }

  // ==========================================
  // Initialize
  // ==========================================
  function init() {
    initPracticeTab();
    initPatternsTab();
    initQuizTab();
  }

  return { init };
})();
