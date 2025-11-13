import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { useCart } from "../hooks/useCart";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <View style={s.card}>
      <Image source={{ uri: product.image }} style={s.image} />

      <View style={{ flex: 1 }}>
        <Text style={s.title}>{product.title}</Text>
        <Text style={s.price}>${product.price.toFixed(2)}</Text>

        <View style={s.row}>
          <TouchableOpacity style={s.btn} onPress={() => addToCart(product)}>
            <Text style={s.btnText}>Add</Text>
          </TouchableOpacity>

          <Link href={`/products/${product.id}`} style={s.details}>
            Details
          </Link>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 14,
    gap: 14,
    backgroundColor: "#111",
    borderRadius: 14,
    marginBottom: 16,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 10,
    backgroundColor: "#222",
  },
  title: { fontSize: 16, fontWeight: "700", color: "#fff" },
  price: { marginTop: 4, fontSize: 15, color: "#b2f260", fontWeight: "600" },
  row: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  btn: {
    backgroundColor: "#b2f260",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  btnText: { color: "#111", fontWeight: "700" },
  details: {
    marginLeft: 14,
    color: "#fff",
    textDecorationLine: "underline",
  },
});
