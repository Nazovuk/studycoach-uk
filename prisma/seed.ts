import bcrypt from "bcryptjs";
import { PrismaClient, Difficulty, QuestionType } from "@prisma/client";

const prisma = new PrismaClient();

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const gcseSubjects = [
  {
    name: "Maths",
    topics: [
      {
        name: "Number",
        subtopics: [
          "Place value and ordering",
          "Integers and decimals",
          "Factors multiples and primes",
          "Powers roots and indices",
          "Standard form",
          "Fractions decimals and percentages",
          "Percentage change",
          "Bounds and estimation",
          "Surds",
          "Error intervals",
          "Recurring decimals",
          "Calculator and non-calculator methods"
        ]
      },
      {
        name: "Algebra",
        subtopics: [
          "Algebraic notation",
          "Simplifying expressions",
          "Expanding brackets",
          "Factorising expressions",
          "Solving linear equations",
          "Rearranging formulae",
          "Inequalities",
          "Sequences",
          "Straight line graphs",
          "Quadratic graphs",
          "Quadratic equations",
          "Simultaneous equations",
          "Algebraic fractions",
          "Functions",
          "Iteration"
        ]
      },
      {
        name: "Ratio",
        subtopics: [
          "Simplifying ratios",
          "Sharing in a ratio",
          "Direct proportion",
          "Inverse proportion",
          "Rates of change",
          "Speed distance and time",
          "Density mass and volume",
          "Pressure force and area",
          "Best buys and unit pricing",
          "Scale drawings",
          "Compound measures",
          "Growth and decay"
        ]
      },
      {
        name: "Geometry",
        subtopics: [
          "Angles in polygons",
          "Parallel lines",
          "Bearings",
          "Constructions and loci",
          "Transformations",
          "Congruence and similarity",
          "Pythagoras theorem",
          "Trigonometry",
          "Area and perimeter",
          "Surface area and volume",
          "Circles",
          "Circle theorems",
          "Vectors",
          "Plans and elevations"
        ]
      },
      {
        name: "Probability",
        subtopics: [
          "Probability scale",
          "Listing outcomes",
          "Relative frequency",
          "Two-way tables",
          "Venn diagrams",
          "Tree diagrams",
          "Independent events",
          "Conditional probability",
          "Combined events",
          "Experimental probability"
        ]
      },
      {
        name: "Statistics",
        subtopics: [
          "Data collection",
          "Sampling",
          "Averages and range",
          "Frequency tables",
          "Grouped data",
          "Scatter graphs",
          "Time series",
          "Histograms",
          "Cumulative frequency",
          "Box plots",
          "Comparing distributions"
        ]
      }
    ]
  },
  {
    name: "Biology",
    topics: [
      {
        name: "Cell Biology",
        subtopics: [
          "Animal and plant cells",
          "Eukaryotic and prokaryotic cells",
          "Microscopy",
          "Cell specialisation",
          "Cell differentiation",
          "Chromosomes and mitosis",
          "Stem cells",
          "Diffusion",
          "Osmosis",
          "Active transport"
        ]
      },
      {
        name: "Organisation",
        subtopics: [
          "Levels of organisation",
          "Digestive system",
          "Enzymes",
          "Food tests",
          "Heart and blood vessels",
          "Blood",
          "Coronary heart disease",
          "Plant tissues",
          "Transpiration",
          "Plant transport systems"
        ]
      },
      {
        name: "Infection and Response",
        subtopics: [
          "Communicable diseases",
          "Viral diseases",
          "Bacterial diseases",
          "Fungal diseases",
          "Protist diseases",
          "Human defence systems",
          "Vaccination",
          "Antibiotics and painkillers",
          "Drug development",
          "Monoclonal antibodies"
        ]
      },
      {
        name: "Bioenergetics",
        subtopics: [
          "Photosynthesis equation",
          "Limiting factors",
          "Required practical photosynthesis",
          "Use of glucose",
          "Aerobic respiration",
          "Anaerobic respiration",
          "Response to exercise",
          "Metabolism"
        ]
      },
      {
        name: "Homeostasis and Response",
        subtopics: [
          "Nervous system",
          "Reflex actions",
          "The brain",
          "The eye",
          "Body temperature control",
          "Endocrine system",
          "Blood glucose control",
          "Diabetes",
          "Kidney function",
          "Menstrual cycle",
          "Contraception",
          "Plant hormones"
        ]
      },
      {
        name: "Inheritance Variation and Evolution",
        subtopics: [
          "Sexual and asexual reproduction",
          "Meiosis",
          "DNA and genome",
          "Genetic inheritance",
          "Inherited disorders",
          "Variation",
          "Evolution",
          "Selective breeding",
          "Genetic engineering",
          "Fossils",
          "Antibiotic resistance",
          "Classification"
        ]
      },
      {
        name: "Ecology",
        subtopics: [
          "Communities and ecosystems",
          "Abiotic and biotic factors",
          "Adaptations",
          "Food chains and webs",
          "Required practical quadrats",
          "Carbon cycle",
          "Water cycle",
          "Biodiversity",
          "Waste management",
          "Deforestation",
          "Global warming",
          "Trophic levels"
        ]
      }
    ]
  },
  {
    name: "Chemistry",
    topics: [
      {
        name: "Atomic Structure",
        subtopics: [
          "Atoms elements and compounds",
          "Chemical equations",
          "Mixtures and separation",
          "Atomic structure",
          "Isotopes",
          "Electronic structure",
          "Development of atomic model",
          "Relative atomic mass"
        ]
      },
      {
        name: "Periodic Table",
        subtopics: [
          "Development of periodic table",
          "Metals and non-metals",
          "Group 0 noble gases",
          "Group 1 alkali metals",
          "Group 7 halogens",
          "Transition metals",
          "Periodic trends",
          "Predicting properties"
        ]
      },
      {
        name: "Bonding",
        subtopics: [
          "Ionic bonding",
          "Ionic compounds",
          "Covalent bonding",
          "Simple molecules",
          "Polymers",
          "Giant covalent structures",
          "Metallic bonding",
          "States of matter",
          "Nanoparticles",
          "Properties of materials"
        ]
      },
      {
        name: "Quantitative Chemistry",
        subtopics: [
          "Relative formula mass",
          "Conservation of mass",
          "Moles",
          "Reacting masses",
          "Limiting reactants",
          "Concentration",
          "Percentage yield",
          "Atom economy",
          "Gas volumes",
          "Titration calculations"
        ]
      },
      {
        name: "Chemical Changes",
        subtopics: [
          "Reactivity series",
          "Extraction of metals",
          "Oxidation and reduction",
          "Acids and alkalis",
          "Neutralisation",
          "Making salts",
          "pH scale",
          "Electrolysis of melts",
          "Electrolysis of solutions",
          "Half equations"
        ]
      },
      {
        name: "Energy Changes",
        subtopics: [
          "Exothermic reactions",
          "Endothermic reactions",
          "Reaction profiles",
          "Bond energy calculations",
          "Chemical cells",
          "Fuel cells",
          "Required practical temperature change",
          "Activation energy"
        ]
      },
      {
        name: "Rates and Equilibrium",
        subtopics: [
          "Collision theory",
          "Temperature and rate",
          "Concentration and rate",
          "Surface area and rate",
          "Catalysts",
          "Required practical rates",
          "Reversible reactions",
          "Dynamic equilibrium",
          "Le Chatelier principle"
        ]
      },
      {
        name: "Organic Chemistry",
        subtopics: [
          "Crude oil",
          "Hydrocarbons",
          "Fractional distillation",
          "Alkanes",
          "Cracking",
          "Alkenes",
          "Alcohols",
          "Carboxylic acids",
          "Addition polymers",
          "Condensation polymers"
        ]
      },
      {
        name: "Chemical Analysis",
        subtopics: [
          "Pure substances",
          "Formulations",
          "Chromatography",
          "Gas tests",
          "Cation tests",
          "Anion tests",
          "Instrumental methods",
          "Flame emission spectroscopy"
        ]
      },
      {
        name: "Chemistry of the Atmosphere",
        subtopics: [
          "Early atmosphere",
          "Evolution of atmosphere",
          "Greenhouse gases",
          "Climate change",
          "Carbon footprint",
          "Atmospheric pollutants",
          "Combustion products",
          "Particulates"
        ]
      },
      {
        name: "Using Resources",
        subtopics: [
          "Finite and renewable resources",
          "Potable water",
          "Waste water treatment",
          "Life cycle assessment",
          "Reduce reuse recycle",
          "Corrosion",
          "Alloys",
          "Glass ceramics and composites",
          "Haber process",
          "NPK fertilisers"
        ]
      }
    ]
  },
  {
    name: "Physics",
    topics: [
      {
        name: "Energy",
        subtopics: [
          "Energy stores and systems",
          "Kinetic energy",
          "Elastic potential energy",
          "Gravitational potential energy",
          "Specific heat capacity",
          "Power",
          "Efficiency",
          "Energy resources",
          "Energy transfers",
          "Conservation of energy"
        ]
      },
      {
        name: "Electricity",
        subtopics: [
          "Circuit symbols",
          "Current and charge",
          "Potential difference",
          "Resistance",
          "Ohmic conductors",
          "Series circuits",
          "Parallel circuits",
          "Mains electricity",
          "Electrical power",
          "Energy transfers in appliances",
          "Static electricity"
        ]
      },
      {
        name: "Particle Model",
        subtopics: [
          "Density",
          "States of matter",
          "Internal energy",
          "Specific latent heat",
          "Gas pressure",
          "Temperature and pressure",
          "Required practical density",
          "Particle motion"
        ]
      },
      {
        name: "Atomic Structure",
        subtopics: [
          "Atoms and isotopes",
          "Nuclear radiation",
          "Alpha beta and gamma",
          "Half-life",
          "Nuclear equations",
          "Contamination and irradiation",
          "Medical uses of radiation",
          "Nuclear fission",
          "Nuclear fusion"
        ]
      },
      {
        name: "Forces",
        subtopics: [
          "Scalar and vector quantities",
          "Contact and non-contact forces",
          "Weight mass and gravity",
          "Work done",
          "Elasticity",
          "Moments",
          "Pressure",
          "Distance and displacement",
          "Speed and velocity",
          "Acceleration",
          "Newton laws",
          "Stopping distances",
          "Momentum"
        ]
      },
      {
        name: "Waves",
        subtopics: [
          "Transverse and longitudinal waves",
          "Wave speed",
          "Reflection and refraction",
          "Sound waves",
          "Required practical waves",
          "Electromagnetic spectrum",
          "Uses and dangers of EM waves",
          "Lenses",
          "Visible light",
          "Black body radiation"
        ]
      },
      {
        name: "Magnetism and Electromagnetism",
        subtopics: [
          "Magnetic fields",
          "Permanent and induced magnets",
          "Electromagnets",
          "Motor effect",
          "Fleming left hand rule",
          "Electric motors",
          "Generator effect",
          "Transformers",
          "Microphones and loudspeakers"
        ]
      },
      {
        name: "Space Physics",
        subtopics: [
          "Solar system",
          "Life cycle of stars",
          "Orbital motion",
          "Red-shift",
          "Big Bang theory",
          "Satellites",
          "Stellar fusion",
          "Planetary models"
        ]
      }
    ]
  }
];

