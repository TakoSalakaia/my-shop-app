import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PRODUCTS } from "../../utils/products";
import ProductCard from "../../components/ProductCard";

const CATEGORIES = ["All", "Electronics", "Fashion", "Home", "Beauty"];

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [results, setResults] = useState([]);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    loadRecent();
  }, []);

  const loadRecent = async () => {
    const saved = await AsyncStorage.getItem("recent_searches");
    if (saved) setRecent(JSON.parse(saved));
  };

  const saveRecent = async (text) => {
    const updated = [text, ...recent.filter((r) => r !== text)].slice(0, 5);
    setRecent(updated);
    await AsyncStorage.setItem("recent_searches", JSON.stringify(updated));
  };

  useEffect(() => {
    let filtered = PRODUCTS.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase())
    );

    if (category !== "All") {
      filtered = filtered.filter(
        (p) => p.category?.toLowerCase() === category.toLowerCase()
      );
    }

    setResults(filtered);
  }, [query, category]);

  return (
    <SafeAreaView style={s.container}>
      <View style={s.searchBox}>
        <Ionicons name="search" size={22} color="#888" />
        <TextInput
          placeholder="Search products..."
          placeholderTextColor="#666"
          style={s.input}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={() => saveRecent(query)}
        />

        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery("")}>
            <Ionicons name="close" size={22} color="#888" />
          </TouchableOpacity>
        )}
      </View>

      <View style={s.chips}>
        {CATEGORIES.map((c) => (
          <TouchableOpacity
            key={c}
            style={[s.chip, category === c && s.activeChip]}
            onPress={() => setCategory(c)}
          >
            <Text style={[s.chipText, category === c && s.activeChipText]}>
              {c}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {query.length === 0 && recent.length > 0 && (
        <View style={s.recentBox}>
          <Text style={s.recentTitle}>Recent Searches</Text>

          {recent.map((r, i) => (
            <TouchableOpacity key={i} onPress={() => setQuery(r)}>
              <Text style={s.recentItem}>• {r}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <FlatList
        style={{ marginTop: 10 }}
        data={results}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ProductCard product={item} />}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingHorizontal: 16,
  },

  searchBox: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 14,
  },

  input: {
    flex: 1,
    color: "#fff",
    fontSize: 16,
    marginLeft: 10,
  },

  chips: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
    marginTop: 4,
  },

  chip: {
    backgroundColor: "#111",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#222",
  },

  activeChip: {
    backgroundColor: "#b2f260",
    borderColor: "#b2f260",
  },

  chipText: {
    color: "#aaa",
    fontSize: 14,
  },

  activeChipText: {
    color: "#111",
    fontWeight: "700",
  },

  recentBox: {
    marginTop: 16,
  },

  recentTitle: {
    color: "#aaa",
    fontSize: 15,
    marginBottom: 10,
  },

  recentItem: {
    color: "#888",
    fontSize: 16,
    paddingVertical: 4,
  },
});
