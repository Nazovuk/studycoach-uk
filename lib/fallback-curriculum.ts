type TopicMap = Record<string, string[]>;
type SubjectMap = Record<string, TopicMap>;

const curriculum: Array<{ qualification: "GCSE" | "A_LEVEL"; subjects: SubjectMap }> = [
  {
    qualification: "GCSE",
    subjects: {
      Maths: {
        Number: ["Place value and ordering", "Factors multiples and primes", "Standard form", "Fractions decimals and percentages", "Bounds and estimation", "Surds"],
        Algebra: ["Simplifying expressions", "Expanding brackets", "Factorising", "Linear equations", "Rearranging formulae", "Sequences", "Quadratic equations", "Simultaneous equations", "Functions"],
        Ratio: ["Sharing in a ratio", "Direct proportion", "Inverse proportion", "Speed distance and time", "Density mass and volume", "Scale drawings"],
        Geometry: ["Angles", "Constructions and loci", "Transformations", "Pythagoras theorem", "Trigonometry", "Area and perimeter", "Circles", "Vectors"],
        Probability: ["Listing outcomes", "Relative frequency", "Venn diagrams", "Tree diagrams", "Conditional probability"],
        Statistics: ["Averages and range", "Frequency tables", "Scatter graphs", "Histograms", "Cumulative frequency", "Box plots"]
      },
      Biology: {
        "Cell Biology": ["Animal and plant cells", "Microscopy", "Cell specialisation", "Mitosis", "Stem cells", "Diffusion", "Osmosis", "Active transport"],
        Organisation: ["Digestive system", "Enzymes", "Food tests", "Heart and blood vessels", "Blood", "Plant transport"],
        "Infection and Response": ["Communicable diseases", "Viral diseases", "Bacterial diseases", "Human defence systems", "Vaccination", "Antibiotics"],
        Bioenergetics: ["Photosynthesis", "Limiting factors", "Aerobic respiration", "Anaerobic respiration", "Metabolism"],
        "Homeostasis and Response": ["Nervous system", "Reflex actions", "Endocrine system", "Blood glucose", "Kidney function", "Plant hormones"],
        "Inheritance Variation and Evolution": ["Meiosis", "DNA and genome", "Genetic inheritance", "Variation", "Evolution", "Selective breeding", "Genetic engineering"],
        Ecology: ["Ecosystems", "Abiotic and biotic factors", "Adaptations", "Food chains", "Carbon cycle", "Biodiversity", "Global warming"]
      },
      Chemistry: {
        "Atomic Structure": ["Atoms elements and compounds", "Mixtures", "Atomic structure", "Isotopes", "Electronic structure"],
        "Periodic Table": ["Development of periodic table", "Group 0", "Group 1", "Group 7", "Transition metals"],
        Bonding: ["Ionic bonding", "Covalent bonding", "Giant covalent structures", "Metallic bonding", "States of matter"],
        "Quantitative Chemistry": ["Relative formula mass", "Moles", "Reacting masses", "Concentration", "Percentage yield"],
        "Chemical Changes": ["Reactivity series", "Acids and alkalis", "Making salts", "Electrolysis", "Half equations"],
        "Energy Changes": ["Exothermic reactions", "Endothermic reactions", "Reaction profiles", "Bond energy calculations"],
        "Rates and Equilibrium": ["Collision theory", "Temperature and rate", "Concentration and rate", "Catalysts", "Equilibrium"],
        "Organic Chemistry": ["Crude oil", "Alkanes", "Cracking", "Alkenes", "Alcohols", "Polymers"],
        "Chemical Analysis": ["Pure substances", "Chromatography", "Gas tests", "Cation tests", "Anion tests"],
        "Chemistry of the Atmosphere": ["Early atmosphere", "Greenhouse gases", "Climate change", "Atmospheric pollutants"],
        "Using Resources": ["Potable water", "Waste water treatment", "Life cycle assessment", "Alloys", "Haber process"]
      },
      Physics: {
        Energy: ["Energy stores", "Kinetic energy", "Gravitational potential energy", "Specific heat capacity", "Power", "Efficiency", "Energy resources"],
        Electricity: ["Circuit symbols", "Current and charge", "Potential difference", "Resistance", "Series circuits", "Parallel circuits", "Mains electricity"],
        "Particle Model": ["Density", "States of matter", "Internal energy", "Specific latent heat", "Gas pressure"],
        "Atomic Structure": ["Atoms and isotopes", "Nuclear radiation", "Alpha beta and gamma", "Half-life", "Nuclear equations"],
        Forces: ["Scalars and vectors", "Weight mass and gravity", "Work done", "Moments", "Speed and velocity", "Newton laws", "Momentum"],
        Waves: ["Transverse and longitudinal waves", "Wave speed", "Reflection and refraction", "Electromagnetic spectrum", "Lenses"],
        "Magnetism and Electromagnetism": ["Magnetic fields", "Electromagnets", "Motor effect", "Generator effect", "Transformers"],
        "Space Physics": ["Solar system", "Life cycle of stars", "Orbital motion", "Red-shift", "Big Bang theory"]
      }
    }
  },
  {
    qualification: "A_LEVEL",
    subjects: {
      Maths: {
        "Pure Mathematics": ["Algebra and functions", "Coordinate geometry", "Sequences and series", "Trigonometry", "Exponentials and logarithms", "Differentiation", "Integration", "Vectors", "Proof"],
        Statistics: ["Sampling", "Data presentation", "Probability", "Statistical distributions", "Hypothesis testing"],
        Mechanics: ["Quantities and units", "Kinematics", "Forces and Newton laws", "Moments", "Projectiles"]
      },
      Biology: {
        "Biological Molecules": ["Carbohydrates", "Lipids", "Proteins", "Enzymes", "Nucleic acids", "ATP"],
        Cells: ["Cell structure", "Microscopy", "Cell membranes", "Transport across membranes", "Immune system"],
        "Organisms Exchange Substances": ["Gas exchange", "Digestion and absorption", "Mass transport in animals", "Mass transport in plants"],
        "Genetics and Variation": ["DNA genes and chromosomes", "Protein synthesis", "Genetic diversity", "Biodiversity", "Natural selection"]
      },
      Chemistry: {
        "Physical Chemistry": ["Atomic structure", "Amount of substance", "Bonding", "Energetics", "Kinetics", "Equilibria", "Redox"],
        "Inorganic Chemistry": ["Periodicity", "Group 2", "Group 7", "Transition metals", "Ions in aqueous solution"],
        "Organic Chemistry": ["Alkanes", "Halogenoalkanes", "Alkenes", "Alcohols", "Organic analysis", "Aromatic chemistry", "Polymers"]
      },
      Physics: {
        "Measurements and Particles": ["SI units", "Uncertainties", "Particles and antiparticles", "Quarks"],
        "Waves and Optics": ["Progressive waves", "Stationary waves", "Interference", "Diffraction", "Refraction"],
        "Mechanics and Materials": ["Motion graphs", "Projectile motion", "Newton laws", "Momentum", "Materials"],
        Electricity: ["Current and charge", "Resistance", "Circuit rules", "Resistivity", "Potential dividers"],
        "Fields and Nuclear Physics": ["Gravitational fields", "Electric fields", "Capacitors", "Magnetic fields", "Radioactive decay"]
      }
    }
  }
];

function slug(value: string) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

type FallbackQuestion = {
  prompt: string;
  answer: string;
  options: string[];
  hint: string;
  finalAnswer: string;
  solutionSteps?: string[];
};

type LearningContent = {
  lesson: string;
  examTips: string;
  commonMistakes: string;
  formulas: Array<{ label: string; expression: string; notes?: string }>;
  definitions: Array<{ term: string; meaning: string }>;
  examples: Array<{ title: string; prompt: string; steps: string[]; finalAnswer: string }>;
};

const cellBiologyQuestions: FallbackQuestion[] = [
  {
    prompt: "Which structure is found in both animal and plant cells?",
    answer: "Nucleus",
    options: ["Cell wall", "Nucleus", "Chloroplast", "Permanent vacuole"],
    hint: "Look for an organelle that both cell types normally contain.",
    finalAnswer: "Nucleus"
  },
  {
    prompt: "Which structure is found in plant cells but not in animal cells?",
    answer: "Cellulose cell wall",
    options: ["Nucleus", "Cellulose cell wall", "Cell membrane", "Cytoplasm"],
    hint: "Plant cells need extra support outside the cell membrane.",
    finalAnswer: "Cellulose cell wall"
  },
  {
    prompt: "What is the main job of the cell membrane?",
    answer: "It controls what enters and leaves the cell.",
    options: ["It stores genetic information.", "It controls what enters and leaves the cell.", "It makes glucose by photosynthesis.", "It gives plant cells a fixed shape."],
    hint: "Think about the boundary around the cell.",
    finalAnswer: "It controls what enters and leaves the cell."
  },
  {
    prompt: "Why do many plant leaf cells contain chloroplasts?",
    answer: "Chloroplasts absorb light for photosynthesis.",
    options: ["Chloroplasts control the cell.", "Chloroplasts absorb light for photosynthesis.", "Chloroplasts release energy in respiration.", "Chloroplasts make proteins."],
    hint: "Chloroplasts contain chlorophyll.",
    finalAnswer: "Chloroplasts absorb light for photosynthesis."
  },
  {
    prompt: "Which organelle is the site of most aerobic respiration?",
    answer: "Mitochondria",
    options: ["Ribosomes", "Mitochondria", "Permanent vacuole", "Cell wall"],
    hint: "This organelle releases energy from glucose.",
    finalAnswer: "Mitochondria"
  },
  {
    prompt: "What do ribosomes do in a cell?",
    answer: "They make proteins.",
    options: ["They store cell sap.", "They make proteins.", "They control osmosis.", "They absorb light."],
    hint: "Ribosomes are tiny structures in the cytoplasm.",
    finalAnswer: "They make proteins."
  },
  {
    prompt: "A microscope image shows a cell with a cell wall, chloroplasts and a large permanent vacuole. What type of cell is it?",
    answer: "Plant cell",
    options: ["Animal cell", "Plant cell", "Bacterial cell", "Sperm cell"],
    hint: "Chloroplasts and a permanent vacuole are strong clues.",
    finalAnswer: "Plant cell"
  },
  {
    prompt: "What does the nucleus contain?",
    answer: "Genetic material",
    options: ["Cell sap", "Genetic material", "Chlorophyll", "Digestive enzymes"],
    hint: "The nucleus controls cell activities because of what it stores.",
    finalAnswer: "Genetic material"
  },
  {
    prompt: "Which statement about cytoplasm is correct?",
    answer: "Many chemical reactions happen in the cytoplasm.",
    options: ["It is made of cellulose.", "Many chemical reactions happen in the cytoplasm.", "It is found only in plant cells.", "It controls all movement into the cell."],
    hint: "Cytoplasm is the jelly-like material inside the cell.",
    finalAnswer: "Many chemical reactions happen in the cytoplasm."
  },
  {
    prompt: "What is stored in the permanent vacuole of a plant cell?",
    answer: "Cell sap",
    options: ["DNA", "Cell sap", "Chlorophyll", "Starch only"],
    hint: "The permanent vacuole helps keep plant cells firm.",
    finalAnswer: "Cell sap"
  },
  {
    prompt: "Why does a plant cell wall help prevent the cell bursting when water enters?",
    answer: "It is strong and supports the cell.",
    options: ["It pumps water out by active transport.", "It is strong and supports the cell.", "It digests extra water.", "It removes the nucleus."],
    hint: "The cell wall is rigid.",
    finalAnswer: "It is strong and supports the cell."
  },
  {
    prompt: "Which part of a plant cell contains chlorophyll?",
    answer: "Chloroplast",
    options: ["Nucleus", "Chloroplast", "Cell membrane", "Ribosome"],
    hint: "Chlorophyll is the green pigment used in photosynthesis.",
    finalAnswer: "Chloroplast"
  },
  {
    prompt: "Which cell part is present in animal cells, plant cells and bacterial cells?",
    answer: "Cell membrane",
    options: ["Chloroplast", "Cell membrane", "Nucleus", "Permanent vacuole"],
    hint: "All cells need a boundary around the cytoplasm.",
    finalAnswer: "Cell membrane"
  },
  {
    prompt: "A cell has no chloroplasts and no cellulose cell wall. Which conclusion is most likely?",
    answer: "It is an animal cell.",
    options: ["It must be a leaf palisade cell.", "It is an animal cell.", "It must photosynthesise.", "It has no cell membrane."],
    hint: "Animal cells do not have chloroplasts or a cellulose cell wall.",
    finalAnswer: "It is an animal cell."
  },
  {
    prompt: "Which feature explains why plant cells often have a regular, box-like shape under a microscope?",
    answer: "A rigid cell wall",
    options: ["Many ribosomes", "A rigid cell wall", "A flexible nucleus", "A thin cytoplasm layer only"],
    hint: "The shape is mainly caused by a structure outside the membrane.",
    finalAnswer: "A rigid cell wall"
  },
  {
    prompt: "Which statement correctly compares animal and plant cells?",
    answer: "Both have cytoplasm, a cell membrane and a nucleus.",
    options: ["Both have chloroplasts.", "Both have cytoplasm, a cell membrane and a nucleus.", "Only plant cells have mitochondria.", "Only animal cells have ribosomes."],
    hint: "Focus on structures common to eukaryotic cells.",
    finalAnswer: "Both have cytoplasm, a cell membrane and a nucleus."
  },
  {
    prompt: "A student says cell walls control what enters and leaves a cell. What is the correction?",
    answer: "The cell membrane controls movement in and out.",
    options: ["The nucleus controls movement in and out.", "The cell membrane controls movement in and out.", "The vacuole controls movement in and out.", "The ribosomes control movement in and out."],
    hint: "The cell wall supports; the membrane controls exchange.",
    finalAnswer: "The cell membrane controls movement in and out."
  },
  {
    prompt: "Which structure would be most useful for identifying a plant cell in a light microscope image?",
    answer: "Cell wall",
    options: ["Cytoplasm", "Cell wall", "Cell membrane", "Mitochondria"],
    hint: "Choose the feature clearly visible and not found in animal cells.",
    finalAnswer: "Cell wall"
  },
  {
    prompt: "Why do animal cells not need chloroplasts?",
    answer: "Animal cells do not photosynthesise.",
    options: ["Animal cells have no cytoplasm.", "Animal cells do not photosynthesise.", "Animal cells have no mitochondria.", "Animal cells cannot respire."],
    hint: "Chloroplasts are for photosynthesis.",
    finalAnswer: "Animal cells do not photosynthesise."
  },
  {
    prompt: "Which cell structure controls the activities of an animal cell?",
    answer: "Nucleus",
    options: ["Cell wall", "Nucleus", "Chloroplast", "Vacuole"],
    hint: "It contains chromosomes.",
    finalAnswer: "Nucleus"
  }
];

const subjectQuestionPools: Record<string, FallbackQuestion[]> = {
  Biology: [
    {
      prompt: "A red blood cell is adapted to carry oxygen. Which feature helps this function?",
      answer: "It contains haemoglobin and has a biconcave shape.",
      options: ["It has a cell wall.", "It contains haemoglobin and has a biconcave shape.", "It has many chloroplasts.", "It has a long tail for swimming."],
      hint: "Link the structure to oxygen transport.",
      finalAnswer: "It contains haemoglobin and has a biconcave shape."
    },
    {
      prompt: "Which process moves oxygen from the alveoli into the blood?",
      answer: "Diffusion",
      options: ["Active transport", "Diffusion", "Osmosis", "Mitosis"],
      hint: "Oxygen moves from a higher concentration to a lower concentration.",
      finalAnswer: "Diffusion"
    },
    {
      prompt: "What is produced by white blood cells to target specific pathogens?",
      answer: "Antibodies",
      options: ["Urea", "Antibodies", "Starch", "Bile"],
      hint: "They bind to antigens on pathogens.",
      finalAnswer: "Antibodies"
    },
    {
      prompt: "Which condition increases the rate of enzyme-controlled reactions up to the optimum?",
      answer: "Increasing temperature",
      options: ["Removing the substrate", "Increasing temperature", "Changing the product into water", "Removing all enzymes"],
      hint: "Particles collide more often before enzymes denature.",
      finalAnswer: "Increasing temperature"
    },
    {
      prompt: "Which substance is transported in the xylem?",
      answer: "Water and mineral ions",
      options: ["Glucose only", "Water and mineral ions", "Amino acids only", "Oxygen only"],
      hint: "Xylem carries substances from roots to leaves.",
      finalAnswer: "Water and mineral ions"
    }
  ],
  Chemistry: [
    {
      prompt: "Which statement describes an isotope?",
      answer: "Atoms of the same element with different numbers of neutrons.",
      options: ["Atoms with different numbers of protons.", "Atoms of the same element with different numbers of neutrons.", "Compounds with the same formula.", "Ions with no electrons."],
      hint: "Same element means same number of protons.",
      finalAnswer: "Atoms of the same element with different numbers of neutrons."
    },
    {
      prompt: "Which method separates an insoluble solid from a liquid?",
      answer: "Filtration",
      options: ["Crystallisation", "Filtration", "Electrolysis", "Titration"],
      hint: "The solid is trapped by filter paper.",
      finalAnswer: "Filtration"
    },
    {
      prompt: "What type of bonding is found in sodium chloride?",
      answer: "Ionic bonding",
      options: ["Metallic bonding", "Ionic bonding", "Covalent bonding between molecules", "Hydrogen bonding only"],
      hint: "A metal transfers electrons to a non-metal.",
      finalAnswer: "Ionic bonding"
    },
    {
      prompt: "Which gas relights a glowing splint?",
      answer: "Oxygen",
      options: ["Hydrogen", "Oxygen", "Carbon dioxide", "Chlorine"],
      hint: "This is the standard test for oxygen.",
      finalAnswer: "Oxygen"
    },
    {
      prompt: "What happens to pH when an acid is neutralised by an alkali?",
      answer: "The pH moves towards 7.",
      options: ["The pH always becomes 0.", "The pH moves towards 7.", "The pH always becomes 14.", "The pH cannot change."],
      hint: "Neutral solutions have pH 7.",
      finalAnswer: "The pH moves towards 7."
    }
  ],
  Physics: [
    {
      prompt: "A force of 20 N moves an object 3 m in the direction of the force. How much work is done?",
      answer: "60 J",
      options: ["6.7 J", "60 J", "23 J", "600 J"],
      hint: "Work done = force x distance.",
      finalAnswer: "60 J"
    },
    {
      prompt: "Which quantity is measured in amperes?",
      answer: "Current",
      options: ["Voltage", "Current", "Resistance", "Energy"],
      hint: "Ammeters measure it.",
      finalAnswer: "Current"
    },
    {
      prompt: "What happens to current in a series circuit?",
      answer: "It is the same at every point.",
      options: ["It is used up by each component.", "It is the same at every point.", "It is zero after the first resistor.", "It doubles after each component."],
      hint: "There is only one path for charge.",
      finalAnswer: "It is the same at every point."
    },
    {
      prompt: "Which equation links density, mass and volume?",
      answer: "density = mass / volume",
      options: ["density = mass x volume", "density = mass / volume", "density = volume / mass", "density = mass + volume"],
      hint: "Density tells you mass per unit volume.",
      finalAnswer: "density = mass / volume"
    },
    {
      prompt: "Which radiation is stopped by paper?",
      answer: "Alpha radiation",
      options: ["Gamma radiation", "Alpha radiation", "X-rays", "Neutrons only"],
      hint: "Alpha is the least penetrating of alpha, beta and gamma.",
      finalAnswer: "Alpha radiation"
    }
  ],
  Maths: [
    {
      prompt: "A price is increased from 80 pounds to 100 pounds. What is the percentage increase?",
      answer: "25%",
      options: ["20%", "25%", "80%", "125%"],
      hint: "Percentage increase = increase / original x 100.",
      finalAnswer: "25%"
    },
    {
      prompt: "Solve 3x + 5 = 20.",
      answer: "x = 5",
      options: ["x = 15", "x = 5", "x = 25", "x = 8.3"],
      hint: "Subtract 5 first, then divide by 3.",
      finalAnswer: "x = 5"
    },
    {
      prompt: "A bag contains 3 red counters and 7 blue counters. What is the probability of picking a red counter?",
      answer: "3/10",
      options: ["3/7", "3/10", "7/10", "10/3"],
      hint: "Probability = favourable outcomes / total outcomes.",
      finalAnswer: "3/10"
    },
    {
      prompt: "Expand 4(x + 3).",
      answer: "4x + 12",
      options: ["4x + 3", "4x + 12", "x + 12", "7x"],
      hint: "Multiply every term inside the bracket by 4.",
      finalAnswer: "4x + 12"
    },
    {
      prompt: "What is the mean of 4, 6, 10 and 12?",
      answer: "8",
      options: ["7", "8", "10", "32"],
      hint: "Add the values and divide by how many there are.",
      finalAnswer: "8"
    }
  ]
};

