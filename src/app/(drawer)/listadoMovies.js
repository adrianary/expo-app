import { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, Linking, StyleSheet } from "react-native";
import { FontAwesome } from "@expo/vector-icons"; // Para mostrar estrellas

export default function ListadoMovies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("https://api.tvmaze.com/search/shows?q=star") 
      .then(res => res.json())
      .then(data => setMovies(data))
      .catch(err => console.error(err));
  }, []);

  const renderItem = ({ item }) => {
    const show = item.show;
    const rating = show.rating?.average || 0;
    const stars = Math.round(rating / 2); 

    return (
      <View style={styles.card}>
        <Image
          source={{ uri: show.image?.medium }}
          style={styles.image}
        />
        <View style={styles.info}>
          <Text style={styles.title}>{show.name}</Text>
          <View style={styles.rating}>
            {Array.from({ length: 5 }).map((_, i) => (
              <FontAwesome
                key={i}
                name={i < stars ? "star" : "star-o"}
                size={16}
                color="#FAC602"
              />
            ))}
            <Text style={{ marginLeft: 5 }}>{rating || "N/A"}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <Text style={styles.header}>Listado de Películas y Series</Text>
      <FlatList
        data={movies}
        keyExtractor={(item) => item.show.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  card: {
    flexDirection: "row",
    marginBottom: 15,
    backgroundColor: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    width: 100,
    height: 150,
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  link: {
    color: "#007AFF",
    fontWeight: "bold",
  },
});
