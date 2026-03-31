import { useState } from 'react';
import { StyleSheet, View, FlatList, SafeAreaView, Platform } from 'react-native';
import { CheckBox, Input, Button, Text } from '@rneui/themed';
import { StatusBar } from 'expo-status-bar';

const defaultTasks = [
  { key: '1', description: 'Buy groceries', completed: false },
  { key: '2', description: 'Walk the dog', completed: true },
  { key: '3', description: 'Read a book', completed: false },
];

export default function App() {
  const [tasks, setTasks] = useState(defaultTasks);
  const [inputText, setInputText] = useState('');

  const toggleTask = (key) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.key === key ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (key) => {
    setTasks((prev) => prev.filter((task) => task.key !== key));
  };

  const addTask = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      {
        key: Date.now().toString(),
        description: trimmed,
        completed: false,
      },
    ]);
    setInputText('');
  };

  const renderItem = ({ item }) => (
    <View style={styles.taskRow}>
      <CheckBox
        checked={item.completed}
        onPress={() => toggleTask(item.key)}
        containerStyle={styles.checkbox}
      />
      <Text
        style={[
          styles.taskText,
          item.completed && styles.completedText,
        ]}
      >
        {item.description}
      </Text>
      <Button title="Delete" onPress={() => deleteTask(item.key)} type="outline" buttonStyle={styles.deleteButton} />
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="auto" />
      <View style={styles.container}>
        <Text h4 style={styles.title}>Todo List</Text>
        <View style={styles.inputRow}>
          <Input
            placeholder="New task..."
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={addTask}
            containerStyle={styles.inputContainer}
            returnKeyType="done"
          />
          <Button title="Add" onPress={addTask} buttonStyle={styles.addButton} />
        </View>
        <FlatList
          data={tasks}
          extraData={tasks}
          renderItem={renderItem}
          keyExtractor={(item) => item.key}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  title: {
    textAlign: 'center',
    marginVertical: 12,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  inputContainer: {
    flex: 1,
  },
  addButton: {
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
  },
  deleteButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  checkbox: {
    backgroundColor: '#e8e8e8',
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 4,
    marginLeft: 0,
    marginRight: 0,
  },
  taskText: {
    fontSize: 16,
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    color: '#999',
  },
});
