import bcrypt from "bcryptjs";
import { connectMongo, getMongoDb } from "../db/mongo.js";
import { PAPER_YEARS, createQuestionBank } from "../data/questions.js";

const QUESTION_BANK_VERSION = 2;
const SCORING = {
  correctMark: 1,
  negativeMark: 0.33
};

const ADMIN_USER = {
  name: "Admin User",
  email: "admin@rrb.local",
  passwordHash: bcrypt.hashSync("admin123", 10),
  role: "admin"
};

function buildPaper(year) {
  return {
    year,
    questionBankVersion: QUESTION_BANK_VERSION,
    title: `RRB Group D Practice Paper ${year}`,
    questions: createQuestionBank(year).map((question) => ({ ...question, paperYear: year }))
  };
}

function stripMongoId(doc) {
  if (!doc) {
    return null;
  }

  const { _id, ...rest } = doc;
  return { id: _id.toString(), ...rest };
}

function mapPaper(doc) {
  if (!doc) {
    return null;
  }

  const { _id, ...rest } = doc;
  return {
    id: _id.toString(),
    ...rest,
    questions: (rest.questions || []).map((question) => {
      const { _id: questionId, ...questionRest } = question;
      return questionId ? { id: questionId.toString(), ...questionRest } : questionRest;
    })
  };
}

async function seedCollections(db) {
  const users = db.collection("users");
  const papers = db.collection("papers");

  await users.createIndex({ email: 1 }, { unique: true });
  await papers.createIndex({ year: 1 }, { unique: true });

  if ((await users.countDocuments()) === 0) {
    await users.insertOne({
      ...ADMIN_USER,
      email: ADMIN_USER.email.toLowerCase(),
      createdAt: new Date()
    });
  }

  for (const year of PAPER_YEARS) {
    await papers.updateOne(
      { year },
      {
        $set: buildPaper(year),
        $setOnInsert: { createdAt: new Date() }
      },
      { upsert: true }
    );
  }
}

let initialized = false;

export const store = {
  async init() {
    if (initialized) {
      return;
    }

    const db = await connectMongo();
    await seedCollections(db);
    initialized = true;
  },
  async findUserByEmail(email) {
    const db = getMongoDb();
    return db.collection("users").findOne({ email: email.toLowerCase() });
  },
  async createUser({ name, email, passwordHash, role = "student" }) {
    const db = getMongoDb();
    const normalizedEmail = email.toLowerCase();
    const result = await db.collection("users").insertOne({
      name,
      email: normalizedEmail,
      passwordHash,
      role,
      createdAt: new Date()
    });

    return { id: result.insertedId.toString(), name, email: normalizedEmail, role };
  },
  async listUsers() {
    const db = getMongoDb();
    const users = await db.collection("users").find({}).project({ passwordHash: 0 }).toArray();
    return users.map(stripMongoId);
  },
  async listPaperYears() {
    const db = getMongoDb();
    const years = await db.collection("papers").distinct("year", { year: { $in: PAPER_YEARS } });
    return years.sort((left, right) => right - left);
  },
  async getExamPaper(year) {
    const db = getMongoDb();
    const papers = db.collection("papers");
    const yearFilter = year ? Number(year) : null;
    const paper = yearFilter
      ? await papers.findOne({ year: yearFilter, questionBankVersion: QUESTION_BANK_VERSION })
      : await papers.find({ year: { $in: PAPER_YEARS }, questionBankVersion: QUESTION_BANK_VERSION }).sort({ year: -1 }).limit(1).next();

    if (!paper) {
      return null;
    }

    const availableYears = await this.listPaperYears();
    return {
      ...mapPaper(paper),
      availableYears,
      paperYear: paper.year,
      totalQuestions: paper.questions.length,
      durationMinutes: 90,
      examName: `RRB Group D CBT Mock Test ${paper.year}`,
      scoring: SCORING,
      sections: ["Mathematics", "General Intelligence", "General Science", "Current Affairs"],
      sectionBreakdown: [
        { name: "Mathematics", questions: 25 },
        { name: "General Intelligence", questions: 30 },
        { name: "General Science", questions: 25 },
        { name: "Current Affairs", questions: 20 }
      ]
    };
  },
  async listQuestions(year) {
    const paper = await this.getExamPaper(year);
    return paper ? paper.questions : [];
  },
  async addQuestion(question, year) {
    const db = getMongoDb();
    const papers = db.collection("papers");
    const yearFilter = year ? Number(year) : PAPER_YEARS[0];
    const questionDocument = { ...question, paperYear: yearFilter };

    await papers.updateOne(
      { year: yearFilter },
      {
        $setOnInsert: {
          year: yearFilter,
          title: `RRB Group D Practice Paper ${yearFilter}`,
          questionBankVersion: QUESTION_BANK_VERSION,
          createdAt: new Date()
        },
        $push: { questions: questionDocument }
      },
      { upsert: true }
    );

    return questionDocument;
  },
  async saveAttempt(attempt) {
    const db = getMongoDb();
    const record = {
      ...attempt,
      submittedAt: new Date().toISOString()
    };

    const result = await db.collection("attempts").insertOne(record);
    return { id: result.insertedId.toString(), ...record };
  },
  async listAttempts() {
    const db = getMongoDb();
    const attempts = await db.collection("attempts").find({}).sort({ submittedAt: -1 }).toArray();
    return attempts.map(stripMongoId);
  },
  async getAttemptsByUserId(userId) {
    const db = getMongoDb();
    const attempts = await db.collection("attempts").find({ userId: userId }).sort({ submittedAt: -1 }).toArray();
    return attempts.map(stripMongoId);
  },
  async saveCheatingLog(logEntry) {
    const db = getMongoDb();
    const record = {
      ...logEntry,
      createdAt: new Date().toISOString()
    };

    const result = await db.collection("cheatingLogs").insertOne(record);
    return { id: result.insertedId.toString(), ...record };
  },
  async listCheatingLogs() {
    const db = getMongoDb();
    const logs = await db.collection("cheatingLogs").find({}).sort({ createdAt: -1 }).toArray();
    return logs.map(stripMongoId);
  }
};
