import jwt from "jsonwebtoken";

const SECRET = "your_secret_key";

export function generateToken(payload: object): string {
  return jwt.sign(payload, SECRET, { expiresIn: "1h" });
}

export function verifyToken(token: string) {
  return jwt.verify(token, SECRET);
}
