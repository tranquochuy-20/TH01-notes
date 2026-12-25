
import React, { useEffect, useState } from 'react';

import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

export default function NoteFormScreen({
  note,
  onSave,
  onCancel
}) {
  const [title, setTitle] = useState(
    note ? note.title : ''
  );

  const [content, setContent] = useState(
    note ? note.content : ''
  );

  useEffect(() => {
    setTitle(note ? note.title : '');
    setContent(note ? note.content : '');
  }, [note]);

  function handleSave() {
    if (!title.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập tiêu đề.');
      return;
    }

    if (!content.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập nội dung.');
      return;
    }

    onSave({
      title: title.trim(),
      content: content.trim()
    });
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <Pressable onPress={onCancel}>
            <Text style={styles.cancel}>Hủy</Text>
          </Pressable>

          <Text style={styles.headerTitle}>
            {note ? 'Sửa ghi chú' : 'Tạo ghi chú'}
          </Text>

          <View style={styles.headerSpace} />
        </View>

        <ScrollView
          contentContainerStyle={styles.form}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.label}>Tiêu đề</Text>

          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Nhập tiêu đề ghi chú"
            style={styles.input}
            maxLength={80}
          />

          <Text style={styles.label}>Nội dung</Text>

          <TextInput
            value={content}
            onChangeText={setContent}
            placeholder="Nhập nội dung ghi chú..."
            style={styles.contentInput}
            multiline
            textAlignVertical="top"
            maxLength={2000}
          />

          <Pressable
            onPress={handleSave}
            style={styles.saveButton}
          >
            <Text style={styles.saveText}>
              {note ? 'Lưu thay đổi' : 'Lưu ghi chú'}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB'
  },

  header: {
    minHeight: 58,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  cancel: {
    color: '#2563EB',
    fontSize: 15
  },

  headerTitle: {
    fontWeight: 'bold',
    fontSize: 16
  },

  headerSpace: {
    width: 35
  },

  form: {
    padding: 20,
    paddingBottom: 35
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 8,
    color: '#263247'
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE2EA',
    borderRadius: 10,
    padding: 14,
    fontSize: 15
  },

  contentInput: {
    minHeight: 190,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE2EA',
    borderRadius: 10,
    padding: 14,
    fontSize: 15
  },

  saveButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25
  },

  saveText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15
  }
});
