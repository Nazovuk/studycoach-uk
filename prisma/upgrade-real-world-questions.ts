import { PrismaClient, QuestionType } from "@prisma/client";

const prisma = new PrismaClient();

type Template = {
  prompt: string;
  answer: string;
  hint: string;
  steps: string[];
  finalAnswer: string;
  options: string[];
  type: QuestionType;
};

function trigTemplate(index: number): Template {
  const items = [
    { angle: 62, answer: 8.9, context: "A ladder leans against a wall. The foot of the ladder is 4.2 m from the wall and the angle with the ground is 62 degrees. Find the ladder length." },
    { angle: 38, hyp: 12, answer: 7.4, context: "A zip wire is 12 m long and makes an angle of 38 degrees with the horizontal. Find the vertical drop." },
    { angle: 27, opposite: 3.5, answer: 7.7, context: "A ramp rises 3.5 m and makes an angle of 27 degrees with the ground. Find the ramp length." },
    { angle: 54, adjacent: 18, answer: 24.8, context: "A surveyor stands 18 m from a building. The angle of elevation to the top is 54 degrees. Find the building height." },
    { angle: 35, hyp: 9.5, answer: 7.8, context: "A roof support beam is 9.5 m long and makes an angle of 35 degrees with the horizontal. Find the horizontal span." }
  ];
  const item = items[index % items.length];

  return {
    prompt: `${item.context} Give your answer to 1 decimal place.`,
    answer: `${item.answer}`,
    hint: "Choose sin, cos, or tan by matching opposite, adjacent, and hypotenuse.",
    steps: [
      "Label the right-angled triangle.",
      "Choose the trigonometric ratio that uses the given side and the side you need.",
      "Substitute the values and calculate.",
      "Round to 1 decimal place."
    ],
    finalAnswer: `${item.answer} m`,
    options: [`${item.answer} m`, `${Number(item.answer + 1).toFixed(1)} m`, `${Number(Math.max(0.1, item.answer - 1)).toFixed(1)} m`, `${Number(item.answer * 2).toFixed(1)} m`],
    type: QuestionType.MULTIPLE_CHOICE
  };
}

function pythagorasTemplate(index: number): Template {
  const items = [
    { a: 6, b: 8, answer: 10, context: "A rectangular garden is 6 m wide and 8 m long. Find the diagonal path across it." },
    { a: 9, b: 12, answer: 15, context: "A TV screen is 9 inches high and 12 inches wide. Find the diagonal screen size." },
    { a: 5, b: 12, answer: 13, context: "A wheelchair ramp covers 12 m horizontally and rises 5 m. Find the ramp length." },
    { a: 7, b: 24, answer: 25, context: "A football pitch corner is measured 7 m one way and 24 m the other. Find the direct distance." }
  ];
  const item = items[index % items.length];
  return {
    prompt: `${item.context} Give your answer to 1 decimal place if needed.`,
    answer: `${item.answer}`,
    hint: "Use a squared plus b squared equals c squared for a right-angled triangle.",
    steps: ["Square the two shorter sides.", "Add them.", "Square root the result."],
    finalAnswer: `${item.answer}`,
    options: [`${item.answer}`, `${item.answer + 2}`, `${Math.max(1, item.answer - 2)}`, `${item.a + item.b}`],
    type: QuestionType.MULTIPLE_CHOICE
  };
}

