// components/MenuItemCard.tsx
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

type Course = 'Starters' | 'Mains' | 'Dessert';
type MenuItem = {
  id: string;
  name: string;
  description: string;
  course: Course;
  price: number;
};
export default function MenuItemCard({ item, onRemove }: { item: MenuItem; onRemove: () => void; }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.desc}>{item.description}</Text>
          <Text style={styles.meta}>{item.course} • R {item.price.toFixed(2)}</Text>
        </View>
        <Pressable onPress={onRemove} style={styles.removeBtn}>
          <Text style={styles.removeText}>Remove</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E6F2EC',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  info: { flex: 1, paddingRight: 8 },
  name: { fontWeight: '700', color: '#154E3F' },
  desc: { color: '#4b4b4b', marginTop: 4 },
  meta: { color: '#6b6b6b', marginTop: 6, fontSize: 12 },
  removeBtn: { padding: 8, borderRadius: 8, backgroundColor: '#FFEAEA' },
  removeText: { color: '#B00020', fontWeight: '700' },
});
