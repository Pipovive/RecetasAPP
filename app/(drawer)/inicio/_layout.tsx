import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Regiones" }} />
      <Tabs.Screen name="recetas" options={{ title: "Todas las Recetas" }} />
      <Tabs.Screen name="favoritos" options={{ title: "Favoritos" }} />
    </Tabs>
  );
}
