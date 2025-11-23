// import React, { useEffect, useState } from "react";
// import { View, Text, ActivityIndicator, StyleSheet, FlatList,TouchableOpacity } from "react-native";
// import { getTaxes } from "../api/api";

// export default function TaxesScreen({ route  ,navigation}) {
//   const { upicId } = route.params;
//   const [taxes, setTaxes] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadTaxes();
//   }, []);

//   const loadTaxes = async () => {
//     const response = await getTaxes(upicId);
//     setTaxes(response);
//     setLoading(false);
//   };

//   if (loading) {
//     return <ActivityIndicator style={{ marginTop: 40 }} size="large" />;
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Tax History</Text>

//       <FlatList
//         data={taxes}
//         keyExtractor={(item) => item.transId.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <Text style={styles.row}>Demand Amount: ₹{item.demandAmount}</Text>
//             <Text style={styles.row}>Tax Amount: ₹{item.taxAmount}</Text>
//             <Text style={styles.row}>Remarks: {item.remarks}</Text>
//             <Text style={styles.row}>Date: {item.demandDate.substring(0, 10)}</Text>


//              <TouchableOpacity
//                     style={styles.button}
//                     onPress={() => navigation.navigate("Pay", { upicId ,  pendingTax: item.demandAmount })}
//                   >
//                    <Text style={styles.buttonText}>
//                     Pay Amounts
//                    </Text>
//                   </TouchableOpacity>
//           </View>
//         )}
//       />
//     </View>
//   );
// }



// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, backgroundColor: "#fff" },
//   title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
//   card: {
//     padding: 15,
//     borderWidth: 1,
//     borderColor: "#ddd",
//     borderRadius: 8,
//     marginBottom: 15,
//     backgroundColor: "#f9f9f9",
//   },
//   row: { fontSize: 18, marginBottom: 5 },
// });
import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { getTaxes } from "../api/api";

export default function TaxesScreen({ route, navigation }) {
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
      <Text style={styles.header}>🏛 Panvel Mahanagar Palika</Text>
      <Text style={styles.title}>💰 Tax History</Text>

      <FlatList
        data={taxes}
        keyExtractor={(item) => item.transId.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.rowBlock}>
              <MaterialIcons name="receipt" size={22} color="#004aad" />
              <Text style={styles.row}>Demand Amount: ₹{item.demandAmount}</Text>
            </View>

            <View style={styles.rowBlock}>
              <MaterialIcons name="payments" size={22} color="#007bff" />
              <Text style={styles.row}>Tax Amount: ₹{item.taxAmount}</Text>
            </View>

            <View style={styles.rowBlock}>
              <MaterialIcons name="info" size={22} color="#444" />
              <Text style={styles.row}>Remarks: {item.remarks}</Text>
            </View>

            <View style={styles.rowBlock}>
              <MaterialIcons name="calendar-today" size={22} color="#222" />
              <Text style={styles.row}>Date: {item.demandDate.substring(0, 10)}</Text>
            </View>

            <TouchableOpacity
              style={styles.button}
              onPress={() =>
                navigation.navigate("Pay", {
                  upicId,
                  pendingTax: item.demandAmount,
                })
              }
            >
              <Text style={styles.buttonText}>Pay Now</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#eef4ff",
  },

  header: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#002b5b",
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#004aad",
  },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    marginBottom: 18,
    borderRadius: 15,
    elevation: 5,
  },

  rowBlock: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  row: {
    fontSize: 17,
    marginLeft: 10,
    color: "#333",
  },

  button: {
    marginTop: 15,
    backgroundColor: "#004aad",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
});
