// src/db/seeds/user.seed.ts

import crypto from "node:crypto";
import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";

import { db } from "../connection";
import { users } from "../schema/user";

async function run() {
  try {
    const email = "suporte@gmail.com";

    const userExists = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (userExists.length > 0) {
      console.log("Usuário já existe.");
      process.exit(0);
    }

    const passwordHash = await bcrypt.hash("@suporte", 10);

    await db.insert(users).values({
      id: crypto.randomUUID(),
      name: "Suporte",
      email: email,
      password: passwordHash,
      avatar: null,
    });

    console.log("Usuário admin criado com sucesso.");
    process.exit(0);
  } catch (error) {
    console.error("Erro ao rodar seed:", error);
    process.exit(1);
  }
}

run();