function genericTemplate(subject: string, topic: string, subtopic: string, index: number): Template {
  const cellBiology: Template[] = [
    {
      prompt: "Which structure is found in both animal and plant cells?",
      answer: "Nucleus.",
      hint: "Look for an organelle that both cell types normally contain.",
      steps: ["Animal cells contain a nucleus.", "Plant cells also contain a nucleus.", "Chloroplasts and cell walls are plant-cell features."],
      finalAnswer: "Nucleus.",
      options: ["Cell wall.", "Nucleus.", "Chloroplast.", "Permanent vacuole."],
      type: QuestionType.MULTIPLE_CHOICE
    },
    {
      prompt: "Which structure is found in plant cells but not animal cells?",
      answer: "Cellulose cell wall.",
      hint: "Plant cells need extra support outside the cell membrane.",
      steps: ["Animal cells have a cell membrane.", "Plant cells have a cell membrane and a cellulose cell wall.", "The cell wall supports the plant cell."],
      finalAnswer: "Cellulose cell wall.",
      options: ["Nucleus.", "Cellulose cell wall.", "Cell membrane.", "Cytoplasm."],
      type: QuestionType.MULTIPLE_CHOICE
    },
    {
      prompt: "What is the main job of the cell membrane?",
      answer: "It controls what enters and leaves the cell.",
      hint: "Think about the boundary around the cell.",
      steps: ["The cell membrane surrounds the cytoplasm.", "It is selectively permeable.", "It controls movement of substances in and out."],
      finalAnswer: "It controls what enters and leaves the cell.",
      options: ["It stores genetic information.", "It controls what enters and leaves the cell.", "It makes glucose by photosynthesis.", "It gives plant cells a fixed shape."],
      type: QuestionType.MULTIPLE_CHOICE
    },
    {
      prompt: "Why do many plant leaf cells contain chloroplasts?",
      answer: "Chloroplasts absorb light for photosynthesis.",
      hint: "Chloroplasts contain chlorophyll.",
      steps: ["Chlorophyll absorbs light.", "Light energy is used in photosynthesis.", "This helps make glucose."],
      finalAnswer: "Chloroplasts absorb light for photosynthesis.",
      options: ["Chloroplasts control the cell.", "Chloroplasts absorb light for photosynthesis.", "Chloroplasts release energy in respiration.", "Chloroplasts make proteins."],
      type: QuestionType.MULTIPLE_CHOICE
    },
    {
      prompt: "Which organelle is the site of most aerobic respiration?",
      answer: "Mitochondria.",
      hint: "This organelle releases energy from glucose.",
      steps: ["Aerobic respiration releases energy.", "Most aerobic respiration happens in mitochondria.", "The answer is mitochondria."],
      finalAnswer: "Mitochondria.",
      options: ["Ribosomes.", "Mitochondria.", "Permanent vacuole.", "Cell wall."],
      type: QuestionType.MULTIPLE_CHOICE
    },
    {
      prompt: "What do ribosomes do in a cell?",
      answer: "They make proteins.",
      hint: "Ribosomes are tiny structures in the cytoplasm.",
      steps: ["Ribosomes are involved in translation.", "Translation produces proteins.", "So ribosomes make proteins."],
      finalAnswer: "They make proteins.",
      options: ["They store cell sap.", "They make proteins.", "They control osmosis.", "They absorb light."],
      type: QuestionType.MULTIPLE_CHOICE
    }
  ];

  if (subject === "Biology" && subtopic.toLowerCase().includes("animal and plant cells")) {
    return cellBiology[index % cellBiology.length];
  }

  const stems: Record<string, Template[]> = {
    Maths: [
      {
        prompt: `A shop increases a price by 20%, then later reduces the new price by 20%. Which statement is correct?`,
        answer: "The final price is lower than the original price.",
        hint: "Use a simple starting value such as 100.",
        steps: ["Start with 100.", "Increase by 20% to get 120.", "Reduce 120 by 20% to get 96."],
        finalAnswer: "The final price is lower than the original price.",
        options: ["The final price is lower than the original price.", "The final price is the same as the original price.", "The final price is higher than the original price.", "There is not enough information."],
        type: QuestionType.MULTIPLE_CHOICE
      },
      {
        prompt: "Solve 3x + 5 = 20.",
        answer: "x = 5",
        hint: "Subtract 5 first, then divide by 3.",
        steps: ["3x + 5 = 20", "3x = 15", "x = 5"],
        finalAnswer: "x = 5",
        options: ["x = 15", "x = 5", "x = 25", "x = 8.3"],
        type: QuestionType.MULTIPLE_CHOICE
      },
      {
        prompt: "A bag contains 3 red counters and 7 blue counters. What is the probability of picking a red counter?",
        answer: "3/10",
        hint: "Probability = favourable outcomes / total outcomes.",
        steps: ["There are 3 red counters.", "There are 10 counters in total.", "Probability = 3/10."],
        finalAnswer: "3/10",
        options: ["3/7", "3/10", "7/10", "10/3"],
        type: QuestionType.MULTIPLE_CHOICE
      }
    ],
    Biology: [
      {
        prompt: `A student observes a root hair cell. Which feature helps it absorb mineral ions from soil?`,
        answer: "Large surface area and active transport.",
        hint: "Mineral ions may be moved against a concentration gradient.",
        steps: ["Root hair cells have a large surface area.", "Mineral ions can be absorbed by active transport.", "This requires energy from respiration."],
        finalAnswer: "Large surface area and active transport.",
        options: ["Large surface area and active transport.", "No nucleus and no mitochondria.", "A waterproof waxy cuticle.", "Many chloroplasts for photosynthesis."],
        type: QuestionType.MULTIPLE_CHOICE
      },
      {
        prompt: "Which process moves oxygen from the alveoli into the blood?",
        answer: "Diffusion.",
        hint: "Oxygen moves down a concentration gradient.",
        steps: ["Oxygen concentration is higher in the alveoli.", "Oxygen concentration is lower in the blood.", "It moves by diffusion."],
        finalAnswer: "Diffusion.",
        options: ["Active transport.", "Diffusion.", "Osmosis.", "Mitosis."],
        type: QuestionType.MULTIPLE_CHOICE
      },
      {
        prompt: "What is produced by white blood cells to target specific pathogens?",
        answer: "Antibodies.",
        hint: "They bind to antigens on pathogens.",
        steps: ["Pathogens have antigens.", "White blood cells produce specific antibodies.", "The antibodies help destroy the pathogen."],
        finalAnswer: "Antibodies.",
        options: ["Urea.", "Antibodies.", "Starch.", "Bile."],
        type: QuestionType.MULTIPLE_CHOICE
      }
    ],
    Chemistry: [
      {
        prompt: `A technician separates a soluble salt from water after making a salt solution. Which method should be used?`,
        answer: "Crystallisation.",
        hint: "The salt is dissolved, so filtration alone will not collect it.",
        steps: ["Heat the solution to evaporate some water.", "Allow crystals to form.", "Dry the crystals."],
        finalAnswer: "Crystallisation.",
        options: ["Crystallisation.", "Filtration only.", "Chromatography.", "Using a magnet."],
        type: QuestionType.MULTIPLE_CHOICE
      },
      {
        prompt: "Which statement describes an isotope?",
        answer: "Atoms of the same element with different numbers of neutrons.",
        hint: "Same element means same number of protons.",
        steps: ["Isotopes have the same number of protons.", "They have different numbers of neutrons.", "They are atoms of the same element."],
        finalAnswer: "Atoms of the same element with different numbers of neutrons.",
        options: ["Atoms with different numbers of protons.", "Atoms of the same element with different numbers of neutrons.", "Compounds with the same formula.", "Ions with no electrons."],
        type: QuestionType.MULTIPLE_CHOICE
      },
      {
        prompt: "What type of bonding is found in sodium chloride?",
        answer: "Ionic bonding.",
        hint: "A metal transfers electrons to a non-metal.",
        steps: ["Sodium is a metal.", "Chlorine is a non-metal.", "Electrons are transferred, forming ions."],
        finalAnswer: "Ionic bonding.",
        options: ["Metallic bonding.", "Ionic bonding.", "Simple covalent bonding.", "Hydrogen bonding only."],
        type: QuestionType.MULTIPLE_CHOICE
      }
    ],
    Physics: [
      {
        prompt: `A kettle transfers 180,000 J usefully to water from 240,000 J of electrical energy. What is its efficiency?`,
        answer: "75%",
        hint: "Efficiency = useful output / total input x 100.",
        steps: ["180000 / 240000 = 0.75", "0.75 x 100 = 75%"],
        finalAnswer: "75%",
        options: ["75%", "25%", "133%", "420%"],
        type: QuestionType.MULTIPLE_CHOICE
      },
      {
        prompt: "A force of 20 N moves an object 3 m in the direction of the force. How much work is done?",
        answer: "60 J",
        hint: "Work done = force x distance.",
        steps: ["Work done = force x distance.", "20 x 3 = 60.", "The unit is joules."],
        finalAnswer: "60 J",
        options: ["6.7 J", "60 J", "23 J", "600 J"],
        type: QuestionType.MULTIPLE_CHOICE
      },
      {
        prompt: "What happens to current in a series circuit?",
        answer: "It is the same at every point.",
        hint: "There is only one path for charge.",
        steps: ["A series circuit has one loop.", "Charge cannot split between branches.", "Current is the same everywhere."],
        finalAnswer: "It is the same at every point.",
        options: ["It is used up by each component.", "It is the same at every point.", "It is zero after the first resistor.", "It doubles after each component."],
        type: QuestionType.MULTIPLE_CHOICE
      }
    ]
  };
  const template = (stems[subject] ?? stems.Maths)[index % (stems[subject] ?? stems.Maths).length];

  return {
    ...template,
    prompt: `${template.prompt} (${topic}: ${subtopic})`
  };
}

