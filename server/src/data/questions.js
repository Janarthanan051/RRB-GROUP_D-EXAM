const START_YEAR = 2021;
export const PAPER_YEARS = [2021, 2022, 2023, 2024, 2025];

function yearOffset(year) {
  return year - START_YEAR;
}

function shuffleWithSeed(values, seed) {
  const items = [...values];

  for (let index = items.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.abs(seed + index * 17) % (index + 1);
    [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
  }

  return items;
}

function buildQuestion({ id, section, statement, choices, correctValue, difficulty = "easy", topicTag = "" }) {
  const options = shuffleWithSeed(choices.map((choice) => String(choice)), id + statement.length);
  const correctOptionIndex = options.indexOf(String(correctValue));

  return {
    id,
    section,
        const a = 10 + cycle * 2;
        const b = 5 + index;
        const c = 3;
        const d = 2 + cycle;
        const answer = a + b + c - d;
    correctOption: ["A", "B", "C", "D"][correctOptionIndex],
    difficulty: difficulty === "easy" ? "medium" : difficulty === "medium" ? "hard" : difficulty,
    topicTag
          statement: `What is the value of ${a} + ${b} + ${c} - ${d}?`,
}

          difficulty: "easy",
  const values = new Set([Math.round(correctValue)]);

  for (let offset = 1; values.size < 4; offset += 1) {
    const direction = (seed + offset) % 2 === 0 ? 1 : -1;
    const candidate = Math.max(floor, Math.round(correctValue + direction * (spread + offset * 2)));
        const numeratorA = 1 + (index % 3);
        const denominatorA = 2 + cycle;
        const numeratorB = 1 + cycle;
        const denominatorB = 3 + (index % 3);
        const answer = Number((numeratorA / denominatorA + numeratorB / denominatorB).toFixed(2));

function textChoices(correctValue, seed, distractors) {
  return shuffleWithSeed([correctValue, ...distractors], seed);
          statement: `Find the sum of ${numeratorA}/${denominatorA} and ${numeratorB}/${denominatorB}.`,
          choices: textChoices(String(answer), seed + 2, [String((answer + 0.25).toFixed(2)), String(Math.max(0.25, answer - 0.25).toFixed(2)), String((answer + 0.5).toFixed(2))]),
function pick(items, seed) {
          difficulty: "easy",
}

function generateMathQuestions(year) {
  const offset = yearOffset(year);
  const questions = [];
        const principal = 500 + cycle * 200 + index * 20;
        const rate = pick([5, 6, 8], seed + 7 + cycle);
        const time = 2;
        const answer = Number(((principal * rate * time) / 100).toFixed(2));
      case 0: {
        const total = 100 + cycle * 60 + index * 10;
        const percent = pick([5, 10, 15, 20, 25], seed + cycle);
          statement: `Find the simple interest on Rs. ${principal} for ${time} years at ${rate}% per annum.`,
          section: "Mathematics",
          statement: `What is ${percent}% of ${total}?`,
          difficulty: "easy",
          topicTag: "Simple Interest"
          difficulty: "easy",
          topicTag: "Percentage"
        }));
        break;
        const workers = 4 + cycle + (index % 2);
        const days = 6 + cycle * 2;
        const newWorkers = workers * 2;
        const answer = days / 2;
        questions.push(buildQuestion({
          id,
          section: "Mathematics",
          statement: `If ${workers} workers can finish a task in ${days} days, how many days will ${newWorkers} workers take?`,
          choices: numericChoices(answer, seed + 4),
          correctValue: String(answer),
          difficulty: "easy",
          topicTag: "Time and Work"
        }));
          choices: textChoices(String(answer), seed + 2, [String(answer + 0.5), String(Math.max(0.25, answer - 0.25)), String(answer + 1)]),
          correctValue: String(answer),
          difficulty: "medium",
          topicTag: "Fractions and Decimals"
        }));
        break;
      }
      case 3: {
        const principal = 1000 + cycle * 800 + index * 100;
        const rate = pick([5, 6, 8, 10], seed + 7 + cycle);
        const time = pick([2, 3, 4], seed + 11 + cycle);
        const compound = cycle % 2 === 1;
        const answer = compound
          ? Number((principal * ((1 + rate / 100) ** time - 1)).toFixed(2))
          : Number(((principal * rate * time) / 100).toFixed(2));
        questions.push(buildQuestion({
          id,
          section: "Mathematics",
          statement: compound
            ? `Find the compound interest on Rs. ${principal} for ${time} years at ${rate}% per annum.`
            : `Find the simple interest on Rs. ${principal} for ${time} years at ${rate}% per annum.`,
          choices: numericChoices(answer, seed + 3),
          correctValue: String(answer),
          difficulty: "medium",
          topicTag: compound ? "Compound Interest" : "Simple Interest"
        }));
        break;
      }
      case 4: {
        if (cycle === 2) {
          const pipeA = 8 + (index % 4);
          const pipeB = 12 + (index % 3) * 2;
          const answer = Number(((pipeA * pipeB) / (pipeB - pipeA)).toFixed(2));
          questions.push(buildQuestion({
            id,
            section: "Mathematics",
            statement: `Pipe A can fill a tank in ${pipeA} hours and Pipe B can empty it in ${pipeB} hours. How long will it take to fill the tank if both are open?`,
            choices: numericChoices(answer, seed + 4),
            correctValue: String(answer),
            difficulty: "hard",
            topicTag: "Pipes and Cistern"
          }));
        } else {
          const workers = 4 + cycle + (index % 3);
          const days = 8 + cycle * 3 + (index % 4) * 2;
          const newWorkers = workers * 2;
          const answer = days / 2;
          questions.push(buildQuestion({
            id,
            section: "Mathematics",
            statement: `If ${workers} workers can finish a task in ${days} days, how many days will ${newWorkers} workers take?`,
            choices: numericChoices(answer, seed + 4),
            correctValue: String(answer),
            difficulty: "medium",
            topicTag: "Time and Work"
          }));
        }
        break;
      }
      case 5: {
        const speed = 40 + cycle * 15 + index * 2;
        const hours = 2 + ((index + cycle) % 3);
        const distance = speed * hours;
        questions.push(buildQuestion({
          id,
          section: "Mathematics",
          statement: `A train covers ${distance} km in ${hours} hours. What is its speed in km/h?`,
          choices: numericChoices(speed, seed + 5),
          correctValue: String(speed),
          difficulty: "easy",
          topicTag: "Time and Distance"
        }));
        break;
      }
      case 6: {
        const ratioA = 2 + cycle + (index % 3);
        const ratioB = 5 + cycle + (index % 4);
        const unit = 4 + cycle * 2 + index;
        const sum = unit * (ratioA + ratioB);
        const larger = unit * ratioB;
        questions.push(buildQuestion({
          id,
          section: "Mathematics",
          statement: `The ratio of two numbers is ${ratioA}:${ratioB}. If their sum is ${sum}, what is the larger number?`,
          choices: numericChoices(larger, seed + 6),
          correctValue: String(larger),
          difficulty: "medium",
          topicTag: "Ratio and Proportion"
        }));
        break;
      }
      case 7: {
        const length = 6 + cycle * 2 + (index % 2);
        const width = 3 + cycle;
        const answer = length * width;
        questions.push(buildQuestion({
          id,
          section: "Mathematics",
          statement: `What is the area of a rectangle with length ${length} cm and width ${width} cm?`,
          choices: numericChoices(answer, seed + 7),
          correctValue: String(answer),
          difficulty: "easy",
          topicTag: "Mensuration"
        }));
        break;
      }
      case 8: {
        const x = 12 + cycle * 4 + index;
        const answer = x - 4;
        questions.push(buildQuestion({
          id,
          section: "Mathematics",
          statement: `If x + 4 = ${x}, what is the value of x?`,
          choices: numericChoices(answer, seed + 8),
          correctValue: String(answer),
          difficulty: "easy",
          topicTag: "Algebra and Age Calculations"
        }));
        break;
      }
      case 9: {
        const angle = pick([0, 30, 90], seed + cycle);
        const answer = angle === 0 ? "0" : angle === 30 ? "1/2" : "1";
        questions.push(buildQuestion({
          id,
          section: "Mathematics",
          statement: `What is the value of sin ${angle}°?`,
          choices: textChoices(answer, seed + 9, angle === 0 ? ["1/2", "1", "\u221a3/2"] : angle === 30 ? ["0", "1", "\u221a3/2"] : ["0", "1/2", "\u221a3/2"]),
          correctValue: answer,
          difficulty: "easy",
          topicTag: "Geometry and Trigonometry"
        }));
        break;
      }
      case 10: {
        const a = 6 + cycle;
        const b = a * (2 + (index % 3));
        questions.push(buildQuestion({
          id,
          section: "Mathematics",
          statement: `What is the HCF of ${a} and ${b}?`,
          choices: numericChoices(a, seed + 10),
          correctValue: String(a),
          difficulty: "easy",
          topicTag: "Number System"
        }));
        break;
      }
      default: {
        const variant = cycle % 3;
        if (variant === 0) {
          const dayCount = 1 + (index % 5);
          const days = ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
          const answer = days[(dayCount - 1) % days.length];
          questions.push(buildQuestion({
            id,
            section: "Mathematics",
            statement: `If today is Monday, what day will it be after ${dayCount} days?`,
            choices: textChoices(answer, seed + 11, days.filter((day) => day !== answer)),
            correctValue: answer,
            difficulty: "easy",
            topicTag: "Calendar"
          }));
        } else if (variant === 1) {
          const hour = 3 + (index % 6);
          const answer = hour * 30;
          questions.push(buildQuestion({
            id,
            section: "Mathematics",
            statement: `What is the angle between the hands of a clock at ${hour}:00?`,
            choices: numericChoices(answer, seed + 12),
            correctValue: String(answer),
            difficulty: "easy",
            topicTag: "Clock"
          }));
        } else {
          const numbers = [8 + index, 12 + index, 16 + index, 20 + index, 24 + index];
          const answer = Number((numbers.reduce((sum, value) => sum + value, 0) / numbers.length).toFixed(2));
          questions.push(buildQuestion({
            id,
            section: "Mathematics",
            statement: `Find the average of ${numbers.join(", ")}.`,
            choices: numericChoices(answer, seed + 13),
            correctValue: String(answer),
            difficulty: "easy",
            topicTag: "Elementary Statistics"
          }));
        }
      }
    }
  }

  return questions;
}