function mathsAlgebraQuestion(index: number): FallbackQuestion {
  const family = index % 8;
  const n = Math.floor(index / 8);

  if (family === 0) {
    const a = 2 + (n % 7);
    const x = 3 + n;
    const b = 4 + n;
    const c = a * x + b;
    return {
      prompt: `Solve ${a}x + ${b} = ${c}.`,
      answer: `x = ${x}`,
      options: [`x = ${x + 2}`, `x = ${x}`, `x = ${Math.max(1, x - 2)}`, `x = ${c}`],
      hint: "Undo the addition or subtraction first, then divide by the coefficient of x.",
      finalAnswer: `x = ${x}`,
      solutionSteps: [`${a}x + ${b} = ${c}`, `${a}x = ${c - b}`, `x = ${(c - b) / a}`]
    };
  }

  if (family === 1) {
    const a = 2 + (n % 5);
    const p = 1 + n;
    const q = 3 + 2 * n;
    return {
      prompt: `Expand and simplify ${a}x(${p}x + ${q}).`,
      answer: `${a * p}x^2 + ${a * q}x`,
      options: [`${a + p}x^2 + ${q}x`, `${a * p}x^2 + ${a * q}x`, `${a * p}x + ${a * q}`, `${p}x^2 + ${a * q}x`],
      hint: "Multiply every term inside the bracket by the term outside.",
      finalAnswer: `${a * p}x^2 + ${a * q}x`,
      solutionSteps: [`${a}x x ${p}x = ${a * p}x^2`, `${a}x x ${q} = ${a * q}x`, `So the expression is ${a * p}x^2 + ${a * q}x.`]
    };
  }

  if (family === 2) {
    const p = 2 + n;
    const q = 5 + n;
    const sum = p + q;
    const product = p * q;
    return {
      prompt: `Factorise x^2 + ${sum}x + ${product}.`,
      answer: `(x + ${p})(x + ${q})`,
      options: [`(x + ${sum})(x + 1)`, `(x + ${p})(x + ${q})`, `(x - ${p})(x - ${q})`, `(x + ${product})(x + ${sum})`],
      hint: "Find two numbers that add to the coefficient of x and multiply to the constant.",
      finalAnswer: `(x + ${p})(x + ${q})`,
      solutionSteps: [`Find two numbers that multiply to ${product}.`, `${p} + ${q} = ${sum} and ${p} x ${q} = ${product}.`, `Therefore x^2 + ${sum}x + ${product} = (x + ${p})(x + ${q}).`]
    };
  }

  if (family === 3) {
    const m = 2 + (n % 6);
    const c = 1 + 2 * n;
    const x = 2 + n;
    return {
      prompt: `For f(x) = ${m}x + ${c}, find f(${x}).`,
      answer: `${m * x + c}`,
      options: [`${m + x + c}`, `${m * x + c}`, `${m * x}`, `${x + c}`],
      hint: "Substitute the input value wherever you see x.",
      finalAnswer: `${m * x + c}`,
      solutionSteps: [`f(${x}) = ${m} x ${x} + ${c}`, `${m * x} + ${c} = ${m * x + c}`]
    };
  }

  if (family === 4) {
    const m = 2 + (n % 6);
    const c = 1 + n;
    return {
      prompt: `Find the inverse function of f(x) = ${m}x + ${c}.`,
      answer: `f^-1(x) = (x - ${c}) / ${m}`,
      options: [`f^-1(x) = ${m}x - ${c}`, `f^-1(x) = (x - ${c}) / ${m}`, `f^-1(x) = (x + ${c}) / ${m}`, `f^-1(x) = ${m}(x - ${c})`],
      hint: "Write y = f(x), swap x and y, then rearrange for y.",
      finalAnswer: `f^-1(x) = (x - ${c}) / ${m}`,
      solutionSteps: [`Let y = ${m}x + ${c}.`, `Swap variables: x = ${m}y + ${c}.`, `x - ${c} = ${m}y, so y = (x - ${c}) / ${m}.`]
    };
  }

  if (family === 5) {
    const x = 2 + n;
    const y = 1 + 2 * n;
    const s = x + y;
    const d = x - y;
    return {
      prompt: `Solve the simultaneous equations x + y = ${s} and x - y = ${d}.`,
      answer: `x = ${x}, y = ${y}`,
      options: [`x = ${y}, y = ${x}`, `x = ${x}, y = ${y}`, `x = ${s}, y = ${d}`, `x = ${d}, y = ${s}`],
      hint: "Add the equations to eliminate y.",
      finalAnswer: `x = ${x}, y = ${y}`,
      solutionSteps: [`Add the equations: 2x = ${s + d}.`, `x = ${x}.`, `Substitute into x + y = ${s}: y = ${y}.`]
    };
  }

  if (family === 6) {
    const a = 2 + (n % 6);
    const x = 3 + n;
    const b = 1 + n;
    const c = a * x + b;
    return {
      prompt: `Solve the inequality ${a}x + ${b} > ${c}.`,
      answer: `x > ${x}`,
      options: [`x < ${x}`, `x > ${x}`, `x > ${x + b}`, `x < ${Math.max(1, x - b)}`],
      hint: "Rearrange like an equation. The inequality sign only flips if you divide by a negative.",
      finalAnswer: `x > ${x}`,
      solutionSteps: [`${a}x + ${b} > ${c}`, `${a}x > ${c - b}`, `x > ${x}`]
    };
  }

  const p = 2 + n;
  const q = 1 + n;
  return {
    prompt: `Complete the square for x^2 + ${2 * p}x + ${q}.`,
    answer: `(x + ${p})^2 ${q - p * p >= 0 ? "+" : "-"} ${Math.abs(q - p * p)}`,
    options: [`(x + ${2 * p})^2 + ${q}`, `(x + ${p})^2 ${q - p * p >= 0 ? "+" : "-"} ${Math.abs(q - p * p)}`, `(x - ${p})^2 + ${q + p * p}`, `(x + ${p})^2 + ${q + p * p}`],
    hint: "Halve the coefficient of x, square it, then balance the expression.",
    finalAnswer: `(x + ${p})^2 ${q - p * p >= 0 ? "+" : "-"} ${Math.abs(q - p * p)}`,
    solutionSteps: [`Half of ${2 * p} is ${p}.`, `x^2 + ${2 * p}x = (x + ${p})^2 - ${p * p}.`, `So x^2 + ${2 * p}x + ${q} = (x + ${p})^2 ${q - p * p >= 0 ? "+" : "-"} ${Math.abs(q - p * p)}.`]
  };
}

function mathsAnglesQuestion(index: number): FallbackQuestion {
  const family = index % 10;
  const n = Math.floor(index / 10);

  if (family === 0) {
    const known = 35 + ((n * 7) % 110);
    const answer = 180 - known;
    return {
      prompt: `Two adjacent angles on a straight line are ${known} degrees and x degrees. Find x.`,
      answer: `${answer} degrees`,
      options: [`${known} degrees`, `${answer} degrees`, `${360 - known} degrees`, `${90 - (known % 90)} degrees`],
      hint: "Angles on a straight line add to 180 degrees.",
      finalAnswer: `${answer} degrees`,
      solutionSteps: [`Angles on a straight line add to 180 degrees.`, `x = 180 - ${known}`, `x = ${answer} degrees.`]
    };
  }

  if (family === 1) {
    const a = 70 + ((n * 5) % 80);
    const answer = 360 - a;
    return {
      prompt: `A reflex angle and a smaller angle meet at a point. The smaller angle is ${a} degrees. Find the reflex angle.`,
      answer: `${answer} degrees`,
      options: [`${180 - a} degrees`, `${answer} degrees`, `${a + 90} degrees`, `${a} degrees`],
      hint: "Angles around a point add to 360 degrees.",
      finalAnswer: `${answer} degrees`,
      solutionSteps: [`Angles around a point add to 360 degrees.`, `Reflex angle = 360 - ${a}`, `Reflex angle = ${answer} degrees.`]
    };
  }

  if (family === 2) {
    const a = 35 + ((n * 4) % 45);
    const b = 45 + ((n * 3) % 55);
    const answer = 180 - a - b;
    return {
      prompt: `A triangle has angles ${a} degrees, ${b} degrees and x degrees. Find x.`,
      answer: `${answer} degrees`,
      options: [`${a + b} degrees`, `${answer} degrees`, `${180 - a} degrees`, `${180 - b} degrees`],
      hint: "Interior angles in a triangle add to 180 degrees.",
      finalAnswer: `${answer} degrees`,
      solutionSteps: [`Interior angles in a triangle add to 180 degrees.`, `x = 180 - ${a} - ${b}`, `x = ${answer} degrees.`]
    };
  }

  if (family === 3) {
    const a = 70 + ((n * 3) % 40);
    const b = 80 + ((n * 5) % 45);
    const c = 65 + ((n * 4) % 50);
    const answer = 360 - a - b - c;
    return {
      prompt: `A quadrilateral has interior angles ${a} degrees, ${b} degrees, ${c} degrees and x degrees. Find x.`,
      answer: `${answer} degrees`,
      options: [`${180 - answer} degrees`, `${answer} degrees`, `${a + b + c} degrees`, `${360 - a - b} degrees`],
      hint: "Interior angles in a quadrilateral add to 360 degrees.",
      finalAnswer: `${answer} degrees`,
      solutionSteps: [`Interior angles in a quadrilateral add to 360 degrees.`, `x = 360 - ${a} - ${b} - ${c}`, `x = ${answer} degrees.`]
    };
  }

  if (family === 4) {
    const sides = 5 + n;
    const answer = (sides - 2) * 180;
    return {
      prompt: `Find the sum of the interior angles of a ${sides}-sided polygon.`,
      answer: `${answer} degrees`,
      options: [`${sides * 180} degrees`, `${answer} degrees`, `${360 / sides} degrees`, `${(sides - 1) * 180} degrees`],
      hint: "Interior angle sum of an n-sided polygon is (n - 2) x 180 degrees.",
      finalAnswer: `${answer} degrees`,
      solutionSteps: [`Use (n - 2) x 180 degrees.`, `(${sides} - 2) x 180 = ${sides - 2} x 180`, `Sum = ${answer} degrees.`]
    };
  }

  if (family === 5) {
    const sides = 5 + n;
    const answer = 360 / sides;
    const rounded = Number.isInteger(answer) ? `${answer}` : answer.toFixed(1);
    return {
      prompt: `Find one exterior angle of a regular ${sides}-sided polygon. Give your answer to 1 decimal place if needed.`,
      answer: `${rounded} degrees`,
      options: [`${(180 - answer).toFixed(1)} degrees`, `${rounded} degrees`, `${((sides - 2) * 180).toFixed(1)} degrees`, `${(180 / sides).toFixed(1)} degrees`],
      hint: "Exterior angles of any polygon add to 360 degrees.",
      finalAnswer: `${rounded} degrees`,
      solutionSteps: [`Exterior angles add to 360 degrees.`, `One exterior angle = 360 / ${sides}`, `One exterior angle = ${rounded} degrees.`]
    };
  }

  if (family === 6) {
    const sides = 5 + n;
    const exterior = 360 / sides;
    const interior = 180 - exterior;
    const rounded = Number.isInteger(interior) ? `${interior}` : interior.toFixed(1);
    return {
      prompt: `Find one interior angle of a regular ${sides}-sided polygon. Give your answer to 1 decimal place if needed.`,
      answer: `${rounded} degrees`,
      options: [`${exterior.toFixed(1)} degrees`, `${rounded} degrees`, `${((sides - 2) * 180).toFixed(1)} degrees`, `${(360 / (sides - 2)).toFixed(1)} degrees`],
      hint: "Interior angle and exterior angle at a vertex add to 180 degrees.",
      finalAnswer: `${rounded} degrees`,
      solutionSteps: [`One exterior angle = 360 / ${sides} = ${exterior.toFixed(1)} degrees.`, `Interior angle = 180 - exterior angle.`, `Interior angle = ${rounded} degrees.`]
    };
  }

  if (family === 7) {
    const known = 42 + ((n * 6) % 95);
    return {
      prompt: `Two parallel lines are cut by a transversal. An angle is ${known} degrees. The corresponding angle is x degrees. Find x.`,
      answer: `${known} degrees`,
      options: [`${180 - known} degrees`, `${known} degrees`, `${known + 90} degrees`, `${360 - known} degrees`],
      hint: "Corresponding angles on parallel lines are equal.",
      finalAnswer: `${known} degrees`,
      solutionSteps: [`Corresponding angles are equal.`, `x = ${known} degrees.`]
    };
  }

  if (family === 8) {
    const known = 50 + ((n * 7) % 80);
    const answer = 180 - known;
    return {
      prompt: `Two parallel lines are cut by a transversal. A co-interior angle is ${known} degrees and the other is x degrees. Find x.`,
      answer: `${answer} degrees`,
      options: [`${known} degrees`, `${answer} degrees`, `${360 - known} degrees`, `${known - 20} degrees`],
      hint: "Co-interior angles on parallel lines add to 180 degrees.",
      finalAnswer: `${answer} degrees`,
      solutionSteps: [`Co-interior angles add to 180 degrees.`, `x = 180 - ${known}`, `x = ${answer} degrees.`]
    };
  }

  const exterior = 65 + ((n * 5) % 80);
  const otherInterior = exterior - 20;
  return {
    prompt: `An exterior angle of a triangle is ${exterior} degrees. One opposite interior angle is ${otherInterior} degrees and the other is x degrees. Find x.`,
    answer: `20 degrees`,
    options: [`${exterior} degrees`, `20 degrees`, `${180 - exterior} degrees`, `${otherInterior} degrees`],
    hint: "The exterior angle of a triangle equals the sum of the two opposite interior angles.",
    finalAnswer: `20 degrees`,
    solutionSteps: [`Exterior angle = sum of opposite interior angles.`, `${exterior} = ${otherInterior} + x`, `x = 20 degrees.`]
  };
}

function mathsVectorsQuestion(index: number): FallbackQuestion {
  const family = index % 10;
  const n = Math.floor(index / 10);

  if (family === 0) {
    const ax = 1 + n;
    const ay = 2 + (n % 9);
    const bx = 3 + (n % 8);
    const by = 1 + ((n * 2) % 9);
    return {
      prompt: `Vector a = (${ax}, ${ay}) and vector b = (${bx}, ${by}). Find a + b.`,
      answer: `(${ax + bx}, ${ay + by})`,
      options: [`(${ax - bx}, ${ay - by})`, `(${ax + bx}, ${ay + by})`, `(${ax + by}, ${ay + bx})`, `(${ax * bx}, ${ay * by})`],
      hint: "Add corresponding components.",
      finalAnswer: `(${ax + bx}, ${ay + by})`,
      solutionSteps: [`Add x-components: ${ax} + ${bx} = ${ax + bx}.`, `Add y-components: ${ay} + ${by} = ${ay + by}.`, `a + b = (${ax + bx}, ${ay + by}).`]
    };
  }

  if (family === 1) {
    const ax = 8 + n;
    const ay = 10 + n;
    const bx = 2 + (n % 7);
    const by = 3 + ((n * 2) % 7);
    return {
      prompt: `Vector a = (${ax}, ${ay}) and vector b = (${bx}, ${by}). Find a - b.`,
      answer: `(${ax - bx}, ${ay - by})`,
      options: [`(${ax + bx}, ${ay + by})`, `(${ax - bx}, ${ay - by})`, `(${bx - ax}, ${by - ay})`, `(${ax - by}, ${ay - bx})`],
      hint: "Subtract corresponding components.",
      finalAnswer: `(${ax - bx}, ${ay - by})`,
      solutionSteps: [`Subtract x-components: ${ax} - ${bx} = ${ax - bx}.`, `Subtract y-components: ${ay} - ${by} = ${ay - by}.`, `a - b = (${ax - bx}, ${ay - by}).`]
    };
  }

  if (family === 2) {
    const k = 2 + (n % 6);
    const x = 1 + n;
    const y = 2 + (n % 8);
    return {
      prompt: `Vector v = (${x}, ${y}). Find ${k}v.`,
      answer: `(${k * x}, ${k * y})`,
      options: [`(${x + k}, ${y + k})`, `(${k * x}, ${k * y})`, `(${k * y}, ${k * x})`, `(${x - k}, ${y - k})`],
      hint: "Multiply each component by the scalar.",
      finalAnswer: `(${k * x}, ${k * y})`,
      solutionSteps: [`${k}v = ${k}(${x}, ${y}).`, `Multiply each component by ${k}.`, `${k}v = (${k * x}, ${k * y}).`]
    };
  }

  if (family === 3) {
    const x = 3 + (n % 10);
    const y = 4 + (n % 9);
    const answer = Math.sqrt(x * x + y * y);
    const rounded = answer.toFixed(1);
    return {
      prompt: `Find the magnitude of vector (${x}, ${y}). Give your answer to 1 decimal place.`,
      answer: `${rounded}`,
      options: [`${(x + y).toFixed(1)}`, `${rounded}`, `${Math.abs(x - y).toFixed(1)}`, `${(x * y).toFixed(1)}`],
      hint: "Magnitude of (x, y) is sqrt(x^2 + y^2).",
      finalAnswer: `${rounded}`,
      solutionSteps: [`Magnitude = sqrt(${x}^2 + ${y}^2).`, `Magnitude = sqrt(${x * x + y * y}).`, `Magnitude = ${rounded}.`]
    };
  }

  if (family === 4) {
    const ax = 1 + n;
    const ay = 3 + (n % 8);
    const bx = ax + 4 + (n % 6);
    const by = ay + 2 + ((n * 2) % 6);
    return {
      prompt: `Point A is (${ax}, ${ay}) and point B is (${bx}, ${by}). Find vector AB.`,
      answer: `(${bx - ax}, ${by - ay})`,
      options: [`(${ax - bx}, ${ay - by})`, `(${bx - ax}, ${by - ay})`, `(${ax + bx}, ${ay + by})`, `(${by - ay}, ${bx - ax})`],
      hint: "Vector AB = position of B - position of A.",
      finalAnswer: `(${bx - ax}, ${by - ay})`,
      solutionSteps: [`AB = B - A.`, `AB = (${bx} - ${ax}, ${by} - ${ay}).`, `AB = (${bx - ax}, ${by - ay}).`]
    };
  }

  if (family === 5) {
    const ax = 2 + n;
    const ay = 1 + (n % 7);
    const bx = ax + 6 + (n % 8);
    const by = ay + 4 + ((n * 3) % 8);
    return {
      prompt: `Point A is (${ax}, ${ay}) and point B is (${bx}, ${by}). Find the midpoint of AB.`,
      answer: `(${(ax + bx) / 2}, ${(ay + by) / 2})`,
      options: [`(${bx - ax}, ${by - ay})`, `(${(ax + bx) / 2}, ${(ay + by) / 2})`, `(${ax + bx}, ${ay + by})`, `(${(bx - ax) / 2}, ${(by - ay) / 2})`],
      hint: "Average the x-coordinates and average the y-coordinates.",
      finalAnswer: `(${(ax + bx) / 2}, ${(ay + by) / 2})`,
      solutionSteps: [`Midpoint = ((${ax} + ${bx}) / 2, (${ay} + ${by}) / 2).`, `Midpoint = (${(ax + bx) / 2}, ${(ay + by) / 2}).`]
    };
  }

  if (family === 6) {
    const x = 2 + (n % 8);
    const y = 3 + (n % 7);
    const k = 2 + (n % 5);
    return {
      prompt: `Vector p = (${x}, ${y}) and vector q = (${k * x}, ${k * y}). What is the relationship between p and q?`,
      answer: `q = ${k}p, so the vectors are parallel.`,
      options: [`q is perpendicular to p.`, `q = ${k}p, so the vectors are parallel.`, `p + q = 0.`, `p and q have equal magnitude.`],
      hint: "Parallel vectors are scalar multiples of each other.",
      finalAnswer: `q = ${k}p, so the vectors are parallel.`,
      solutionSteps: [`Compare components: (${k * x}, ${k * y}) = ${k}(${x}, ${y}).`, `So q is a scalar multiple of p.`, `Therefore p and q are parallel.`]
    };
  }

  if (family === 7) {
    const ax = 1 + n;
    const ay = 2 + (n % 6);
    const bx = 4 + (n % 7);
    const by = 1 + ((n * 2) % 8);
    return {
      prompt: `Vector a = (${ax}, ${ay}) and vector b = (${bx}, ${by}). Find 2a + b.`,
      answer: `(${2 * ax + bx}, ${2 * ay + by})`,
      options: [`(${ax + 2 * bx}, ${ay + 2 * by})`, `(${2 * ax + bx}, ${2 * ay + by})`, `(${2 * ax - bx}, ${2 * ay - by})`, `(${ax + bx}, ${ay + by})`],
      hint: "Calculate 2a first, then add b.",
      finalAnswer: `(${2 * ax + bx}, ${2 * ay + by})`,
      solutionSteps: [`2a = (${2 * ax}, ${2 * ay}).`, `2a + b = (${2 * ax} + ${bx}, ${2 * ay} + ${by}).`, `2a + b = (${2 * ax + bx}, ${2 * ay + by}).`]
    };
  }

  if (family === 8) {
    const ax = 8 + n;
    const ay = 7 + (n % 8);
    const bx = 2 + (n % 6);
    const by = 1 + ((n * 2) % 6);
    return {
      prompt: `Vector a = (${ax}, ${ay}) and vector b = (${bx}, ${by}). Find a - 2b.`,
      answer: `(${ax - 2 * bx}, ${ay - 2 * by})`,
      options: [`(${ax - bx}, ${ay - by})`, `(${ax - 2 * bx}, ${ay - 2 * by})`, `(${2 * bx - ax}, ${2 * by - ay})`, `(${ax + 2 * bx}, ${ay + 2 * by})`],
      hint: "Calculate 2b first, then subtract it from a.",
      finalAnswer: `(${ax - 2 * bx}, ${ay - 2 * by})`,
      solutionSteps: [`2b = (${2 * bx}, ${2 * by}).`, `a - 2b = (${ax} - ${2 * bx}, ${ay} - ${2 * by}).`, `a - 2b = (${ax - 2 * bx}, ${ay - 2 * by}).`]
    };
  }

  const ax = 2 + n;
  const ay = 3 + (n % 9);
  const bx = ax + 5 + (n % 7);
  const by = ay + 6 + ((n * 2) % 7);
  return {
    prompt: `The position vector of A is (${ax}, ${ay}) and vector AB = (${bx - ax}, ${by - ay}). Find the position vector of B.`,
    answer: `(${bx}, ${by})`,
    options: [`(${bx - ax}, ${by - ay})`, `(${bx}, ${by})`, `(${ax - bx}, ${ay - by})`, `(${ax + by}, ${ay + bx})`],
    hint: "Position vector of B = position vector of A + vector AB.",
    finalAnswer: `(${bx}, ${by})`,
    solutionSteps: [`B = A + AB.`, `B = (${ax}, ${ay}) + (${bx - ax}, ${by - ay}).`, `B = (${bx}, ${by}).`]
  };
}