const aLevelSubjects = [
  {
    name: "Maths",
    topics: [
      {
        name: "Pure Mathematics",
        subtopics: [
          "Algebra and functions",
          "Coordinate geometry",
          "Sequences and series",
          "Trigonometry",
          "Exponentials and logarithms",
          "Differentiation",
          "Integration",
          "Numerical methods",
          "Vectors",
          "Proof"
        ]
      },
      {
        name: "Statistics",
        subtopics: [
          "Sampling",
          "Data presentation and interpretation",
          "Probability",
          "Statistical distributions",
          "Hypothesis testing",
          "Large data set practice"
        ]
      },
      {
        name: "Mechanics",
        subtopics: [
          "Quantities and units",
          "Kinematics",
          "Forces and Newton laws",
          "Moments",
          "Projectiles",
          "Variable acceleration"
        ]
      }
    ]
  },
  {
    name: "Biology",
    topics: [
      {
        name: "Biological Molecules",
        subtopics: ["Carbohydrates", "Lipids", "Proteins", "Enzymes", "Nucleic acids", "ATP", "Water", "Inorganic ions"]
      },
      {
        name: "Cells",
        subtopics: ["Cell structure", "Microscopy", "Cell membranes", "Transport across membranes", "Cell recognition", "Immune system"]
      },
      {
        name: "Organisms Exchange Substances",
        subtopics: ["Surface area to volume ratio", "Gas exchange", "Digestion and absorption", "Mass transport in animals", "Mass transport in plants"]
      },
      {
        name: "Genetics and Variation",
        subtopics: ["DNA genes and chromosomes", "Protein synthesis", "Genetic diversity", "Biodiversity", "Classification", "Natural selection"]
      }
    ]
  },
  {
    name: "Chemistry",
    topics: [
      {
        name: "Physical Chemistry",
        subtopics: ["Atomic structure", "Amount of substance", "Bonding", "Energetics", "Kinetics", "Chemical equilibria", "Redox", "Thermodynamics"]
      },
      {
        name: "Inorganic Chemistry",
        subtopics: ["Periodicity", "Group 2", "Group 7", "Period 3 oxides", "Transition metals", "Reactions of ions in aqueous solution"]
      },
      {
        name: "Organic Chemistry",
        subtopics: ["Alkanes", "Halogenoalkanes", "Alkenes", "Alcohols", "Organic analysis", "Aldehydes and ketones", "Aromatic chemistry", "Amines", "Polymers", "Amino acids and DNA"]
      }
    ]
  },
  {
    name: "Physics",
    topics: [
      {
        name: "Measurements and Particles",
        subtopics: ["SI units", "Uncertainties", "Particles and antiparticles", "Photons", "Particle interactions", "Quarks"]
      },
      {
        name: "Waves and Optics",
        subtopics: ["Progressive waves", "Stationary waves", "Interference", "Diffraction", "Refraction", "Lenses"]
      },
      {
        name: "Mechanics and Materials",
        subtopics: ["Scalars and vectors", "Motion graphs", "Projectile motion", "Newton laws", "Momentum", "Work energy and power", "Materials"]
      },
      {
        name: "Electricity",
        subtopics: ["Current and charge", "Potential difference", "Resistance", "Circuit rules", "Resistivity", "EMF and internal resistance", "Potential dividers"]
      },
      {
        name: "Fields and Nuclear Physics",
        subtopics: ["Gravitational fields", "Electric fields", "Capacitors", "Magnetic fields", "Radioactive decay", "Nuclear instability"]
      }
    ]
  }
];
const QUESTIONS_PER_SUBTOPIC = 150;

