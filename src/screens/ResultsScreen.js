import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { getPropertyNos } from "../api/api";

export default function ResultsScreen({ route, navigation }) {
  const { node, sector } = route.params;
  const [data, setData] = useState([]);

  useEffect(() => {
    getPropertyNos(node, sector).then(setData);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Results</Text>

      <FlatList
        data={data}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Details", { property: item })}
          >
            <Text style={styles.text}>Property No: {item.propertyNo}</Text>
            <Text style={styles.text}>Owner: {item.ownerName}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 20 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  card: {
    padding: 15,
    marginVertical: 10,
    borderWidth: 1,
    borderRadius: 6
  },
  text: { fontSize: 16 }
});
