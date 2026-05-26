import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Text, View } from 'react-native';
import { useEffect, useState } from 'react';
import { RecipeForm } from '../../../components/recipe-form';
import { useRecipes } from '../../../store/recipes-context';

export default function EditRecipeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const recipeId = Number(params.id);
  const { isLoading, recipes, updateRecipe } = useRecipes();

  const recipe = recipes.find((item) => item.id === recipeId);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [prepTime, setPrepTime] = useState('');

  useEffect(() => {
    if (!recipe) {
      return;
    }

    setTitle(recipe.title);
    setDescription(recipe.description);
    setSelectedCategory(recipe.category);
    setPrepTime(String(recipe.prepTime));
  }, [recipe]);

  const handleSave = async () => {
    if (!recipe) {
      return;
    }

    if (!title.trim()) {
      Alert.alert('Campo obrigatorio', 'Digite o nome da receita');
      return;
    }

    if (!selectedCategory) {
      Alert.alert('Campo obrigatorio', 'Selecione uma categoria');
      return;
    }

    const parsedPrepTime = Number(prepTime || 0);

    await updateRecipe(recipe.id, {
      title: title.trim(),
      description: description.trim(),
      category: selectedCategory,
      prepTime: Number.isNaN(parsedPrepTime) ? 0 : parsedPrepTime,
    });

    Alert.alert('Sucesso', `Receita "${title}" atualizada com sucesso!`);
    router.replace(`/recipe/${recipe.id}`);
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Carregando receita...</Text>
      </View>
    );
  }

  if (!recipe) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        <Text>Receita nao encontrada.</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: `Editar: ${recipe.title}` }} />
      <RecipeForm
        actionLabel="Salvar Alteracoes"
        title={title}
        description={description}
        selectedCategory={selectedCategory}
        prepTime={prepTime}
        onTitleChange={setTitle}
        onDescriptionChange={setDescription}
        onCategoryChange={setSelectedCategory}
        onPrepTimeChange={setPrepTime}
        onSubmit={handleSave}
        onCancel={() => router.back()}
        isSubmitDisabled={!title.trim() || !selectedCategory}
      />
    </>
  );
}
