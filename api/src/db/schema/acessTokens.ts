import {
  mysqlTable,
  varchar,
  timestamp
} from "drizzle-orm/mysql-core";

import { users } from "./user";

export const accessToken = mysqlTable("access_tokens", {
  id: varchar("id", { length: 36 }).primaryKey(),

  token: varchar("token", { length: 255 }).notNull(),

  userId: varchar("user_id", { length: 36 })
    .notNull()
    .references(() => users.id),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at").defaultNow().notNull(),

  deletedAt: timestamp("deleted_at"),
});

export type AccessToken = typeof accessToken.$inferSelect;
export type NewAccessToken = typeof accessToken.$inferInsert;