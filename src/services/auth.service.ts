import { formatUser, getUserByEmail } from "./user.service";
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import { eq } from "drizzle-orm";
import { users } from "../db/schema";
import { db } from "../db/connection";

export const login = async (email: string, password: string) => {
    const user = await getUserByEmail(email);
    if (!user) return null;

    const isPasswordValid = await verifyPassword(password, user.password);
    if (!isPasswordValid) return null;

    const token = crypto.randomBytes(32).toString('hex');
    await db
        .update(users)
        .set({ token, updatedAt: new Date() })
        .where(eq(users.id, user.id));

    const userFormatted = formatUser(user);
    return { ...userFormatted, token };


}


export const verifyPassword = async (password: string, hash: string) => {
    return bcrypt.compare(password, hash);
}