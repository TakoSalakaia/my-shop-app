import { View, Text, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView } from "react-native";
import { useCart } from "../../hooks/useCart";
import CartItem from "../../components/CartItem";

export default function CartPage() {
  const { cart, total, clearCart } = useCart();

  return (
    <SafeAreaView style={s.safeArea}>
      <View style={s.container}>
        <View style={s.headerRow}>
          <Text style={s.header}>My Cart</Text>

          {cart.length > 0 && (
            <TouchableOpacity onPress={clearCart}>
              <Text style={s.clear}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>

        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          {cart.length === 0 ? (
            <Text style={s.empty}>Your cart is empty</Text>
          ) : (
            cart.map((item) => <CartItem key={item.id} item={item} />)
          )}
        </ScrollView>

        {cart.length > 0 && (
          <View style={s.footer}>
            <Text style={s.totalText}>
              Total: <Text style={s.amount}>${total.toFixed(2)}</Text>
            </Text>

            <TouchableOpacity style={s.checkoutBtn}>
              <Text style={s.checkoutText}>Checkout</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000",
  },
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingHorizontal: 20,
    paddingTop: 20, 
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  header: {
    fontSize: 32,
    fontWeight: "900",
    color: "#fff",
  },
  clear: {
    fontSize: 16,
    color: "#ff6666",
  },
  empty: {
    color: "#888",
    fontSize: 18,
    marginTop: 40,
    textAlign: "center",
  },
  footer: {
    paddingVertical: 16,
    borderTopWidth: 1,
    borderColor: "#222",
    marginTop: 10,
  },
  totalText: {
    fontSize: 20,
    color: "#fff",
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "700",
  },
  amount: {
    color: "#b2f260",
  },
  checkoutBtn: {
    backgroundColor: "#b2f260",
    paddingVertical: 14,
    borderRadius: 12,
  },
  checkoutText: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "800",
  },
});