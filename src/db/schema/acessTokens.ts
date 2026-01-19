import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "./user";

export const accessToken = pgTable('access_tokens', {
    id: uuid('id').defaultRandom().primaryKey(),
    token: text('token').notNull(),
    userId: uuid('user_id').notNull().references(() => users.id),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
    deletedAt: timestamp('deleted_at'),
});

export type AccessToken = typeof accessToken.$inferSelect
export type NewAccessToken = typeof accessToken.$inferInsert