const ANALOGY_PAIRS = [
  { left: "Pen", right: "Writing", secondLeft: "Knife", answer: "Cutting", distractors: ["Cooking", "Reading", "Pointing"] },
  { left: "Doctor", right: "Hospital", secondLeft: "Teacher", answer: "School", distractors: ["Books", "Students", "Office"] },
  { left: "Bird", right: "Nest", secondLeft: "Bee", answer: "Hive", distractors: ["Web", "Den", "Burrow"] },
  { left: "Heart", right: "Blood", secondLeft: "Lung", answer: "Air", distractors: ["Water", "Food", "Sound"] },
  { left: "Book", right: "Reading", secondLeft: "Fork", answer: "Eating", distractors: ["Writing", "Cooking", "Sleeping"] },
  { left: "Watch", right: "Time", secondLeft: "Thermometer", answer: "Temperature", distractors: ["Distance", "Mass", "Pressure"] }
];

const CLASSIFICATION_SETS = [
  { items: ["Apple", "Mango", "Carrot", "Banana"], answer: "Carrot" },
  { items: ["Rose", "Lily", "Oak", "Tulip"], answer: "Oak" },
  { items: ["Square", "Rectangle", "Circle", "Triangle"], answer: "Circle" },
  { items: ["Cat", "Dog", "Horse", "Stone"], answer: "Stone" },
  { items: ["Run", "Walk", "Jump", "Eat"], answer: "Eat" },
  { items: ["Pen", "Pencil", "Notebook", "Eraser"], answer: "Notebook" }
];

