// import React, { useState } from "react";
// import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
// import { payTax } from "../api/api";

// export default function PayScreen({ route }) {
//   const { upicId, pendingTax } = route.params;
//   const [amount, setAmount] = useState(pendingTax.toString());

//   const handlePay = async () => {
//     try {
//       const res = await payTax(upicId, amount);
//       Alert.alert("Success", "Payment Done!");
//     } catch (err) {
//       Alert.alert("Error", err.message);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Pay Tax</Text>

//       <Text>UPIC ID: {upicId}</Text>
//       <Text>Pending Tax: {pendingTax}</Text>

//       <TextInput
//         style={styles.input}
//         value={amount}
//         onChangeText={setAmount}
//         keyboardType="numeric"
//       />

//       <Button title="Pay Now" onPress={handlePay} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 20, marginTop: 20 },
//   title: { fontSize: 22, marginBottom: 20, fontWeight: "bold" },
//   input: {
//     borderWidth: 1,
//     padding: 10,
//     marginVertical: 20
//   }
// });
import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import { payTax } from "../api/api";

export default function PayScreen({ route, navigation }) {
  const { upicId, pendingTax } = route.params ?? {};

  if (!pendingTax) {
    return <Text style={{ marginTop: 50 }}>❌ Error: Tax amount missing</Text>;
  }

  const [amount, setAmount] = useState(String(pendingTax));

  const handlePay = async () => {
    try {
      const res = await payTax(upicId, amount);

      if (!res?.message) {
        Alert.alert("Error", "Invalid server response");
        return;
      }

      Alert.alert("Success", res.message + "\nBill ID: " + res.billId);
      navigation.goBack();
    } catch (error) {
      Alert.alert("Payment Failed", error.message || "Something went wrong");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pay Tax</Text>

      <Text>UPIC ID: {upicId}</Text>
      <Text>Pending Tax: ₹{pendingTax}</Text>

      <TextInput
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />

      <Button title="Pay Now" onPress={handlePay} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 20 },
  title: { fontSize: 22, marginBottom: 20, fontWeight: "bold" },
  input: { borderWidth: 1, padding: 10, marginVertical: 20 }
});
