import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SearchScreen from "./src/screens/SearchScreen";
import ResultsScreen from "./src/screens/ResultsScreen";
import DetailsScreen from "./src/screens/DetailsScreen";
import PayScreen from "./src/screens/PayScreen";
import TaxesScreen from "./src/screens/TaxesScreen";
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Search">
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen name="Results" component={ResultsScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
        <Stack.Screen name="Pay" component={PayScreen} />
        <Stack.Screen name="Taxes" component={TaxesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
