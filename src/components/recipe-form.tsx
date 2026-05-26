import { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { AlignLeft, Clock3, Info, Pencil, Tag } from 'lucide-react-native';

const colors = {
  primary: '#FF6B6B',
  background: '#F8F9FA',
  white: '#FFF',
  text: '#333',
  textLight: '#666',
  border: '#EEE',
};

export const CATEGORIES = ['Massas', 'Sobremesas', 'Fitness', 'Carnes', 'Vegano', 'Cafe da manha'];

type RecipeFormProps = {
  actionLabel: string;
  title: string;
  description: string;
  selectedCategory: string | null;
  prepTime: string;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onCategoryChange: (value: string | null) => void;
  onPrepTimeChange: (value: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
  isSubmitDisabled: boolean;
  footer?: ReactNode;
};

export function RecipeForm({
  actionLabel,
  title,
  description,
  selectedCategory,
  prepTime,
  onTitleChange,
  onDescriptionChange,
  onCategoryChange,
  onPrepTimeChange,
  onSubmit,
  onCancel,
  isSubmitDisabled,
  footer,
}: RecipeFormProps) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.formGroup}>
        <Text style={styles.label}>
          <Pencil size={14} /> Nome da Receita
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Bolo de Chocolate"
          value={title}
          onChangeText={onTitleChange}
          placeholderTextColor={colors.textLight}
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>
          <AlignLeft size={14} /> Descricao
        </Text>
        <TextInput
          style={[styles.input, styles.multilineInput]}
          placeholder="Descreva a receita, origem, etc..."
          value={description}
          onChangeText={onDescriptionChange}
          placeholderTextColor={colors.textLight}
          multiline
          numberOfLines={4}
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>
          <Tag size={14} /> Categoria
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive,
              ]}
              onPress={() => onCategoryChange(selectedCategory === category ? null : category)}
            >
              <Text
                style={[
                  styles.categoryButtonText,
                  selectedCategory === category && styles.categoryButtonTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>
          <Clock3 size={14} /> Tempo de Preparo (minutos)
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 30"
          value={prepTime}
          onChangeText={onPrepTimeChange}
          placeholderTextColor={colors.textLight}
          keyboardType="number-pad"
        />
      </View>

      <View style={styles.infoCard}>
        <Info size={18} color={colors.primary} style={styles.infoIcon} />
        <View>
          <Text style={styles.infoTitle}>Dica:</Text>
          <Text style={styles.infoText}>
            Toque em uma receita para abrir os detalhes ou segure para ver acoes rapidas
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.submitButton, isSubmitDisabled && styles.submitButtonDisabled]}
        onPress={onSubmit}
        disabled={isSubmitDisabled}
      >
        <Text style={styles.submitButtonText}>{actionLabel}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
        <Text style={styles.cancelButtonText}>Cancelar</Text>
      </TouchableOpacity>

      {footer}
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
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: colors.text,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  multilineInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  categoriesScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.white,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  categoryButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  categoryButtonTextActive: {
    color: colors.white,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: `${colors.primary}10`,
    borderRadius: 12,
    padding: 14,
    marginVertical: 20,
    alignItems: 'flex-start',
  },
  infoIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  infoText: {
    fontSize: 12,
    color: colors.textLight,
    lineHeight: 18,
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 14,
    color: colors.textLight,
    fontWeight: '600',
  },
});
