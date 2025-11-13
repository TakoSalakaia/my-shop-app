import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from "react-native";
import { useCart } from "../../hooks/useCart";
import { PRODUCTS } from "../../utils/products";
import { Ionicons } from "@expo/vector-icons";

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const product = PRODUCTS.find((p) => String(p.id) === String(id));

  if (!product)
    return (
      <SafeAreaView style={s.center}>
        <Text style={{ color: "#fff" }}>Product not found</Text>
      </SafeAreaView>
    );

  return (
    <SafeAreaView style={s.safeArea}>
      <ScrollView style={s.container}>
        {/* BACK BTN */}
        <TouchableOpacity style={s.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>

        <Image source={{ uri: product.image }} style={s.image} />

        <View style={s.content}>
          <Text style={s.title}>{product.title}</Text>
          <Text style={s.price}>${product.price.toFixed(2)}</Text>
          <Text style={s.desc}>{product.description}</Text>

          <TouchableOpacity style={s.btn} onPress={() => addToCart(product)}>
            <Text style={s.btnText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
  },
  back: {
    marginTop: 15, 
    paddingLeft: 20,
    paddingVertical: 10,
    width: 60,
  },
  image: {
    width: "100%",
    height: 350,
    backgroundColor: "#222",
    marginTop: 10,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
  },
  price: {
    fontSize: 22,
    fontWeight: "700",
    color: "#b2f260",
    marginTop: 6,
  },
  desc: {
    color: "#ccc",
    marginTop: 14,
    lineHeight: 22,
  },
  btn: {
    backgroundColor: "#b2f260",
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
  },
  btnText: {
    textAlign: "center",
    color: "#111",
    fontSize: 16,
    fontWeight: "800",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
});