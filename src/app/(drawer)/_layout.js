import { Drawer } from "expo-router/drawer";
import { View, Text } from "react-native";

export default function DrawerLayout() {
  return (
    <Drawer >
      <Drawer.Screen
        name="listadoMovies"
        options={{
          drawerLabel: "Lista",
          title: "Listado de Películas" }}
      />
    </Drawer>
  );
}
