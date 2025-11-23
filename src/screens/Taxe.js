import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet, FlatList } from "react-native";
import { getTaxes } from "../api/api";

export default function TaxesScreen({ route }) {
  const { upicId } = route.params;
  const [taxes, setTaxes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTaxes();
  }, []);

  const loadTaxes = async () => {
    const response = await getTaxes(upicId);
    setTaxes(response);
    setLoading(false);
  };

  if (loading) {
    return <ActivityIndicator style={{ marginTop: 40 }} size="large" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tax History</Text>

      <FlatList
        data={taxes}
        keyExtractor={(item) => item.transId.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.row}>Demand Amount: ₹{item.demandAmount}</Text>
            <Text style={styles.row}>Tax Amount: ₹{item.taxAmount}</Text>
            <Text style={styles.row}>Remarks: {item.remarks}</Text>
            <Text style={styles.row}>Date: {item.demandDate.substring(0, 10)}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  card: {
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  row: { fontSize: 18, marginBottom: 5 },
});
