import React, { useState } from "react";
import { SafeAreaView, View, Text, FlatList, StyleSheet } from "react-native";
import ProductItem from "./ProductItem";

const PRODUCTS = [
  { id: 1, name: "iPhone 15 pro", price: 25000000 },
  { id: 2, name: "MacBook Air M3", price: 32000000 },
  { id: 3, name: "Apple Watch Seiries 9", price: 11000000 },
  { id: 4, name: "AirPots Pro 2", price: 6000000 },
];

type Cart = {
  [key: number]: { id: number; name: string; price: number; quantity: number };
};

export default function ShopScreen() {
  const [cart, setCart] = useState<Cart>({});

  const handleAddToCart = (id: number) => {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;

    setCart((prevCart) => {
      const existing = prevCart[id];
      if (existing) {
        return {
          ...prevCart,
          [id]: { ...existing, quantity: existing.quantity + 1 },
        };
      } else {
        return {
          ...prevCart,
          [id]: { ...product, quantity: 1 },
        };
      }
    });
  };

  const totalItems = Object.values(cart).reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.cartInfo}>Số mặt hàng trong giỏ: {totalItems}</Text>

      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductItem
            id={item.id}
            name={item.name}
            price={item.price}
            onAddToCart={handleAddToCart}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F3F4F6",
  },
  cartInfo: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
});
