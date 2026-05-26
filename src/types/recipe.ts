export type Recipe = {
  id: number;
  title: string;
  description: string;
  category: string;
  prepTime: number;
  isFavorite: boolean;
  createdAt: string;
};

export type RecipeStats = {
  totalRecipes: number;
  favoriteRecipes: number;
  totalCategories: number;
};

export type CreateRecipeInput = {
  title: string;
  description: string;
  category: string;
  prepTime: number;
};

export type UpdateRecipeInput = CreateRecipeInput;
