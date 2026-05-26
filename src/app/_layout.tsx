import { SQLiteProvider } from 'expo-sqlite';
import { NativeStack } from '../layouts/native-stack';
import { initializeRecipesDatabase } from '../database/recipes';
import { RecipesProvider } from '../store/recipes-context';

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="recipes-app.db" onInit={initializeRecipesDatabase}>
      <RecipesProvider>
        <NativeStack
          screenOptions={{
            headerShown: false,
            gestureEnabled: true,
            fullScreenGestureEnabled: true,
            animation: 'slide_from_right',
          }}
        >
          <NativeStack.Screen name="(tabs)" />
          <NativeStack.Screen
            name="recipe/[id]"
            options={{
              headerShown: true,
              title: 'Detalhes da Receita',
              animation: 'slide_from_right',
            }}
          />
          <NativeStack.Screen
            name="recipe/edit/[id]"
            options={{
              headerShown: true,
              title: 'Editar Receita',
              animation: 'fade_from_bottom',
            }}
          />
        </NativeStack>
      </RecipesProvider>
    </SQLiteProvider>
  );
}
