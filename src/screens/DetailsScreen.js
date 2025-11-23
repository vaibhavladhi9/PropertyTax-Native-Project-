// import React, { useEffect, useState } from "react";
// import { View, Text, StyleSheet, ActivityIndicator , TouchableOpacity,navigation} from "react-native";
// import { getPropertyDetails } from "../api/api";


// export  default function DetailsScreen ({ route , navigation}) {
//   const { upicId } = route.params;
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//   loadData();
//   }, []);

//   const loadData = async () => {
//     try {
//       const data = await getPropertyDetails(upicId);
//       setData(data);  
//     } catch (error) {
//       console.error("Error fetching property:", error);
//     }
//     finally {
//       setLoading(false);  // ✅ FIX – Loading will stop now
//     }
//   };

//   if (loading) {
//     return <ActivityIndicator style={{ marginTop: 40 }} size="large" />;
//   }

//   if (!data) {
//     return <Text style={{ marginTop: 40, fontSize: 18 }}>No data found</Text>;
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Property Details</Text>

//       <Text style={styles.label}>Property No: {data.propertyNo}</Text>
//       <Text style={styles.label}>Owner Name: {data.ownerName}</Text>
//       <Text style={styles.label}>Node: {data.node}</Text>
//       <Text style={styles.label}>Sector: {data.sector}</Text>
//       <Text style={styles.label}>Address: {data.address}</Text>
//       <Text style={styles.label}>Area: {data.area}</Text>
//       <Text style={styles.label}>Mobile No: {data.mobileNo}</Text>
//       <Text style={styles.label}>UPIC ID: {data.upicID}</Text>

//       <TouchableOpacity
//         style={styles.button}
//         onPress={() => navigation.navigate("Taxes", { upicId })}
//       >
//        <Text style={styles.buttonText}>Show Taxes</Text>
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
//     fontSize: 26,
//     fontWeight: "bold",
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 18,
//     marginBottom: 10,
//   },
// });
// // import React, { useEffect, useState } from "react";
// // import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
// // import { getPropertyDetails } from "../api/api";

// // export default function DetailsScreen({ route }) {
// //   const { upicId } = route.params;

// //   const [data, setData] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     loadData();
// //   }, []);

// //   const loadData = async () => {
// //     try {
// //       const response = await getPropertyDetails(upicId);
// //       setData(response);
// //     } catch (error) {
// //       console.error("Error fetching property:", error);
// //     } finally {
// //       setLoading(false);  // ✅ FIX – Loading will stop now
// //     }
// //   };

// //   if (loading) {
// //     return <ActivityIndicator style={{ marginTop: 40 }} size="large" />;
// //   }

// //   if (!data) {
// //     return <Text style={{ marginTop: 40, fontSize: 18 }}>No data found</Text>;
// //   }

// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.title}>Property Details</Text>

// //       <Text style={styles.label}>Property No: {data.propertyNo}</Text>
// //       <Text style={styles.label}>Owner Name: {data.ownerName}</Text>
// //       <Text style={styles.label}>Node: {data.node}</Text>
// //       <Text style={styles.label}>Sector: {data.sector}</Text>
// //       <Text style={styles.label}>Address: {data.address}</Text>
// //       <Text style={styles.label}>Area: {data.area}</Text>
// //       <Text style={styles.label}>Mobile No: {data.mobileNo}</Text>
// //       <Text style={styles.label}>UPIC ID: {data.upicId}</Text> 
// //       {/* FIX: correct property name */}
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     padding: 20,
// //     backgroundColor: "#fff",
// //   },
// //   title: {
// //     fontSize: 26,
// //     fontWeight: "bold",
// //     marginBottom: 20,
// //   },
// //   label: {
// //     fontSize: 18,
// //     marginBottom: 10,
// //   },
// // });


import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, ScrollView } from "react-native";
import { getPropertyDetails } from "../api/api";
import { MaterialIcons, Ionicons, FontAwesome } from "@expo/vector-icons";

export default function DetailsScreen({ route, navigation }) {
  const { upicId } = route.params;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await getPropertyDetails(upicId);
      setData(res);
    } catch (error) {
      console.error("Error fetching property:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <ActivityIndicator style={{ marginTop: 40 }} size="large" />;
  }

  if (!data) {
    return <Text style={{ marginTop: 40, fontSize: 18 }}>No data found</Text>;
  }

  const gridItems = [
    { label: "Property No", value: data.propertyNo, icon: "home" },
    { label: "Owner Name", value: data.ownerName, icon: "person" },
    { label: "Node", value: data.node, icon: "location" },
    { label: "Sector", value: data.sector, icon: "map" },
    { label: "Address", value: data.address, icon: "location-city" },
    { label: "Area", value: data.area + " Sq.ft", icon: "square-foot" },
    { label: "Mobile No", value: data.mobileNo, icon: "phone" },
    { label: "UPIC ID", value: data.upicID, icon: "badge" },
  ];

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🏛 Yavtmal Mahanagar Palika</Text>
        <Text style={styles.subHeader}>Property Details</Text>
      </View>

      {/* Grid Layout */}
      <View style={styles.grid}>
        {gridItems.map((item, index) => (
          <View key={index} style={styles.card}>
            <MaterialIcons name={item.icon} size={30} color="#004aad" />
            <Text style={styles.cardLabel}>{item.label}</Text>
            <Text style={styles.cardValue}>{item.value}</Text>
          </View>
        ))}
      </View>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Taxes", { upicId })}
      >
        <Text style={styles.buttonText}>View Taxes</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef4ff",
    padding: 15,
  },

  header: {
    backgroundColor: "#002b5b",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "bold",
  },

  subHeader: {
    fontSize: 16,
    color: "#cfe2ff",
    marginTop: 5,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
    elevation: 4,
  },

  cardLabel: {
    marginTop: 10,
    fontSize: 14,
    color: "#555",
  },

  cardValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
    marginTop: 3,
  },

  button: {
    backgroundColor: "#004aad",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 20,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
