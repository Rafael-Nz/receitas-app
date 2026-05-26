import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Coffee, Download, Heart, Plus, Search, Tag, User, Zap } from 'lucide-react-native';
import { useRecipes } from '../../store/recipes-context';

const colors = {
  primary: '#FF6B6B',
  background: '#F8F9FA',
  white: '#FFF',
  text: '#333',
  textLight: '#666',
  border: '#EEE',
};

export default function HomeScreen() {
  const router = useRouter();
  const { stats } = useRecipes();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.welcomeCard}>
        <Coffee size={32} color={colors.primary} style={styles.icon} />
        <Text style={styles.welcomeTitle}>Bem-vindo!</Text>
        <Text style={styles.welcomeSubtitle}>
          Comece salvando suas receitas favoritas
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Acesso Rapido</Text>

      <View style={styles.shortcutsGrid}>
        <TouchableOpacity
          style={styles.shortcutCard}
          onPress={() => router.push('/(tabs)/create')}
        >
          <Plus size={28} color={colors.primary} />
          <Text style={styles.shortcutLabel}>Nova Receita</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.shortcutCard}
          onPress={() => router.push('/(tabs)/search')}
        >
          <Search size={28} color={colors.primary} />
          <Text style={styles.shortcutLabel}>Buscar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.shortcutCard}
          onPress={() => router.push('/(tabs)/my-recipes')}
        >
          <Heart size={28} color={colors.primary} />
          <Text style={styles.shortcutLabel}>Minhas Receitas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.shortcutCard} onPress={() => router.push('/(tabs)/profile')}>
          <User size={28} color={colors.primary} />
          <Text style={styles.shortcutLabel}>Perfil</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalRecipes}</Text>
          <Text style={styles.statLabel}>Receitas</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.favoriteRecipes}</Text>
          <Text style={styles.statLabel}>Favoritas</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalCategories}</Text>
          <Text style={styles.statLabel}>Categorias</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Dicas de Uso</Text>

      <View style={styles.tipCard}>
        <View style={styles.tipIcon}>
          <Zap size={20} color={colors.primary} />
        </View>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>Crie seu livro de receitas</Text>
          <Text style={styles.tipText}>
            Salve suas receitas favoritas de forma organizada
          </Text>
        </View>
      </View>

      <View style={styles.tipCard}>
        <View style={styles.tipIcon}>
          <Tag size={20} color={colors.primary} />
        </View>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>Use as tabs a seu favor</Text>
          <Text style={styles.tipText}>
            Crie, busque e acesse seu livro de receitas pelas abas inferiores
          </Text>
        </View>
      </View>

      <View style={styles.tipCard}>
        <View style={styles.tipIcon}>
          <Download size={20} color={colors.primary} />
        </View>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>Funciona offline</Text>
          <Text style={styles.tipText}>
            Acesse suas receitas mesmo sem internet
          </Text>
        </View>
      </View>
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
  welcomeCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  icon: {
    marginBottom: 12,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
    marginTop: 8,
  },
  shortcutsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
    gap: 10,
  },
  shortcutCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  shortcutLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
    marginTop: 8,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textLight,
    fontWeight: '600',
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tipIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${colors.primary}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  tipText: {
    fontSize: 12,
    color: colors.textLight,
    lineHeight: 18,
  },
});
