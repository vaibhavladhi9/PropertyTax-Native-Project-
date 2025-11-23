// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

// export default function SearchScreen({ navigation }) {
//   const [upicId, setUpicId] = useState("");

//   const handleSearch = () => {
//     if (!upicId.trim()) {
//       alert("Please enter UPIC ID");
//       return;
//     }
                               
//     navigation.navigate("Details", { upicId });
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Search by UPIC ID</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Enter UPIC ID"
//         value={upicId}
//         onChangeText={setUpicId}
//       />

//       <TouchableOpacity style={styles.button} onPress={handleSearch}>
//         <Text style={styles.buttonText}>Serach</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: "#fff",
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 20,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#999",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: "#007bff",
//     padding: 15,
//     borderRadius: 8,
//     alignItems: "center",
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "bold",
//   },
// });
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function SearchScreen({ navigation }) {
  const [upicId, setUpicId] = useState("");

  const handleSearch = () => {
    if (!upicId.trim()) {
      alert("Please enter UPIC ID");
      return;
    }

    navigation.navigate("Details", { upicId });
  };

  return (
    <View style={styles.container}>
      
      {/* Header Banner */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🏛 Yavtmal Mahanagar Palika</Text>
        <Text style={styles.headerSubtitle}>Property Tax Search</Text>
      </View>

      {/* Search Card */}
      <View style={styles.card}>
        <Text style={styles.label}>Enter UPIC ID</Text>

        <TextInput
          style={styles.input}
          placeholder="UPIC ID"
          value={upicId}
          onChangeText={setUpicId}
          placeholderTextColor="#777"
        />

        <TouchableOpacity style={styles.button} onPress={handleSearch}>
          <Text style={styles.buttonText}>Search</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4ff",
    padding: 20,
  },

  header: {
    backgroundColor: "#002b5b",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 30,
    elevation: 5,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },

  headerSubtitle: {
    fontSize: 16,
    color: "#cfe2ff",
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 5,
  },

  label: {
    fontSize: 16,
    marginBottom: 10,
    fontWeight: "600",
    color: "#333",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: "#fafafa",
  },

  button: {
    backgroundColor: "#0066cc",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
