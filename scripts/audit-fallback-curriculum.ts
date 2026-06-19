import { fallbackSubjects, getFallbackSubtopic } from "../lib/fallback-curriculum";

type Failure = {
  scope: string;
  message: string;
};

const failures: Failure[] = [];

function fail(scope: string, message: string) {
  failures.push({ scope, message });
}

function hasAny(value: string, words: string[]) {
  const lower = value.toLowerCase();
  return words.some((word) => lower.includes(word));
}

const fillerQuestionPatterns = [
  "which answer best explains why",
  "which response would be too vague",
  "which command-word approach",
  "why are keywords important",
  "a worked answer",
  "revision note",
  "revision check",
  "practice set"
];

const fillerLessonPatterns = [
  "is studied through",
  "a strong answer",
  "should be explained",
  "structure-function",
  "named organisation subtopic",
  "named subtopic",
  "where it happens",
  "why it matters"
];

function wordsFromName(value: string) {
  return value
    .toLowerCase()
    .replace(/\band\b/g, " ")
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 4 && !["with", "from", "into", "over", "under"].includes(word));
}

function expectedKeywords(subject: string, topic: string, subtopic: string) {
  const key = subtopic.toLowerCase();
  const topicKey = topic.toLowerCase();
  const base = wordsFromName(subtopic);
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
    "algebra and functions": ["algebra", "function", "equation"],
    "sharing in a ratio": ["ratio", "parts", "share"],
    "direct proportion": ["direct proportion", "constant", "multiplier"],
    "inverse proportion": ["inverse proportion", "constant", "product"],
    "speed distance and time": ["speed", "distance", "time"],
    "density mass and volume": ["density", "mass", "volume"],
    "scale drawings": ["scale", "drawing", "map"],
    angles: ["angle", "straight line", "polygon", "parallel"],
    "constructions and loci": ["locus", "construction", "compass", "bisector"],
    transformations: ["translation", "reflection", "rotation", "enlargement"],
    "pythagoras theorem": ["pythagoras", "hypotenuse", "right-angled"],
    trigonometry: ["sine", "cosine", "tan", "opposite", "hypotenuse"],
    "area and perimeter": ["area", "perimeter", "rectangle", "triangle"],
    circles: ["circle", "radius", "diameter", "circumference"],
    vectors: ["vector", "magnitude", "component", "parallel"],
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
    enzymes: ["enzyme", "active site", "substrate", "denature"],
    blood: ["blood", "plasma", "red blood cell", "white blood cell", "platelet", "haemoglobin"],
    "plant transport": ["xylem", "phloem", "transpiration", "translocation"],
    photosynthesis: ["photosynthesis", "chlorophyll", "glucose", "light"],
    "aerobic respiration": ["aerobic", "respiration", "oxygen", "glucose"],
    "anaerobic respiration": ["anaerobic", "lactic acid", "oxygen debt"],
    microscopy: ["microscope", "magnification", "resolution"],
    osmosis: ["osmosis", "water", "partially permeable"],
    diffusion: ["diffusion", "concentration gradient"],
    "active transport": ["active transport", "energy", "against concentration gradient"],
    "kinetic energy": ["kinetic energy", "mass", "speed", "v^2"],
    "specific heat capacity": ["specific heat capacity", "temperature change", "thermal"],
    power: ["power", "energy", "time", "watt"],
    efficiency: ["efficiency", "useful", "wasted"],
    resistance: ["resistance", "current", "potential difference", "ohm"],
    "current and charge": ["current", "charge", "coulomb"],
    "potential difference": ["potential difference", "voltage", "energy"],
    density: ["density", "mass", "volume"],
    "half-life": ["half-life", "activity", "decay"],
    "wave speed": ["wave speed", "frequency", "wavelength"],
    "coordinate geometry": ["coordinate", "gradient", "straight line"],
    "sequences and series": ["sequence", "series", "common difference"],
    differentiation: ["differentiation", "derivative", "gradient"],
    integration: ["integration", "area", "constant"],
    "exponentials and logarithms": ["exponential", "logarithm", "inverse"],
    proof: ["proof", "counterexample", "deduction"],
    sampling: ["sample", "population", "bias"],
    "data presentation": ["data", "chart", "graph"],
    "statistical distributions": ["distribution", "normal", "binomial"],
    "hypothesis testing": ["hypothesis", "significance", "critical"],
    "quantities and units": ["quantity", "unit", "dimension"],
    kinematics: ["kinematics", "displacement", "velocity"],
    moments: ["moment", "force", "distance"],
    projectiles: ["projectile", "horizontal", "vertical"],
    "crude oil": ["crude oil", "fractional distillation", "hydrocarbon"],
    alkanes: ["alkane", "saturated", "hydrocarbon"],
    cracking: ["cracking", "alkane", "alkene"],
    alkenes: ["alkene", "double bond", "bromine water"],
    alcohols: ["alcohol", "functional group", "hydroxyl"],
    polymers: ["polymer", "monomer", "addition"],
    isotopes: ["isotope", "proton", "neutron"],
    "ionic bonding": ["ionic", "ion", "electron transfer"],
    "covalent bonding": ["covalent", "shared pair", "molecule"],
    "metallic bonding": ["metallic", "delocalised", "lattice"],
    bonding: ["bonding", "ionic", "covalent"],
    energetics: ["enthalpy", "energy", "exothermic"],
    kinetics: ["rate", "collision", "activation energy"],
    equilibria: ["equilibrium", "reversible", "position"],
    redox: ["redox", "oxidation", "reduction"],
    mixtures: ["mixture", "separation", "filtration", "chromatography"]
  };
  const topicFallbacks: Record<string, string[]> = {
    number: ["number", "place value", "factor", "percentage"],
    algebra: ["algebra", "expression", "equation", "term"],
    ratio: ["ratio", "proportion", "scale"],
    geometry: ["shape", "angle", "length", "diagram"],
    probability: ["probability", "outcome", "event"],
    statistics: ["data", "frequency", "graph", "average"],
    "cell biology": ["cell", "membrane", "nucleus", "microscope"],
    organisation: ["organ", "tissue", "enzyme", "transport"],
    "infection and response": ["pathogen", "antibody", "vaccine", "antibiotic"],
    bioenergetics: ["photosynthesis", "respiration", "glucose", "energy"],
    energy: ["energy", "joule", "power", "efficiency"],
    electricity: ["current", "charge", "voltage", "resistance"],
    "particle model": ["particle", "density", "internal energy"],
    forces: ["force", "mass", "acceleration", "momentum"],
    waves: ["wave", "frequency", "wavelength"],
    "atomic structure": ["atom", "nucleus", "radiation"],
    bonding: ["bonding", "ionic", "covalent", "metallic"],
    "physical chemistry": ["moles", "enthalpy", "rate", "equilibrium"],
    "organic chemistry": ["alkane", "alkene", "functional group"],
    "pure mathematics": ["function", "coordinate", "calculus", "vector"],
    mechanics: ["force", "motion", "moment", "projectile"]
  };

  const specific = bySubtopic[key] ?? [];
  return Array.from(new Set([...specific, ...(specific.length > 0 ? [] : topicFallbacks[topicKey] ?? []), ...base]));
}

