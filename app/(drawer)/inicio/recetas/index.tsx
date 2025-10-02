import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// importa el json desde fuera de app (ajusta ruta según tu estructura)
import recetas from "../../../../storage/recetasAmazonicas.json";

export default function RecetasScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🍃 Recetas Amazónicas</Text>

      <FlatList
        data={recetas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/(drawer)/inicio/recetas/${item.id}` as any)}
          >
            <Image source={item.imagen} style={styles.image} />
            <Text style={styles.title}>{item.nombre}</Text>
            <Text style={styles.subtitle}>{item.ubicacion}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F9F4", padding: 15 },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#2E7D32", // verde selva
  },
  card: {
    backgroundColor: "#FFF",
    marginBottom: 15,
    borderRadius: 12,
    padding: 12,
    elevation: 3,
  },
  image: { width: "100%", height: 160, borderRadius: 12, marginBottom: 8 },
  title: { fontSize: 18, fontWeight: "bold", color: "#3E2723" }, // marrón cacao
  subtitle: { fontSize: 14, color: "#5D4037" }, // marrón suave
});
