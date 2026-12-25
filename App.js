
import React, { useState } from 'react';

import {
  StatusBar,
  StyleSheet,
  View
} from 'react-native';

import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

const initialNotes = [
  {
    id: '1',
    title: 'Ghi chú đầu tiên',
    content: 'Đây là ghi chú mẫu của ứng dụng.',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Việc cần làm',
    content: 'Hoàn thành bài thực hành React Native TH01.',
    createdAt: new Date().toISOString()
  }
];

export default function App() {
  const [notes, setNotes] = useState(initialNotes);
  const [currentScreen, setCurrentScreen] = useState('list');
  const [selectedNote, setSelectedNote] = useState(null);

  function openCreateForm() {
    setSelectedNote(null);
    setCurrentScreen('form');
  }

  function openNoteDetail(note) {
    setSelectedNote(note);
    setCurrentScreen('detail');
  }

  function saveNote(noteData) {
    if (selectedNote) {
      setNotes(currentNotes =>
        currentNotes.map(note =>
          note.id === selectedNote.id
            ? { ...note, ...noteData }
            : note
        )
      );
    } else {
      const newNote = {
        id: Date.now().toString(),
        ...noteData,
        createdAt: new Date().toISOString()
      };

      setNotes(currentNotes => [
        newNote,
        ...currentNotes
      ]);
    }

    setSelectedNote(null);
    setCurrentScreen('list');
  }

  function deleteNote() {
    if (!selectedNote) return;

    setNotes(currentNotes =>
      currentNotes.filter(
        note => note.id !== selectedNote.id
      )
    );

    setSelectedNote(null);
    setCurrentScreen('list');
  }

  function cancelForm() {
    if (selectedNote) {
      setCurrentScreen('detail');
    } else {
      setCurrentScreen('list');
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F7FB"
      />

      {currentScreen === 'list' && (
        <NotesListScreen
          notes={notes}
          onAdd={openCreateForm}
          onSelect={openNoteDetail}
        />
      )}

      {currentScreen === 'detail' && selectedNote && (
        <NoteDetailScreen
          note={selectedNote}
          onBack={() => setCurrentScreen('list')}
          onEdit={() => setCurrentScreen('form')}
          onDelete={deleteNote}
        />
      )}

      {currentScreen === 'form' && (
        <NoteFormScreen
          note={selectedNote}
          onSave={saveNote}
          onCancel={cancelForm}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB'
  }
});
