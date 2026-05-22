import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

const EmptyState = () => (
  <View style={styles.container}>
    <Ionicons name="clipboard-outline" size={64} color={colors.textSecondary} />
    <Text style={styles.title}>No tasks yet</Text>
    <Text style={styles.subtitle}>Tap the + button to create your first task</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginTop: 16,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
});

export default EmptyState;
