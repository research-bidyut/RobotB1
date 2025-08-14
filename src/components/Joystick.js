import React, { useRef } from "react";
import { View, StyleSheet, PanResponder, Animated } from "react-native";

export default function Joystick({ size = 140, onMove, onRelease }) {
  const radius = size * 0.35;
  const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const scale = useRef(new Animated.Value(1)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        // All JS-driven
        Animated.spring(scale, {
          toValue: 1.1,
          useNativeDriver: false,
        }).start();
      },
      onPanResponderMove: (_, g) => {
        let x = g.dx;
        let y = g.dy;
        const dist = Math.hypot(x, y);

        if (dist > radius) {
          const k = radius / dist;
          x *= k;
          y *= k;
        }

        pan.setValue({ x, y });
        if (onMove) {
          onMove({
            x: parseFloat((x / radius).toFixed(2)),
            y: parseFloat((y / radius).toFixed(2)),
          });
        }
      },
      onPanResponderRelease: () => {
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: false,
        }).start();
        onMove && onMove({ x: 0, y: 0 });
        onRelease && onRelease();
      },
    })
  ).current;

  return (
    <View style={[styles.wrapper, { width: size, height: size }]}>
      {/* Outer glowing ring */}
      <View
        style={[
          styles.base,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
        ]}
      />
      {/* Inner transparent ring */}
      <View
        style={[
          styles.inner,
          {
            width: size * 0.65,
            height: size * 0.65,
            borderRadius: (size * 0.65) / 2,
          },
        ]}
      />
      {/* Stick */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.stick,
          {
            width: size * 0.4,
            height: size * 0.4,
            borderRadius: (size * 0.4) / 2,
            transform: [
              { translateX: pan.x },
              { translateY: pan.y },
              { scale },
            ],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    justifyContent: "center",
    alignItems: "center",
  },
  base: {
    position: "absolute",
    backgroundColor: "rgba(0, 255, 255, 0.05)",
    borderWidth: 2,
    borderColor: "rgba(0, 255, 255, 0.5)",
    shadowColor: "#0ff",
    shadowOpacity: 0.8,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
    elevation: 5,
  },
  inner: {
    position: "absolute",
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "rgba(0, 255, 255, 0.3)",
  },
  stick: {
    backgroundColor: "rgba(0, 255, 255, 0.3)",
    borderWidth: 2,
    borderColor: "rgba(0, 255, 255, 0.8)",
    shadowColor: "#0ff",
    shadowOpacity: 0.9,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 15,
    elevation: 10,
  },
});
