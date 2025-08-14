import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "./src/screens/SplashScreen";
import ControlScreen from "./src/screens/ControlScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#0b0b0f" },
          headerTintColor: "#fff",
        }}
        initialRouteName="Splash" // show Control screen first
      >
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: true }}
        />
        <Stack.Screen
          name="Control"
          component={ControlScreen}
          options={{ title: "B1 Controller" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}