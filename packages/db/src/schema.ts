import { integer, pgEnum, pgTable, serial, text, timestamp, boolean } from 'drizzle-orm/pg-core';

export const typeEnum = pgEnum('type', ['Man', 'Woman', 'Others']);

export const ethnicityEnum = pgEnum('ethnicity', ["White", "Black", "Asian", "Indian"])

export const eyeColorEnum = pgEnum('eyeColor',["White", "Black", "Blue", "Green", "Blue", "Brown"])


export const usersTable = pgTable('users_table', {
  id: serial('id').primaryKey(),
  username: text('username').notNull(),
});

export const modelTable = pgTable('model_table', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  type: typeEnum().notNull(),
  age: integer('age').notNull(),
  ethnicity: ethnicityEnum().notNull(),
  eyeColor: eyeColorEnum().notNull(),
  bald : boolean(),
});


export const trainingImages = pgTable('training_images', {
  id: serial('id').primaryKey(),
  imageUrl: text('iamgeUrl').notNull(),
  modelId: integer('model_id').notNull()
  .references(()=>modelTable.id, {onDelete: 'cascade'})
}
    )

export const outputImages = pgTable('output_images',{
    id: serial('id').primaryKey(),
    imageUrl: text('imageUrl').notNull(),
    modelId: integer('model_id').notNull()
  .references(()=>modelTable.id, {onDelete: 'cascade'}),
  userId: text('user_id').notNull()
})

export const packs = pgTable('packs',{
    id: serial('id').primaryKey(),
    name: text('name').notNull()
})

export const packPrompts = pgTable('pack_prompts',{
    id: serial('id').primaryKey(),
    prompt: text('prompt').notNull(),
    packId : integer('pack_id').notNull()
    .references(()=>packs.id, {onDelete: 'cascade'})
})

export type InsertUser = typeof usersTable.$inferInsert;
export type SelectUser = typeof usersTable.$inferSelect;

export type InsertPost = typeof modelTable.$inferInsert;
export type SelectPost = typeof modelTable.$inferSelect;


