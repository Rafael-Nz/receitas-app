import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import {
  createRecipe as createRecipeInDb,
  deleteRecipe as deleteRecipeInDb,
  getAllRecipes,
  getRecipeStats,
  toggleRecipeFavorite as toggleRecipeFavoriteInDb,
  updateRecipe as updateRecipeInDb,
} from '../database/recipes';
import { CreateRecipeInput, Recipe, RecipeStats, UpdateRecipeInput } from '../types/recipe';

type RecipesContextValue = {
  isLoading: boolean;
  recipes: Recipe[];
  stats: RecipeStats;
  createRecipe: (input: CreateRecipeInput) => Promise<void>;
  updateRecipe: (recipeId: number, input: UpdateRecipeInput) => Promise<void>;
  toggleFavorite: (recipeId: number) => Promise<void>;
  deleteRecipe: (recipeId: number) => Promise<void>;
};

const RecipesContext = createContext<RecipesContextValue | null>(null);

export function RecipesProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [stats, setStats] = useState<RecipeStats>({
    totalRecipes: 0,
    favoriteRecipes: 0,
    totalCategories: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  const refresh = async () => {
    const [nextRecipes, nextStats] = await Promise.all([
      getAllRecipes(db),
      getRecipeStats(db),
    ]);

    setRecipes(nextRecipes);
    setStats(nextStats);
  };

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        await refresh();
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    load();

    return () => {
      active = false;
    };
  }, [db]);

  const value = useMemo<RecipesContextValue>(
    () => ({
      isLoading,
      recipes,
      stats,
      createRecipe: async (input) => {
        await createRecipeInDb(db, input);
        await refresh();
      },
      updateRecipe: async (recipeId, input) => {
        await updateRecipeInDb(db, recipeId, input);
        await refresh();
      },
      toggleFavorite: async (recipeId) => {
        await toggleRecipeFavoriteInDb(db, recipeId);
        await refresh();
      },
      deleteRecipe: async (recipeId) => {
        await deleteRecipeInDb(db, recipeId);
        await refresh();
      },
    }),
    [db, isLoading, recipes, stats]
  );

  return <RecipesContext.Provider value={value}>{children}</RecipesContext.Provider>;
}

export function useRecipes() {
  const context = useContext(RecipesContext);

  if (!context) {
    throw new Error('useRecipes must be used within RecipesProvider');
  }

  return context;
}
