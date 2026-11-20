
import React from "react";
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";

export default function OfferBanner() {
  const handlePress = () => {
    router.push("/offers" as any);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={handlePress}
        style={styles.bannerWrapper}
        accessibilityRole="button"
        accessibilityLabel="Special Offers"
      >
        <Image
          source={require("../../assets/images/offers/offer.png")}
          style={styles.bannerImage}
          resizeMode="stretch"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    width: "100%",
  },
  bannerWrapper: {
    height: 190,
    width: "100%",
    overflow: "hidden",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(233, 185, 52, 0.4)",
    backgroundColor: "#0A1727",
  },
  bannerImage: {
    width: "100%",
    height: "100%",
  },
});
