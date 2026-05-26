import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Clock3, Heart, Pencil, Tag, Trash2 } from 'lucide-react-native';
import { useRecipes } from '../../store/recipes-context';

const colors = {
  primary: '#FF6B6B',
  background: '#F8F9FA',
  white: '#FFF',
  text: '#333',
  textLight: '#666',
  border: '#EEE',
  danger: '#D64545',
};

export default function RecipeDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const recipeId = Number(params.id);
  const { isLoading, recipes, deleteRecipe, toggleFavorite } = useRecipes();

  const recipe = recipes.find((item) => item.id === recipeId);

  const handleDelete = () => {
    if (!recipe) {
      return;
    }

    Alert.alert('Apagar receita', `Deseja remover "${recipe.title}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Apagar',
        style: 'destructive',
        onPress: async () => {
          await deleteRecipe(recipe.id);
          router.back();
        },
      },
    ]);
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <Text style={styles.loadingText}>Carregando receita...</Text>
      </View>
    );
  }

  if (!recipe) {
    return (
      <View style={styles.centered}>
        <Text style={styles.notFoundTitle}>Receita nao encontrada</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: recipe.title }} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
          <View style={styles.heroHeader}>
            <View style={styles.categoryBadge}>
              <Tag size={14} color={colors.primary} />
              <Text style={styles.categoryText}>{recipe.category}</Text>
            </View>
            <TouchableOpacity style={styles.favoriteChip} onPress={() => toggleFavorite(recipe.id)}>
              <Heart
                size={18}
                color={recipe.isFavorite ? colors.primary : colors.textLight}
                fill={recipe.isFavorite ? colors.primary : 'transparent'}
              />
              <Text style={styles.favoriteText}>
                {recipe.isFavorite ? 'Favorita' : 'Favoritar'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.title}>{recipe.title}</Text>
          <Text style={styles.description}>
            {recipe.description || 'Sem descricao informada.'}
          </Text>

          <View style={styles.metaCard}>
            <Clock3 size={18} color={colors.primary} />
            <View>
              <Text style={styles.metaLabel}>Tempo de preparo</Text>
              <Text style={styles.metaValue}>{recipe.prepTime} minutos</Text>
            </View>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push(`/recipe/edit/${recipe.id}`)}
          >
            <Pencil size={18} color={colors.white} />
            <Text style={styles.primaryButtonText}>Editar receita</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleDelete}>
            <Trash2 size={18} color={colors.danger} />
            <Text style={styles.secondaryButtonText}>Apagar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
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
  centered: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  loadingText: {
    fontSize: 15,
    color: colors.textLight,
  },
  notFoundTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  backButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  backButtonText: {
    color: colors.white,
    fontWeight: '600',
  },
  heroCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: `${colors.primary}14`,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  categoryText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  favoriteChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  favoriteText: {
    fontSize: 13,
    color: colors.textLight,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: colors.textLight,
    lineHeight: 22,
    marginBottom: 18,
  },
  metaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: 14,
  },
  metaLabel: {
    fontSize: 12,
    color: colors.textLight,
  },
  metaValue: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  actionsRow: {
    marginTop: 18,
    gap: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.white,
    borderRadius: 14,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#F0CACA',
  },
  secondaryButtonText: {
    color: colors.danger,
    fontSize: 15,
    fontWeight: '700',
  },
});
