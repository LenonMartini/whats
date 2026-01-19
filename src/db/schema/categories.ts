
import { pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";

export const categories = pgTable('categories', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name').notNull(),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
    deletedAt: timestamp('deleted_at'),
});


export type Category = typeof categories.$inferSelect;
export type NewCategory = typeof categories.$inferInsert;