function questionType(index: number) {
  return [
    QuestionType.MULTIPLE_CHOICE,
    QuestionType.SHORT_ANSWER,
    QuestionType.CALCULATION,
    QuestionType.STEP_BY_STEP,
    QuestionType.EXAM_STYLE
  ][index - 1];
}

async function resetDatabase() {
  await prisma.studyRecommendation.deleteMany();
  await prisma.performanceSummary.deleteMany();
  await prisma.mistakeLog.deleteMany();
  await prisma.attempt.deleteMany();
  await prisma.youtubeLink.deleteMany();
  await prisma.solution.deleteMany();
  await prisma.hint.deleteMany();
  await prisma.answer.deleteMany();
  await prisma.questionOption.deleteMany();
  await prisma.question.deleteMany();
  await prisma.workedExample.deleteMany();
  await prisma.definition.deleteMany();
  await prisma.formula.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.subtopic.deleteMany();
  await prisma.topic.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.verificationToken.deleteMany();
  await prisma.user.deleteMany();
  await prisma.examBoard.deleteMany();
  await prisma.qualification.deleteMany();
}

async function main() {
  await resetDatabase();

  const passwordHash = await bcrypt.hash("StudyCoach123!", 12);

  await prisma.user.create({
    data: {
      name: "StudyCoach Admin",
      email: "admin@studycoach.uk",
      passwordHash,
      role: "ADMIN"
    }
  });

  const student = await prisma.user.create({
    data: {
      name: "Year 9 Student",
      email: "student@studycoach.uk",
      passwordHash,
      role: "STUDENT",
      studentProfile: {
        create: {
          yearGroup: 9,
          targetQualification: "GCSE"
        }
      }
    }
  });

  const gcse = await prisma.qualification.create({
    data: {
      level: "GCSE",
      name: "GCSE",
      description: "General Certificate of Secondary Education study content."
    }
  });

  const aLevel = await prisma.qualification.create({
    data: {
      level: "A_LEVEL",
      name: "A Level",
      description: "Advanced Level preparation content."
    }
  });

  const [aqa, edexcel, ocr] = await Promise.all(
    ["AQA", "Edexcel", "OCR"].map((name) =>
      prisma.examBoard.create({
        data: {
          name,
          description: `${name} exam board content container.`
        }
      })
    )
  );

  for (const subjectPlan of gcseSubjects) {
    const subject = await prisma.subject.create({
      data: {
        name: subjectPlan.name,
        slug: slugify(subjectPlan.name),
        qualificationId: gcse.id,
        examBoardId: aqa.id,
        description: `GCSE AQA ${subjectPlan.name} structured curriculum.`
      }
    });

    for (const [topicIndex, topicPlan] of subjectPlan.topics.entries()) {
      const topicName = topicPlan.name;
      const topic = await prisma.topic.create({
        data: {
          name: topicName,
          slug: slugify(topicName),
          qualificationId: gcse.id,
          examBoardId: aqa.id,
          subjectId: subject.id,
          displayOrder: topicIndex + 1,
          description: `Core GCSE AQA ${subject.name} topic: ${topicName}.`
        }
      });

      await prisma.definition.create({
        data: {
          topicId: topic.id,
          term: topicName,
          meaning: `${topicName} is a core area of ${subject.name} that should be revised through short lessons, worked examples, and exam-style practice.`
        }
      });

      for (const [subtopicIndex, subtopicName] of topicPlan.subtopics.entries()) {
        const subtopic = await prisma.subtopic.create({
          data: {
            name: subtopicName,
            slug: slugify(subtopicName),
            qualificationId: gcse.id,
            examBoardId: aqa.id,
            topicId: topic.id,
            difficulty: subject.name === "Maths" ? Difficulty.HIGHER : Difficulty.FOUNDATION,
            displayOrder: subtopicIndex + 1,
            description: `A focused study unit for ${subtopicName}.`
          }
        });

        await prisma.lesson.create({
          data: {
            title: `Understanding ${subtopicName}`,
            qualificationId: gcse.id,
            examBoardId: aqa.id,
            subtopicId: subtopic.id,
            content: `This lesson introduces ${subtopicName} for GCSE AQA ${subject.name}. Start by learning the key vocabulary, then practise one small skill at a time. For exam answers, write the method clearly and check units, definitions, or command words before moving on.`,
            examTips: `Underline command words and show enough working for the marks available in ${subtopicName}.`,
            commonMistakes: `Common mistakes include skipping definitions, not checking units, and trying exam questions before the basic method is secure.`
          }
        });

        await prisma.formula.create({
          data: {
            topicId: topic.id,
            subtopicId: subtopic.id,
            label: `${subtopicName} key relationship`,
            expression: subject.name === "Maths" || subject.name === "Physics" ? "value = known quantity x scale factor" : "structure -> function -> explanation",
            notes: "Replace this starter entry with exact exam-board-specific formulae during content authoring."
          }
        });

        await prisma.definition.create({
          data: {
            topicId: topic.id,
            subtopicId: subtopic.id,
            term: subtopicName,
            meaning: `${subtopicName} means being able to explain the idea, recognise it in a question, and apply it to a simple problem.`
          }
        });

        await prisma.workedExample.create({
          data: {
            topicId: topic.id,
            subtopicId: subtopic.id,
            title: `${subtopicName} worked example`,
            prompt: `A student is asked to explain a basic ${subtopicName} question. What should they do first?`,
            steps: [
              "Identify the key idea in the question.",
              "Recall the relevant definition, formula, or method.",
              "Write a clear answer and check it against the marks."
            ],
            finalAnswer: "Start with the key idea, apply the correct method, and check the answer."
          }
        });

        await prisma.youtubeLink.create({
          data: {
            subtopicId: subtopic.id,
            title: `Watch GCSE AQA ${subject.name}: ${subtopicName}`,
            url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`GCSE AQA ${subject.name} ${subtopicName} lesson`)}`,
            source: "YouTube topic search"
          }
        });

        for (let i = 1; i <= QUESTIONS_PER_SUBTOPIC; i += 1) {
          const type = questionType(((i - 1) % 5) + 1);
          const isMultipleChoice = type === QuestionType.MULTIPLE_CHOICE;
          const prompt = isMultipleChoice
            ? `Question ${i}: Which statement best describes ${subtopicName}?`
            : `Question ${i}: ${subject.name} ${subtopicName} practice. Explain or calculate the answer using one clear method.`;

          await prisma.question.create({
            data: {
              qualificationId: gcse.id,
              examBoardId: aqa.id,
              topicId: topic.id,
              subtopicId: subtopic.id,
              type,
              difficulty: subtopic.difficulty,
              prompt,
              marks: type === QuestionType.EXAM_STYLE ? 4 : 2,
              explanation: `This checks whether the student can apply ${subtopicName} without relying on AI-generated facts.`,
              options: isMultipleChoice
                ? {
                    create: [
                      {
                        label: "A",
                        content: `A clear GCSE-level statement about ${subtopicName}.`,
                        isCorrect: true
                      },
                      {
                        label: "B",
                        content: "An answer that ignores the command word.",
                        isCorrect: false
                      },
                      {
                        label: "C",
                        content: "An answer with missing working or missing evidence.",
                        isCorrect: false
                      },
                      {
                        label: "D",
                        content: "An unrelated fact from a different topic.",
                        isCorrect: false
                      }
                    ]
                  }
                : undefined,
              answers: {
                create: {
                  acceptedAnswer: isMultipleChoice ? "A" : `A correct answer should name the key idea in ${subtopicName} and apply it accurately.`,
                  notes: "Marking can be made stricter in Phase 3."
                }
              },
              hints: {
                create: [
                  {
                    order: 1,
                    content: `Recall the definition or method for ${subtopicName}.`
                  },
                  {
                    order: 2,
                    content: "Look for the command word and the number of marks."
                  }
                ]
              },
              solutions: {
                create: {
                  steps: [
                    `State the key idea for ${subtopicName}.`,
                    "Apply the method to the question.",
                    "Check the final answer is clear and complete."
                  ],
                  finalAnswer: isMultipleChoice ? "A" : `A complete answer explains ${subtopicName} using the correct method.`
                }
              }
            }
          });
        }
      }
    }
  }

  for (const subjectPlan of aLevelSubjects) {
    const subject = await prisma.subject.create({
      data: {
        name: subjectPlan.name,
        slug: slugify(subjectPlan.name),
        qualificationId: aLevel.id,
        examBoardId: aqa.id,
        description: `A-Level AQA ${subjectPlan.name} structured curriculum.`
      }
    });

    for (const [topicIndex, topicPlan] of subjectPlan.topics.entries()) {
      const topic = await prisma.topic.create({
        data: {
          name: topicPlan.name,
          slug: slugify(topicPlan.name),
          qualificationId: aLevel.id,
          examBoardId: aqa.id,
          subjectId: subject.id,
          displayOrder: topicIndex + 1,
          description: `Core A-Level AQA ${subject.name} topic: ${topicPlan.name}.`
        }
      });

      for (const [subtopicIndex, subtopicName] of topicPlan.subtopics.entries()) {
        const subtopic = await prisma.subtopic.create({
          data: {
            name: subtopicName,
            slug: slugify(subtopicName),
            qualificationId: aLevel.id,
            examBoardId: aqa.id,
            topicId: topic.id,
            difficulty: Difficulty.A_LEVEL_STANDARD,
            displayOrder: subtopicIndex + 1,
            description: `A-Level study unit for ${subtopicName}.`
          }
        });

        await prisma.lesson.create({
          data: {
            title: `A-Level ${subtopicName}`,
            qualificationId: aLevel.id,
            examBoardId: aqa.id,
            subtopicId: subtopic.id,
            content: `This A-Level AQA ${subject.name} lesson covers ${subtopicName}. Learn the core model, connect it to prior GCSE knowledge, then practise exam-style reasoning with clear method and terminology.`,
            examTips: `For ${subtopicName}, use precise A-Level terminology and justify each step.`,
            commonMistakes: `Common mistakes include giving GCSE-level explanations, skipping units, or not linking evidence to the concept.`
          }
        });

        await prisma.definition.create({
          data: {
            topicId: topic.id,
            subtopicId: subtopic.id,
            term: subtopicName,
            meaning: `${subtopicName} is an A-Level standard idea that should be explained with precise terminology and applied to unfamiliar contexts.`
          }
        });

        await prisma.formula.create({
          data: {
            topicId: topic.id,
            subtopicId: subtopic.id,
            label: `${subtopicName} relationship`,
            expression: subject.name === "Maths" || subject.name === "Physics" ? "model -> equation -> interpretation" : "structure -> mechanism -> evidence",
            notes: "Author exact formulae and required definitions in the admin manager."
          }
        });

        await prisma.workedExample.create({
          data: {
            topicId: topic.id,
            subtopicId: subtopic.id,
            title: `${subtopicName} A-Level worked example`,
            prompt: `Explain how to approach an A-Level ${subtopicName} question.`,
            steps: [
              "Identify the required model or principle.",
              "Write the relevant equation, definition, mechanism, or evidence chain.",
              "Apply it to the context and check precision."
            ],
            finalAnswer: "Use precise A-Level reasoning, not just recall."
          }
        });

        await prisma.youtubeLink.create({
          data: {
            subtopicId: subtopic.id,
            title: `Watch A-Level AQA ${subject.name}: ${subtopicName}`,
            url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`A Level AQA ${subject.name} ${subtopicName} lesson`)}`,
            source: "YouTube topic search"
          }
        });

        for (let i = 1; i <= QUESTIONS_PER_SUBTOPIC; i += 1) {
          const type = questionType(((i - 1) % 5) + 1);
          const isMultipleChoice = type === QuestionType.MULTIPLE_CHOICE;

          await prisma.question.create({
            data: {
              qualificationId: aLevel.id,
              examBoardId: aqa.id,
              topicId: topic.id,
              subtopicId: subtopic.id,
              type,
              difficulty: Difficulty.A_LEVEL_STANDARD,
              prompt: isMultipleChoice
                ? `Question ${i}: Which A-Level statement best fits ${subtopicName}?`
                : `Question ${i}: A-Level ${subject.name} ${subtopicName}. Explain, calculate, or justify your answer using precise reasoning.`,
              marks: type === QuestionType.EXAM_STYLE ? 5 : 3,
              explanation: `This checks A-Level standard understanding of ${subtopicName} using stored curriculum context.`,
              options: isMultipleChoice
                ? {
                    create: [
                      { label: "A", content: `A precise A-Level statement about ${subtopicName}.`, isCorrect: true },
                      { label: "B", content: "A GCSE-level answer with missing detail.", isCorrect: false },
                      { label: "C", content: "A statement that confuses two linked concepts.", isCorrect: false },
                      { label: "D", content: "An unrelated statement from another topic.", isCorrect: false }
                    ]
                  }
                : undefined,
              answers: {
                create: {
                  acceptedAnswer: isMultipleChoice ? "A" : `A correct A-Level answer should apply ${subtopicName} precisely with evidence or method.`,
                  notes: "Author stricter mark schemes in the admin manager."
                }
              },
              hints: {
                create: [
                  { order: 1, content: `Recall the A-Level model or definition for ${subtopicName}.` },
                  { order: 2, content: "Link the method or evidence directly to the question context." }
                ]
              },
              solutions: {
                create: {
                  steps: [
                    `State the A-Level principle for ${subtopicName}.`,
                    "Apply the method or reasoning chain.",
                    "Check units, terminology, and conclusion."
                  ],
                  finalAnswer: isMultipleChoice ? "A" : `A complete answer applies ${subtopicName} with precise A-Level reasoning.`
                }
              }
            }
          });
        }
      }
    }
  }

  await prisma.studyRecommendation.createMany({
    data: [
      {
        userId: student.id,
        title: "Start with GCSE Maths Algebra",
        reason: "Algebra supports later work in equations, graphs, physics formulae, and A-Level Maths."
      },
      {
        userId: student.id,
        title: "Build Biology vocabulary",
        reason: "Cell Biology terms are useful before moving into Organisation and Infection and Response."
      }
    ]
  });

  console.log("Seed complete");
  console.log("Admin: admin@studycoach.uk / StudyCoach123!");
  console.log("Student: student@studycoach.uk / StudyCoach123!");
  console.log(`Exam boards created: ${[aqa.name, edexcel.name, ocr.name].join(", ")}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