const SERIES_PATTERNS = [
  { statement: "Complete the series: 2, 4, 8, 16, ?", answer: "32", options: ["24", "32", "40", "48"] },
  { statement: "Complete the series: 5, 10, 20, 40, ?", answer: "80", options: ["60", "70", "80", "90"] },
  { statement: "Complete the series: 1, 3, 6, 10, ?", answer: "15", options: ["12", "14", "15", "18"] },
  { statement: "Complete the series: A, C, E, G, ?", answer: "I", options: ["H", "I", "J", "K"] },
  { statement: "Complete the series: Z, X, V, T, ?", answer: "R", options: ["P", "Q", "R", "S"] },
  { statement: "Complete the series: 3, 6, 12, 24, ?", answer: "48", options: ["36", "42", "48", "54"] }
];

const DIRECTION_PROBLEMS = [
  { statement: "Raj walks 5 km East, then 3 km North. How far is he from the starting point?", answer: "\u221a34 km", options: ["2 km", "8 km", "\u221a34 km", "\u221a25 km"] },
  { statement: "A person walks 4 km South and then 3 km East. What is the straight-line distance from the starting point?", answer: "5 km", options: ["4 km", "5 km", "6 km", "7 km"] },
  { statement: "Rita walks 6 km West and 8 km North. What is her displacement from the start?", answer: "10 km", options: ["8 km", "9 km", "10 km", "12 km"] }
];

const BLOOD_RELATIONS = [
  { statement: "If Ram's father's mother is Sudha, then Sudha is Ram's:", answer: "Grandmother", options: ["Grandmother", "Great-grandmother", "Mother", "Aunt"] },
  { statement: "Pointing to a boy, Sita said, 'He is the son of my mother's only son.' The boy is Sita's:", answer: "Son", options: ["Son", "Brother", "Nephew", "Cousin"] },
  { statement: "If A is the brother of B and B is the father of C, then A is C's:", answer: "Uncle", options: ["Father", "Uncle", "Brother", "Cousin"] }
];

const LOGICAL_PROBLEMS = [
  { statement: "If all cats are animals and all animals breathe, then:", answer: "All cats breathe", options: ["All cats breathe", "Some cats breathe", "No cats breathe", "Cats do not breathe"] },
  { statement: "If A is taller than B, and B is taller than C, then:", answer: "A is taller than C", options: ["A is taller than C", "C is taller than A", "A and C are equal", "Cannot be determined"] },
  { statement: "If some pens are books and all books are paper, then:", answer: "Some pens are paper", options: ["Some pens are paper", "All pens are paper", "No pens are paper", "All paper are pens"] }
];

