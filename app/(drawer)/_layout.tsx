import { Drawer } from "expo-router/drawer";

export default function DrawerLayout() {
  return (
    <Drawer initialRouteName="inicio">
      <Drawer.Screen name="inicio" options={{ title: "Recetas" }} />
      <Drawer.Screen name="perfil" options={{ title: "Perfil" }} />
    </Drawer>
  );
}