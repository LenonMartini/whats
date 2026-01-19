import { pgTable, text, uuid, timestamp, pgEnum, integer, numeric } from "drizzle-orm/pg-core";
import { categories } from "./categories";


export const unitTypeEnum = pgEnum('unit_type', ['kg', 'g', 'l', 'ml', 'un']);


export const products = pgTable('products', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name').notNull(),
    category_id: uuid('category_id').notNull().references(() => categories.id),
    unitPrice: integer('unit_price').notNull(),
    unitType: unitTypeEnum('unit_type').notNull().default('un'),
    quantity: numeric('quantity').notNull().default('0'),
    minimumQuantity: numeric('minimum_quantity').notNull().default('0'),
    maximumQuantity: numeric('maximum_quantity').notNull().default('0'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
    deletedAt: timestamp('deleted_at'),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;