function generateReasoningQuestions(year) {
  const offset = yearOffset(year);
  const questions = [];

  for (let index = 0; index < 30; index += 1) {
    const seed = offset * 100 + index;
    const cycle = Math.floor(index / 15);
    const id = 26 + index;

    switch (index % 15) {
      case 0: {
        const pair = ANALOGY_PAIRS[(index + cycle) % ANALOGY_PAIRS.length];
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: `${pair.left} is to ${pair.right} as ${pair.secondLeft} is to:`,
          choices: textChoices(pair.answer, seed, pair.distractors),
          correctValue: pair.answer,
          difficulty: "easy",
          topicTag: "Analogy"
        }));
        break;
      }
      case 1: {
        const item = CLASSIFICATION_SETS[(index + cycle) % CLASSIFICATION_SETS.length];
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: `Which one does not belong to the group? ${item.items.join(", ")}`,
          choices: textChoices(item.answer, seed + 1, item.items.filter((value) => value !== item.answer)),
          correctValue: item.answer,
          difficulty: "easy",
          topicTag: "Classification"
        }));
        break;
      }
      case 2: {
        const series = SERIES_PATTERNS[(index + cycle) % SERIES_PATTERNS.length];
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: series.statement,
          choices: textChoices(series.answer, seed + 2, series.options.filter((value) => value !== series.answer)),
          correctValue: series.answer,
          difficulty: cycle === 0 ? "easy" : "medium",
          topicTag: "Number Series"
        }));
        break;
      }
      case 3: {
        const alphabet = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
        const shift = 1 + ((seed + cycle) % 3);
        const letterIndex = ((seed + cycle) * 2) % 18;
        const left = alphabet[letterIndex];
        const nextLeft = alphabet[letterIndex + 2];
        const right = alphabet[letterIndex + shift];
        const nextRight = alphabet[letterIndex + 2 + shift];
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: `Complete the series: ${left}, ${right}, ${nextLeft}, ${nextRight}, ?`,
          choices: textChoices(alphabet[letterIndex + 4 + shift], seed + 3, [alphabet[letterIndex + 4], alphabet[letterIndex + 5], alphabet[letterIndex + 6]]),
          correctValue: alphabet[letterIndex + 4 + shift],
          difficulty: "easy",
          topicTag: "Letter Series"
        }));
        break;
      }
      case 4: {
        const alphabet = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
        const wordA = alphabet[(seed + cycle + 2) % 26] + alphabet[(seed + cycle + 7) % 26] + alphabet[(seed + cycle + 11) % 26];
        const wordB = alphabet[(seed + cycle + 1) % 26] + alphabet[(seed + cycle + 4) % 26] + alphabet[(seed + cycle + 9) % 26];
        const coded = wordB.split("").map((letter) => alphabet[(alphabet.indexOf(letter) + 1 + ((seed + cycle) % 3)) % 26]).join("");
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: `If ${wordA} is coded as ${coded}, how is ${wordB} coded?`,
          choices: textChoices(wordA, seed + 4, [wordA.split("").reverse().join(""), wordA.slice(1) + wordA[0], wordA[2] + wordA[0] + wordA[1]]),
          correctValue: wordA,
          difficulty: "medium",
          topicTag: "Coding-Decoding"
        }));
        break;
      }
      case 5: {
        const first = 3 + cycle * 5 + index;
        const second = first * 2;
        const answer = second + 3 + cycle;
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: `If ${first} + ${first} = ${second}, what is ${second} + ${3 + cycle}?`,
          choices: numericChoices(answer, seed + 5),
          correctValue: String(answer),
          difficulty: "easy",
          topicTag: "Mathematical Operations"
        }));
        break;
      }
      case 6: {
        const relation = BLOOD_RELATIONS[cycle % BLOOD_RELATIONS.length];
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: relation.statement,
          choices: textChoices(relation.answer, seed + 6, relation.options.filter((value) => value !== relation.answer)),
          correctValue: relation.answer,
          difficulty: "medium",
          topicTag: "Relationships"
        }));
        break;
      }
      case 7: {
        const answer = cycle % 2 === 0 ? "Some cats may be animals" : "Some students may be intelligent";
        const statement = cycle % 2 === 0
          ? "All cats are animals. Some animals are pets. Which conclusion is valid?"
          : "All students are learners. Some learners are intelligent. Which conclusion is valid?";
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement,
          choices: textChoices(answer, seed + 7, cycle % 2 === 0 ? ["All cats are pets", "No cats are animals", "All pets are cats"] : ["All students are intelligent", "No learners are intelligent", "All intelligent people are students"]),
          correctValue: answer,
          difficulty: "easy",
          topicTag: "Syllogism"
        }));
        break;
      }
      case 8: {
        const answer = cycle % 2 === 0 ? "book" : "stone";
        const words = cycle % 2 === 0 ? ["train", "river", "apple", "book"] : ["red", "blue", "green", "stone"];
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: `Which word is the odd one out: ${words.join(", ")}?`,
          choices: textChoices(answer, seed + 8, words.filter((value) => value !== answer)),
          correctValue: answer,
          difficulty: "easy",
          topicTag: "Jumbling"
        }));
        break;
      }
      case 9: {
        const answer = cycle % 2 === 0 ? "All birds have wings" : "Some athletes are runners";
        const statement = cycle % 2 === 0
          ? "All birds have wings. All eagles are birds. Which conclusion follows?"
          : "Some athletes are runners. All runners are fit. Which conclusion follows?";
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement,
          choices: textChoices(answer, seed + 9, cycle % 2 === 0 ? ["All birds are eagles", "All wings are birds", "Some eagles are not birds"] : ["All athletes are runners", "No runners are fit", "All fit people are athletes"]),
          correctValue: answer,
          difficulty: "easy",
          topicTag: "Venn Diagram"
        }));
        break;
      }
      case 10: {
        const answer = cycle === 0 ? "Both statements together are sufficient" : "Statement I alone is sufficient";
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: cycle === 0
            ? "Data Sufficiency: What is x? Statement I: x + 2 = 7. Statement II: x is odd."
            : "Data Sufficiency: What is x? Statement I: x + 3 = 9. Statement II: x is even.",
          choices: textChoices(answer, seed + 10, ["Statement I alone is sufficient", "Statement II alone is sufficient", "Neither statement is sufficient"]),
          correctValue: answer,
          difficulty: "medium",
          topicTag: "Data Interpretation and Sufficiency"
        }));
        break;
      }
      case 11: {
        const answer = cycle === 0 ? "Some roses may be flowers" : "Some pens may be stationery";
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: cycle === 0
            ? "If some roses are red and all roses are flowers, which conclusion is valid?"
            : "If some pens are blue and all pens are stationery, which conclusion is valid?",
          choices: textChoices(answer, seed + 11, ["All flowers are roses", "No flowers are red", "All roses are red", "All pens are blue"]),
          correctValue: answer,
          difficulty: "easy",
          topicTag: "Conclusions and Decision Making"
        }));
        break;
      }
      case 12: {
        const answer = cycle % 2 === 0 ? "Circle" : "Notebook";
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: cycle % 2 === 0
            ? "Which figure is different: Triangle, Square, Rectangle, Circle?"
            : "Which item is different: Pen, Pencil, Eraser, Notebook?",
          choices: textChoices(answer, seed + 12, cycle % 2 === 0 ? ["Triangle", "Square", "Rectangle"] : ["Pen", "Pencil", "Eraser"]),
          correctValue: answer,
          difficulty: "easy",
          topicTag: "Similarities and Differences"
        }));
        break;
      }
      case 13: {
        const answer = cycle === 0 ? "5 seats" : "6 seats";
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: cycle === 0
            ? "Five students A, B, C, D and E sit in a row. A is to the left of B and C is to the right of D. How many seats are there?"
            : "Six students P, Q, R, S, T and U sit in a row. P is to the left of Q and R is to the right of S. How many seats are there?",
          choices: textChoices(answer, seed + 13, ["4 seats", "5 seats", "7 seats"]),
          correctValue: answer,
          difficulty: "medium",
          topicTag: "Analytical Reasoning"
        }));
        break;
      }
      default: {
        const answer = cycle % 2 === 0 ? "Raj's uncle" : "Raj's aunt";
        questions.push(buildQuestion({
          id,
          section: "General Intelligence",
          statement: cycle % 2 === 0
            ? "Ravi is the brother of Raj's father. What is Ravi's relation to Raj?"
            : "Reena is the sister of Raj's mother. What is Reena's relation to Raj?",
          choices: textChoices(answer, seed + 14, cycle % 2 === 0 ? ["Raj's father", "Raj's brother", "Raj's cousin"] : ["Raj's mother", "Raj's sister", "Raj's cousin"]),
          correctValue: answer,
          difficulty: "easy",
          topicTag: "Relationships"
        }));
      }
    }
  }

  return questions;
}

