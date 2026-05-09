import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { store } from "../models/store.js";

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name, role: user.role },
    process.env.JWT_SECRET || "dev-secret",
    { expiresIn: "8h" }
  );
}

export async function register(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required" });
  }

  const existingUser = await store.findUserByEmail(email);
  if (existingUser) {
    return res.status(409).json({ message: "Email already registered" });
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const user = await store.createUser({ name, email, passwordHash, role: "student" });

  return res.status(201).json({
    token: signToken(user),
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
}

export async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await store.findUserByEmail(email);

  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  return res.json({
    token: signToken({ id: user._id?.toString() || user.id, ...user }),
    user: { id: user._id?.toString() || user.id, name: user.name, email: user.email, role: user.role }
  });
}
