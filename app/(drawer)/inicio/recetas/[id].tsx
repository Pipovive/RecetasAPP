import { recetas } from "@/storage/recetas.store";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

export default function DetalleReceta() {
  const { id } = useLocalSearchParams();
  const receta = recetas.find((r) => r.id === id);

  if (!receta) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>❌ Receta no encontrada</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={receta.imagen} style={styles.image} />
      <Text style={styles.title}>{receta.nombre}</Text>
      <Text style={styles.subtitle}>📍 {receta.ubicacion}</Text>

      <Text style={styles.section}>🥗 Ingredientes:</Text>
      <FlatList
        data={receta.ingredientes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={styles.ingrediente}>• {item}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8E1", padding: 20 },
  image: { width: "100%", height: 220, borderRadius: 12, marginBottom: 15 },
  title: { fontSize: 24, fontWeight: "bold", color: "#4E342E", marginBottom: 8 },
  subtitle: { fontSize: 16, color: "#00796B", marginBottom: 15 },
  section: { fontSize: 18, fontWeight: "bold", marginBottom: 8, color: "#E65100" },
  ingrediente: { fontSize: 16, color: "#3E2723", marginBottom: 4 },
  error: { fontSize: 18, color: "red", textAlign: "center" },
});
