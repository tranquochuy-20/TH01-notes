
import React from 'react';

import {
  Alert,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';

export default function NoteDetailScreen({
  note,
  onBack,
  onEdit,
  onDelete
}) {

  function confirmDelete() {

    // Chạy trên trình duyệt laptop
    if (Platform.OS === 'web') {
      const result = globalThis.confirm(
        'Bạn có chắc muốn xóa ghi chú này không?'
      );

      if (result) {
        onDelete();
      }

      return;
    }

    // Chạy trên Android
    Alert.alert(
      'Xóa ghi chú',
      'Bạn có chắc muốn xóa ghi chú này không?',
      [
        {
          text: 'Hủy',
          style: 'cancel'
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: onDelete
        }
      ]
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Text style={styles.back}>‹ Quay lại</Text>
        </Pressable>

        <Text style={styles.headerTitle}>
          Chi tiết ghi chú
        </Text>

        <View style={styles.headerSpace} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        <Text style={styles.title}>
          {note.title}
        </Text>

        <Text style={styles.date}>
          Ngày tạo: {new Date(note.createdAt).toLocaleString('vi-VN')}
        </Text>

        <View style={styles.line} />

        <Text style={styles.noteContent}>
          {note.content}
        </Text>

        <Pressable
          onPress={onEdit}
          style={styles.editButton}
        >
          <Text style={styles.buttonText}>
            Chỉnh sửa
          </Text>
        </Pressable>

        <Pressable
          onPress={confirmDelete}
          style={styles.deleteButton}
        >
          <Text style={styles.deleteText}>
            Xóa ghi chú
          </Text>
        </Pressable>

      </ScrollView>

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
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  back: {
    color: '#2563EB',
    fontSize: 15
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold'
  },

  headerSpace: {
    width: 65
  },

  content: {
    padding: 20
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#172033'
  },

  date: {
    color: '#8A93A3',
    marginTop: 10
  },

  line: {
    height: 1,
    backgroundColor: '#E1E6EE',
    marginVertical: 20
  },

  noteContent: {
    fontSize: 16,
    lineHeight: 27,
    color: '#364152'
  },

  editButton: {
    backgroundColor: '#2563EB',
    padding: 14,
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 30
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  deleteButton: {
    borderWidth: 1,
    borderColor: '#DC2626',
    padding: 14,
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 12
  },

  deleteText: {
    color: '#DC2626',
    fontWeight: 'bold'
  }

});
