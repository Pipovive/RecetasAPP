import { useLocalSearchParams } from "expo-router";
import React from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import recetas from "../../../../storage/recetasAmazonicas.json";

export default function DetalleReceta() {
  const { id } = useLocalSearchParams();
  const receta = recetas.find((r) => r.id === id);

  if (!receta) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Receta no encontrada</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: receta.imagen }} style={styles.image} />
      <Text style={styles.title}>{receta.nombre}</Text>
      <Text style={styles.subtitle}>📍 {receta.ubicacion}</Text>

      <Text style={styles.section}>🥗 Ingredientes:</Text>
      <FlatList
        data={receta.ingredientes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.ingrediente}>• {item}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F9F4", padding: 20 },
  image: { width: "100%", height: 220, borderRadius: 12, marginBottom: 15 },
  title: { fontSize: 22, fontWeight: "bold", color: "#3E2723", marginBottom: 8 },
  subtitle: { fontSize: 16, color: "#5D4037", marginBottom: 15 },
  section: { fontSize: 18, fontWeight: "bold", marginBottom: 8, color: "#2E7D32" },
  ingrediente: { fontSize: 16, color: "#333", marginBottom: 4 },
  error: { fontSize: 18, color: "red" },
});
