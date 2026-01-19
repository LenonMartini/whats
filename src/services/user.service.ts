
import { eq } from "drizzle-orm";
import { db } from "../db/connection";
import { NewUser, User, users } from "../db/schema";
import bcrypt from 'bcrypt';
import { AppError } from "../utils/apperror";


export const getUsers = async () => {
    const result = await db.select().from(users);
    const user = result.map((user) => formatUser(user));
    return user;
}
export const getUserById = async (id: string) => {
    const result = await db
        .select()
        .from(users)
        .where(eq(users.id, id))
        .limit(1);
    const user = result[0];
    if (!user) {
        throw new AppError('Usuario nao encontrado', 404);
    };
    return formatUser(user);
}
export const createUser = async (data: NewUser) => {
    // Verifica se o usuario ja existe
    const existingtUser = await getUserByEmail(data.email);

    // Se o usuario existir retorna o erro
    if (existingtUser) {
        throw new AppError('Email ja esta em uso', 400);
    }

    // Criar o Hash da senha
    const hash = await hashPassword(data.password);

    // Insere o usuario no banco de dados
    const newUser: NewUser = {
        ...data,
        password: hash,
    };

    const result = await db.insert(users).values(newUser).returning();
    const user = result[0];

    return formatUser(user);

};

// Helpers functions
export const getUserByEmail = async (email: string) => {
    // Consulta o banco de dados
    const response = await db
        .select()
        .from(users)
        .where(eq(users.email, email))
        .limit(1);
    const user = response[0];
    // Verifica se o usuario existe e se nao esta deletado
    if (!user || user.deletedAt) return null;
    // Retorna o usuario
    return user;
};

export const hashPassword = async (password: string) => {
    return bcrypt.hash(password, 10);
}

export const formatUser = (user: User) => {
    const { password, ...userWithoutPassword } = user;

    if (userWithoutPassword.avatar) {
        userWithoutPassword.avatar = `${process.env.BASE_URL}/static/avatars/${userWithoutPassword.avatar}`
    }
    return userWithoutPassword;
}