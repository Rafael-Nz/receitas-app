import { SQLiteDatabase } from 'expo-sqlite';
import { CreateRecipeInput, Recipe, RecipeStats, UpdateRecipeInput } from '../types/recipe';

type RecipeRow = {
  id: number;
  title: string;
  description: string;
  category: string;
  prep_time: number;
  is_favorite: number;
  created_at: string;
};

const mapRecipe = (row: RecipeRow): Recipe => ({
  id: row.id,
  title: row.title,
  description: row.description,
  category: row.category,
  prepTime: row.prep_time,
  isFavorite: Boolean(row.is_favorite),
  createdAt: row.created_at,
});

export async function initializeRecipesDatabase(db: SQLiteDatabase) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL,
      prep_time INTEGER NOT NULL DEFAULT 0,
      is_favorite INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

export async function getAllRecipes(db: SQLiteDatabase) {
  const rows = await db.getAllAsync<RecipeRow>(`
    SELECT id, title, description, category, prep_time, is_favorite, created_at
    FROM recipes
    ORDER BY created_at DESC, id DESC
  `);

  return rows.map(mapRecipe);
}

export async function createRecipe(db: SQLiteDatabase, input: CreateRecipeInput) {
  await db.runAsync(
    `
      INSERT INTO recipes (title, description, category, prep_time)
      VALUES (?, ?, ?, ?)
    `,
    input.title,
    input.description,
    input.category,
    input.prepTime
  );
}

export async function updateRecipe(db: SQLiteDatabase, recipeId: number, input: UpdateRecipeInput) {
  await db.runAsync(
    `
      UPDATE recipes
      SET title = ?, description = ?, category = ?, prep_time = ?
      WHERE id = ?
    `,
    input.title,
    input.description,
    input.category,
    input.prepTime,
    recipeId
  );
}

export async function deleteRecipe(db: SQLiteDatabase, recipeId: number) {
  await db.runAsync(
    `
      DELETE FROM recipes
      WHERE id = ?
    `,
    recipeId
  );
}

export async function toggleRecipeFavorite(db: SQLiteDatabase, recipeId: number) {
  await db.runAsync(
    `
      UPDATE recipes
      SET is_favorite = CASE WHEN is_favorite = 1 THEN 0 ELSE 1 END
      WHERE id = ?
    `,
    recipeId
  );
}

export async function getRecipeStats(db: SQLiteDatabase) {
  const row = await db.getFirstAsync<{
    totalRecipes: number;
    favoriteRecipes: number;
    totalCategories: number;
  }>(`
    SELECT
      COUNT(*) as totalRecipes,
      SUM(CASE WHEN is_favorite = 1 THEN 1 ELSE 0 END) as favoriteRecipes,
      COUNT(DISTINCT category) as totalCategories
    FROM recipes
  `);

  return {
    totalRecipes: row?.totalRecipes ?? 0,
    favoriteRecipes: row?.favoriteRecipes ?? 0,
    totalCategories: row?.totalCategories ?? 0,
  } satisfies RecipeStats;
}
