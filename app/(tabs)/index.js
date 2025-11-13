import { FlatList, Text, View } from "react-native";
import ProductCard from "../../components/ProductCard";
import { PRODUCTS } from "../../utils/products";

export default function Home() {
  return (
    <View style={{ flex: 1, backgroundColor: "#000", padding: 20, paddingTop: 60 }}>
      <Text style={{
        fontSize: 28,
        fontWeight: "800",
        color: "#fff",
        marginBottom: 20,
        textAlign: "center"
      }}>
        Products
      </Text>

      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ProductCard product={item} />}
        contentContainerStyle={{ paddingBottom: 120 }}
      />
    </View>
  );
}
