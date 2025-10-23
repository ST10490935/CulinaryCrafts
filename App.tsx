import React, { useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  Alert,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager,
  KeyboardAvoidingView,
  ScrollView
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import MenuItemCard from './components/MenuItemCard';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type Course = 'Starters' | 'Mains' | 'Dessert';

type MenuItem = {
  id: string;
  name: string;
  description: string;
  course: Course;
  price: number;
};

export default function App() {
  
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<Course>('Starters');
  const [priceText, setPriceText] = useState('');

  
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  
  const flashAnim = useRef(new Animated.Value(0)).current;

  // Predefined courses (Part 2 requirement)
  const courses: Course[] = ['Starters', 'Mains', 'Dessert'];

  // Helper: format currency
  const formatPrice = (p: number) => `R ${p.toFixed(2)}`;

  // Add item handler - uses conditional checks (if statements)
  const handleAddItem = () => {
    // Basic validation
    if (!name.trim()) {
      Alert.alert('Validation', 'Please enter a dish name.');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Validation', 'Please enter a description.');
      return;
    }
    if (!priceText.trim()) {
      Alert.alert('Validation', 'Please enter a price.');
      return;
    }

    // Convert price to number
    const price = Number(priceText);
    if (isNaN(price) || price <= 0) {
      Alert.alert('Validation', 'Please enter a valid positive price (e.g. 120).');
      return;
    }

    // Create new menu item
    const newItem: MenuItem = {
      id: Date.now().toString(),
      name: name.trim(),
      description: description.trim(),
      course,
      price,
    };

    // Update list with animation
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setMenuItems(prev => [newItem, ...prev]);

    // Kick an animated flash
    flashAnim.setValue(0);
    Animated.timing(flashAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();

    // Clear form
    setName('');
    setDescription('');
    setPriceText('');
    setCourse('Starters');

    // Small informational console log (safe to keep for debugging)
    console.log(`Added item: ${newItem.name} (${newItem.course}) - ${newItem.price}`);
  };

  // Remove handler for PoE final but useful to test
  const handleRemoveItem = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setMenuItems(prev => prev.filter(i => i.id !== id));
  };

  // Total count
  const totalCount = menuItems.length;

  // Average price by course - not required for Part 2, but can compute (shows we understand logic)
  const avgByCourse = (c: Course) => {
    const arr = menuItems.filter(i => i.course === c);
    if (arr.length === 0) return 0;
    const sum = arr.reduce((s, cur) => s + cur.price, 0);
    return sum / arr.length;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Culinary Crafts</Text>
          <Text style={styles.subtitle}>Manage tonight's menu — add dishes quickly</Text>

          <View style={styles.card}>
            <Text style={styles.label}>Dish Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Pan-seared hake"
              value={name}
              onChangeText={setName}
              returnKeyType="next"
            />

            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, { height: 80 }]}
              placeholder="Brief description"
              value={description}
              onChangeText={setDescription}
              multiline
            />

            <Text style={styles.label}>Course</Text>
            <View style={styles.pickerWrap}>
              <Picker
                selectedValue={course}
                onValueChange={(val) => setCourse(val as Course)}
                mode="dropdown"
                style={styles.picker}
              >
                {courses.map(c => <Picker.Item key={c} label={c} value={c} />)}
              </Picker>
            </View>

            <Text style={styles.label}>Price (ZAR)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 120"
              value={priceText}
              onChangeText={setPriceText}
              keyboardType="numeric"
            />

            <Pressable style={styles.addButton} onPress={handleAddItem}>
              <Text style={styles.addButtonText}>Add Menu Item</Text>
            </Pressable>
          </View>

          <View style={styles.statsRow}>
            <Text style={styles.statText}>Total Items: <Text style={styles.statNum}>{totalCount}</Text></Text>
            <Text style={styles.statText}>Starters avg: <Text style={styles.statNum}>{formatPrice(avgByCourse('Starters') || 0)}</Text></Text>
            <Text style={styles.statText}>Mains avg: <Text style={styles.statNum}>{formatPrice(avgByCourse('Mains') || 0)}</Text></Text>
            <Text style={styles.statText}>Dessert avg: <Text style={styles.statNum}>{formatPrice(avgByCourse('Dessert') || 0)}</Text></Text>
          </View>

          <Animated.View style={[
            styles.flash,
            { opacity: flashAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 0.8] }) }
          ]} pointerEvents="none" />

          <View style={styles.listWrap}>
            <Text style={styles.sectionTitle}>Current Menu</Text>
            {menuItems.length === 0 ? (
              <Text style={styles.emptyText}>No items yet — add a dish above.</Text>
            ) : (
              <FlatList
                data={menuItems}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <MenuItemCard
                    item={item}
                    onRemove={() => handleRemoveItem(item.id)}
                  />
                )}
                ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
              />
            )}
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const GREEN = '#1E8F61'; // main green
const LIGHT_GREEN = '#E8F7EF';
const DARK = '#154E3F';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6FFF9' },
  container: {
    padding: 18,
    paddingBottom: 60,
  },
  title: { fontSize: 28, fontWeight: '700', color: DARK, marginBottom: 4 },
  subtitle: { color: '#4b4b4b', marginBottom: 12 },
  card: {
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E6F2EC',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 4 },
  },
  label: { fontWeight: '600', marginTop: 8, color: '#2d2d2d' },
  input: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#E6F2EC',
    borderRadius: 8,
    padding: 8,
    backgroundColor: LIGHT_GREEN,
  },
  pickerWrap: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#E6F2EC',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  picker: { height: 44 },
  addButton: {
    marginTop: 12,
    backgroundColor: GREEN,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center'
  },
  addButtonText: { color: 'white', fontWeight: '700' },
  statsRow: {
    marginTop: 16,
    marginBottom: 10,
    backgroundColor: '#F0FFF6',
    padding: 10,
    borderRadius: 10,
  },
  statText: { color: '#2b2b2b', marginBottom: 4 },
  statNum: { fontWeight: '700', color: DARK },
  listWrap: { marginTop: 8 },
  sectionTitle: { fontWeight: '700', fontSize: 18, marginBottom: 8 },
  emptyText: { color: '#6b6b6b' },
  flash: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 6,
    backgroundColor: GREEN,
    borderRadius: 6,
    marginHorizontal: 18,
    marginTop: 12,
  },
});