function mathsFactorsQuestion(index: number): FallbackQuestion {
  const family = index % 6;
  const n = Math.floor(index / 6);
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131];

  if (family === 0) {
    const value = 29 + 2 * n;
    const isPrime = (() => {
      for (let factor = 2; factor * factor <= value; factor += 1) {
        if (value % factor === 0) return false;
      }
      return true;
    })();
    return {
      prompt: `Is ${value} a prime number?`,
      answer: isPrime ? "Yes" : "No",
      options: [isPrime ? "No" : "Yes", isPrime ? "Yes" : "No", "Only if it is even", "It cannot be decided"],
      hint: "A prime number has exactly two factors: 1 and itself.",
      finalAnswer: isPrime ? "Yes" : "No",
      solutionSteps: [`Check divisibility by prime numbers up to sqrt(${value}).`, isPrime ? `${value} has no factors other than 1 and itself.` : `${value} has a factor other than 1 and itself.`, `So the answer is ${isPrime ? "Yes" : "No"}.`]
    };
  }

  if (family === 1) {
    const a = 18 + 6 * n;
    const b = 24 + 6 * n;
    const answer = 6;
    return {
      prompt: `Find the highest common factor (HCF) of ${a} and ${b}.`,
      answer: `${answer}`,
      options: [`${answer - 1}`, `${answer}`, `${a + b}`, `${Math.min(a, b)}`],
      hint: "List common factors and choose the greatest one.",
      finalAnswer: `${answer}`,
      solutionSteps: [`${a} = 6 x ${a / 6}.`, `${b} = 6 x ${b / 6}.`, `The highest common factor is ${answer}.`]
    };
  }

  if (family === 2) {
    const a = 4 + n;
    const b = 6 + 2 * n;
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
    const answer = (a * b) / gcd(a, b);
    return {
      prompt: `Find the lowest common multiple (LCM) of ${a} and ${b}.`,
      answer: `${answer}`,
      options: [`${a + b}`, `${answer}`, `${Math.max(a, b)}`, `${a * b}`],
      hint: "The LCM is the smallest number that appears in both times tables.",
      finalAnswer: `${answer}`,
      solutionSteps: [`Multiples of ${a} and ${b} are compared.`, `The smallest common multiple is ${answer}.`, `LCM = ${answer}.`]
    };
  }

  if (family === 3) {
    const p = primes[n % primes.length];
    const q = primes[(n + 3) % primes.length];
    const value = 2 * p * q;
    return {
      prompt: `Write ${value} as a product of prime factors.`,
      answer: `2 x ${p} x ${q}`,
      options: [`${value} x 1`, `2 x ${p} x ${q}`, `${p} x ${q}`, `2 + ${p} + ${q}`],
      hint: "Keep dividing by prime numbers until every factor is prime.",
      finalAnswer: `2 x ${p} x ${q}`,
      solutionSteps: [`${value} = 2 x ${p * q}.`, `${p * q} = ${p} x ${q}.`, `So ${value} = 2 x ${p} x ${q}.`]
    };
  }

  if (family === 4) {
    const value = 20 + 2 * n;
    const factor = 2 + (n % 8);
    const isFactor = value % factor === 0;
    return {
      prompt: `Is ${factor} a factor of ${value}?`,
      answer: isFactor ? "Yes" : "No",
      options: [isFactor ? "No" : "Yes", isFactor ? "Yes" : "No", "Only if both numbers are prime", "Only if the number is odd"],
      hint: "A number is a factor if it divides exactly with no remainder.",
      finalAnswer: isFactor ? "Yes" : "No",
      solutionSteps: [`Calculate ${value} / ${factor}.`, isFactor ? `The division is exact.` : `The division leaves a remainder.`, `So the answer is ${isFactor ? "Yes" : "No"}.`]
    };
  }

  const value = 30 + 3 * n;
  const multiple = value * (2 + (n % 5));
  return {
    prompt: `Is ${multiple} a multiple of ${value}?`,
    answer: "Yes",
    options: ["No", "Yes", "Only if it is prime", "Only if it is less than 100"],
    hint: "A multiple is found by multiplying by a whole number.",
    finalAnswer: "Yes",
    solutionSteps: [`${multiple} = ${value} x ${multiple / value}.`, `${multiple / value} is a whole number.`, `So ${multiple} is a multiple of ${value}.`]
  };
}

function mathsScatterQuestion(index: number): FallbackQuestion {
  const family = index % 6;
  const n = Math.floor(index / 6);

  if (family === 0) {
    return {
      prompt: `Dataset ${n + 1}: The points on a scatter graph rise from left to right and stay close to a straight line. Which description is correct?`,
      answer: "Strong positive correlation",
      options: ["No correlation", "Strong positive correlation", "Strong negative correlation", "A categorical variable"],
      hint: "Positive correlation means both variables tend to increase together.",
      finalAnswer: "Strong positive correlation",
      solutionSteps: ["The points rise from left to right.", "The points are close to a straight line.", "This is strong positive correlation."]
    };
  }

  if (family === 1) {
    return {
      prompt: `Dataset ${n + 1}: A scatter graph shows points falling from left to right. What type of correlation is shown?`,
      answer: "Negative correlation",
      options: ["Positive correlation", "Negative correlation", "No correlation", "Frequency density"],
      hint: "Negative correlation means one variable tends to decrease as the other increases.",
      finalAnswer: "Negative correlation",
      solutionSteps: ["As x increases, y tends to decrease.", "That pattern is negative correlation."]
    };
  }

  if (family === 2) {
    const x = 6 + n;
    const y = 2 * x + 3;
    return {
      prompt: `A line of best fit for a scatter graph is y = 2x + 3. Estimate y when x = ${x}.`,
      answer: `${y}`,
      options: [`${y - 3}`, `${y}`, `${2 * x}`, `${x + 3}`],
      hint: "Substitute the x-value into the line of best fit.",
      finalAnswer: `${y}`,
      solutionSteps: [`Use y = 2x + 3.`, `y = 2 x ${x} + 3.`, `y = ${y}.`]
    };
  }

  if (family === 3) {
    return {
      prompt: `Dataset ${n + 1}: Why should you avoid using a line of best fit far outside the range of plotted data?`,
      answer: "It is extrapolation and may be unreliable.",
      options: ["It is interpolation and always exact.", "It is extrapolation and may be unreliable.", "It changes the correlation to zero.", "It makes the axes nonlinear."],
      hint: "Outside the data range, the pattern may not continue.",
      finalAnswer: "It is extrapolation and may be unreliable.",
      solutionSteps: ["Using the line inside the data range is interpolation.", "Using it outside the data range is extrapolation.", "Extrapolation may be unreliable."]
    };
  }

  if (family === 4) {
    return {
      prompt: `Dataset ${n + 1}: A point lies far away from the pattern formed by the other points on a scatter graph. What is it called?`,
      answer: "An outlier",
      options: ["A modal class", "An outlier", "A cumulative frequency", "A sample space"],
      hint: "An unusual point away from the main pattern has a special name.",
      finalAnswer: "An outlier",
      solutionSteps: ["The point does not fit the main pattern.", "A point far from the pattern is called an outlier."]
    };
  }

  return {
    prompt: `Dataset ${n + 1}: A student draws a line of best fit on a scatter graph. Which line is most appropriate?`,
    answer: "A straight line through the middle of the points with roughly balanced points on both sides.",
    options: ["A line joining the first and last plotted points only.", "A straight line through the middle of the points with roughly balanced points on both sides.", "A vertical line through the largest x-value.", "A line that avoids every plotted point."],
    hint: "A line of best fit should represent the overall trend.",
    finalAnswer: "A straight line through the middle of the points with roughly balanced points on both sides.",
    solutionSteps: ["Look at the overall trend.", "Draw a line through the middle of the cluster.", "Aim for a balanced number of points on each side."]
  };
}

function mathsHistogramQuestion(index: number): FallbackQuestion {
  const family = index % 6;
  const n = Math.floor(index / 6);
  const width = 5 + (n % 6);
  const density = 2 + (n % 8);
  const frequency = width * density;

  if (family === 0) {
    return {
      prompt: `Histogram set ${n + 1}: a class interval has width ${width} and frequency density ${density}. Find the frequency for that class.`,
      answer: `${frequency}`,
      options: [`${density}`, `${frequency}`, `${width + density}`, `${Math.max(1, Math.round(frequency / width))}`],
      hint: "Frequency = class width x frequency density.",
      finalAnswer: `${frequency}`,
      solutionSteps: [`Frequency = class width x frequency density.`, `Frequency = ${width} x ${density}.`, `Frequency = ${frequency}.`]
    };
  }

  if (family === 1) {
    const freq = 24 + 3 * n;
    const classWidth = 4 + (n % 7);
    const answer = Number((freq / classWidth).toFixed(2));
    return {
      prompt: `Histogram set ${n + 1}: a class has frequency ${freq} and class width ${classWidth}. Find the frequency density to 2 decimal places.`,
      answer: `${answer}`,
      options: [`${freq * classWidth}`, `${answer}`, `${freq - classWidth}`, `${classWidth / freq}`],
      hint: "Frequency density = frequency / class width.",
      finalAnswer: `${answer}`,
      solutionSteps: [`Frequency density = frequency / class width.`, `Frequency density = ${freq} / ${classWidth}.`, `Frequency density = ${answer}.`]
    };
  }

  if (family === 2) {
    const lower = 10 + n * 2;
    const upper = lower + width;
    return {
      prompt: `Histogram set ${n + 1}: the bar for ${lower}-${upper} has height ${density}. What does the bar area represent?`,
      answer: "The frequency in that class interval.",
      options: ["The class midpoint only.", "The frequency in that class interval.", "The range of the whole data set.", "The cumulative frequency before the class."],
      hint: "In a histogram, frequency is represented by area.",
      finalAnswer: "The frequency in that class interval.",
      solutionSteps: ["Histogram bar area = class width x frequency density.", "That product gives the class frequency.", "So the area represents frequency."]
    };
  }

  if (family === 3) {
    const f1 = 18 + n;
    const w1 = 3;
    const f2 = 30 + n;
    const w2 = 5;
    const d1 = Number((f1 / w1).toFixed(1));
    const d2 = Number((f2 / w2).toFixed(1));
    return {
      prompt: `Histogram set ${n + 1}: two classes have frequencies ${f1} and ${f2}, with class widths ${w1} and ${w2}. Which pair of frequency densities is correct?`,
      answer: `${d1} and ${d2}`,
      options: [`${f1 + w1} and ${f2 + w2}`, `${d1} and ${d2}`, `${f1 * w1} and ${f2 * w2}`, `${w1 / f1} and ${w2 / f2}`],
      hint: "Calculate each frequency density separately.",
      finalAnswer: `${d1} and ${d2}`,
      solutionSteps: [`First density = ${f1} / ${w1} = ${d1}.`, `Second density = ${f2} / ${w2} = ${d2}.`, `Correct pair = ${d1} and ${d2}.`]
    };
  }

  if (family === 4) {
    return {
      prompt: `Histogram set ${n + 1}: why can bars in a histogram have different widths?`,
      answer: "The class intervals can be unequal, so bar area rather than height represents frequency.",
      options: ["The bars are decorative.", "The class intervals can be unequal, so bar area rather than height represents frequency.", "The y-axis is always cumulative frequency.", "Histograms only show categorical data."],
      hint: "Histograms are used for grouped continuous data.",
      finalAnswer: "The class intervals can be unequal, so bar area rather than height represents frequency.",
      solutionSteps: ["Histogram classes may have unequal widths.", "Frequency is represented by area.", "Therefore height must be frequency density."]
    };
  }

  const total = 60 + 4 * n;
  const shown = total - frequency;
  return {
    prompt: `Histogram set ${n + 1}: a histogram represents ${total} values. The known class frequencies add to ${shown}. What is the missing class frequency?`,
    answer: `${frequency}`,
    options: [`${shown}`, `${frequency}`, `${total + shown}`, `${Math.max(0, shown - frequency)}`],
    hint: "Missing frequency = total frequency - known frequencies.",
    finalAnswer: `${frequency}`,
    solutionSteps: [`Missing frequency = ${total} - ${shown}.`, `Missing frequency = ${frequency}.`]
  };
}

