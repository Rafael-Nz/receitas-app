import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Clock3, Heart, Search, Trash2, X } from 'lucide-react-native';
import { useRecipes } from '../../store/recipes-context';

const colors = {
  primary: '#FF6B6B',
  background: '#F8F9FA',
  white: '#FFF',
  text: '#333',
  textLight: '#666',
  border: '#EEE',
};

const CATEGORIES = ['Massas', 'Sobremesas', 'Fitness', 'Carnes', 'Vegano', 'Cafe da manha'];

const TAGS = ['rapido', 'barato', 'saudavel', 'sem lactose', 'sem gluten'];

export default function SearchScreen() {
  const router = useRouter();
  const { recipes, toggleFavorite } = useRecipes();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesQuery =
      !searchQuery ||
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = !selectedCategory || recipe.category === selectedCategory;
    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.every((tag) => {
        if (tag === 'rapido') return recipe.prepTime <= 30;
        if (tag === 'barato') return true;
        if (tag === 'saudavel') return recipe.category === 'Fitness' || recipe.category === 'Vegano';
        if (tag === 'sem lactose') return recipe.description.toLowerCase().includes('sem lactose');
        if (tag === 'sem gluten') return recipe.description.toLowerCase().includes('sem gluten');
        return true;
      });

    return matchesQuery && matchesCategory && matchesTags;
  });

  const hasFilters = searchQuery || selectedCategory || selectedTags.length > 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.searchInputContainer}>
        <Search size={20} color={colors.textLight} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar receita, ingrediente..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={colors.textLight}
        />
        {searchQuery && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <X size={20} color={colors.textLight} />
          </TouchableOpacity>
        )}
      </View>

      <View>
        <Text style={styles.filterTitle}>Categorias</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive,
              ]}
              onPress={() =>
                setSelectedCategory(selectedCategory === category ? null : category)
              }
            >
              <Text
                style={[
                  styles.categoryChipText,
                  selectedCategory === category && styles.categoryChipTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View>
        <Text style={styles.filterTitle}>Filtros</Text>
        <View style={styles.tagsContainer}>
          {TAGS.map((tag) => (
            <TouchableOpacity
              key={tag}
              style={[
                styles.tagChip,
                selectedTags.includes(tag) && styles.tagChipActive,
              ]}
              onPress={() => toggleTag(tag)}
            >
              <Text
                style={[
                  styles.tagChipText,
                  selectedTags.includes(tag) && styles.tagChipTextActive,
                ]}
              >
                {tag}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {!hasFilters ? (
        <View style={styles.emptyCard}>
          <Search size={48} color={colors.textLight} />
          <Text style={styles.emptyTitle}>Nenhuma busca ativa</Text>
          <Text style={styles.emptyText}>
            Digite um nome, ingrediente ou escolha uma categoria
          </Text>
        </View>
      ) : filteredRecipes.length === 0 ? (
        <View style={styles.emptyCard}>
          <Search size={48} color={colors.textLight} />
          <Text style={styles.emptyTitle}>Nenhum resultado encontrado</Text>
          <Text style={styles.emptyText}>
            Tente outro termo ou ajuste os filtros para ampliar sua busca
          </Text>
        </View>
      ) : (
        <View style={styles.resultsSection}>
          <Text style={styles.resultTitle}>
            {filteredRecipes.length} receita{filteredRecipes.length > 1 ? 's' : ''} encontrada{filteredRecipes.length > 1 ? 's' : ''}
          </Text>
          {filteredRecipes.map((recipe) => (
            <TouchableOpacity
              key={recipe.id}
              style={styles.recipeCard}
              activeOpacity={0.9}
              onPress={() => router.push(`/recipe/${recipe.id}`)}
            >
              <View style={styles.recipeHeader}>
                <View style={styles.recipeTitleContainer}>
                  <Text style={styles.recipeTitle}>{recipe.title}</Text>
                  <Text style={styles.recipeCategory}>{recipe.category}</Text>
                </View>
                <TouchableOpacity onPress={() => toggleFavorite(recipe.id)}>
                  <Heart
                    size={20}
                    color={recipe.isFavorite ? colors.primary : colors.textLight}
                    fill={recipe.isFavorite ? colors.primary : 'transparent'}
                  />
                </TouchableOpacity>
              </View>
              <Text style={styles.recipeDescription}>{recipe.description || 'Sem descricao informada.'}</Text>
              <View style={styles.recipeMeta}>
                <Clock3 size={14} color={colors.textLight} />
                <Text style={styles.recipeMetaText}>{recipe.prepTime} min</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {hasFilters && (
        <TouchableOpacity
          style={styles.clearButton}
          onPress={() => {
            setSearchQuery('');
            setSelectedCategory(null);
            setSelectedTags([]);
          }}
        >
          <Trash2 size={18} color={colors.white} style={styles.buttonIcon} />
          <Text style={styles.clearButtonText}>Limpar Filtros</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
    marginTop: 16,
  },
  categoriesScroll: {
    marginBottom: 20,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.white,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  categoryChipTextActive: {
    color: colors.white,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  tagChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  tagChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  tagChipText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.text,
  },
  tagChipTextActive: {
    color: colors.white,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  emptyCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    marginVertical: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: 12,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 13,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 20,
  },
  resultsSection: {
    marginTop: 24,
    marginBottom: 8,
  },
  recipeCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  recipeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  recipeTitleContainer: {
    flex: 1,
    marginRight: 12,
  },
  recipeTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  recipeCategory: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },
  recipeDescription: {
    fontSize: 13,
    color: colors.textLight,
    lineHeight: 19,
    marginBottom: 10,
  },
  recipeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  recipeMetaText: {
    fontSize: 12,
    color: colors.textLight,
  },
  clearButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonIcon: {
    marginRight: 8,
  },
  clearButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
});
