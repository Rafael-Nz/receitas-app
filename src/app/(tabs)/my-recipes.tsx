import { ActivityIndicator, Alert, FlatList, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, Clock3, Heart, Image, Pencil, Plus, Trash2, TrendingUp } from 'lucide-react-native';
import { useRecipes } from '../../store/recipes-context';
import { Recipe } from '../../types/recipe';

const colors = {
  primary: '#FF6B6B',
  background: '#F8F9FA',
  white: '#FFF',
  text: '#333',
  textLight: '#666',
  border: '#EEE',
};

export default function MyRecipesScreen() {
  const router = useRouter();
  const { isLoading, recipes, toggleFavorite, deleteRecipe } = useRecipes();

  const handleOpenRecipe = (recipeId: number) => {
    router.push(`/recipe/${recipeId}`);
  };

  const handleDeleteRecipe = (recipe: Recipe) => {
    Alert.alert('Apagar receita', `Deseja remover "${recipe.title}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Apagar',
        style: 'destructive',
        onPress: async () => {
          await deleteRecipe(recipe.id);
        },
      },
    ]);
  };

  const handleRecipeOptions = (recipe: Recipe) => {
    Alert.alert(recipe.title, 'Escolha uma acao para esta receita', [
      {
        text: 'Editar',
        onPress: () => router.push(`/recipe/edit/${recipe.id}`),
      },
      {
        text: 'Apagar',
        style: 'destructive',
        onPress: () => handleDeleteRecipe(recipe),
      },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  const renderRecipe = ({ item }: { item: Recipe }) => (
    <Pressable
      style={styles.recipeCard}
      onPress={() => handleOpenRecipe(item.id)}
      onLongPress={() => handleRecipeOptions(item)}
      delayLongPress={250}
    >
      <View style={styles.recipeImage}>
        <Image size={32} color={colors.textLight} />
      </View>
      <View style={styles.recipeInfo}>
        <Text style={styles.recipeTitle}>{item.title}</Text>
        <Text style={styles.recipeCategory}>{item.category}</Text>
        <Text style={styles.recipeDescription} numberOfLines={2}>
          {item.description || 'Sem descricao informada.'}
        </Text>
        <View style={styles.recipeMetaContainer}>
          <View style={styles.recipeMeta}>
            <Clock3 size={14} color={colors.textLight} />
            <Text style={styles.recipeMetaText}>{item.prepTime}min</Text>
          </View>
          <View style={styles.recipeMeta}>
            <TrendingUp size={14} color={colors.textLight} />
            <Text style={styles.recipeMetaText}>
              {item.prepTime <= 30 ? 'Rapida' : item.prepTime <= 60 ? 'Media' : 'Demorada'}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.cardActions}>
        <TouchableOpacity style={styles.iconButton} onPress={() => toggleFavorite(item.id)}>
          <Heart
            size={20}
            color={item.isFavorite ? colors.primary : colors.textLight}
            fill={item.isFavorite ? colors.primary : 'transparent'}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={() => router.push(`/recipe/edit/${item.id}`)}>
          <Pencil size={18} color={colors.textLight} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={() => handleDeleteRecipe(item)}>
          <Trash2 size={18} color={colors.primary} />
        </TouchableOpacity>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Carregando receitas...</Text>
        </View>
      ) : recipes.length === 0 ? (
        <ScrollView contentContainerStyle={styles.emptyContainer}>
          <View style={styles.emptyCard}>
            <BookOpen size={64} color={colors.primary} />
            <Text style={styles.emptyTitle}>Seu livro esta vazio</Text>
            <Text style={styles.emptyText}>
              Comece criando sua primeira receita para organizar e salvar suas preferidas
            </Text>

            <TouchableOpacity
              style={styles.createButton}
              onPress={() => router.push('/(tabs)/create')}
            >
              <Plus size={20} color={colors.white} style={styles.buttonIcon} />
              <Text style={styles.createButtonText}>Criar Primeira Receita</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContent}
          renderItem={renderRecipe}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    color: colors.textLight,
  },
  emptyCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  createButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonIcon: {
    marginRight: 8,
  },
  createButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  recipeCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  recipeImage: {
    width: 100,
    height: 100,
    backgroundColor: `${colors.primary}10`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recipeInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  recipeTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  recipeCategory: {
    fontSize: 12,
    color: colors.textLight,
    marginBottom: 8,
  },
  recipeMetaContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
  },
  recipeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  recipeMetaText: {
    fontSize: 11,
    color: colors.textLight,
  },
  recipeDescription: {
    fontSize: 12,
    color: colors.textLight,
    lineHeight: 18,
  },
  cardActions: {
    paddingVertical: 8,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  iconButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
});
