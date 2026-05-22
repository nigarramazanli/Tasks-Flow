import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import Button from '../components/Button';
import { useTasks } from '../context/TaskContext';
import { colors } from '../theme/colors';
import { RootStackParamList } from '../types';

const TaskDetailScreen = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'TaskDetail'>>();
  const navigation = useNavigation();
  const { tasks, deleteTask, toggleTask } = useTasks();

  const task = tasks.find((t) => t.id === route.params.taskId);

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.empty}>Task not found</Text>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert('Delete Task', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteTask(task.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <View style={styles.card}>
        <View
          style={[styles.badge, { backgroundColor: colors.priority[task.priority] }]}
        >
          <Text style={styles.badgeText}>{task.priority.toUpperCase()}</Text>
        </View>

        <Text style={styles.title}>{task.title}</Text>

        {task.description ? (
          <Text style={styles.description}>{task.description}</Text>
        ) : null}

        <View style={styles.meta}>
          <Text style={styles.metaLabel}>Status</Text>
          <Text style={styles.metaValue}>
            {task.completed ? 'Completed' : 'Active'}
          </Text>
        </View>

        <View style={styles.meta}>
          <Text style={styles.metaLabel}>Created</Text>
          <Text style={styles.metaValue}>
            {new Date(task.createdAt).toLocaleDateString()}
          </Text>
        </View>
      </View>

      <Button
        title={task.completed ? 'Mark as Active' : 'Mark as Complete'}
        onPress={() => toggleTask(task.id)}
        style={{ marginTop: 20 }}
      />
      <Button
        title="Delete Task"
        variant="danger"
        onPress={handleDelete}
        style={{ marginTop: 12 }}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 12,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: 16,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  metaLabel: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  metaValue: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default TaskDetailScreen;
