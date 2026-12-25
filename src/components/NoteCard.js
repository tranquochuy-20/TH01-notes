
import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';

export default function NoteCard({ note, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.card}
    >
      <View style={styles.content}>
        <Text style={styles.title}>
          {note.title}
        </Text>

        <Text
          style={styles.description}
          numberOfLines={2}
        >
          {note.content}
        </Text>

        <Text style={styles.date}>
          {new Date(note.createdAt).toLocaleDateString('vi-VN')}
        </Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E6EAF0'
  },

  content: {
    flex: 1
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#172033',
    marginBottom: 6
  },

  description: {
    fontSize: 14,
    color: '#586174'
  },

  date: {
    fontSize: 12,
    color: '#8A93A3',
    marginTop: 8
  },

  arrow: {
    fontSize: 28,
    color: '#8A93A3',
    marginLeft: 10
  }
});
