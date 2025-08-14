import React, { useState } from "react";
import { View, StyleSheet, Text, TouchableOpacity, Image, Dimensions } from "react-native";
import Joystick from "../components/Joystick";
import { WebView } from "react-native-webview";

export default function ControlScreen() {
  const [baseMotor, setBaseMotor] = useState({ x: 0, y: 0 });
  const [stepperMotor, setStepperMotor] = useState({ x: 0, y: 0 });
  const [mode, setMode] = useState("image"); // "image" or "live"

  const sendToBackend = (motor, data) => {
    console.log(`Sending ${motor} motor data:`, data);
  };

  const renderBackground = () => {
    if (mode === "live") {
      return (
        <WebView
          source={{ uri: "http://YOUR_CAMERA_STREAM_URL" }}
          style={styles.fullBackground}
        />
      );
    }
    return (
      <Image
        source={require("../../assets/B1.jpg")}
        style={styles.fullBackground}
        resizeMode="cover"
      />
    );
  };

  return (
    <View style={styles.container}>
      {/* Background */}
      {renderBackground()}

      {/* Overlay */}
      <View style={styles.overlay}>
        {/* Mode Switch Button */}
        <TouchableOpacity
          style={styles.modeButton}
          onPress={() => setMode(mode === "live" ? "image" : "live")}
        >
          <Text style={styles.modeButtonText}>
            {mode === "live" ? "Switch to Image" : "Switch to Live"}
          </Text>
        </TouchableOpacity>

        {/* Joysticks at Bottom */}
        <View style={styles.joystickRow}>
          {/* Stepper Motor - LEFT */}
          <View style={styles.joystickContainer}>
            <Text style={styles.label}>Stepper Motor</Text>
            <Joystick
              size={150}
              onMove={(d) => {
                setStepperMotor(d);
                sendToBackend("stepper", d);
              }}
            />
          </View>

          {/* Base Motor - RIGHT */}
          <View style={styles.joystickContainer}>
            <Text style={styles.label}>Base Motor</Text>
            <Joystick
              size={150}
              onMove={(d) => {
                setBaseMotor(d);
                sendToBackend("base", d);
              }}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fullBackground: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    paddingBottom: 20,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  modeButton: {
    position: "absolute",
    top: 20,
    alignSelf: "center",
    backgroundColor: "#1a4249ff",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    zIndex: 10,
  },
  modeButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  joystickRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: width,
  },
  joystickContainer: {
    alignItems: "center",
  },
  label: {
    color: "#fff",
    marginBottom: 10,
    fontSize: 16,
    fontWeight: "bold",
  },
});