function keywordHits(text: string, keywords: string[]) {
  const lower = text.toLowerCase();
  return keywords.filter((keyword) => lower.includes(keyword.toLowerCase()));
}

for (const subject of fallbackSubjects as any[]) {
  for (const topic of subject.topics) {
    for (const subtopic of topic.subtopics) {
      const scope = `${subject.qualification.name} / ${subject.name} / ${topic.name} / ${subtopic.name}`;
      const data = getFallbackSubtopic(subject.id, topic.id, subtopic.id);

      if (!data) {
        fail(scope, "Missing fallback subtopic data.");
        continue;
      }

      if (data.questions.length < 150) {
        fail(scope, `Expected at least 150 questions, found ${data.questions.length}.`);
      }

      const localPrompts = new Set<string>();
      for (const question of data.questions) {
        if (localPrompts.has(question.prompt)) {
          fail(scope, `Duplicate prompt inside subtopic: ${question.prompt}`);
        }
        localPrompts.add(question.prompt);

        if (!question.options?.some((option: any) => option.isCorrect)) {
          fail(scope, `Question has no correct option: ${question.prompt}`);
        }

        if (!question.solution?.steps?.length || !question.solution.finalAnswer) {
          fail(scope, `Question has no solution steps/final answer: ${question.prompt}`);
        }
      }

      const lowerSubtopic = subtopic.name.toLowerCase();
      const prompts = data.questions.map((question: any) => question.prompt).join("\n");

      if (hasAny(prompts, ["GCSE Maths", "A Level Maths", "GCSE Biology", "A Level Biology", "GCSE Chemistry", "A Level Chemistry", "GCSE Physics", "A Level Physics"])) {
        fail(scope, "Visible prompt contains qualification/subject prefix.");
      }

      if (hasAny(prompts, [`for ${topic.name.toLowerCase()}:`, "use the method specific to", "random formula from another topic"])) {
        fail(scope, "Visible prompt contains low-quality fallback wording.");
      }

      if (hasAny(prompts, fillerQuestionPatterns)) {
        fail(scope, "Visible prompt contains generic revision/command-word filler.");
      }

      if (/\bcalculate\s+\d+\s*[+\-]\s*\d+\b/i.test(prompts)) {
        fail(scope, "Visible prompt contains basic arithmetic filler.");
      }

      if (subject.name === "Maths" && lowerSubtopic.includes("vectors")) {
        if (hasAny(prompts, ["price", "percentage increase", "probability of picking", "mean of"])) {
          fail(scope, "Vectors contains leaked non-vector Maths prompts.");
        }
        if (!hasAny(prompts, ["vector", "position vector", "magnitude", "parallel"])) {
          fail(scope, "Vectors does not contain vector vocabulary.");
        }
      }

      if (subject.name === "Maths" && lowerSubtopic === "angles") {
        if (hasAny(prompts, ["price", "percentage increase", "probability of picking", "mean of", "solve 3x"])) {
          fail(scope, "Angles contains leaked non-angle Maths prompts.");
        }
        if (!hasAny(prompts, ["straight line", "triangle", "polygon", "parallel lines", "exterior angle"])) {
          fail(scope, "Angles does not contain core angle vocabulary.");
        }
      }

      const lessonText = [
        data.lessons?.[0]?.content,
        data.lessons?.[0]?.examTips,
        data.lessons?.[0]?.commonMistakes,
        ...(data.formulas ?? []).map((item: any) => `${item.label} ${item.expression}`),
        ...(data.definitions ?? []).map((item: any) => `${item.term} ${item.meaning}`),
        ...(data.examples ?? []).map((item: any) => `${item.title} ${item.prompt} ${(item.steps ?? []).join(" ")} ${item.finalAnswer}`)
      ].join("\n");

      if (
        hasAny(lessonText, [
          "this lesson covers",
          "belongs to",
          "key relationship",
          "core calculation structure",
          "use the core method",
          "calculate a physical quantity",
          "numerical answer with correct unit",
          "studied through structures",
          "a biological idea in",
          "structure-function link is explicit",
          "identify known values",
          "choose the correct relationship",
          "answer must match the question context",
          "a required maths subtopic",
          "a required biology subtopic",
          "a required chemistry subtopic",
          "a required physics subtopic"
        ])
      ) {
        fail(scope, "Lesson/formula/definition/example contains generic placeholder text.");
      }

      if (hasAny(lessonText, fillerLessonPatterns)) {
        fail(scope, "Lesson/formula/definition/example contains generic learning-content filler.");
      }

      const expected = expectedKeywords(subject.name, topic.name, subtopic.name);
      const lessonHits = keywordHits(lessonText, expected);
      const promptHits = keywordHits(prompts, expected);
      if (lessonHits.length < Math.min(3, expected.length)) {
        fail(scope, `Lesson content has weak topic coverage. Expected keywords include: ${expected.slice(0, 8).join(", ")}`);
      }
      if (promptHits.length < Math.min(2, expected.length)) {
        fail(scope, `Question bank has weak topic coverage. Expected keywords include: ${expected.slice(0, 8).join(", ")}`);
      }

      if (subject.name === "Maths" && lowerSubtopic.includes("vectors") && !hasAny(lessonText, ["ab = b - a", "magnitude", "scalar", "parallel vectors"])) {
        fail(scope, "Vectors lesson/formulas/definitions are missing core facts.");
      }

      if (subject.name === "Maths" && lowerSubtopic === "angles" && !hasAny(lessonText, ["180 degrees", "360 degrees", "polygon", "corresponding", "alternate"])) {
        fail(scope, "Angles lesson/formulas/definitions are missing core facts.");
      }

      if (subject.name === "Maths" && lowerSubtopic.includes("histogram")) {
        if (!hasAny(prompts, ["histogram", "frequency density", "class width", "bar area"])) {
          fail(scope, "Histograms questions do not contain histogram-specific vocabulary.");
        }
        if (!hasAny(lessonText, ["frequency density", "class width", "bar area", "grouped continuous data"])) {
          fail(scope, "Histograms lesson/formulas/definitions are missing core facts.");
        }
      }

      if (subject.name === "Biology" && lowerSubtopic.includes("enzymes") && !hasAny(lessonText, ["active site", "substrate", "optimum", "denature"])) {
        fail(scope, "Enzymes lesson/formulas/definitions are missing core facts.");
      }

      if (subject.name === "Biology" && lowerSubtopic.includes("plant transport") && !hasAny(lessonText, ["xylem", "phloem", "transpiration", "translocation"])) {
        fail(scope, "Plant transport lesson/formulas/definitions are missing core facts.");
      }
    }
  }
}

if (failures.length > 0) {
  console.error(`Curriculum audit failed with ${failures.length} issue(s):`);
  for (const failure of failures.slice(0, 80)) {
    console.error(`- ${failure.scope}: ${failure.message}`);
  }
  if (failures.length > 80) {
    console.error(`...and ${failures.length - 80} more.`);
  }
  process.exit(1);
}

console.log("Curriculum audit passed for generated fallback questions.");
