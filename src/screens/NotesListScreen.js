
import React from 'react';

import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View
} from 'react-native';

import NoteCard from '../components/NoteCard';

export default function NotesListScreen({
  notes,
  onAdd,
  onSelect
}) {
  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>
            Ghi chú của tôi
          </Text>

          <Text style={styles.subheading}>
            {notes.length} ghi chú
          </Text>
        </View>

        <Pressable
          onPress={onAdd}
          style={styles.addButton}
        >
          <Text style={styles.addText}>
            + Tạo mới
          </Text>
        </Pressable>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => onSelect(item)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text>Chưa có ghi chú nào.</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 18
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 20
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#172033'
  },

  subheading: {
    color: '#7A8495',
    marginTop: 5
  },

  addButton: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 9
  },

  addText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  empty: {
    alignItems: 'center',
    padding: 30
  }
});
