// src/screens/SplashScreen.js
import React, { useEffect, useRef, useState } from "react";
import { View, Image, StyleSheet, Animated, Text, Platform } from "react-native";

export default function SplashScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(1)).current; // background image opacity
  const textOpacity = useRef(new Animated.Value(0)).current; // text fade
  const textScale = useRef(new Animated.Value(0.8)).current; // text scale
  const textColor = useRef(new Animated.Value(0)).current; // color pulse
  const flickerOpacity = useRef(new Animated.Value(1)).current; // flicker effect
  const [displayedText, setDisplayedText] = useState(""); // typing effect

  const fullText = "BIDYUT INNOVATION";

  useEffect(() => {
    // Typing animation
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    // Text fade + scale
    Animated.parallel([
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: false,
      }),
      Animated.spring(textScale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: false,
      }),
    ]).start();

    // Color pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(textColor, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: false,
        }),
        Animated.timing(textColor, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: false,
        }),
      ])
    ).start();

    // Flicker effect
    Animated.loop(
      Animated.sequence([
        Animated.timing(flickerOpacity, { toValue: 0.8, duration: 50, useNativeDriver: false }),
        Animated.timing(flickerOpacity, { toValue: 1, duration: 50, useNativeDriver: false }),
        Animated.timing(flickerOpacity, { toValue: 0.9, duration: 50, useNativeDriver: false }),
        Animated.timing(flickerOpacity, { toValue: 1, duration: 50, useNativeDriver: false }),
      ])
    ).start();

    // Exit fade
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: false,
      }).start(() => {
        navigation.replace("Control");
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [fadeAnim, navigation]);

  const animatedColor = textColor.interpolate({
    inputRange: [0, 1],
    outputRange: ["#00f9ff", "#ff007f"], // cyan to magenta
  });

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <Animated.Image
        source={require("../../assets/B1.jpg")}
        style={[styles.fullImage, { opacity: fadeAnim }]}
        resizeMode="cover"
      />

      {/* Scanline Overlay */}
      <View style={styles.scanlines} pointerEvents="none" />

      {/* Center Animated Text */}
      <View style={styles.textWrapper}>
        <Animated.Text
          style={[
            styles.title,
            {
              opacity: textOpacity,
              transform: [{ scale: textScale }],
              color: animatedColor,
              textShadowColor: animatedColor,
              textShadowOffset: { width: 0, height: 0 },
              textShadowRadius: 20,
            },
          ]}
        >
          {displayedText}
        </Animated.Text>
      </View>

      {/* Flicker Layer */}
      <Animated.View style={[styles.flickerOverlay, { opacity: flickerOpacity }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  fullImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  textWrapper: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: 4,
    textAlign: "center",
    fontFamily: Platform.select({
      ios: "Courier-Bold",
      android: "monospace",
    }),
  },
  scanlines: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
    backgroundImage:
      "linear-gradient(rgba(255,255,255,0.05) 50%, transparent 50%)",
    backgroundSize: "100% 4px",
  },
  flickerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.02)",
  },
});
