import {
  Lato_100Thin,
  Lato_300Light,
  Lato_400Regular,
  Lato_700Bold,
  Lato_900Black,
  useFonts
} from "@expo-google-fonts/lato";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function RegionesScreen() {
  const [fontsLoaded] = useFonts({
    Lato_100Thin,
    Lato_300Light,
    Lato_400Regular,
    Lato_700Bold,
    Lato_900Black,
  });

  const router = useRouter();

  if (!fontsLoaded) return null;

  //JSON NECSITA UN NOMBRE DE CONST PARA PONER IMAGENES
  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Inicio:</Text>

      {/* Título */}
      <Text style={styles.title}>Recetas Colombianas del Amazonas</Text>
      <Text style={styles.subtitle}>
        Encuentra todas las recetas tradicionales de la región amazónica 🌿🍲
      </Text>
    
      {/* Botón */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/(drawer)/inicio/recetas")}
      >
        <Text style={styles.buttonText}>Ver Recetas</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#E8F5E9", // verde muy claro tipo selva húmeda
  },
   header: {
    fontFamily: "Lato_900Black", // más grueso, ideal encabezados fuertes
    fontSize: 24,
    color: "#1B5E20",
    marginBottom: 15,
  },
   title: {
    fontFamily: "Lato_700Bold", // negrita normal
    fontSize: 22,
    color: "#4E342E",
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: "Lato_300Light", // estilo más liviano
    fontSize: 16,
    color: "#0288D1",
    marginBottom: 30,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#FF7043", // naranja achiote
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 14,
    elevation: 6,
  },
   buttonText: {
    fontFamily: "Lato_400Regular", // regular para botones
    fontSize: 16,
    color: "#FFF",
  },
});
