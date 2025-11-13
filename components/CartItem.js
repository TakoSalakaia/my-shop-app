import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useCart } from "../hooks/useCart";
import { Ionicons } from "@expo/vector-icons";

export default function CartItem({ item }) {
  const { increaseQty, decreaseQty, removeFromCart } = useCart();

  return (
    <View style={s.card}>
      <View style={s.info}>
        <Text style={s.title}>{item.title}</Text>
        <Text style={s.price}>${item.price.toFixed(2)}</Text>
      </View>

      <View style={s.controls}>
        
        <TouchableOpacity style={s.circleBtn} onPress={() => decreaseQty(item.id)}>
          <Text style={s.circleText}>-</Text>
        </TouchableOpacity>

        <Text style={s.qty}>{item.qty}</Text>

        <TouchableOpacity style={s.circleBtn} onPress={() => increaseQty(item.id)}>
          <Text style={s.circleText}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => removeFromCart(item.id)} style={s.remove}>
          <Ionicons name="close" size={22} color="#ff4d4d" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#222",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  info: {
    flex: 1,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  price: {
    color: "#aaa",
    fontSize: 15,
    fontWeight: "600",
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  circleBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#1d1d1f",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
  },
  circleText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginTop: -2,
  },

  qty: {
    color: "#b2f260",
    fontSize: 18,
    fontWeight: "800",
    minWidth: 20,
    textAlign: "center",
  },

  remove: {
    marginLeft: 4,
  },
});