function mathsSubtopicQuestion(topicName: string, subtopicName: string, index: number): FallbackQuestion {
  const lower = subtopicName.toLowerCase();
  const n = index;
  const family = index % 6;
  const mathsConcepts = mathsConceptKeywords(topicName, subtopicName);

  if (lower.includes("factors multiples and primes")) {
    return mathsFactorsQuestion(index);
  }

  if (lower.includes("scatter graphs")) {
    return mathsScatterQuestion(index);
  }

  if (lower.includes("histogram")) {
    return mathsHistogramQuestion(index);
  }

  if (lower.includes("percentage") || lower.includes("percent")) {
    const original = 80 + n * 5;
    const increase = 10 + (n % 9) * 5;
    const newValue = original * (1 + increase / 100);
    return {
      prompt: `A fraction-decimal-percentage question: a value increases from ${original} to ${newValue}. Find the percentage increase.`,
      answer: `${increase}%`,
      options: [`${increase - 5}%`, `${increase}%`, `${increase + 10}%`, `${Math.round((newValue / original) * 100)}%`],
      hint: "Percentage increase = increase / original x 100.",
      finalAnswer: `${increase}%`,
      solutionSteps: [`Increase = ${newValue} - ${original} = ${newValue - original}.`, `Percentage increase = ${newValue - original} / ${original} x 100.`, `Percentage increase = ${increase}%.`]
    };
  }

  if (lower.includes("bound") || lower.includes("estimation")) {
    const roundedA = 40 + n * 10;
    const roundedB = 8 + (n % 9);
    return {
      prompt: `A measurement is ${roundedA} cm to the nearest 10 cm. What are the lower bound and upper bound?`,
      answer: `${roundedA - 5} cm and ${roundedA + 5} cm`,
      options: [`${roundedA - 1} cm and ${roundedA + 1} cm`, `${roundedA - 5} cm and ${roundedA + 5} cm`, `${roundedB} cm and ${roundedA} cm`, `${roundedA} cm and ${roundedA + 10} cm`],
      hint: "For nearest 10 cm, the error interval is 5 cm either side.",
      finalAnswer: `${roundedA - 5} cm and ${roundedA + 5} cm`,
      solutionSteps: ["Half of 10 cm is 5 cm.", `Lower bound = ${roundedA} - 5 = ${roundedA - 5} cm.`, `Upper bound = ${roundedA} + 5 = ${roundedA + 5} cm.`]
    };
  }

  if (lower.includes("surd")) {
    const a = 2 + (n % 8);
    const square = [4, 9, 16, 25, 36][n % 5];
    return {
      prompt: `Surd question ${n + 1}: simplify the square root sqrt(${square * a}).`,
      answer: `${Math.sqrt(square)}sqrt(${a})`,
      options: [`sqrt(${square + a})`, `${Math.sqrt(square)}sqrt(${a})`, `${square}sqrt(${a})`, `${Math.sqrt(square * a)}`],
      hint: "Look for a square factor inside the square root.",
      finalAnswer: `${Math.sqrt(square)}sqrt(${a})`,
      solutionSteps: [`sqrt(${square * a}) = sqrt(${square} x ${a}).`, `sqrt(${square}) = ${Math.sqrt(square)}.`, `So sqrt(${square * a}) = ${Math.sqrt(square)}sqrt(${a}).`]
    };
  }

  if (lower.includes("standard form")) {
    const coefficient = Number((1.1 + n / 10).toFixed(1));
    const power = 2 + (n % 8);
    return {
      prompt: `Write ${coefficient} x 10^${power} as a standard form expression and identify the coefficient.`,
      answer: `${coefficient} x 10^${power}`,
      options: [`${coefficient} x 10^${power - 1}`, `${coefficient} x 10^${power}`, `${Number((coefficient * 10).toFixed(1))} x 10^${power}`, `${coefficient} x 10^-${power}`],
      hint: "Standard form is a x 10^n where 1 <= a < 10.",
      finalAnswer: `${coefficient} x 10^${power}`,
      solutionSteps: [`The coefficient is ${coefficient}, which is between 1 and 10.`, `The power of ten is ${power}.`, `Answer = ${coefficient} x 10^${power}.`]
    };
  }

  if (lower.includes("probability") || topicName === "Probability") {
    if (topicName === "Statistics") {
      const p = Number((0.2 + (n % 6) * 0.1).toFixed(1));
      const q = Number((1 - p).toFixed(1));
      return {
        prompt: `Probability model ${n + 1}: two independent events have probabilities ${p} and ${q}. What is the probability that both events happen?`,
        answer: `${Number((p * q).toFixed(2))}`,
        options: [`${Number((p + q).toFixed(2))}`, `${Number((p * q).toFixed(2))}`, `${p}`, `${q}`],
        hint: "For independent events, multiply the probabilities.",
        finalAnswer: `${Number((p * q).toFixed(2))}`,
        solutionSteps: ["Independent events multiply.", `P(both) = ${p} x ${q}.`, `P(both) = ${Number((p * q).toFixed(2))}.`]
      };
    }

    const red = 2 + n;
    const blue = 3 + 2 * n;
    return {
      prompt: `In ${subtopicName}, a bag contains ${red} red counters and ${blue} blue counters. What is the probability of picking a red counter?`,
      answer: `${red}/${red + blue}`,
      options: [`${blue}/${red + blue}`, `${red}/${red + blue}`, `${red}/${blue}`, `${red + blue}/${red}`],
      hint: "Probability = favourable outcomes / total outcomes.",
      finalAnswer: `${red}/${red + blue}`,
      solutionSteps: [`There are ${red} red counters.`, `There are ${red + blue} counters in total.`, `Probability = ${red}/${red + blue}.`]
    };
  }

  if (topicName === "Statistics" || lower.includes("average") || lower.includes("mean")) {
    if (lower.includes("sampling")) {
      const population = 400 + 20 * n;
      const sample = 40 + (n % 20);
      return {
        prompt: `A sampling question: a population has ${population} students and a stratified sample needs ${sample} students. Why should each subgroup be represented in proportion to its size?`,
        answer: "To reduce bias and make the sample more representative of the population.",
        options: ["To reduce bias and make the sample more representative of the population.", "To guarantee every estimate is exact.", "To avoid using any data.", "To make the sample larger than the population."],
        hint: "Sampling should represent the population fairly.",
        finalAnswer: "To reduce bias and make the sample more representative of the population.",
        solutionSteps: ["A sample is used to estimate features of a population.", "If groups are over- or under-represented, bias is introduced.", "Stratified sampling reduces bias by matching population proportions."]
      };
    }

    if (lower.includes("data presentation")) {
      const values = [12 + n, 18 + n, 25 + n, 31 + n];
      return {
        prompt: `A data presentation task gives frequencies ${values.join(", ")} for four categories. Which graph is suitable for comparing these category frequencies?`,
        answer: "A bar chart with labelled axes.",
        options: ["A bar chart with labelled axes.", "A cumulative frequency curve only.", "A histogram with unequal class widths.", "A vector diagram."],
        hint: "Categories are usually compared with separated bars.",
        finalAnswer: "A bar chart with labelled axes.",
        solutionSteps: ["The data are category frequencies.", "A bar chart compares categories clearly.", "Axes should be labelled and scaled."]
      };
    }

    if (lower.includes("statistical distribution")) {
      const trials = 10 + (n % 6);
      const probability = 0.2 + (n % 4) * 0.1;
      return {
        prompt: `Statistical distributions scenario ${n + 1}: a model has ${trials} independent trials and success probability ${probability.toFixed(1)} each time. Which model is appropriate?`,
        answer: "A binomial distribution.",
        options: ["A normal distribution only.", "A binomial distribution.", "A scatter graph.", "A cumulative frequency table."],
        hint: "Fixed number of independent trials with two outcomes suggests binomial.",
        finalAnswer: "A binomial distribution.",
        solutionSteps: ["There is a fixed number of trials.", "Each trial has success/failure outcomes.", "The success probability is constant, so a binomial model is appropriate."]
      };
    }

    if (lower.includes("hypothesis")) {
      const significance = [1, 5, 10][n % 3];
      return {
        prompt: `Hypothesis testing scenario ${n + 1}: a test uses a ${significance}% significance level. What does the critical region represent?`,
        answer: "Outcomes that are unlikely enough under the null hypothesis to reject it.",
        options: ["All outcomes in the sample space.", "Outcomes that are unlikely enough under the null hypothesis to reject it.", "Only the mean of the data.", "A line of best fit."],
        hint: "The critical region is judged assuming the null hypothesis is true.",
        finalAnswer: "Outcomes that are unlikely enough under the null hypothesis to reject it.",
        solutionSteps: ["Start with the null hypothesis.", "Compare the observed result with the critical region.", "If the result lies in the critical region, reject the null hypothesis at that significance level."]
      };
    }

    if (lower.includes("frequency table")) {
      const value = 3 + (n % 8);
      const freq = 4 + n;
      return {
        prompt: `In a frequency table, the value ${value} has frequency ${freq}. What contribution does this row make to the total of the data values?`,
        answer: `${value * freq}`,
        options: [`${value + freq}`, `${value * freq}`, `${freq - value}`, `${freq}`],
        hint: "Multiply each value by its frequency.",
        finalAnswer: `${value * freq}`,
        solutionSteps: [`Contribution = value x frequency.`, `Contribution = ${value} x ${freq}.`, `Contribution = ${value * freq}.`]
      };
    }

    if (lower.includes("cumulative")) {
      const f1 = 6 + n;
      const f2 = 9 + n;
      const f3 = 4 + n;
      return {
        prompt: `A cumulative frequency table has class frequencies ${f1}, ${f2} and ${f3}. What is the cumulative frequency after the third class?`,
        answer: `${f1 + f2 + f3}`,
        options: [`${f3}`, `${f1 + f2 + f3}`, `${f1 * f2}`, `${f1 + f2}`],
        hint: "Cumulative frequency is a running total.",
        finalAnswer: `${f1 + f2 + f3}`,
        solutionSteps: [`Add the frequencies in order.`, `${f1} + ${f2} + ${f3} = ${f1 + f2 + f3}.`]
      };
    }

    if (lower.includes("box plot")) {
      const q1 = 10 + n;
      const q3 = q1 + 12 + (n % 8);
      return {
        prompt: `A box plot has lower quartile ${q1} and upper quartile ${q3}. Find the interquartile range.`,
        answer: `${q3 - q1}`,
        options: [`${q1 + q3}`, `${q3 - q1}`, `${q1}`, `${q3}`],
        hint: "Interquartile range = upper quartile - lower quartile.",
        finalAnswer: `${q3 - q1}`,
        solutionSteps: [`IQR = Q3 - Q1.`, `IQR = ${q3} - ${q1}.`, `IQR = ${q3 - q1}.`]
      };
    }

    const a = 4 + n;
    const b = 6 + n;
    const c = 8 + n;
    const d = 10 + n;
    const mean = (a + b + c + d) / 4;
    return {
      prompt: `For averages and range, find the mean of ${a}, ${b}, ${c} and ${d}.`,
      answer: `${mean}`,
      options: [`${mean - 1}`, `${mean}`, `${a + b + c + d}`, `${d}`],
      hint: "Mean = total / number of values.",
      finalAnswer: `${mean}`,
      solutionSteps: [`Total = ${a + b + c + d}.`, `There are 4 values.`, `Mean = ${a + b + c + d} / 4 = ${mean}.`]
    };
  }

  if (topicName === "Algebra" || lower.includes("equation") || lower.includes("function")) {
    if (lower.includes("simplifying")) {
      const a = 2 + (n % 8);
      const b = 5 + (n % 7);
      const c = 3 + (n % 6);
      return {
        prompt: `Simplify the expression by collecting like terms: ${a}x + ${b} + ${c}x - ${n + 1}.`,
        answer: `${a + c}x + ${b - n - 1}`,
        options: [`${a + c}x + ${b - n - 1}`, `${a + b + c - n - 1}x`, `${a - c}x + ${b + n + 1}`, `${a * c}x + ${b - n - 1}`],
        hint: "Collect x terms together and number terms together.",
        finalAnswer: `${a + c}x + ${b - n - 1}`,
        solutionSteps: [`Like terms in x: ${a}x + ${c}x = ${a + c}x.`, `Number terms: ${b} - ${n + 1} = ${b - n - 1}.`, `Simplified expression = ${a + c}x + ${b - n - 1}.`]
      };
    }

    if (lower.includes("expanding")) {
      const outside = 2 + (n % 8);
      const p = 3 + (n % 7);
      const q = 4 + (n % 6);
      return {
        prompt: `Expand the bracket and multiply every term: ${outside}(${p}x + ${q}).`,
        answer: `${outside * p}x + ${outside * q}`,
        options: [`${outside + p}x + ${q}`, `${outside * p}x + ${outside * q}`, `${outside * p}x + ${q}`, `${p}x + ${outside * q}`],
        hint: "Multiply both terms inside the bracket by the number outside.",
        finalAnswer: `${outside * p}x + ${outside * q}`,
        solutionSteps: [`${outside} x ${p}x = ${outside * p}x.`, `${outside} x ${q} = ${outside * q}.`, `Expanded expression = ${outside * p}x + ${outside * q}.`]
      };
    }

    if (lower === "functions") {
      const m = 2 + (n % 7);
      const c = 1 + (n % 9);
      const input = 3 + n;
      const output = m * input + c;
      return {
        prompt: `A function has input x and output f(x) = ${m}x + ${c}. Find the output f(${input}).`,
        answer: `${output}`,
        options: [`${m + input + c}`, `${output}`, `${m * input}`, `${input + c}`],
        hint: "Substitute the input value into the function rule.",
        finalAnswer: `${output}`,
        solutionSteps: [`f(${input}) = ${m} x ${input} + ${c}.`, `f(${input}) = ${m * input} + ${c}.`, `Output = ${output}.`]
      };
    }

    if (lower.includes("rearranging")) {
      const coefficient = 2 + (n % 8);
      const constant = 5 + n;
      return {
        prompt: `Rearrange y = ${coefficient}x + ${constant} to make x the subject of the formula.`,
        answer: `x = (y - ${constant}) / ${coefficient}`,
        options: [`x = y - ${coefficient + constant}`, `x = (y - ${constant}) / ${coefficient}`, `x = ${coefficient}(y - ${constant})`, `x = y / ${coefficient} + ${constant}`],
        hint: `Undo the +${constant} first, then undo the x${coefficient}.`,
        finalAnswer: `x = (y - ${constant}) / ${coefficient}`,
        solutionSteps: [`y = ${coefficient}x + ${constant}.`, `y - ${constant} = ${coefficient}x.`, `x = (y - ${constant}) / ${coefficient}.`]
      };
    }

    if (lower.includes("sequence")) {
      const first = 5 + n;
      const diff = 3 + (n % 6);
      return {
        prompt: `An arithmetic sequence starts ${first}, ${first + diff}, ${first + 2 * diff}, ... Find the nth term.`,
        answer: `${diff}n + ${first - diff}`,
        options: [`${first}n + ${diff}`, `${diff}n + ${first - diff}`, `${diff}n + ${first}`, `${first + diff}n`],
        hint: "The coefficient of n is the common difference.",
        finalAnswer: `${diff}n + ${first - diff}`,
        solutionSteps: [`Common difference = ${diff}.`, `nth term starts ${diff}n.`, `When n = 1, ${diff} + ${first - diff} = ${first}, so nth term is ${diff}n + ${first - diff}.`]
      };
    }

    return mathsAlgebraQuestion(index);
  }

  if (topicName === "Ratio") {
    const a = 2 + (n % 7);
    const b = 3 + (n % 8);
    const total = (a + b) * (5 + n);

    if (lower.includes("speed")) {
      const distance = 60 + 5 * n;
      const time = 2 + (n % 6);
      return {
      prompt: `Speed, distance and time: a journey covers distance ${distance} km in time ${time} hours. Find the average speed.`,
        answer: `${distance / time} km/h`,
        options: [`${distance + time} km/h`, `${distance / time} km/h`, `${distance * time} km/h`, `${time / distance} km/h`],
        hint: "Speed = distance / time.",
        finalAnswer: `${distance / time} km/h`,
        solutionSteps: [`speed = distance / time.`, `speed = ${distance} / ${time}.`, `speed = ${distance / time} km/h.`]
      };
    }

    if (lower.includes("direct proportion")) {
      const k = 3 + (n % 8);
      const x = 4 + n;
      return {
        prompt: `y is directly proportional to x with constant of proportionality ${k}. Find y when x = ${x}.`,
        answer: `${k * x}`,
        options: [`${x / k}`, `${k * x}`, `${k + x}`, `${x - k}`],
        hint: "Direct proportion has the form y = kx.",
        finalAnswer: `${k * x}`,
        solutionSteps: [`Direct proportion: y = kx.`, `y = ${k} x ${x}.`, `y = ${k * x}.`]
      };
    }

    if (lower.includes("inverse proportion")) {
      const k = 48 + 6 * n;
      const x = 3 + (n % 9);
      return {
        prompt: `y is inversely proportional to x and xy = ${k}. Find y when x = ${x}.`,
        answer: `${k / x}`,
        options: [`${k * x}`, `${k / x}`, `${k + x}`, `${x / k}`],
        hint: "Inverse proportion has constant product xy = k.",
        finalAnswer: `${k / x}`,
        solutionSteps: [`Inverse proportion: y = k / x.`, `y = ${k} / ${x}.`, `y = ${k / x}.`]
      };
    }

    if (lower.includes("scale")) {
      const real = 200 + 20 * n;
      const scale = 50;
      return {
        prompt: `A scale drawing uses scale 1:${scale}. A map length is ${real / scale} cm. What real distance does it represent?`,
        answer: `${real} cm`,
        options: [`${real / scale} cm`, `${real} cm`, `${real + scale} cm`, `${scale / real} cm`],
        hint: "Multiply the drawing length by the scale factor.",
        finalAnswer: `${real} cm`,
        solutionSteps: [`Real distance = drawing distance x scale factor.`, `Real distance = ${real / scale} x ${scale}.`, `Real distance = ${real} cm.`]
      };
    }

    if (lower.includes("density")) {
      const mass = 80 + 4 * n;
      const volume = 4 + (n % 6);
      return {
        prompt: `An object has mass ${mass} g and volume ${volume} cm^3. Find its density.`,
        answer: `${mass / volume} g/cm^3`,
        options: [`${mass + volume} g/cm^3`, `${mass / volume} g/cm^3`, `${mass * volume} g/cm^3`, `${volume / mass} g/cm^3`],
        hint: "Density = mass / volume.",
        finalAnswer: `${mass / volume} g/cm^3`,
        solutionSteps: [`density = mass / volume.`, `density = ${mass} / ${volume}.`, `density = ${mass / volume} g/cm^3.`]
      };
    }

    return {
      prompt: `Share ${total} in the ratio ${a}:${b}. Find the larger share.`,
      answer: `${Math.max(a, b) * (total / (a + b))}`,
      options: [`${a + b}`, `${Math.max(a, b) * (total / (a + b))}`, `${total / 2}`, `${total}`],
      hint: "Add the ratio parts, find one part, then multiply.",
      finalAnswer: `${Math.max(a, b) * (total / (a + b))}`,
      solutionSteps: [`Total parts = ${a} + ${b} = ${a + b}.`, `One part = ${total} / ${a + b} = ${total / (a + b)}.`, `Larger share = ${Math.max(a, b)} x ${total / (a + b)} = ${Math.max(a, b) * (total / (a + b))}.`]
    };
  }

  if (topicName === "Geometry" || lower.includes("area") || lower.includes("circle") || lower.includes("pythagoras")) {
    if (lower.includes("pythagoras")) {
      const legA = 6 + n;
      const legB = 8 + 2 * n;
      const hypotenuse = Math.sqrt(legA * legA + legB * legB);
      const rounded = hypotenuse.toFixed(1);
      return {
        prompt: `A right-angled triangle has perpendicular sides ${legA} cm and ${legB} cm. Find the hypotenuse to 1 decimal place.`,
        answer: `${rounded} cm`,
        options: [`${(legA + legB).toFixed(1)} cm`, `${rounded} cm`, `${Math.abs(legA - legB).toFixed(1)} cm`, `${Math.sqrt(Math.abs(legA * legA - legB * legB)).toFixed(1)} cm`],
        hint: "Use a^2 + b^2 = c^2 for the hypotenuse.",
        finalAnswer: `${rounded} cm`,
        solutionSteps: [`c^2 = ${legA}^2 + ${legB}^2.`, `c^2 = ${legA * legA + legB * legB}.`, `c = ${rounded} cm.`]
      };
    }

    if (lower.includes("trigonometry")) {
      const angle = 25 + (n % 40);
      const adjacent = 6 + n;
      const opposite = adjacent * Math.tan((angle * Math.PI) / 180);
      const rounded = opposite.toFixed(1);
      return {
        prompt: `Use right-angled trigonometry with sine, cosine and tan facts. The angle is ${angle} degrees, the adjacent side is ${adjacent} cm and the hypotenuse is not given. Find the opposite side to 1 decimal place.`,
        answer: `${rounded} cm`,
        options: [`${(adjacent / Math.tan((angle * Math.PI) / 180)).toFixed(1)} cm`, `${rounded} cm`, `${(adjacent * Math.cos((angle * Math.PI) / 180)).toFixed(1)} cm`, `${(adjacent + angle).toFixed(1)} cm`],
        hint: "Use tan(theta) = opposite / adjacent.",
        finalAnswer: `${rounded} cm`,
        solutionSteps: [`tan(${angle}) = opposite / ${adjacent}.`, `opposite = ${adjacent} x tan(${angle}).`, `opposite = ${rounded} cm.`]
      };
    }

    if (lower.includes("circle")) {
      const radius = 4 + n;
      const circumference = (2 * Math.PI * radius).toFixed(1);
      return {
        prompt: `A circle has radius ${radius} cm. Find its circumference to 1 decimal place.`,
        answer: `${circumference} cm`,
        options: [`${(Math.PI * radius * radius).toFixed(1)} cm`, `${circumference} cm`, `${(Math.PI * radius).toFixed(1)} cm`, `${(2 * radius).toFixed(1)} cm`],
        hint: "Circumference = 2 x pi x radius.",
        finalAnswer: `${circumference} cm`,
        solutionSteps: [`C = 2 x pi x r.`, `C = 2 x pi x ${radius}.`, `C = ${circumference} cm.`]
      };
    }

    if (lower.includes("transform")) {
      const x = 2 + n;
      const y = 3 + 2 * n;
      return {
        prompt: `Transformation question: a translation moves point P from coordinates (${x}, ${y}) by vector (${3 + (n % 4)}, ${-2 - (n % 3)}). Find the image of P. Include translation, reflection, rotation and enlargement as transformation vocabulary.`,
        answer: `(${x + 3 + (n % 4)}, ${y - 2 - (n % 3)})`,
        options: [`(${x - 3 - (n % 4)}, ${y + 2 + (n % 3)})`, `(${x + 3 + (n % 4)}, ${y - 2 - (n % 3)})`, `(${x + y}, ${x - y})`, `(${3 + (n % 4)}, ${-2 - (n % 3)})`],
        hint: "A translation adds the vector components to the point.",
        finalAnswer: `(${x + 3 + (n % 4)}, ${y - 2 - (n % 3)})`,
        solutionSteps: [`Add the x-component to ${x}.`, `Add the y-component to ${y}.`, `Image = (${x + 3 + (n % 4)}, ${y - 2 - (n % 3)}).`]
      };
    }

    if (lower.includes("construction") || lower.includes("loci")) {
      const distance = 4 + n;
      return {
        prompt: `A construction and loci question uses a compass. A locus is the set of points exactly ${distance} cm from point A. What shape is this locus?`,
        answer: `A circle with centre A and radius ${distance} cm`,
        options: [`A perpendicular bisector`, `A circle with centre A and radius ${distance} cm`, `An angle bisector`, `A straight line parallel to A`],
        hint: "Points a fixed distance from one point form a circle.",
        finalAnswer: `A circle with centre A and radius ${distance} cm`,
        solutionSteps: [`Every point must be ${distance} cm from A.`, `All points the same distance from a centre form a circle.`, `The radius is ${distance} cm.`]
      };
    }

    const length = 5 + n;
    const width = 3 + (n % 8);
    return {
      prompt: `A rectangle has length ${length} cm and width ${width} cm. Find its area.`,
      answer: `${length * width} cm^2`,
      options: [`${2 * (length + width)} cm`, `${length * width} cm^2`, `${length + width} cm^2`, `${length * width * 2} cm^2`],
      hint: "Area of a rectangle = length x width.",
      finalAnswer: `${length * width} cm^2`,
      solutionSteps: [`Area = length x width.`, `Area = ${length} x ${width}.`, `Area = ${length * width} cm^2.`]
    };
  }

  const value = 12 + n;
  const multiplier = 3 + (n % 7);
  return {
    prompt: `Case ${n + 1}: in ${subtopicName}, use ${mathsConcepts.slice(0, 3).join(", ")}. Which expression represents the required relationship?`,
    answer: `${mathsConcepts[0]} is linked to ${mathsConcepts[1]} using the stated rule.`,
    options: [`Use an unrelated arithmetic shortcut.`, `${mathsConcepts[0]} is linked to ${mathsConcepts[1]} using the stated rule.`, `Ignore ${mathsConcepts[0]}.`, `Swap ${mathsConcepts[1]} with an unrelated topic.`],
    hint: `Use the ${subtopicName} idea, especially ${mathsConcepts[0]}.`,
    finalAnswer: `${mathsConcepts[0]} is linked to ${mathsConcepts[1]} using the stated rule.`,
    solutionSteps: [`Identify ${mathsConcepts[0]}.`, `Connect it to ${mathsConcepts[1]}.`, `Apply the ${subtopicName} rule.`]
  };
}

function mathsConceptKeywords(topicName: string, subtopicName: string) {
  const key = subtopicName.toLowerCase();
  const topicKey = topicName.toLowerCase();
  const bySubtopic: Record<string, string[]> = {
    "place value and ordering": ["place value", "digit", "order", "compare"],
    "factors multiples and primes": ["factor", "multiple", "prime", "hcf", "lcm"],
    "standard form": ["standard form", "power of 10", "coefficient"],
    "fractions decimals and percentages": ["fraction", "decimal", "percentage", "equivalent"],
    "bounds and estimation": ["bounds", "estimate", "upper bound", "lower bound"],
    surds: ["surd", "rationalise", "square root"],
    "simplifying expressions": ["like terms", "simplify", "expression"],
    "expanding brackets": ["expand", "bracket", "multiply"],
    factorising: ["factorise", "factor", "bracket"],
    "linear equations": ["equation", "solve", "inverse operation"],
    "rearranging formulae": ["rearrange", "subject", "formula"],
    sequences: ["sequence", "term", "nth term"],
    "quadratic equations": ["quadratic", "factorise", "roots"],
    "simultaneous equations": ["simultaneous", "eliminate", "substitute"],
    functions: ["function", "input", "output"],
    "sharing in a ratio": ["ratio", "parts", "share"],
    "direct proportion": ["direct proportion", "constant", "multiplier"],
    "inverse proportion": ["inverse proportion", "constant", "product"],
    "speed distance and time": ["speed", "distance", "time"],
    "density mass and volume": ["density", "mass", "volume"],
    "scale drawings": ["scale", "drawing", "map"],
    "constructions and loci": ["locus", "construction", "compass", "bisector"],
    transformations: ["translation", "reflection", "rotation", "enlargement"],
    "pythagoras theorem": ["pythagoras", "hypotenuse", "right-angled"],
    trigonometry: ["sine", "cosine", "tan", "opposite", "hypotenuse"],
    "area and perimeter": ["area", "perimeter", "rectangle", "triangle"],
    circles: ["circle", "radius", "diameter", "circumference"],
    angles: ["angle", "straight line", "polygon", "parallel"],
    "listing outcomes": ["outcome", "sample space", "list"],
    "relative frequency": ["relative frequency", "experimental probability"],
    "venn diagrams": ["venn", "intersection", "union"],
    "tree diagrams": ["tree diagram", "branch", "probability"],
    "conditional probability": ["conditional", "given", "probability"],
    probability: ["probability", "event", "independent"],
    "averages and range": ["mean", "median", "mode", "range"],
    "frequency tables": ["frequency", "table", "class"],
    "scatter graphs": ["scatter", "correlation", "line of best fit"],
    histograms: ["histogram", "frequency density", "class width", "bar area"],
    "cumulative frequency": ["cumulative frequency", "median", "quartile"],
    "box plots": ["box plot", "quartile", "interquartile"],
    "algebra and functions": ["algebra", "function", "equation"],
    "coordinate geometry": ["coordinate", "gradient", "straight line"],
    "sequences and series": ["sequence", "series", "common difference"],
    "exponentials and logarithms": ["exponential", "logarithm", "inverse"],
    differentiation: ["differentiation", "derivative", "gradient"],
    integration: ["integration", "area", "constant"],
    proof: ["proof", "counterexample", "deduction"],
    sampling: ["sample", "population", "bias"],
    "data presentation": ["data", "chart", "graph"],
    "statistical distributions": ["distribution", "normal", "binomial"],
    "hypothesis testing": ["hypothesis", "significance", "critical"],
    "quantities and units": ["quantity", "unit", "dimension"],
    kinematics: ["kinematics", "displacement", "velocity"],
    "forces and newton laws": ["force", "newton", "acceleration"],
    moments: ["moment", "force", "distance"],
    projectiles: ["projectile", "horizontal", "vertical"]
  };
  const byTopic: Record<string, string[]> = {
    "pure mathematics": ["function", "coordinate", "calculus", "vector"],
    statistics: ["data", "frequency", "graph", "average"],
    mechanics: ["force", "motion", "moment", "projectile"]
  };
  const nameWords = subtopicName.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length >= 4);
  return Array.from(new Set([...(bySubtopic[key] ?? []), ...(byTopic[topicKey] ?? []), ...nameWords, "method"]));
}