const SCIENCE_FACTS = [
  { question: "Which organ pumps blood throughout the human body?", answer: "Heart", options: ["Heart", "Lungs", "Kidney", "Liver"], topicTag: "Biology" },
  { question: "What is the chemical symbol for gold?", answer: "Au", options: ["Ag", "Au", "Go", "Gd"], topicTag: "Chemistry" },
  { question: "What is the SI unit of force?", answer: "Newton", options: ["Joule", "Newton", "Watt", "Volt"], topicTag: "Physics" },
  { question: "Which gas is needed for respiration?", answer: "Oxygen", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], topicTag: "Biology" },
  { question: "How many chambers does the human heart have?", answer: "4", options: ["2", "3", "4", "5"], topicTag: "Biology" },
  { question: "Which planet is nearest to the Sun?", answer: "Mercury", options: ["Venus", "Mars", "Mercury", "Earth"], topicTag: "Physics" },
  { question: "What is the pH of pure water at 25°C?", answer: "7", options: ["5", "6", "7", "8"], topicTag: "Chemistry" },
  { question: "Which vitamin is produced when skin is exposed to sunlight?", answer: "Vitamin D", options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], topicTag: "Biology" },
  { question: "What is the natural satellite of Earth called?", answer: "Moon", options: ["Sun", "Moon", "Mars", "Venus"], topicTag: "Physics" },
  { question: "Which part of a plant carries out photosynthesis?", answer: "Leaves", options: ["Roots", "Stem", "Leaves", "Flowers"], topicTag: "Biology" },
  { question: "Which blood cells help fight infections?", answer: "White blood cells", options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"], topicTag: "Biology" },
  { question: "What is the chemical symbol for sodium?", answer: "Na", options: ["So", "Na", "Sd", "Sm"], topicTag: "Chemistry" },
  { question: "Which force opposes motion between surfaces?", answer: "Friction", options: ["Gravity", "Friction", "Magnetism", "Momentum"], topicTag: "Physics" },
  { question: "Which organ filters waste from the blood?", answer: "Kidney", options: ["Heart", "Lung", "Kidney", "Liver"], topicTag: "Biology" },
  { question: "What is the main source of energy for Earth?", answer: "Sun", options: ["Moon", "Sun", "Wind", "Water"], topicTag: "Physics" },
  { question: "Which gas is produced by plants during photosynthesis?", answer: "Oxygen", options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"], topicTag: "Biology" },
  { question: "What is the boiling point of water at sea level?", answer: "100°C", options: ["90°C", "100°C", "110°C", "120°C"], topicTag: "Physics" },
  { question: "Which vitamin helps in blood clotting?", answer: "Vitamin K", options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"], topicTag: "Biology" },
  { question: "What is the unit of electric current?", answer: "Ampere", options: ["Volt", "Ampere", "Ohm", "Watt"], topicTag: "Physics" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars", options: ["Mercury", "Mars", "Venus", "Jupiter"], topicTag: "Physics" },
  { question: "What is the process of converting liquid into vapour called?", answer: "Evaporation", options: ["Condensation", "Evaporation", "Fusion", "Sublimation"], topicTag: "Physics" },
  { question: "Which part of the human body helps in hearing?", answer: "Ear", options: ["Eye", "Ear", "Nose", "Tongue"], topicTag: "Biology" },
  { question: "What is the chemical symbol for iron?", answer: "Fe", options: ["Ir", "Fe", "In", "Fn"], topicTag: "Chemistry" },
  { question: "Which gas turns lime water milky?", answer: "Carbon dioxide", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], topicTag: "Chemistry" },
  { question: "What does a thermometer measure?", answer: "Temperature", options: ["Distance", "Temperature", "Mass", "Force"], topicTag: "Physics" }
];

function generateScienceQuestions(year) {
  const offset = yearOffset(year);
  const questions = [];

  for (let index = 0; index < 25; index += 1) {
    const seed = offset * 100 + index;
    const fact = SCIENCE_FACTS[index];
    const statement = [
      fact.question,
      `In basic science, what is the correct answer to: ${fact.question}`,
      `Select the correct science fact: ${fact.question}`,
      `Which option best matches the science item? ${fact.question}`,
      `Choose the best response for this science question: ${fact.question}`
    ][index % 5];

    questions.push(buildQuestion({
      id: 56 + index,
      section: "General Science",
      statement,
      choices: textChoices(fact.answer, seed + 1, fact.options.filter((value) => value !== fact.answer)),
      correctValue: fact.answer,
      difficulty: index % 3 === 0 ? "easy" : "medium",
      topicTag: fact.topicTag
    }));
  }

  return questions;
}

const CURRENT_AFFAIRS_BY_YEAR = {
  2021: [
    { question: "Which city hosted the delayed Summer Olympics in 2021?", answer: "Tokyo", options: ["Tokyo", "Paris", "Rome", "Seoul"], topicTag: "Sports" },
    { question: "Which city hosted COP26 in 2021?", answer: "Glasgow", options: ["Glasgow", "Dubai", "Madrid", "Oslo"], topicTag: "Environment" },
    { question: "PM Gati Shakti is mainly related to which area?", answer: "Infrastructure planning", options: ["Infrastructure planning", "Space research", "Banking reform", "Textile export"], topicTag: "National" },
    { question: "Which instant payment system is widely used in India?", answer: "UPI", options: ["UPI", "NEFT", "RTGS", "IMPS"], topicTag: "Technology" },
    { question: "Which organization publishes weather and cyclone naming guidance for the North Indian Ocean?", answer: "WMO/ESCAP panel", options: ["WMO/ESCAP panel", "WHO", "UNESCO", "IMF"], topicTag: "International" },
    { question: "Which country was the host nation of the COP26 climate conference?", answer: "United Kingdom", options: ["United Kingdom", "France", "Italy", "Canada"], topicTag: "Environment" },
    { question: "Which agency leads India's satellite launch missions?", answer: "ISRO", options: ["ISRO", "NASA", "ESA", "JAXA"], topicTag: "Science" },
    { question: "Which ministry is closely associated with the PM Gati Shakti programme?", answer: "Ministry of Commerce and Industry", options: ["Ministry of Commerce and Industry", "Ministry of Finance", "Ministry of Defence", "Ministry of Health"], topicTag: "National" },
    { question: "Which digital payment system became popular for QR-based transfers?", answer: "UPI", options: ["UPI", "Cash", "Cheque", "Postal order"], topicTag: "Technology" },
    { question: "Which global health agency provides public-health guidance?", answer: "WHO", options: ["WHO", "WTO", "IMF", "ILO"], topicTag: "Health" }
  ],
  2022: [
    { question: "Which country hosted the FIFA World Cup in 2022?", answer: "Qatar", options: ["Qatar", "Brazil", "Russia", "Japan"], topicTag: "Sports" },
    { question: "Which city hosted the G20 Summit in 2022?", answer: "Bali", options: ["Bali", "Rome", "Delhi", "Seoul"], topicTag: "International" },
    { question: "Which campaign commemorated 75 years of independence in India?", answer: "Azadi Ka Amrit Mahotsav", options: ["Azadi Ka Amrit Mahotsav", "Digital India", "Make in India", "Skill India"], topicTag: "National" },
    { question: "Which organization is responsible for India's space missions?", answer: "ISRO", options: ["ISRO", "NASA", "ESA", "JAXA"], topicTag: "Science" },
    { question: "Which banking system is used for immediate money transfer in India?", answer: "IMPS", options: ["IMPS", "SWIFT", "UPI", "NEFT"], topicTag: "Economy" },
    { question: "Which country won the 2022 FIFA World Cup?", answer: "Argentina", options: ["France", "Brazil", "Argentina", "Germany"], topicTag: "Sports" },
    { question: "Which summit was hosted by India after taking over from Indonesia?", answer: "G20", options: ["G20", "BRICS", "SAARC", "ASEAN"], topicTag: "International" },
    { question: "Which celebration marked 75 years of India's independence?", answer: "Azadi Ka Amrit Mahotsav", options: ["Azadi Ka Amrit Mahotsav", "Swachh Bharat", "Digital India", "Viksit Bharat"], topicTag: "National" },
    { question: "Which organization launched the SSLV technology in India?", answer: "ISRO", options: ["ISRO", "NASA", "DRDO", "ICAR"], topicTag: "Science" },
    { question: "Which digital payment option is linked with UPI apps?", answer: "UPI", options: ["UPI", "NEFT", "Cash", "Draft"], topicTag: "Technology" }
  ],
  2023: [
    { question: "Which Indian mission made the historic soft landing near the Moon's south pole in 2023?", answer: "Chandrayaan-3", options: ["Chandrayaan-3", "Mangalyaan-2", "Aditya-L1", "Gaganyaan"], topicTag: "Science" },
    { question: "Which city hosted the G20 Summit in India in 2023?", answer: "New Delhi", options: ["New Delhi", "Mumbai", "Kolkata", "Chennai"], topicTag: "International" },
    { question: "Which solar observatory mission was launched by ISRO in 2023?", answer: "Aditya-L1", options: ["Aditya-L1", "RISAT-2", "NavIC", "INSAT-4"], topicTag: "Science" },
    { question: "Which payment platform expanded strongly in India and abroad in recent years?", answer: "UPI", options: ["UPI", "Cheque", "Demand Draft", "Cash"], topicTag: "Technology" },
    { question: "Which constitutional amendment passed in 2023 related to women's representation?", answer: "Women's Reservation Bill", options: ["Women's Reservation Bill", "RTI Act", "GST Act", "Forest Rights Act"], topicTag: "National" },
    { question: "Which mission successfully landed on the Moon in 2023?", answer: "Chandrayaan-3", options: ["Chandrayaan-3", "Mangalyaan-2", "INSAT-4", "NavIC"], topicTag: "Science" },
    { question: "Which summit was held in New Delhi in 2023?", answer: "G20", options: ["G20", "BRICS", "SAARC", "ASEAN"], topicTag: "International" },
    { question: "Which Indian spacecraft studied the Sun after 2023?", answer: "Aditya-L1", options: ["Aditya-L1", "Chandrayaan-3", "Gaganyaan", "RISAT-2"], topicTag: "Science" },
    { question: "Which payment system is a flagship of digital India?", answer: "UPI", options: ["UPI", "NEFT", "RTGS", "Cheque"], topicTag: "Technology" },
    { question: "Which law was passed to improve women's representation in legislatures?", answer: "Women's Reservation Bill", options: ["Women's Reservation Bill", "Forest Rights Act", "GST Act", "RTI Act"], topicTag: "National" }
  ],
  2024: [
    { question: "Which city is associated with the Shri Ram Janmabhoomi Mandir in 2024?", answer: "Ayodhya", options: ["Ayodhya", "Varanasi", "Ujjain", "Prayagraj"], topicTag: "National" },
    { question: "Which country hosted the 2024 Summer Olympics?", answer: "France", options: ["France", "Japan", "India", "Brazil"], topicTag: "Sports" },
    { question: "Which Indian team won the ICC Men's T20 World Cup in 2024?", answer: "India", options: ["India", "Australia", "England", "South Africa"], topicTag: "Sports" },
    { question: "Which mission is focused on solar rooftop subsidies and household solar power?", answer: "PM Surya Ghar", options: ["PM Surya Ghar", "PM Kisan", "PM Mudra", "PM Jan Dhan"], topicTag: "Energy" },
    { question: "Which payment mode remains India's major real-time digital transfer system?", answer: "UPI", options: ["UPI", "NEFT", "Cheque", "Cash"], topicTag: "Technology" },
    { question: "Which city was linked with the consecration of the Ram Mandir in 2024?", answer: "Ayodhya", options: ["Ayodhya", "Jaipur", "Bhopal", "Patna"], topicTag: "National" },
    { question: "Which country hosted the 2024 Olympic Games?", answer: "France", options: ["France", "India", "Japan", "Brazil"], topicTag: "Sports" },
    { question: "Which Indian cricket team won the 2024 T20 World Cup?", answer: "India", options: ["India", "England", "Pakistan", "Australia"], topicTag: "Sports" },
    { question: "Which household solar subsidy scheme was announced in 2024?", answer: "PM Surya Ghar", options: ["PM Surya Ghar", "PM Kisan", "PM Mudra", "PM Jan Dhan"], topicTag: "Energy" },
    { question: "Which digital transfer system is still the backbone of instant retail payments?", answer: "UPI", options: ["UPI", "NEFT", "Cheque", "Cash"], topicTag: "Technology" }
  ],
  2025: [
    { question: "Which institution is responsible for India's space launches?", answer: "ISRO", options: ["ISRO", "NASA", "WHO", "ILO"], topicTag: "National" },
    { question: "Which payment network is commonly used for QR-based transactions in India?", answer: "UPI", options: ["UPI", "SWIFT", "RTGS", "NEFT"], topicTag: "Technology" },
    { question: "Which field is most directly linked with the National Green Hydrogen Mission?", answer: "Clean energy", options: ["Clean energy", "Railways", "Textiles", "Tourism"], topicTag: "Energy" },
    { question: "Which organization coordinates global public-health guidance?", answer: "WHO", options: ["WHO", "WTO", "UNDP", "UNESCO"], topicTag: "Health" },
    { question: "Which sector is directly supported by the PM e-Bus Sewa and related urban mobility initiatives?", answer: "Public transport", options: ["Public transport", "Aerospace", "IT exports", "Mining"], topicTag: "National" },
    { question: "Which Indian organization continues to manage launch vehicles and satellites?", answer: "ISRO", options: ["ISRO", "NITI Aayog", "FSSAI", "DRDO"], topicTag: "National" },
    { question: "Which platform enables instant QR-based payments in India?", answer: "UPI", options: ["UPI", "Cash", "Cheque", "Demand Draft"], topicTag: "Technology" },
    { question: "Which mission is associated with India's green hydrogen push?", answer: "Clean energy", options: ["Clean energy", "Textiles", "Tourism", "Railways"], topicTag: "Energy" },
    { question: "Which agency leads international health guidance?", answer: "WHO", options: ["WHO", "WTO", "UNDP", "IMF"], topicTag: "Health" },
    { question: "Which urban initiative supports electric buses and city transport?", answer: "Public transport", options: ["Public transport", "Aerospace", "Mining", "IT exports"], topicTag: "National" }
  ]
};

function generateCurrentAffairsQuestions(year) {
  const offset = yearOffset(year);
  const facts = CURRENT_AFFAIRS_BY_YEAR[year] || CURRENT_AFFAIRS_BY_YEAR[2025];
  const questions = [];

  for (let index = 0; index < 20; index += 1) {
    const seed = offset * 100 + index;
    const fact = facts[index % 10];
    const variant = Math.floor(index / 10);
    const statement = variant === 0
      ? fact.question
      : `In the ${year} practice set, which answer fits this current affairs clue: ${fact.question}`;

    questions.push(buildQuestion({
      id: 81 + index,
      section: "Current Affairs",
      statement,
      choices: textChoices(fact.answer, seed + 1, fact.options.filter((value) => value !== fact.answer)),
      correctValue: fact.answer,
      difficulty: index % 2 === 0 ? "easy" : "medium",
      topicTag: fact.topicTag
    }));
  }

  return questions;
}

export function createQuestionBank(year = 2025) {
  return [
    ...generateMathQuestions(year),
    ...generateReasoningQuestions(year),
    ...generateScienceQuestions(year),
    ...generateCurrentAffairsQuestions(year)
  ];
}

export const questionBank = createQuestionBank(2025);