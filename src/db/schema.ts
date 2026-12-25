import {
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
  pgEnum,
  index,
} from "drizzle-orm/pg-core";

export const leadSourceEnum = pgEnum("lead_source", [
  "contact",
  "quote",
  "callback",
  "service",
  "area",
  "exit-intent",
  "other",
]);

export const leadStatusEnum = pgEnum("lead_status", [
  "new",
  "contacted",
  "qualified",
  "closed",
  "spam",
]);

export const leads = pgTable(
  "leads",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 120 }),
    email: varchar("email", { length: 160 }),
    phone: varchar("phone", { length: 40 }),
    service: varchar("service", { length: 80 }),
    propertyType: varchar("property_type", { length: 60 }),
    area: varchar("area", { length: 80 }),
    preferredDate: varchar("preferred_date", { length: 40 }),
    message: text("message"),
    source: leadSourceEnum("source").notNull().default("contact"),
    page: varchar("page", { length: 200 }),
    status: leadStatusEnum("status").notNull().default("new"),
    ipHash: varchar("ip_hash", { length: 80 }),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    sourceIdx: index("leads_source_idx").on(table.source),
    statusIdx: index("leads_status_idx").on(table.status),
    createdAtIdx: index("leads_created_at_idx").on(table.createdAt),
    ipHashIdx: index("leads_ip_hash_idx").on(table.ipHash),
  })
);

export type Lead = typeof leads.$inferSelect;