function scienceConceptKeywords(subjectName: string, topicName: string, subtopicName: string) {
  const key = subtopicName.toLowerCase();
  const topicKey = topicName.toLowerCase();
  const bySubtopic: Record<string, string[]> = {
    microscopy: ["microscope", "magnification", "resolution"],
    diffusion: ["diffusion", "concentration gradient", "particles"],
    osmosis: ["osmosis", "water", "partially permeable membrane"],
    "active transport": ["active transport", "energy", "against concentration gradient"],
    enzymes: ["enzyme", "active site", "substrate", "denature"],
    "digestive system": ["digestive system", "stomach", "small intestine", "absorption"],
    "food tests": ["food test", "Benedict", "iodine", "Biuret"],
    "heart and blood vessels": ["heart", "artery", "vein", "capillary"],
    blood: ["blood", "plasma", "red blood cell", "white blood cell", "platelet", "haemoglobin"],
    "plant transport": ["xylem", "phloem", "transpiration", "translocation"],
    photosynthesis: ["photosynthesis", "chlorophyll", "glucose", "light"],
    "aerobic respiration": ["aerobic respiration", "oxygen", "glucose"],
    "anaerobic respiration": ["anaerobic respiration", "lactic acid", "oxygen debt"],
    vaccination: ["vaccine", "antibody", "pathogen"],
    antibiotics: ["antibiotic", "bacteria", "resistance"],
    "kinetic energy": ["kinetic energy", "mass", "speed"],
    "specific heat capacity": ["specific heat capacity", "temperature change", "thermal energy"],
    power: ["power", "energy", "time"],
    efficiency: ["efficiency", "useful energy", "wasted energy"],
    resistance: ["resistance", "current", "potential difference"],
    "current and charge": ["current", "charge", "coulomb"],
    "potential difference": ["potential difference", "energy", "charge"],
    density: ["density", "mass", "volume"],
    "half-life": ["half-life", "activity", "radioactive decay"],
    "wave speed": ["wave speed", "frequency", "wavelength"],
    isotopes: ["isotope", "proton", "neutron"],
    "atomic structure": ["atom", "nucleus", "electron"],
    mixtures: ["mixture", "separation", "filtration", "chromatography"],
    "ionic bonding": ["ionic bonding", "ion", "electron transfer"],
    "covalent bonding": ["covalent bond", "shared pair", "molecule"],
    "metallic bonding": ["metallic bonding", "delocalised electrons", "lattice"],
    moles: ["moles", "mass", "relative formula mass"],
    concentration: ["concentration", "moles", "volume"],
    electrolysis: ["electrolysis", "ions", "electrode"],
    "bond energy calculations": ["bond energy", "energy change", "bonds broken"],
    catalysts: ["catalyst", "activation energy", "rate"],
    equilibrium: ["equilibrium", "reversible reaction", "position"],
    bonding: ["bonding", "ionic", "covalent"],
    energetics: ["enthalpy", "energy", "exothermic"],
    kinetics: ["rate", "collision", "activation energy"],
    equilibria: ["equilibrium", "reversible", "position"],
    redox: ["redox", "oxidation", "reduction"],
    "crude oil": ["crude oil", "fractional distillation", "hydrocarbon"],
    alkanes: ["alkane", "saturated", "hydrocarbon"],
    cracking: ["cracking", "alkane", "alkene"],
    alkenes: ["alkene", "double bond", "bromine water"],
    alcohols: ["alcohol", "functional group", "hydroxyl"],
    polymers: ["polymer", "monomer", "addition"]
  };
  const topicFallbacks: Record<string, string[]> = {
    "cell biology": ["cell", "membrane", "nucleus"],
    organisation: ["organ", "tissue", "system"],
    "infection and response": ["pathogen", "antibody", "immune response"],
    bioenergetics: ["energy", "glucose", "respiration"],
    "homeostasis and response": ["homeostasis", "hormone", "receptor"],
    "inheritance variation and evolution": ["dna", "gene", "inheritance"],
    ecology: ["ecosystem", "population", "biodiversity"],
    "atomic structure": ["atom", "proton", "electron"],
    "periodic table": ["group", "period", "reactivity"],
    bonding: ["bonding", "ion", "electron"],
    "quantitative chemistry": ["moles", "mass", "concentration"],
    "chemical changes": ["reaction", "ion", "electrolysis"],
    "energy changes": ["exothermic", "endothermic", "energy"],
    "rates and equilibrium": ["rate", "collision", "catalyst"],
    "organic chemistry": ["hydrocarbon", "functional group", "polymer"],
    "chemical analysis": ["test", "ion", "chromatography"],
    energy: ["energy", "joule", "transfer"],
    electricity: ["current", "charge", "voltage"],
    "particle model": ["particle", "density", "internal energy"],
    forces: ["force", "mass", "acceleration"],
    waves: ["wave", "frequency", "wavelength"],
    "measurements and particles": ["uncertainty", "particle", "unit"],
    "waves and optics": ["wave", "interference", "diffraction"],
    "mechanics and materials": ["force", "motion", "stress"],
    "fields and nuclear physics": ["field", "potential", "decay"]
  };
  const nameWords = subtopicName.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length >= 4);
  return Array.from(new Set([...(bySubtopic[key] ?? []), ...(topicFallbacks[topicKey] ?? []), ...nameWords, subjectName.toLowerCase()]));
}

function scienceSubtopicQuestion(subjectName: string, topicName: string, subtopicName: string, index: number): FallbackQuestion {
  const family = index % 6;
  const n = Math.floor(index / 6) + 1;
  const conceptWords = scienceConceptKeywords(subjectName, topicName, subtopicName);
  const primary = conceptWords[0] ?? subtopicName.toLowerCase();
  const secondary = conceptWords[1] ?? topicName.toLowerCase();
  const tertiary = conceptWords[2] ?? subjectName.toLowerCase();

  if (subjectName === "Chemistry") {
    if (family === 0) {
      return {
        prompt: `Case ${n}: in ${subtopicName}, which statement correctly links ${primary} to ${secondary}?`,
        answer: `The answer must use ${primary} and ${secondary} in the same chemical explanation.`,
        options: [`Only name ${primary} without explaining it.`, `The answer must use ${primary} and ${secondary} in the same chemical explanation.`, "Use a biology process instead.", "Ignore the particles or substances involved."],
        hint: `Keep the explanation inside ${subtopicName} and use ${primary} accurately.`,
        finalAnswer: `The answer must use ${primary} and ${secondary} in the same chemical explanation.`,
        solutionSteps: [`Identify the relevant ${primary}.`, `Link it to ${secondary}.`, `Keep the explanation chemical and specific to ${subtopicName}.`]
      };
    }

    if (family === 1) {
      return {
        prompt: `Case ${n}: a ${subtopicName} question mentions ${primary}, ${secondary} and ${tertiary}. What should you do first?`,
        answer: `Choose the relationship or definition that connects ${primary} with ${secondary}.`,
        options: [`Choose the relationship or definition that connects ${primary} with ${secondary}.`, "Use a random formula from physics.", "Answer using only the topic title.", "Ignore the chemical vocabulary."],
        hint: "Match the named chemical ideas before calculating or explaining.",
        finalAnswer: `Choose the relationship or definition that connects ${primary} with ${secondary}.`,
        solutionSteps: [`Underline ${primary}.`, `Identify how ${primary} links to ${secondary}.`, `Then answer using the correct ${subtopicName} idea.`]
      };
    }

    if (family === 2) {
      return {
        prompt: `Case ${n}: which answer about ${subtopicName} would lose marks because it misuses ${primary}?`,
        answer: `It names ${primary} but gives no link to ${secondary}.`,
        options: [`It defines ${primary} and applies it to ${secondary}.`, `It names ${primary} but gives no link to ${secondary}.`, `It includes the correct ${tertiary} detail.`, "It uses correct units where needed."],
        hint: "A chemistry answer must connect the named idea to the observation, equation or property.",
        finalAnswer: `It names ${primary} but gives no link to ${secondary}.`,
        solutionSteps: [`Naming ${primary} alone is not enough.`, `The answer must explain its link to ${secondary}.`, `That link makes it specific to ${subtopicName}.`]
      };
    }

    if (family === 3) {
      return {
        prompt: `Case ${n}: for ${subtopicName}, which pair of terms belongs together?`,
        answer: `${primary} and ${secondary}`,
        options: [`${primary} and ${secondary}`, `${primary} and food chains`, `${secondary} and momentum`, `${tertiary} and reflex arcs`],
        hint: `Choose the pair from ${subtopicName}.`,
        finalAnswer: `${primary} and ${secondary}`,
        solutionSteps: [`${primary} is part of ${subtopicName}.`, `${secondary} is linked to the same chemistry context.`, "The other options mix unrelated subjects."]
      };
    }

    if (family === 4) {
      return {
        prompt: `Case ${n}: why must ${primary} be used precisely in a ${subtopicName} answer?`,
        answer: `Because confusing ${primary} with ${secondary} changes the chemical meaning.`,
        options: [`Because confusing ${primary} with ${secondary} changes the chemical meaning.`, "Because all chemistry words mean the same thing.", "Because the diagram decides the answer automatically.", "Because units never matter."],
        hint: "Chemistry terms are not interchangeable.",
        finalAnswer: `Because confusing ${primary} with ${secondary} changes the chemical meaning.`,
        solutionSteps: [`Define ${primary}.`, `Separate it from ${secondary}.`, `Use the correct term in context.`]
      };
    }

    return {
      prompt: `Case ${n}: which fact about ${subtopicName} is most useful for checking ${primary}?`,
      answer: `${primary} must be linked to ${secondary} using correct chemical vocabulary.`,
      options: [`${primary} must be linked to ${secondary} using correct chemical vocabulary.`, "A fact from forces is enough.", "The longest sentence is automatically correct.", "The answer should avoid the chemistry in the question."],
      hint: `Use ${primary}, ${secondary} and ${subtopicName} together.`,
      finalAnswer: `${primary} must be linked to ${secondary} using correct chemical vocabulary.`,
      solutionSteps: [`Start with ${primary}.`, `Connect it to ${secondary}.`, `State the ${subtopicName} fact accurately.`]
    };
  }

  if (subjectName === "Physics") {
    if (family === 0) {
      return {
        prompt: `Case ${n}: a ${subtopicName} calculation uses ${primary} and ${secondary}. What must the final answer include?`,
        answer: "A numerical value with the correct unit.",
        options: ["No unit.", "A numerical value with the correct unit.", "A biology keyword.", "Only the equation name."],
        hint: `Physics answers involving ${primary} need units.`,
        finalAnswer: "A numerical value with the correct unit.",
        solutionSteps: [`Identify ${primary}.`, `Use the relationship involving ${secondary}.`, "Give the final answer with the correct unit."]
      };
    }

    if (family === 1) {
      return {
        prompt: `Case ${n}: which first step is best when ${subtopicName} involves ${primary}?`,
        answer: `Choose the equation or rule connecting ${primary} and ${secondary}.`,
        options: ["Guess the answer from the options.", `Choose the equation or rule connecting ${primary} and ${secondary}.`, "Ignore units until the end.", "Use a chemistry equation."],
        hint: "Equation first prevents accidental substitutions.",
        finalAnswer: `Choose the equation or rule connecting ${primary} and ${secondary}.`,
        solutionSteps: [`List the known quantity: ${primary}.`, `Find the unknown linked to ${secondary}.`, "Then substitute values with units."]
      };
    }

    if (family === 2) {
      return {
        prompt: `Case ${n}: which explanation correctly links ${primary} to ${secondary} in ${subtopicName}?`,
        answer: `It states the physics principle and applies it to ${primary} and ${secondary}.`,
        options: ["It repeats the question only.", `It states the physics principle and applies it to ${primary} and ${secondary}.`, "It gives a chemical test.", "It lists numbers without meaning."],
        hint: "Explain questions need a named principle plus application.",
        finalAnswer: `It states the physics principle and applies it to ${primary} and ${secondary}.`,
        solutionSteps: [`Name the principle involving ${primary}.`, `Apply it to ${secondary}.`, "State the effect clearly."]
      };
    }

    if (family === 3) {
      return {
        prompt: `Case ${n}: which pair is relevant to ${subtopicName}?`,
        answer: `${primary} and ${secondary}`,
        options: [`${primary} and ${secondary}`, "chloroplast and vacuole", "acid and alkali only", "pathogen and antibody only"],
        hint: `Choose the pair from ${subtopicName}.`,
        finalAnswer: `${primary} and ${secondary}`,
        solutionSteps: [`${primary} is part of this physics context.`, `${secondary} is linked to the same context.`, "The other pairs are from other sciences."]
      };
    }

    if (family === 4) {
      return {
        prompt: `Case ${n}: why should units be checked before using ${primary} in ${subtopicName}?`,
        answer: "Equations assume compatible units, so unconverted values can give the wrong answer.",
        options: ["Units never affect answers.", "Equations assume compatible units, so unconverted values can give the wrong answer.", "It makes the question shorter.", `It changes the definition of ${secondary}.`],
        hint: "Metres, seconds, kilograms and standard SI units matter.",
        finalAnswer: "Equations assume compatible units, so unconverted values can give the wrong answer.",
        solutionSteps: ["Check the units in the question.", "Convert to compatible units.", "Then substitute into the equation."]
      };
    }

    return {
      prompt: `Case ${n}: a student chooses an equation for ${subtopicName} using ${primary}. Which check is most important before calculating?`,
      answer: "The quantities in the equation match the quantities given and required.",
      options: ["The equation looks familiar.", "The quantities in the equation match the quantities given and required.", "The answer option is longest.", "The topic title appears in the question."],
      hint: "Match knowns and unknowns.",
      finalAnswer: "The quantities in the equation match the quantities given and required.",
      solutionSteps: ["List known quantities.", "Identify the unknown.", "Choose the equation connecting them."]
    };
  }

  if (family === 0) {
    return {
      prompt: `Case ${n}: in ${subtopicName}, which statement correctly links ${primary} to ${secondary}?`,
      answer: `It explains how ${primary} affects ${secondary} in the biological system.`,
      options: [`It explains how ${primary} affects ${secondary} in the biological system.`, "It uses a physics equation only.", "It describes a chemical test only.", "It avoids the named process."],
      hint: `Use ${primary} and ${secondary} in the same biological explanation.`,
      finalAnswer: `It explains how ${primary} affects ${secondary} in the biological system.`,
      solutionSteps: [`Identify ${primary}.`, `State how it links to ${secondary}.`, `Apply the link to ${subtopicName}.`]
    };
  }

  if (family === 1) {
    return {
      prompt: `Case ${n}: which note about ${subtopicName} correctly uses ${primary}?`,
      answer: `It states what ${primary} does and links it to ${secondary}.`,
      options: [`It states what ${primary} does and links it to ${secondary}.`, "It is copied from an unrelated topic.", "It only repeats the title.", "It gives a physics unit only."],
      hint: `A useful note connects ${primary} to function.`,
      finalAnswer: `It states what ${primary} does and links it to ${secondary}.`,
      solutionSteps: [`Name ${primary}.`, `Describe its role.`, `Link it to ${secondary}.`]
    };
  }

  if (family === 2) {
    return {
      prompt: `Case ${n}: which response about ${subtopicName} is too vague about ${primary}?`,
      answer: `It names ${primary} but does not explain its effect on ${secondary}.`,
      options: ["It uses the correct biological term.", `It names ${primary} but does not explain its effect on ${secondary}.`, "It gives a cause and an effect.", "It links evidence to the process."],
      hint: "Avoid vague phrases such as 'it changes' without detail.",
      finalAnswer: `It names ${primary} but does not explain its effect on ${secondary}.`,
      solutionSteps: ["Biology explain answers need a mechanism.", `A vague mention of ${primary} is not enough.`, `State how ${primary} affects ${secondary}.`]
    };
  }

  if (family === 3) {
    return {
      prompt: `Case ${n}: which comparison is valid for ${subtopicName}?`,
      answer: `Compare ${primary} with ${secondary} using one clear similarity or difference.`,
      options: [`Describe only ${primary}.`, `Compare ${primary} with ${secondary} using one clear similarity or difference.`, "Write a calculation only.", "Ignore the comparison."],
      hint: "A comparison must refer to both items.",
      finalAnswer: `Compare ${primary} with ${secondary} using one clear similarity or difference.`,
      solutionSteps: [`Identify ${primary}.`, `Identify ${secondary}.`, "State one valid similarity or difference."]
    };
  }

  if (family === 4) {
    return {
      prompt: `Case ${n}: why is the term ${primary} important in ${subtopicName}?`,
      answer: `It identifies the exact biological structure or process linked to ${secondary}.`,
      options: ["It replaces the need for explanation.", `It identifies the exact biological structure or process linked to ${secondary}.`, "It makes all answers correct.", "It turns biology into chemistry."],
      hint: `Use ${primary} in a correct sentence.`,
      finalAnswer: `It identifies the exact biological structure or process linked to ${secondary}.`,
      solutionSteps: [`Choose ${primary}.`, `Use it in context.`, `Link it to ${secondary}.`]
    };
  }

  return {
    prompt: `Case ${n}: a full answer on ${subtopicName} must link ${primary} to what?`,
    answer: `${secondary}, with a clear biological cause-effect link.`,
    options: [`${secondary}, with a clear biological cause-effect link.`, "An unrelated formula.", "Only a copied title.", "A guessed option with no reasoning."],
    hint: `Strong biology explanations link ${primary} to ${secondary}.`,
    finalAnswer: `${secondary}, with a clear biological cause-effect link.`,
    solutionSteps: [`State ${primary}.`, `Link it to ${secondary}.`, "Explain the effect."]
  };
}

function buildSubjectQuestion(subjectName: string, topicName: string, subtopicName: string, index: number): FallbackQuestion {
  const lower = subtopicName.toLowerCase();
  if (subjectName === "Maths" && lower === "angles") {
    return mathsAnglesQuestion(index);
  }

  if (subjectName === "Maths" && lower.includes("vectors")) {
    return mathsVectorsQuestion(topicName === "Pure Mathematics" ? index + 1000 : index);
  }

  if (subjectName === "Maths" && lower.includes("algebra and functions")) {
    return mathsAlgebraQuestion(index);
  }

  if (subjectName === "Biology" && lower.includes("animal and plant cells")) {
    const base = cellBiologyQuestions[index % cellBiologyQuestions.length];
    const set = Math.floor(index / cellBiologyQuestions.length) + 1;
    return set === 1 ? base : { ...base, prompt: `Application ${set}: ${base.prompt}` };
  }

  if (subjectName === "Maths") {
    return mathsSubtopicQuestion(topicName, subtopicName, index);
  }

  return scienceSubtopicQuestion(subjectName, topicName, subtopicName, index);
}

