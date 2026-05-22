import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTasks } from '../context/TaskContext';
import { colors } from '../theme/colors';

const ProfileScreen = () => {
  const { tasks } = useTasks();

  const completionRate = tasks.length
    ? Math.round((tasks.filter((t) => t.completed).length / tasks.length) * 100)
    : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={48} color="#FFFFFF" />
        </View>
        <Text style={styles.name}>TaskFlow User</Text>
        <Text style={styles.subtitle}>Productivity enthusiast</Text>
      </View>

      <View style={styles.statBox}>
        <Text style={styles.statTitle}>Completion Rate</Text>
        <Text style={styles.statBig}>{completionRate}%</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${completionRate}%` }]} />
        </View>
      </View>

      <View style={styles.infoCard}>
        <InfoRow icon="list-outline" label="Total Tasks" value={tasks.length} />
        <InfoRow
          icon="checkmark-done-outline"
          label="Completed"
          value={tasks.filter((t) => t.completed).length}
        />
        <InfoRow
          icon="time-outline"
          label="Active"
          value={tasks.filter((t) => !t.completed).length}
        />
      </View>

      <Text style={styles.footer}>TaskFlow v1.0.0</Text>
    </ScrollView>
  );
};

interface InfoRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: number;
}

const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value }) => (
  <View style={styles.row}>
    <Ionicons name={icon} size={22} color={colors.primary} />
    <Text style={styles.rowLabel}>{label}</Text>
    <Text style={styles.rowValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  avatarContainer: { alignItems: 'center', marginVertical: 20 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  name: { fontSize: 20, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 2 },
  statBox: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    marginVertical: 12,
  },
  statTitle: { fontSize: 14, color: colors.textSecondary, marginBottom: 4 },
  statBig: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 8,
    marginVertical: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowLabel: { flex: 1, marginLeft: 12, fontSize: 15, color: colors.text },
  rowValue: { fontSize: 15, fontWeight: '600', color: colors.primary },
  footer: {
    textAlign: 'center',
    color: colors.textSecondary,
    marginTop: 20,
    fontSize: 12,
  },
});

export default ProfileScreen;
