import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import {
  Bell,
  ChevronRight,
  CircleHelp,
  Info,
  Lock,
  LogOut,
  MessageCircle,
  Moon,
  User,
} from 'lucide-react-native';
import { useRecipes } from '../../store/recipes-context';

const colors = {
  primary: '#FF6B6B',
  background: '#F8F9FA',
  white: '#FFF',
  text: '#333',
  textLight: '#666',
  border: '#EEE',
};

export default function ProfileScreen() {
  const { stats } = useRecipes();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>U</Text>
        </View>
        <Text style={styles.userName}>Usuario</Text>
        <Text style={styles.userEmail}>usuario@email.com</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalRecipes}</Text>
          <Text style={styles.statLabel}>Receitas</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.favoriteRecipes}</Text>
          <Text style={styles.statLabel}>Favoritos</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalCategories}</Text>
          <Text style={styles.statLabel}>Categorias</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Preferencias</Text>

      <TouchableOpacity style={styles.menuItem}>
        <View style={styles.menuIcon}>
          <User size={20} color={colors.primary} />
        </View>
        <Text style={styles.menuItemText}>Editar Perfil</Text>
        <ChevronRight size={20} color={colors.textLight} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem}>
        <View style={styles.menuIcon}>
          <Lock size={20} color={colors.primary} />
        </View>
        <Text style={styles.menuItemText}>Privacidade</Text>
        <ChevronRight size={20} color={colors.textLight} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem}>
        <View style={styles.menuIcon}>
          <Bell size={20} color={colors.primary} />
        </View>
        <Text style={styles.menuItemText}>Notificacoes</Text>
        <ChevronRight size={20} color={colors.textLight} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem}>
        <View style={styles.menuIcon}>
          <Moon size={20} color={colors.primary} />
        </View>
        <Text style={styles.menuItemText}>Tema</Text>
        <ChevronRight size={20} color={colors.textLight} />
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Suporte</Text>

      <TouchableOpacity style={styles.menuItem}>
        <View style={styles.menuIcon}>
          <CircleHelp size={20} color={colors.primary} />
        </View>
        <Text style={styles.menuItemText}>Ajuda</Text>
        <ChevronRight size={20} color={colors.textLight} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem}>
        <View style={styles.menuIcon}>
          <MessageCircle size={20} color={colors.primary} />
        </View>
        <Text style={styles.menuItemText}>Feedback</Text>
        <ChevronRight size={20} color={colors.textLight} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem}>
        <View style={styles.menuIcon}>
          <Info size={20} color={colors.primary} />
        </View>
        <Text style={styles.menuItemText}>Sobre</Text>
        <ChevronRight size={20} color={colors.textLight} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton}>
        <LogOut size={18} color={colors.white} style={styles.logoutIcon} />
        <Text style={styles.logoutButtonText}>Sair da Conta</Text>
      </TouchableOpacity>

      <Text style={styles.versionText}>Receitas App v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: 32,
  },
  profileHeader: {
    backgroundColor: colors.white,
    paddingVertical: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.white,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: colors.textLight,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 24,
    gap: 12,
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
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textLight,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    paddingHorizontal: 16,
    marginBottom: 12,
    marginTop: 8,
  },
  menuItem: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: `${colors.primary}10`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuItemText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
    flex: 1,
  },
  logoutButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  logoutIcon: {
    marginRight: 8,
  },
  logoutButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  versionText: {
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: 20,
  },
});