function getLearningContent(subjectName: string, topicName: string, subtopicName: string): LearningContent {
  if (subjectName === "Maths" && subtopicName.toLowerCase().includes("algebra and functions")) {
    return {
      lesson: [
        "Algebra and functions is about representing relationships with symbols, rearranging expressions, solving equations, and using function notation. At A Level you must be fluent with expanding, factorising, simplifying algebraic fractions, solving linear and quadratic equations, using inequalities, composite functions and inverse functions.",
        "When solving an equation, keep both sides balanced. Do the inverse operations in a clear order: remove additions or subtractions, then multipliers or dividers, then powers or roots where needed. For functions, f(3) means substitute 3 for x; f^-1(x) means reverse the original function.",
        "For quadratics, choose the method that fits the expression: factorise when two numbers multiply and add cleanly, complete the square when you need turning points or transformations, and use the quadratic formula when factorising is not straightforward."
      ].join("\n\n"),
      examTips: "Show the rearrangement line by line. For functions, write the substitution or inverse setup before simplifying. For quadratics, check by expanding your final factors.",
      commonMistakes: "Do not change only one side of an equation. Do not confuse f(x)^2 with f(x^2). When completing the square, remember to subtract the square you introduced.",
      formulas: [
        { label: "Linear equation", expression: "ax + b = c -> x = (c - b) / a", notes: "Use inverse operations." },
        { label: "Quadratic formula", expression: "x = (-b +- sqrt(b^2 - 4ac)) / 2a", notes: "For ax^2 + bx + c = 0." },
        { label: "Composite function", expression: "fg(x) = f(g(x))", notes: "Work from the inside out." },
        { label: "Inverse function", expression: "y = f(x), swap x and y, rearrange for y", notes: "State the domain if it matters." }
      ],
      definitions: [
        { term: "Function", meaning: "A rule that maps each input to exactly one output." },
        { term: "Inverse function", meaning: "A function that reverses the effect of the original function." },
        { term: "Factorising", meaning: "Writing an expression as a product of factors." },
        { term: "Completing the square", meaning: "Writing a quadratic in the form (x + p)^2 + q." }
      ],
      examples: [
        {
          title: "Solving a linear equation",
          prompt: "Solve 5x + 7 = 42.",
          steps: ["Subtract 7 from both sides: 5x = 35.", "Divide by 5: x = 7.", "Check: 5 x 7 + 7 = 42."],
          finalAnswer: "x = 7"
        },
        {
          title: "Finding an inverse function",
          prompt: "Find the inverse of f(x) = 3x + 4.",
          steps: ["Write y = 3x + 4.", "Swap x and y: x = 3y + 4.", "Rearrange: y = (x - 4) / 3."],
          finalAnswer: "f^-1(x) = (x - 4) / 3"
        }
      ]
    };
  }

  if (
    subjectName === "Maths" &&
    (["Pure Mathematics", "Mechanics"].includes(topicName) ||
      (topicName === "Statistics" && ["Sampling", "Data presentation", "Probability", "Statistical distributions", "Hypothesis testing"].includes(subtopicName))) &&
    !subtopicName.toLowerCase().includes("vectors")
  ) {
    const concepts = mathsConceptKeywords(topicName, subtopicName);
    return {
      lesson: [
        `${subtopicName} uses ${concepts.slice(0, 4).join(", ")} within ${topicName}. The aim is to choose the correct definition, formula or representation before calculating.`,
        `Work from the named idea ${concepts[0]} to the linked idea ${concepts[1]}. Write the relationship clearly, substitute any values carefully, and interpret the result in the context of ${subtopicName}.`,
        `For exam-style work, identify whether the task is asking for a calculation, proof, interpretation, graph reading or modelling step.`
      ].join("\n\n"),
      examTips: `State the ${subtopicName} rule before applying it. Use correct notation for ${concepts[0]} and check that the final answer answers the command word.`,
      commonMistakes: `Do not use a generic method from another topic. Do not confuse ${concepts[0]} with ${concepts[1]}; define the quantities before working.`,
      formulas: [
        { label: concepts[0], expression: `${concepts[0]} relationship for ${subtopicName}`, notes: `Use the ${subtopicName} relationship before substituting.` },
        { label: concepts[1], expression: `${concepts[1]} linked to ${concepts[0]}`, notes: `Keep notation consistent.` },
        { label: "Check", expression: "result -> context -> units/notation", notes: "Interpret the result after calculating." }
      ],
      definitions: [
        { term: concepts[0], meaning: `A key idea in ${subtopicName}.` },
        { term: concepts[1], meaning: `A linked idea used with ${concepts[0]} in ${subtopicName}.` },
        { term: subtopicName, meaning: `A ${topicName} subtopic requiring precise method, notation and interpretation.` }
      ],
      examples: [{
        title: `${subtopicName} worked example`,
        prompt: `Use ${concepts[0]} and ${concepts[1]} in a ${subtopicName} question.`,
        steps: [`Identify ${concepts[0]}.`, `Apply the relationship involving ${concepts[1]}.`, `State the final result in ${subtopicName} notation.`],
        finalAnswer: `${concepts[0]} and ${concepts[1]} are linked correctly.`
      }]
    };
  }

  if (subjectName === "Biology" && subtopicName.toLowerCase().includes("animal and plant cells")) {
    return {
      lesson: [
        "Animal and plant cells are eukaryotic cells, meaning they have a nucleus containing genetic material. Both usually contain cytoplasm, a cell membrane, mitochondria and ribosomes.",
        "Plant cells also have structures that animal cells do not: a cellulose cell wall for support, chloroplasts for photosynthesis, and a large permanent vacuole containing cell sap. These differences explain how plant cells keep their shape and make glucose using light.",
        "In exam questions, link each structure to its function: nucleus controls cell activities, mitochondria release energy in respiration, ribosomes make proteins, the membrane controls movement in and out, and chloroplasts absorb light for photosynthesis."
      ].join("\n\n"),
      examTips: "If asked to compare cells, name a shared structure and a plant-only structure, then give the function.",
      commonMistakes: "Do not say animal cells have cell walls or chloroplasts. Do not say the cell wall controls what enters and leaves; that is the cell membrane.",
      formulas: [{ label: "Magnification", expression: "magnification = image size / real size", notes: "Use consistent units." }],
      definitions: [
        { term: "Nucleus", meaning: "Contains genetic material and controls cell activities." },
        { term: "Cell membrane", meaning: "Controls movement of substances into and out of the cell." },
        { term: "Mitochondria", meaning: "Site of most aerobic respiration." },
        { term: "Chloroplast", meaning: "Contains chlorophyll and absorbs light for photosynthesis." },
        { term: "Cell wall", meaning: "Cellulose structure that supports plant cells." }
      ],
      examples: [
        {
          title: "Identifying a plant cell",
          prompt: "A microscope image shows a cell wall, chloroplasts and a large permanent vacuole.",
          steps: ["Cell wall is present in plant cells.", "Chloroplasts are used for photosynthesis.", "A large permanent vacuole is also typical of plant cells."],
          finalAnswer: "The cell is a plant cell."
        }
      ]
    };
  }

  if (subjectName === "Maths" && subtopicName.toLowerCase() === "angles") {
    return {
      lesson: [
        "Angles questions are solved by recognising a fixed angle fact, writing the equation it gives, and then calculating the unknown angle. The most important facts are angles on a straight line, angles around a point, triangle angle sums, quadrilateral angle sums, polygon angle sums, and angle rules for parallel lines.",
        "For straight lines, adjacent angles add to 180 degrees. Around a point, angles add to 360 degrees. Vertically opposite angles are equal. In a triangle, the three interior angles add to 180 degrees; in a quadrilateral they add to 360 degrees.",
        "For polygons, the sum of interior angles is (n - 2) x 180 degrees. Exterior angles of any polygon add to 360 degrees, so one exterior angle of a regular polygon is 360 / n. For parallel lines, corresponding and alternate angles are equal, while co-interior angles add to 180 degrees."
      ].join("\n\n"),
      examTips: "State the angle rule before calculating. If lines are parallel, name the correct relationship: corresponding, alternate, or co-interior.",
      commonMistakes: "Do not assume angles are equal because they look equal. Do not mix up interior angle sum with one interior angle. Do not forget that exterior angles of a polygon add to 360 degrees.",
      formulas: [
        { label: "Straight line", expression: "angles on a straight line = 180 degrees", notes: "Adjacent angles forming a straight line are supplementary." },
        { label: "Around a point", expression: "angles around a point = 360 degrees", notes: "Use for full turns." },
        { label: "Triangle", expression: "interior angles in a triangle = 180 degrees", notes: "Exterior angle = sum of opposite interior angles." },
        { label: "Quadrilateral", expression: "interior angles in a quadrilateral = 360 degrees", notes: "Works for any quadrilateral." },
        { label: "Polygon interior sum", expression: "(n - 2) x 180 degrees", notes: "n is the number of sides." },
        { label: "Regular polygon exterior angle", expression: "360 degrees / n", notes: "All exterior angles are equal in a regular polygon." },
        { label: "Regular polygon interior angle", expression: "180 degrees - exterior angle", notes: "Interior and exterior angle at a vertex form a straight line." }
      ],
      definitions: [
        { term: "Vertically opposite angles", meaning: "Angles opposite each other when two straight lines cross; they are equal." },
        { term: "Corresponding angles", meaning: "Matching-position angles on parallel lines cut by a transversal; they are equal." },
        { term: "Alternate angles", meaning: "Z-shaped angles on parallel lines cut by a transversal; they are equal." },
        { term: "Co-interior angles", meaning: "C-shaped interior angles on parallel lines; they add to 180 degrees." },
        { term: "Exterior angle of a polygon", meaning: "The angle between one side of a polygon and the extension of the adjacent side." }
      ],
      examples: [
        {
          title: "Angles on a straight line",
          prompt: "Two adjacent angles on a straight line are 68 degrees and x degrees.",
          steps: ["Angles on a straight line add to 180 degrees.", "x = 180 - 68.", "x = 112 degrees."],
          finalAnswer: "112 degrees"
        },
        {
          title: "Regular polygon exterior angle",
          prompt: "Find one exterior angle of a regular octagon.",
          steps: ["A regular octagon has 8 sides.", "Exterior angles add to 360 degrees.", "One exterior angle = 360 / 8 = 45 degrees."],
          finalAnswer: "45 degrees"
        }
      ]
    };
  }

  if (subjectName === "Maths" && subtopicName.toLowerCase().includes("vectors")) {
    return {
      lesson: [
        "Vectors describe movement with both size and direction. In coordinate form, a vector such as (3, -2) means move 3 units in the x-direction and -2 units in the y-direction.",
        "Add and subtract vectors component by component. Scalar multiplication means multiplying every component by the same number. The vector AB is found by subtracting the position vector of A from the position vector of B.",
        "Parallel vectors are scalar multiples of each other. The magnitude of a two-dimensional vector (x, y) is found using Pythagoras: sqrt(x^2 + y^2)."
      ].join("\n\n"),
      examTips: "Write vectors in component form and show each component calculation. For vector AB, always do B minus A, not A minus B.",
      commonMistakes: "Do not add x-components to y-components. Do not treat vector magnitude as x + y. Do not confuse a position vector with a displacement vector.",
      formulas: [
        { label: "Vector addition", expression: "(a, b) + (c, d) = (a + c, b + d)", notes: "Add corresponding components." },
        { label: "Vector subtraction", expression: "(a, b) - (c, d) = (a - c, b - d)", notes: "Subtract corresponding components." },
        { label: "Scalar multiplication", expression: "k(a, b) = (ka, kb)", notes: "Multiply each component by k." },
        { label: "Vector AB", expression: "AB = B - A", notes: "Subtract the position vector of A from B." },
        { label: "Magnitude", expression: "|(x, y)| = sqrt(x^2 + y^2)", notes: "Use Pythagoras." }
      ],
      definitions: [
        { term: "Vector", meaning: "A quantity with magnitude and direction." },
        { term: "Position vector", meaning: "A vector from the origin to a point." },
        { term: "Displacement vector", meaning: "A vector describing movement from one point to another." },
        { term: "Parallel vectors", meaning: "Vectors that are scalar multiples of each other." },
        { term: "Magnitude", meaning: "The length or size of a vector." }
      ],
      examples: [
        {
          title: "Finding vector AB",
          prompt: "A is (2, 3) and B is (8, 11). Find vector AB.",
          steps: ["Use AB = B - A.", "AB = (8 - 2, 11 - 3).", "AB = (6, 8)."],
          finalAnswer: "AB = (6, 8)"
        },
        {
          title: "Magnitude of a vector",
          prompt: "Find the magnitude of vector (6, 8).",
          steps: ["Magnitude = sqrt(6^2 + 8^2).", "Magnitude = sqrt(36 + 64).", "Magnitude = 10."],
          finalAnswer: "10"
        }
      ]
    };
  }

  if (subjectName === "Maths" && subtopicName.toLowerCase().includes("area and perimeter")) {
    return {
      lesson: [
        "Perimeter is the total distance around the outside of a shape. Area is the amount of surface covered inside a 2D shape. The first step is to identify the shape, mark the known lengths, and decide whether the question asks for distance around the edge or space inside.",
        "For compound shapes, split the shape into rectangles, triangles, or other familiar shapes. For missing lengths, use opposite sides of rectangles or subtract known parts from the total length. Always keep units consistent before calculating.",
        "Area is measured in square units such as cm^2 or m^2. Perimeter is measured in length units such as cm or m. A correct numerical value with the wrong unit is not a fully correct exam answer."
      ].join("\n\n"),
      examTips: "Write the formula before substituting values. For compound shapes, label the missing sides on the diagram before adding or subtracting.",
      commonMistakes: "Do not use area units for perimeter. Do not include internal cut lines in the perimeter. Do not forget to halve base x height for triangles.",
      formulas: [
        { label: "Rectangle area", expression: "area = length x width", notes: "Square units." },
        { label: "Rectangle perimeter", expression: "perimeter = 2(length + width)", notes: "Length units." },
        { label: "Triangle area", expression: "area = 1/2 x base x height", notes: "Height must be perpendicular to the base." },
        { label: "Parallelogram area", expression: "area = base x perpendicular height", notes: "Use perpendicular height, not slanted side." },
        { label: "Trapezium area", expression: "area = 1/2(a + b)h", notes: "a and b are the parallel sides." }
      ],
      definitions: [
        { term: "Perimeter", meaning: "The total distance around the outside of a 2D shape." },
        { term: "Area", meaning: "The amount of surface inside a 2D shape." },
        { term: "Compound shape", meaning: "A shape made from two or more simpler shapes." },
        { term: "Perpendicular height", meaning: "The height measured at 90 degrees to the base." }
      ],
      examples: [
        {
          title: "Rectangle area and perimeter",
          prompt: "A rectangle is 8 cm long and 5 cm wide.",
          steps: ["Area = 8 x 5 = 40 cm^2.", "Perimeter = 2(8 + 5).", "Perimeter = 26 cm."],
          finalAnswer: "Area = 40 cm^2, perimeter = 26 cm"
        },
        {
          title: "Triangle area",
          prompt: "A triangle has base 12 cm and perpendicular height 7 cm.",
          steps: ["Area = 1/2 x base x height.", "Area = 1/2 x 12 x 7.", "Area = 42 cm^2."],
          finalAnswer: "42 cm^2"
        }
      ]
    };
  }

  if (subjectName === "Maths" && subtopicName.toLowerCase().includes("factors multiples and primes")) {
    return {
      lesson: [
        "A factor divides into a number exactly with no remainder. A multiple is found by multiplying a number by an integer. A prime number has exactly two factors: 1 and itself.",
        "The highest common factor (HCF) is the largest factor shared by two or more numbers. The lowest common multiple (LCM) is the smallest positive multiple shared by two or more numbers.",
        "Prime factorisation writes a number as a product of prime numbers. It is useful for finding HCF and LCM accurately, especially when the numbers are large."
      ].join("\n\n"),
      examTips: "Use prime factor trees for larger numbers. Check that HCF is a factor of both numbers and LCM is a multiple of both numbers.",
      commonMistakes: "1 is not a prime number. Do not confuse factors with multiples. The HCF cannot be larger than the smaller number.",
      formulas: [
        { label: "Prime number", expression: "exactly two factors: 1 and itself", notes: "2 is the only even prime." },
        { label: "HCF", expression: "product of shared prime factors", notes: "Use the lowest powers shared." },
        { label: "LCM", expression: "product of all prime factors needed", notes: "Use the highest powers present." }
      ],
      definitions: [
        { term: "Factor", meaning: "A number that divides another number exactly." },
        { term: "Multiple", meaning: "A result of multiplying a number by an integer." },
        { term: "Prime number", meaning: "A whole number greater than 1 with exactly two factors." },
        { term: "HCF", meaning: "The highest common factor shared by numbers." },
        { term: "LCM", meaning: "The lowest common multiple shared by numbers." }
      ],
      examples: [
        {
          title: "HCF and LCM",
          prompt: "Find the HCF and LCM of 18 and 24.",
          steps: ["18 = 2 x 3^2.", "24 = 2^3 x 3.", "HCF = 2 x 3 = 6; LCM = 2^3 x 3^2 = 72."],
          finalAnswer: "HCF = 6, LCM = 72"
        }
      ]
    };
  }

  if (subjectName === "Maths") {
    if (subtopicName.toLowerCase().includes("histogram")) {
      return {
        lesson: [
          "Histograms show grouped continuous data. Unlike a bar chart, the bars touch because the class intervals are continuous.",
          "The area of each bar represents the class frequency. When class widths are unequal, the height of a bar is frequency density, not frequency.",
          "To answer histogram questions, calculate class width first, then use frequency density = frequency / class width or frequency = class width x frequency density."
        ].join("\n\n"),
        examTips: "Check class widths before reading bar heights. Label the vertical axis frequency density, not frequency, when class widths are unequal.",
        commonMistakes: "Do not read bar height as frequency unless all class widths are equal. Do not leave gaps between histogram bars for continuous data.",
        formulas: [
          { label: "Frequency density", expression: "frequency density = frequency / class width", notes: "This is the histogram bar height." },
          { label: "Frequency", expression: "frequency = class width x frequency density", notes: "This is the area of the bar." },
          { label: "Class width", expression: "upper class boundary - lower class boundary", notes: "Use class boundaries from the grouped data." }
        ],
        definitions: [
          { term: "Histogram", meaning: "A graph for grouped continuous data where bar area represents frequency." },
          { term: "Frequency density", meaning: "Frequency divided by class width." },
          { term: "Class interval", meaning: "A range of values such as 10 <= x < 20." }
        ],
        examples: [
          { title: "Finding frequency density", prompt: "A class has frequency 30 and class width 5. Find the frequency density.", steps: ["Frequency density = frequency / class width.", "Frequency density = 30 / 5.", "Frequency density = 6."], finalAnswer: "6" },
          { title: "Finding frequency", prompt: "A histogram bar has width 8 and frequency density 3. Find the frequency.", steps: ["Frequency = class width x frequency density.", "Frequency = 8 x 3.", "Frequency = 24."], finalAnswer: "24" }
        ]
      };
    }

    const concepts = mathsConceptKeywords(topicName, subtopicName);
    if (concepts.length >= 3) {
      return {
        lesson: [
          `${subtopicName} is built around ${concepts.slice(0, 4).join(", ")}. Start by identifying which of these ideas appears in the question, then write the exact rule or representation before calculating.`,
          `Use ${concepts[0]} with ${concepts[1]} and ${concepts[2]} rather than borrowing a method from another topic. Diagrams, tables, graphs and algebraic notation should match ${subtopicName}.`,
          `When a question has choices, eliminate answers that use the wrong object, wrong unit, wrong graph type or wrong relationship. Then check the result against the context.`
        ].join("\n\n"),
        examTips: `Write the ${subtopicName} rule first. Use the vocabulary ${concepts.slice(0, 3).join(", ")} in working so the method is clear.`,
        commonMistakes: `Do not confuse ${concepts[0]} with ${concepts[1]}. Do not answer with a generic number method when the question is testing ${subtopicName}.`,
        formulas: [
          { label: concepts[0], expression: `${concepts[0]} relationship used in ${subtopicName}`, notes: `Apply only when the question is about ${concepts[0]}.` },
          { label: concepts[1], expression: `${concepts[1]} linked to ${concepts[0]}`, notes: "Keep notation and units consistent." },
          { label: concepts[2], expression: `${concepts[2]} check`, notes: "Use this to verify the final answer." }
        ],
        definitions: [
          { term: concepts[0], meaning: `Core vocabulary for ${subtopicName}.` },
          { term: concepts[1], meaning: `A related idea that must be used accurately in ${subtopicName}.` },
          { term: concepts[2], meaning: `A check or representation used in ${subtopicName}.` }
        ],
        examples: [
          {
            title: `${subtopicName} method example`,
            prompt: `A question involves ${concepts[0]} and ${concepts[1]}.`,
            steps: [`Identify ${concepts[0]} in the question.`, `Apply the rule involving ${concepts[1]}.`, `Check the answer using ${concepts[2]}.`],
            finalAnswer: `The ${subtopicName} method is applied with ${concepts[0]}, ${concepts[1]} and ${concepts[2]}.`
          }
        ]
      };
    }

    const mathsByTopic: Record<string, any> = {
      Number: {
        lesson: `${subtopicName} is part of number fluency: place value, exact arithmetic, estimation, factors, multiples, standard form, fractions, decimals and percentages. The key skill is choosing the correct representation before calculating, then checking whether the answer is reasonable.`,
        examTips: "Write intermediate steps and keep place value clear. For estimation, round before calculating and state that the answer is approximate.",
        commonMistakes: "Do not round too early unless the question asks for an estimate. Keep powers of ten and decimal places aligned.",
        formulas: [
          { label: "Percentage change", expression: "change / original x 100", notes: "Use original value as the denominator." },
          { label: "Standard form", expression: "a x 10^n, where 1 <= a < 10", notes: "n is an integer." },
          { label: "Fraction of an amount", expression: "amount x numerator / denominator", notes: "Simplify where possible." }
        ],
        definitions: [
          { term: "Place value", meaning: "The value of a digit depends on its position in the number." },
          { term: "Estimate", meaning: "An approximate answer found by rounding values before calculating." },
          { term: "Standard form", meaning: "A compact way to write very large or very small numbers using powers of 10." }
        ],
        examples: [{ title: `${subtopicName} example`, prompt: "Write 48,000 in standard form.", steps: ["Move the decimal point to make 4.8.", "The decimal moves 4 places.", "48,000 = 4.8 x 10^4."], finalAnswer: "4.8 x 10^4" }]
      },
      Algebra: {
        lesson: `${subtopicName} uses letters to represent unknowns or variables. Work is done by preserving equality, collecting like terms, expanding brackets, factorising expressions, and solving equations step by step.`,
        examTips: "Show each rearrangement line. Check solutions by substituting them back into the original equation.",
        commonMistakes: "Do not combine unlike terms. When expanding brackets, multiply every term inside the bracket.",
        formulas: [
          { label: "Expand", expression: "a(b + c) = ab + ac", notes: "Multiply every term." },
          { label: "Linear equation", expression: "ax + b = c -> x = (c - b) / a", notes: "Use inverse operations." },
          { label: "Quadratic formula", expression: "x = (-b +- sqrt(b^2 - 4ac)) / 2a", notes: "For ax^2 + bx + c = 0." }
        ],
        definitions: [
          { term: "Expression", meaning: "A mathematical statement without an equals sign." },
          { term: "Equation", meaning: "A statement that two expressions are equal." },
          { term: "Factorise", meaning: "Write an expression as a product of factors." }
        ],
        examples: [{ title: `${subtopicName} example`, prompt: "Solve 4x + 7 = 31.", steps: ["Subtract 7: 4x = 24.", "Divide by 4: x = 6.", "Check: 4 x 6 + 7 = 31."], finalAnswer: "x = 6" }]
      },
      Ratio: {
        lesson: `${subtopicName} compares quantities multiplicatively. Ratio and proportion questions often involve scaling, unit rates, speed, density, pressure, maps, and converting between equivalent forms.`,
        examTips: "Write the units beside every value. For direct proportion, both quantities scale by the same factor; for inverse proportion, one increases as the other decreases.",
        commonMistakes: "Do not add the ratio parts when the question asks for one part only. Do not mix units such as minutes and hours.",
        formulas: [
          { label: "Speed", expression: "speed = distance / time", notes: "Use consistent units." },
          { label: "Density", expression: "density = mass / volume", notes: "Rearrange with a formula triangle if useful." },
          { label: "Direct proportion", expression: "y = kx", notes: "k is the constant of proportionality." },
          { label: "Inverse proportion", expression: "y = k / x", notes: "xy = k." }
        ],
        definitions: [
          { term: "Ratio", meaning: "A comparison of quantities in the same units." },
          { term: "Proportion", meaning: "A relationship where quantities scale in a consistent way." },
          { term: "Scale factor", meaning: "The multiplier used to enlarge or reduce quantities." }
        ],
        examples: [{ title: `${subtopicName} example`, prompt: "Share 40 in the ratio 3:5.", steps: ["Total parts = 3 + 5 = 8.", "One part = 40 / 8 = 5.", "Shares are 15 and 25."], finalAnswer: "15 and 25" }]
      },
      Geometry: {
        lesson: `${subtopicName} uses properties of shapes, lengths, angles and transformations. Start by marking known values on the diagram, then choose the exact geometric fact or formula that applies.`,
        examTips: "State the geometric rule used. For diagrams, do not rely on appearance unless the question gives a measurement or property.",
        commonMistakes: "Do not assume a line is parallel, equal, or perpendicular unless shown. Keep angle, length, area and volume units separate.",
        formulas: [
          { label: "Pythagoras", expression: "a^2 + b^2 = c^2", notes: "Right-angled triangles only." },
          { label: "SOH CAH TOA", expression: "sin = opposite/hypotenuse; cos = adjacent/hypotenuse; tan = opposite/adjacent", notes: "Right-angled trigonometry." },
          { label: "Circle", expression: "circumference = 2pi r; area = pi r^2", notes: "r is radius." }
        ],
        definitions: [
          { term: "Perpendicular", meaning: "Lines meeting at 90 degrees." },
          { term: "Parallel", meaning: "Lines that never meet and stay the same distance apart." },
          { term: "Congruent", meaning: "Same shape and same size." }
        ],
        examples: [{ title: `${subtopicName} example`, prompt: "A right triangle has shorter sides 6 cm and 8 cm. Find the hypotenuse.", steps: ["Use a^2 + b^2 = c^2.", "6^2 + 8^2 = 100.", "c = 10 cm."], finalAnswer: "10 cm" }]
      },
      Probability: {
        lesson: `${subtopicName} measures chance on a scale from 0 to 1. Use systematic listing, tables, Venn diagrams or tree diagrams so outcomes are counted once and only once.`,
        examTips: "Check whether events are independent or conditional. For exhaustive outcomes, probabilities add to 1.",
        commonMistakes: "Do not count the same outcome twice. In tree diagrams without replacement, update the denominator after the first choice.",
        formulas: [
          { label: "Probability", expression: "favourable outcomes / total outcomes", notes: "For equally likely outcomes." },
          { label: "Either/or", expression: "P(A or B) = P(A) + P(B) - P(A and B)", notes: "Avoid double counting." },
          { label: "Independent events", expression: "P(A and B) = P(A) x P(B)", notes: "Only when independent." }
        ],
        definitions: [
          { term: "Outcome", meaning: "One possible result of an experiment." },
          { term: "Event", meaning: "A set of outcomes." },
          { term: "Conditional probability", meaning: "The probability of an event given that another event has happened." }
        ],
        examples: [{ title: `${subtopicName} example`, prompt: "A bag has 3 red and 7 blue counters. Find P(red).", steps: ["Total counters = 10.", "Red counters = 3.", "P(red) = 3/10."], finalAnswer: "3/10" }]
      },
      Statistics: {
        lesson: `${subtopicName} is about collecting, representing and interpreting data. Choose a graph or summary statistic that matches the data type and the question being asked.`,
        examTips: "Label axes, include units, and read scales carefully. For scatter graphs, describe direction and strength of correlation.",
        commonMistakes: "Do not use the mean for categorical data. Do not extrapolate far beyond the data range unless asked to comment on reliability.",
        formulas: [
          { label: "Mean", expression: "sum of values / number of values", notes: "Sensitive to outliers." },
          { label: "Range", expression: "largest value - smallest value", notes: "Measures spread." },
          { label: "Frequency density", expression: "frequency / class width", notes: "For histograms." }
        ],
        definitions: [
          { term: "Correlation", meaning: "A relationship between two variables shown on a scatter graph." },
          { term: "Outlier", meaning: "A value far away from the main pattern." },
          { term: "Line of best fit", meaning: "A line drawn through the middle of a scatter of points to show trend." }
        ],
        examples: [{ title: `${subtopicName} example`, prompt: "The values are 4, 6, 10 and 12. Find the mean.", steps: ["Total = 32.", "There are 4 values.", "Mean = 32 / 4 = 8."], finalAnswer: "8" }]
      }
    };

    return mathsByTopic[topicName] ?? mathsByTopic.Number;
  }

  const physicsByTopic: Record<string, LearningContent> = {
    Energy: {
      lesson: [
        `${subtopicName} is part of the energy topic. Energy is measured in joules (J), and exam questions usually ask you to identify the store or transfer, choose the matching equation, and keep units consistent.`,
        "For kinetic energy, mass must be in kilograms and speed in metres per second. Because speed is squared, doubling the speed makes the kinetic energy four times larger. For gravitational potential energy, height is measured from the chosen reference level.",
        "Energy cannot be created or destroyed; it is transferred between stores. Wasted energy is usually dissipated to the surroundings, often by heating."
      ].join("\n\n"),
      examTips: "Write the equation, convert units, substitute with units, then round only at the final answer.",
      commonMistakes: "Do not forget to square speed in kinetic energy. Do not use grams instead of kilograms. Do not give power in joules; power is measured in watts.",
      formulas: [
        { label: "Kinetic energy", expression: "Ek = 0.5 x m x v^2", notes: "m in kg, v in m/s, Ek in J." },
        { label: "Gravitational potential energy", expression: "Ep = m x g x h", notes: "g is about 9.8 N/kg on Earth." },
        { label: "Power", expression: "P = E / t", notes: "Power is energy transferred per second." },
        { label: "Efficiency", expression: "efficiency = useful output / total input x 100%", notes: "Use the same energy or power units top and bottom." }
      ],
      definitions: [
        { term: "Kinetic energy", meaning: "Energy in the movement store of a moving object." },
        { term: "Power", meaning: "The rate of energy transfer, measured in watts." },
        { term: "Dissipated energy", meaning: "Energy spread to less useful stores, often thermal energy in the surroundings." }
      ],
      examples: [
        { title: "Kinetic energy", prompt: "A 3 kg object moves at 4 m/s. Find its kinetic energy.", steps: ["Use Ek = 0.5 x m x v^2.", "Ek = 0.5 x 3 x 4^2.", "Ek = 24 J."], finalAnswer: "24 J" },
        { title: "Efficiency", prompt: "A device transfers 80 J usefully from 200 J input. Find the efficiency.", steps: ["efficiency = useful / total x 100%.", "efficiency = 80 / 200 x 100%.", "efficiency = 40%."], finalAnswer: "40%" }
      ]
    },
    Electricity: {
      lesson: [
        `${subtopicName} uses charge, current, potential difference and resistance to describe circuits. Current is the rate of flow of charge; potential difference is energy transferred per coulomb.`,
        "In a series circuit, current is the same everywhere and potential difference is shared. In a parallel circuit, potential difference is the same across branches and current splits between branches.",
        "Resistance depends on the component and conditions such as temperature. Ohm's law applies only when resistance remains constant."
      ].join("\n\n"),
      examTips: "Draw or read the circuit carefully before choosing an equation. State whether components are in series or parallel.",
      commonMistakes: "Do not say current is used up. Do not add voltages in parallel branches. Do not confuse charge Q with current I.",
      formulas: [
        { label: "Charge flow", expression: "Q = I x t", notes: "Q in coulombs, I in amps, t in seconds." },
        { label: "Potential difference", expression: "V = E / Q", notes: "Voltage is energy per unit charge." },
        { label: "Resistance", expression: "V = I x R", notes: "Use for ohmic conductors at constant temperature." },
        { label: "Electrical power", expression: "P = V x I", notes: "Also P = I^2R when suitable." }
      ],
      definitions: [
        { term: "Current", meaning: "Rate of flow of electrical charge." },
        { term: "Potential difference", meaning: "Energy transferred per coulomb of charge." },
        { term: "Resistance", meaning: "How much a component opposes current." }
      ],
      examples: [{ title: "Ohm's law", prompt: "A 6 V potential difference produces a 0.5 A current. Find the resistance.", steps: ["Use V = IR.", "R = V / I = 6 / 0.5.", "R = 12 ohms."], finalAnswer: "12 ohms" }]
    },
    "Particle Model": {
      lesson: [
        `${subtopicName} explains matter using particles. Solids have particles in fixed positions that vibrate; liquids have close particles that can move past each other; gases have widely spaced particles moving randomly.`,
        "Density links mass and volume. Heating changes internal energy; during a change of state, energy changes the arrangement of particles rather than temperature.",
        "Gas pressure is caused by particles colliding with container walls. Increasing temperature increases average kinetic energy, so collisions become more frequent or forceful."
      ].join("\n\n"),
      examTips: "Use particle language: arrangement, movement, separation and energy. Include units such as kg/m^3, J/kg and Pa.",
      commonMistakes: "Do not say particles expand when a substance expands. The spacing changes, not the particle size.",
      formulas: [
        { label: "Density", expression: "rho = m / V", notes: "Density in kg/m^3 when mass is kg and volume is m^3." },
        { label: "Specific heat capacity", expression: "E = m x c x deltaT", notes: "Energy to change temperature." },
        { label: "Specific latent heat", expression: "E = m x L", notes: "Energy for change of state." }
      ],
      definitions: [
        { term: "Density", meaning: "Mass per unit volume." },
        { term: "Internal energy", meaning: "Energy stored by particles due to their movement and positions." },
        { term: "Specific latent heat", meaning: "Energy needed to change state for 1 kg without temperature change." }
      ],
      examples: [{ title: "Density", prompt: "A block has mass 2 kg and volume 0.004 m^3. Find its density.", steps: ["rho = m / V.", "rho = 2 / 0.004.", "rho = 500 kg/m^3."], finalAnswer: "500 kg/m^3" }]
    },
    "Atomic Structure": {
      lesson: [
        `${subtopicName} describes atoms, isotopes and nuclear radiation. Atoms contain a tiny positive nucleus with electrons around it. Isotopes have the same number of protons but different numbers of neutrons.`,
        "Alpha, beta and gamma radiation have different penetrating powers and ionising strengths. Half-life is the time for the count rate or number of unstable nuclei to halve.",
        "Nuclear equations must balance mass number and atomic number on both sides."
      ].join("\n\n"),
      examTips: "For half-life, count the number of halvings before calculating. For nuclear equations, balance top numbers and bottom numbers separately.",
      commonMistakes: "Do not confuse atomic number with mass number. Do not say gamma is a particle; it is electromagnetic radiation.",
      formulas: [
        { label: "Mass number", expression: "mass number = protons + neutrons", notes: "Top number in nuclear notation." },
        { label: "Half-life pattern", expression: "remaining = initial / 2^n", notes: "n is the number of half-lives." }
      ],
      definitions: [
        { term: "Isotope", meaning: "Atoms of the same element with different numbers of neutrons." },
        { term: "Half-life", meaning: "Time taken for activity or number of unstable nuclei to halve." },
        { term: "Ionisation", meaning: "Removing or adding electrons to make ions." }
      ],
      examples: [{ title: "Half-life", prompt: "A count rate falls from 800 to 100 counts per minute. How many half-lives passed?", steps: ["800 -> 400 is one half-life.", "400 -> 200 is two.", "200 -> 100 is three."], finalAnswer: "3 half-lives" }]
    },
    Forces: {
      lesson: [
        `${subtopicName} uses forces to explain changes in motion, shape and rotation. Resultant force determines acceleration; balanced forces mean constant velocity or rest.`,
        "Weight is a force caused by gravity and is measured in newtons. Mass is the amount of matter and is measured in kilograms.",
        "Momentum is conserved in collisions and explosions when no external resultant force acts."
      ].join("\n\n"),
      examTips: "Draw force arrows, choose a positive direction, and keep vector directions clear.",
      commonMistakes: "Do not confuse mass and weight. Do not ignore direction when forces or momentum are involved.",
      formulas: [
        { label: "Newton's second law", expression: "F = m x a", notes: "Resultant force causes acceleration." },
        { label: "Weight", expression: "W = m x g", notes: "g is gravitational field strength." },
        { label: "Work done", expression: "W = F x s", notes: "Distance moved in direction of force." },
        { label: "Momentum", expression: "p = m x v", notes: "Momentum is a vector." }
      ],
      definitions: [
        { term: "Resultant force", meaning: "The single force with the same effect as all forces combined." },
        { term: "Weight", meaning: "The force on a mass due to gravity." },
        { term: "Momentum", meaning: "Mass multiplied by velocity." }
      ],
      examples: [{ title: "Resultant force", prompt: "A 5 kg object accelerates at 2 m/s^2. Find the resultant force.", steps: ["F = ma.", "F = 5 x 2.", "F = 10 N."], finalAnswer: "10 N" }]
    },
    Waves: {
      lesson: [
        `${subtopicName} describes energy transfer by waves. Transverse waves vibrate perpendicular to the direction of travel; longitudinal waves vibrate parallel to it.`,
        "Wave speed depends on frequency and wavelength. Reflection, refraction and diffraction change the path or spreading of waves.",
        "Electromagnetic waves all travel at the same speed in a vacuum but have different wavelengths, frequencies and uses."
      ].join("\n\n"),
      examTips: "Label amplitude, wavelength and frequency carefully. Convert kHz to Hz and cm to m before using v = f lambda.",
      commonMistakes: "Do not confuse amplitude with wavelength. Do not say waves transfer matter overall; they transfer energy.",
      formulas: [
        { label: "Wave speed", expression: "v = f x lambda", notes: "v in m/s, f in Hz, wavelength in m." },
        { label: "Frequency", expression: "f = 1 / T", notes: "T is time period in seconds." },
        { label: "Magnification", expression: "magnification = image height / object height", notes: "Used for lenses and images." }
      ],
      definitions: [
        { term: "Wavelength", meaning: "Distance from one point on a wave to the equivalent point on the next wave." },
        { term: "Frequency", meaning: "Number of waves passing a point each second." },
        { term: "Refraction", meaning: "Change in direction when a wave changes speed at a boundary." }
      ],
      examples: [{ title: "Wave speed", prompt: "A wave has frequency 50 Hz and wavelength 3 m. Find its speed.", steps: ["v = f lambda.", "v = 50 x 3.", "v = 150 m/s."], finalAnswer: "150 m/s" }]
    }
  };

  const lowerScienceSubtopic = subtopicName.toLowerCase();
  const biologyConcepts = scienceConceptKeywords(subjectName, topicName, subtopicName);
  const biologyBySubtopic: Record<string, LearningContent> = {
    enzymes: {
      lesson: [
        "Enzymes are biological catalysts made of proteins. They speed up chemical reactions without being used up. Each enzyme has an active site with a specific shape, so only a matching substrate can bind to form an enzyme-substrate complex.",
        "Temperature and pH affect enzyme activity. As temperature rises, particles move faster and collisions increase until the optimum temperature. Above the optimum, the active site changes shape and the enzyme denatures. Extreme pH can also denature enzymes.",
        "Digestive enzymes break large insoluble molecules into smaller soluble molecules: amylase breaks starch into sugars, proteases break proteins into amino acids, and lipases break lipids into fatty acids and glycerol."
      ].join("\n\n"),
      examTips: "Use the words active site, substrate, enzyme-substrate complex, optimum and denature accurately. For graphs, describe the increase up to optimum and the fall after denaturation.",
      commonMistakes: "Do not say enzymes die; they denature. Do not say the substrate changes shape to fit the enzyme. Do not forget that pH and temperature both affect active site shape.",
      formulas: [
        { label: "Rate of reaction", expression: "rate = change / time", notes: "For enzyme practicals, change could be product formed or substrate used." },
        { label: "Lock-and-key model", expression: "enzyme + substrate -> enzyme-substrate complex -> product", notes: "The active site is complementary to the substrate." }
      ],
      definitions: [
        { term: "Enzyme", meaning: "A biological catalyst that speeds up reactions without being used up." },
        { term: "Active site", meaning: "The part of an enzyme where the substrate binds." },
        { term: "Denature", meaning: "A change in active-site shape so the substrate no longer fits." },
        { term: "Optimum", meaning: "The temperature or pH at which enzyme activity is highest." }
      ],
      examples: [
        { title: "Temperature and enzymes", prompt: "Explain why enzyme activity falls above the optimum temperature.", steps: ["High temperature breaks bonds holding the enzyme shape.", "The active site changes shape.", "The substrate no longer fits, so fewer enzyme-substrate complexes form."], finalAnswer: "The enzyme is denatured and reaction rate falls." },
        { title: "Digestive enzyme", prompt: "Name the enzyme that breaks starch into sugars.", steps: ["Starch is a carbohydrate.", "Amylase digests starch.", "The products are sugars."], finalAnswer: "Amylase" }
      ]
    },
    "plant transport": {
      lesson: [
        "Plant transport uses xylem and phloem. Xylem carries water and mineral ions from roots to leaves in the transpiration stream. Phloem carries dissolved sugars from sources to sinks by translocation.",
        "Transpiration is the loss of water vapour from leaves. Water evaporates from moist cell walls inside the leaf and diffuses out through stomata. This creates a pull that draws water up the xylem.",
        "Rate of transpiration is affected by light intensity, temperature, humidity and air movement. Root hair cells increase surface area for water and mineral ion uptake."
      ].join("\n\n"),
      examTips: "Use xylem for water/mineral ions and phloem for dissolved sugars. When explaining transpiration rate, link the condition to evaporation or diffusion.",
      commonMistakes: "Do not say phloem carries water from roots to leaves. Do not confuse transpiration with translocation. Do not forget stomata control water loss.",
      formulas: [
        { label: "Rate of water uptake", expression: "rate = volume of water taken up / time", notes: "Used with potometer practicals as an estimate of transpiration rate." },
        { label: "Transpiration stream", expression: "roots -> xylem -> leaves -> stomata", notes: "Water moves upward through xylem." }
      ],
      definitions: [
        { term: "Xylem", meaning: "Plant tissue that transports water and mineral ions from roots to leaves." },
        { term: "Phloem", meaning: "Plant tissue that transports dissolved sugars around the plant." },
        { term: "Transpiration", meaning: "Loss of water vapour from leaves through stomata." },
        { term: "Translocation", meaning: "Movement of dissolved sugars through phloem from sources to sinks." }
      ],
      examples: [
        { title: "Transpiration rate", prompt: "Explain why windy conditions increase transpiration.", steps: ["Wind removes water vapour from around the leaf.", "This keeps a steep concentration gradient.", "Water vapour diffuses out faster through stomata."], finalAnswer: "Wind increases transpiration rate." },
        { title: "Transport tissue", prompt: "Name the tissue that carries dissolved sugars.", steps: ["Dissolved sugars are products of photosynthesis.", "They move from sources to sinks.", "This movement happens in phloem."], finalAnswer: "Phloem" }
      ]
    },
    blood: {
      lesson: [
        "Blood is a tissue made of plasma, red blood cells, white blood cells and platelets. Plasma is the liquid part of blood and transports dissolved substances such as carbon dioxide, urea, hormones, glucose, amino acids and heat around the body.",
        "Red blood cells transport oxygen. They contain haemoglobin, which binds oxygen in the lungs and releases it to respiring cells. Their biconcave shape gives a large surface area and they have no nucleus, leaving more space for haemoglobin.",
        "White blood cells defend the body against pathogens by phagocytosis and by producing antibodies. Platelets are cell fragments involved in blood clotting, which seals wounds and reduces blood loss and pathogen entry."
      ].join("\n\n"),
      examTips: "For blood questions, name the component first, then give its specific function: plasma transports dissolved substances, red blood cells carry oxygen, white blood cells defend against pathogens, and platelets help clotting.",
      commonMistakes: "Do not say red blood cells fight infection. Do not say plasma carries oxygen mainly; oxygen is carried mainly by haemoglobin in red blood cells. Do not confuse platelets with white blood cells.",
      formulas: [
        { label: "Blood components", expression: "plasma + red blood cells + white blood cells + platelets", notes: "Each component has a different function." },
        { label: "Oxygen transport", expression: "haemoglobin + oxygen -> oxyhaemoglobin", notes: "Occurs in red blood cells." }
      ],
      definitions: [
        { term: "Plasma", meaning: "Liquid part of blood that transports dissolved substances and heat." },
        { term: "Red blood cell", meaning: "Cell adapted to carry oxygen using haemoglobin." },
        { term: "White blood cell", meaning: "Cell involved in defence against pathogens." },
        { term: "Platelet", meaning: "Cell fragment that helps blood clot." },
        { term: "Haemoglobin", meaning: "Protein in red blood cells that binds oxygen." }
      ],
      examples: [
        { title: "Red blood cell adaptation", prompt: "Explain how a red blood cell is adapted to transport oxygen.", steps: ["It contains haemoglobin, which binds oxygen.", "Its biconcave shape gives a large surface area.", "It has no nucleus, leaving more space for haemoglobin."], finalAnswer: "Red blood cells are adapted for oxygen transport by haemoglobin, biconcave shape and lack of nucleus." },
        { title: "Blood clotting", prompt: "Explain why platelets are important after a cut.", steps: ["Platelets help form a clot.", "The clot reduces blood loss.", "The clot also reduces pathogen entry through the wound."], finalAnswer: "Platelets help clot blood to seal the wound." }
      ]
    }
  };

  const biologyByTopic: Record<string, LearningContent> = {
    Organisation: biologyBySubtopic[lowerScienceSubtopic] ?? {
      lesson: `${subtopicName} in Organisation is about how specialised cells, tissues, organs and organ systems work together. Answers should name the structure, describe the process, and link it to digestion, transport, gas exchange or plant movement of substances.`,
      examTips: "Use structure-function links. For practicals, name the independent, dependent and control variables.",
      commonMistakes: "Do not describe an organ without linking it to its function. Do not confuse digestion with absorption or xylem with phloem.",
      formulas: [
        { label: "Rate", expression: "rate = change / time", notes: "Used in enzyme and transport practicals." },
        { label: "Magnification", expression: "magnification = image size / real size", notes: "Use consistent units if microscopy appears." }
      ],
      definitions: [
        { term: "Organ system", meaning: "A group of organs working together to perform a function." },
        { term: "Tissue", meaning: "A group of similar cells working together." },
        { term: subtopicName, meaning: `A named Organisation subtopic involving structure, process and function.` }
      ],
      examples: [{ title: `${subtopicName} worked example`, prompt: "Explain how a specialised structure supports its function.", steps: ["Name the structure.", "Describe a specific adaptation.", "Link the adaptation to the job it performs."], finalAnswer: "The adaptation is linked to function." }]
    },
    "Cell Biology": {
      lesson: `${subtopicName} focuses on cell structures, microscopy, cell division or transport across membranes. Use organelle names accurately and link each structure to its job in the cell.`,
      examTips: "For microscopy, convert units before using the magnification equation. For transport, state the concentration gradient and whether energy is needed.",
      commonMistakes: "Do not say animal cells have cell walls or chloroplasts. Do not confuse diffusion, osmosis and active transport.",
      formulas: [
        { label: "Magnification", expression: "magnification = image size / real size", notes: "Keep units consistent." },
        { label: "Rate", expression: "rate = change / time", notes: "Used for transport or growth." }
      ],
      definitions: [
        { term: "Diffusion", meaning: "Net movement of particles from higher concentration to lower concentration." },
        { term: "Osmosis", meaning: "Diffusion of water through a partially permeable membrane." },
        { term: "Active transport", meaning: "Movement against a concentration gradient using energy." }
      ],
      examples: [{ title: `${subtopicName} worked example`, prompt: "Explain why active transport needs energy.", steps: ["Active transport moves substances against the concentration gradient.", "This movement cannot happen by diffusion.", "Energy from respiration is required."], finalAnswer: "Energy is needed to move substances against the gradient." }]
    },
    "Infection and Response": {
      lesson: `${subtopicName} is about pathogens, disease transmission, body defences, vaccination and medicines. Strong answers distinguish viruses, bacteria, immune responses and drug action.`,
      examTips: "Use pathogen, antigen, antibody and immunity precisely. Antibiotics treat bacterial infections, not viral infections.",
      commonMistakes: "Do not say antibiotics kill viruses. Do not confuse vaccination with treatment after infection.",
      formulas: [{ label: "Percentage change", expression: "change / original x 100", notes: "May be used for infection-rate data." }],
      definitions: [
        { term: "Pathogen", meaning: "A microorganism that causes disease." },
        { term: "Antibody", meaning: "A protein made by white blood cells that binds to a specific antigen." },
        { term: "Vaccination", meaning: "Introducing antigen material to trigger immune memory." }
      ],
      examples: [{ title: `${subtopicName} worked example`, prompt: "Explain why antibiotics do not treat viral diseases.", steps: ["Viruses live and replicate inside host cells.", "Antibiotics target bacterial structures or processes.", "Therefore antibiotics are ineffective against viruses."], finalAnswer: "Antibiotics treat bacterial infections, not viral infections." }]
    },
    Bioenergetics: {
      lesson: `${subtopicName} covers photosynthesis, respiration and metabolism. Link energy transfers to glucose, oxygen, carbon dioxide, light intensity, temperature and limiting factors where relevant.`,
      examTips: "Write word equations before explaining. For limiting factors, identify which variable is preventing the rate from increasing.",
      commonMistakes: "Do not say plants only respire at night. Do not confuse aerobic and anaerobic respiration products.",
      formulas: [
        { label: "Photosynthesis", expression: "carbon dioxide + water -> glucose + oxygen", notes: "Requires light and chlorophyll." },
        { label: "Aerobic respiration", expression: "glucose + oxygen -> carbon dioxide + water", notes: "Releases energy." }
      ],
      definitions: [
        { term: "Limiting factor", meaning: "A factor that prevents the rate of a process increasing." },
        { term: "Metabolism", meaning: "The sum of all chemical reactions in a cell or organism." }
      ],
      examples: [{ title: `${subtopicName} worked example`, prompt: "Explain why increasing light intensity can increase photosynthesis.", steps: ["Light provides energy for photosynthesis.", "More light can increase the rate.", "The rate stops increasing if another factor becomes limiting."], finalAnswer: "Light increases rate until another factor limits photosynthesis." }]
    }
  };

  const scienceContent: Record<string, LearningContent> = {
    Biology: {
      ...(biologyBySubtopic[lowerScienceSubtopic] ?? {
        lesson: `${subtopicName} uses ${biologyConcepts.slice(0, 4).join(", ")} within ${topicName}. A strong biology answer states the named structure or process, explains the mechanism, and links it to the organism, cell or system.`,
        examTips: `Use ${biologyConcepts[0]} and ${biologyConcepts[1]} precisely. Link cause and effect rather than just naming the process.`,
        commonMistakes: `Do not mention ${biologyConcepts[0]} without explaining its effect on ${biologyConcepts[1]}. Do not swap terms from another biology topic.`,
        formulas: [
          { label: "Rate", expression: "rate = change / time", notes: `Useful when ${subtopicName} involves change over time.` },
          { label: biologyConcepts[0], expression: `${biologyConcepts[0]} -> ${biologyConcepts[1]}`, notes: `Core link for ${subtopicName}.` }
        ],
        definitions: [
          { term: biologyConcepts[0], meaning: `A key biological idea in ${subtopicName}.` },
          { term: biologyConcepts[1], meaning: `A linked structure or process in ${subtopicName}.` },
          { term: subtopicName, meaning: `A ${topicName} subtopic involving accurate biological mechanism and explanation.` }
        ],
        examples: [{
          title: `${subtopicName} worked example`,
          prompt: `Explain how ${biologyConcepts[0]} affects ${biologyConcepts[1]}.`,
          steps: [`Name ${biologyConcepts[0]}.`, `Describe the mechanism involving ${biologyConcepts[1]}.`, "Link the mechanism to the biological effect."],
          finalAnswer: `${biologyConcepts[0]} is linked to ${biologyConcepts[1]} with a clear mechanism.`
        }]
      })
    },
    Chemistry: {
      lesson: `${subtopicName} uses ${scienceConceptKeywords(subjectName, topicName, subtopicName).slice(0, 3).join(", ")} within ${topicName}. Chemical answers should connect substances, particles, equations, energy changes, quantities or tests to the evidence in the question.`,
      examTips: "Write state symbols, charges and units where needed. For calculations, show formula, substitution and units.",
      commonMistakes: "Do not confuse atoms, ions and molecules. Do not omit balancing in symbol equations.",
      formulas: [
        { label: "Amount of substance", expression: "moles = mass / Mr", notes: "Use grams and relative formula mass." },
        { label: "Concentration", expression: "concentration = mass / volume", notes: "Use consistent units for solution calculations." },
        { label: "Energy change", expression: "energy change = bonds broken - bonds made", notes: "Useful for bond energy calculations." }
      ],
      definitions: [
        { term: scienceConceptKeywords(subjectName, topicName, subtopicName)[0] ?? subtopicName, meaning: `A key chemical idea used when answering ${subtopicName}.` },
        { term: scienceConceptKeywords(subjectName, topicName, subtopicName)[1] ?? topicName, meaning: `A linked concept that must be connected accurately to ${subtopicName}.` },
        { term: subtopicName, meaning: `A ${topicName} subtopic answered with accurate chemical vocabulary, particles, equations or test evidence.` }
      ],
      examples: [{
        title: `${subtopicName} worked example`,
        prompt: `Explain how ${scienceConceptKeywords(subjectName, topicName, subtopicName)[0] ?? subtopicName} links to ${scienceConceptKeywords(subjectName, topicName, subtopicName)[1] ?? topicName}.`,
        steps: [`Identify ${scienceConceptKeywords(subjectName, topicName, subtopicName)[0] ?? subtopicName}.`, `Connect it to ${scienceConceptKeywords(subjectName, topicName, subtopicName)[1] ?? topicName}.`, "Use precise chemical vocabulary and evidence."],
        finalAnswer: `${subtopicName} is explained using the linked chemical ideas.`
      }]
    },
    Physics: physicsByTopic[topicName] ?? physicsByTopic.Forces
  };

  return scienceContent[subjectName] ?? scienceContent.Physics;
}
export const fallbackSubjects = curriculum.flatMap((level) =>
  Object.entries(level.subjects).map(([subjectName, topics]) => {
    const subjectId = `${slug(level.qualification)}-${slug(subjectName)}`;
    return {
      id: subjectId,
      name: subjectName,
      slug: slug(subjectName),
      description: `${level.qualification.replace("_", " ")} AQA ${subjectName}`,
      qualificationId: slug(level.qualification),
      examBoardId: "aqa",
      qualification: { id: slug(level.qualification), level: level.qualification, name: level.qualification === "GCSE" ? "GCSE" : "A Level", description: level.qualification },
      examBoard: { id: "aqa", name: "AQA", description: "AQA" },
      topics: Object.entries(topics).map(([topicName, subtopics], topicIndex) => {
        const topicId = `${subjectId}-${slug(topicName)}`;
        return {
          id: topicId,
          name: topicName,
          slug: slug(topicName),
          description: `${subjectName}: ${topicName}`,
          displayOrder: topicIndex + 1,
          subjectId,
          qualificationId: slug(level.qualification),
          examBoardId: "aqa",
          subtopics: subtopics.map((subtopicName, subtopicIndex) => ({
            id: `${topicId}-${slug(subtopicName)}`,
            topicId,
            qualificationId: slug(level.qualification),
            examBoardId: "aqa",
            name: subtopicName,
            slug: slug(subtopicName),
            difficulty: level.qualification === "A_LEVEL" ? "A_LEVEL_STANDARD" : subjectName === "Maths" ? "HIGHER" : "FOUNDATION",
            description: `${subtopicName} practice and lesson content.`,
            displayOrder: subtopicIndex + 1
          }))
        };
      })
    };
  })
);