async function main() {
  const questions = await prisma.question.findMany({
    include: {
      topic: { include: { subject: true } },
      subtopic: true,
      answers: true,
      hints: true,
      solutions: true,
      options: true
    },
    orderBy: { id: "asc" }
  });

  const perSubtopic = new Map<string, number>();

  for (const question of questions) {
    const currentIndex = perSubtopic.get(question.subtopicId) ?? 0;
    perSubtopic.set(question.subtopicId, currentIndex + 1);

    const subtopicName = question.subtopic.name;
    const lower = subtopicName.toLowerCase();
    const template = lower.includes("trigonometry")
      ? trigTemplate(currentIndex)
      : lower.includes("pythagoras")
        ? pythagorasTemplate(currentIndex)
        : genericTemplate(question.topic.subject.name, question.topic.name, subtopicName, currentIndex);

    await prisma.question.update({
      where: { id: question.id },
      data: {
        prompt: template.prompt,
        explanation: `This question is generated from the stored ${question.topic.subject.name} curriculum template for ${question.subtopic.name}.`,
        type: template.type
      }
    });

    await prisma.questionOption.deleteMany({ where: { questionId: question.id } });
    await prisma.questionOption.createMany({
      data: template.options.map((option, optionIndex) => ({
        questionId: question.id,
        label: ["A", "B", "C", "D"][optionIndex],
        content: option,
        isCorrect: option === template.answer || option.replace(/\s+/g, " ").trim() === template.finalAnswer.replace(/\s+/g, " ").trim()
      }))
    });

    await prisma.answer.deleteMany({ where: { questionId: question.id } });
    await prisma.answer.create({
      data: {
        questionId: question.id,
        acceptedAnswer: template.answer,
        notes: "Original contextual answer. Numeric answers allow a small tolerance."
      }
    });

    await prisma.hint.deleteMany({ where: { questionId: question.id } });
    await prisma.hint.createMany({
      data: [
        { questionId: question.id, order: 1, content: template.hint },
        { questionId: question.id, order: 2, content: "Write the formula, substitute values, then interpret the answer." }
      ]
    });

    await prisma.solution.deleteMany({ where: { questionId: question.id } });
    await prisma.solution.create({
      data: {
        questionId: question.id,
        steps: template.steps,
        finalAnswer: template.finalAnswer
      }
    });
  }

  console.log(`Updated ${questions.length} questions to original real-world contexts.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
