import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';

if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL environment variable is not set');
}

// Cria conexão MySQL
const connection = await mysql.createConnection(process.env.DATABASE_URL);

// Instância do Drizzle
export const db = drizzle(connection);