export function getFallbackSubtopic(subjectId: string, topicId: string, subtopicId: string) {
  const subject = fallbackSubjects.find((item: any) => item.id === subjectId);
  const topic = subject?.topics.find((item) => item.id === topicId);
  const subtopic = topic?.subtopics.find((item) => item.id === subtopicId);

  if (!subject || !topic || !subtopic) return null;

  const isTrig = subtopic.name.toLowerCase().includes("trigonometry");
  const isPhysicsEfficiency = subtopic.name.toLowerCase().includes("efficiency");
  const learning = getLearningContent(subject.name, topic.name, subtopic.name);
  const buildQuestion = (index: number) => {
    if (isTrig) {
      const family = index % 4;
      const n = Math.floor(index / 4);
      const isALevel = subject.qualification.level === "A_LEVEL";
      const angle = 28 + ((n * 3 + family * 7) % 50);
      const toOneDp = (value: number) => `${value.toFixed(1)} m`;
      const makeOptions = (answer: number) => [toOneDp(Math.max(0.1, answer - 1.1)), toOneDp(answer), toOneDp(answer + 1.2), toOneDp(answer * 1.6)];
      const adjacent = Number((3.5 + n * 0.3).toFixed(1));
      const distance = 10 + n;
      const hypotenuse = 8 + n * 0.5;
      const opposite = Number((2.5 + n * 0.2).toFixed(1));
      const variants = [
        {
          answerValue: adjacent / Math.cos((angle * Math.PI) / 180),
          prompt: isALevel
            ? `Use sine, cosine or tan in right-angled trigonometry. A support cable has horizontal distance ${adjacent} m and makes an angle of ${angle} degrees with the ground. The cable is the hypotenuse. Find the cable length to 1 decimal place.`
            : `Use sine, cosine or tan in right-angled trigonometry. A ladder leans against a wall. The foot of the ladder is ${adjacent} m from the wall and the angle with the ground is ${angle} degrees. The ladder is the hypotenuse. Find the ladder length to 1 decimal place.`
        },
        {
          answerValue: distance * Math.tan((angle * Math.PI) / 180),
          prompt: isALevel
            ? `Use sine, cosine or tan in right-angled trigonometry. A line from the origin makes an angle of ${angle} degrees with the positive x-axis and has horizontal adjacent component ${distance}. Find the opposite vertical component to 1 decimal place.`
            : `Use sine, cosine or tan in right-angled trigonometry. A surveyor stands ${distance} m from a building. The adjacent distance is ${distance} m and the angle of elevation is ${angle} degrees. Find the opposite height to 1 decimal place.`
        },
        {
          answerValue: hypotenuse * Math.sin((angle * Math.PI) / 180),
          prompt: isALevel
            ? `Use sine, cosine or tan in right-angled trigonometry. A vector has hypotenuse magnitude ${hypotenuse.toFixed(1)} and direction ${angle} degrees above the horizontal. Find its opposite vertical component to 1 decimal place.`
            : `Use sine, cosine or tan in right-angled trigonometry. A zip wire is the hypotenuse, ${hypotenuse.toFixed(1)} m long, and makes an angle of ${angle} degrees with the horizontal. Find the opposite vertical drop to 1 decimal place.`
        },
        {
          answerValue: opposite / Math.sin((angle * Math.PI) / 180),
          prompt: isALevel
            ? `Use sine, cosine or tan in right-angled trigonometry. The opposite vertical component of a force is ${opposite} N and the force acts at ${angle} degrees above the horizontal. Find the hypotenuse magnitude of the force to 1 decimal place.`
            : `Use sine, cosine or tan in right-angled trigonometry. A ramp has opposite rise ${opposite} m and makes an angle of ${angle} degrees with the ground. Find the hypotenuse ramp length to 1 decimal place.`
        }
      ];
      const item = variants[family];
      const answer = toOneDp(item.answerValue);
      return {
        prompt: item.prompt,
        answer,
        options: makeOptions(item.answerValue),
        hint: "Label opposite, adjacent and hypotenuse, then choose sin, cos or tan.",
        finalAnswer: answer,
        solutionSteps: ["Label the right-angled triangle.", "Choose sin, cos or tan using the given side and required side.", `Calculate to get ${answer}.`]
      };
    }

    if (isPhysicsEfficiency) {
      const input = 200000 + index * 10000;
      const useful = Math.round(input * 0.75);
      return {
        prompt: `An appliance transfers ${useful.toLocaleString()} J usefully from ${input.toLocaleString()} J of input energy. Calculate the efficiency.`,
        answer: "75%",
        options: ["25%", "75%", "100%", "133%"],
        hint: "Efficiency = useful output / total input x 100.",
        finalAnswer: "75%",
        solutionSteps: [`Efficiency = ${useful} / ${input} x 100.`, "The fraction is 0.75.", "Efficiency = 75%."]
      };
    }

    return buildSubjectQuestion(subject.name, topic.name, subtopic.name, index);
  };

  return {
    ...subtopic,
    topic: { ...topic, subject },
    lessons: [{ id: `${subtopic.id}-lesson`, title: `Understanding ${subtopic.name}`, content: learning.lesson, examTips: learning.examTips, commonMistakes: learning.commonMistakes, displayOrder: 1 }],
    formulas: learning.formulas.map((formula, index) => ({ id: `${subtopic.id}-formula-${index + 1}`, ...formula })),
    definitions: learning.definitions.map((definition, index) => ({ id: `${subtopic.id}-definition-${index + 1}`, ...definition })),
    examples: learning.examples.map((example, index) => ({ id: `${subtopic.id}-example-${index + 1}`, ...example })),
    youtubeLinks: [{ id: `${subtopic.id}-video`, title: `Watch ${subject.qualification.name} AQA ${subject.name}: ${subtopic.name}`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${subject.qualification.name} AQA ${subject.name} ${subtopic.name} lesson`)}`, source: "YouTube topic search" }],
    questions: Array.from({ length: 150 }, (_, index) => {
      const question = buildQuestion(index);
      return {
        id: `${subtopic.id}-q${index + 1}`,
        prompt: question.prompt,
        type: "MULTIPLE_CHOICE",
        marks: index % 5 === 4 ? 4 : 2,
        subtopicName: subtopic.name,
        options: question.options.map((content, optionIndex) => ({
          id: `${subtopic.id}-q${index + 1}-${optionIndex}`,
          questionId: `${subtopic.id}-q${index + 1}`,
          label: ["A", "B", "C", "D"][optionIndex],
          content,
          isCorrect: optionIndex === 1
        })),
        hints: [{ id: `${subtopic.id}-hint${index}`, questionId: `${subtopic.id}-q${index + 1}`, content: question.hint, order: 1 }],
        solution: {
          steps: question.solutionSteps ?? [question.hint, `The correct answer is ${question.finalAnswer}.`],
          finalAnswer: question.finalAnswer
        }
      };
    })
  };
}

export function findFallbackQuestion(questionId: string) {
  for (const subject of fallbackSubjects) {
    for (const topic of subject.topics) {
      for (const subtopic of topic.subtopics) {
        if (questionId.startsWith(`${subtopic.id}-q`)) {
          const data = getFallbackSubtopic(subject.id, topic.id, subtopic.id);
          return data?.questions.find((question) => question.id === questionId) ?? null;
        }
      }
    }
  }

  return null;
}
