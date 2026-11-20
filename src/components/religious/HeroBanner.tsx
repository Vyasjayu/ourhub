import React from "react";
import { View, Image, StyleSheet } from "react-native";

export default function HeroBanner() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../../assets/images/religious/hero-banner.png")}
        style={styles.image}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width:  - 2,
    height: 255,
    marginHorizontal: 16,

    borderRadius: 24,
    overflow: "hidden",

    borderWidth: 1,
    borderColor: "rgba(234, 179, 8, 0.20)",

    backgroundColor: "#081423",
  },

  image: {
    width: "100%",
    height: "100%",
  },
});