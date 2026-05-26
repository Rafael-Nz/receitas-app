import { Alert } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useRecipes } from '../../store/recipes-context';
import { RecipeForm } from '../../components/recipe-form';

export default function CreateScreen() {
  const router = useRouter();
  const { createRecipe } = useRecipes();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [prepTime, setPrepTime] = useState('');

  const handleCreate = async () => {
    if (!title.trim()) {
      Alert.alert('Campo obrigatorio', 'Digite o nome da receita');
      return;
    }

    if (!selectedCategory) {
      Alert.alert('Campo obrigatorio', 'Selecione uma categoria');
      return;
    }

    const parsedPrepTime = Number(prepTime || 0);

    await createRecipe({
      title: title.trim(),
      description: description.trim(),
      category: selectedCategory,
      prepTime: Number.isNaN(parsedPrepTime) ? 0 : parsedPrepTime,
    });

    Alert.alert('Sucesso', `Receita "${title}" criada com sucesso!`);
    setTitle('');
    setDescription('');
    setSelectedCategory(null);
    setPrepTime('');
    router.push('/(tabs)/my-recipes');
  };

  const isFormValid = title.trim().length > 0 && Boolean(selectedCategory);

  return (
    <RecipeForm
      actionLabel="Criar Receita"
      title={title}
      description={description}
      selectedCategory={selectedCategory}
      prepTime={prepTime}
      onTitleChange={setTitle}
      onDescriptionChange={setDescription}
      onCategoryChange={setSelectedCategory}
      onPrepTimeChange={setPrepTime}
      onSubmit={handleCreate}
      onCancel={() => router.back()}
      isSubmitDisabled={!isFormValid}
    />
  );
}
