
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  ArrowRight,
  Landmark,
  ShieldCheck,
  Sparkles,
  Star,
  Video,
} from "lucide-react-native";
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type OnlineOfflineCardProps = {
  language?: "en" | "hi";
};

const GOLD = "#DFAE45";

const TEMPLE_IMAGE = "https://ourhubservices.com/pooja/temple.jpg";

export default function OnlineOfflineCard({
  language = "en",
}: OnlineOfflineCardProps) {
  const router = useRouter();
  const isHindi = language === "hi";

  const content = {
    eyebrow: isHindi ? "पवित्र अनुभव" : "SACRED EXPERIENCES",
    titleOnline: isHindi ? "ऑनलाइन" : "Online",
    titleOffline: isHindi ? "ऑफलाइन पूजा" : "Offline Pooja",

    description: isHindi
      ? "प्रामाणिक पूजा, आशीर्वाद और दिव्य परंपराओं का अनुभव अपने पसंदीदा तरीके से करें।"
      : "Choose your preferred way to experience authentic rituals, blessings and divine traditions.",

    verifiedPandits: isHindi ? "प्रमाणित पंडित" : "Verified Pandits",
    trustedService: isHindi ? "विश्वसनीय सेवा" : "Trusted Service",

    online: isHindi ? "ऑनलाइन पूजा" : "Online Pooja",
    onlineBadge: isHindi ? "लाइव" : "LIVE",

    onlineDescription: isHindi
      ? "घर बैठे पवित्र पूजा और धार्मिक अनुष्ठानों से जुड़ें।"
      : "Join sacred rituals from the comfort of your home.",

    bookOnline: isHindi ? "ऑनलाइन बुक करें" : "Book Online",

    offline: isHindi ? "ऑफलाइन पूजा" : "Offline Pooja",
    offlineBadge: isHindi ? "व्यक्तिगत" : "PERSONAL",

    offlineDescription: isHindi
      ? "अनुभवी पंडित को अपने घर या मंदिर में पूजा के लिए आमंत्रित करें।"
      : "Invite an experienced Pandit to your home or temple.",

    bookOffline: isHindi ? "ऑफलाइन बुक करें" : "Book Offline",

    bottomNote: isHindi
      ? "दिव्य • प्रामाणिक • विश्वसनीय"
      : "DIVINE • AUTHENTIC • TRUSTED",
  };

  const handleNavigate = (path: string) => {
    router.push(path as never);
  };

  return (
    <View style={styles.section}>
      <View style={styles.panel}>
        {/* Subtle temple background */}
        <ImageBackground
          source={{ uri: TEMPLE_IMAGE }}
          resizeMode="cover"
          style={styles.backgroundImage}
          imageStyle={styles.backgroundImageStyle}
        >
          {/* Soft white overlay */}
          <LinearGradient
            colors={[
              "rgba(255,255,255,0.96)",
              "rgba(255,255,255,0.98)",
              "rgba(255,255,255,0.95)",
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />

          {/* Decorative gold glows */}
          <View
            pointerEvents="none"
            style={styles.topGlow}
          />

          <View
            pointerEvents="none"
            style={styles.bottomGlow}
          />

          {/* Top accent */}
          <LinearGradient
            colors={[
              "transparent",
              "rgba(223,174,69,0.85)",
              "transparent",
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.topAccent}
          />

          <View style={styles.panelContent}>
            {/* HEADER */}
            <View style={styles.headerRow}>
              <View style={styles.headerTextContainer}>
                <View style={styles.eyebrow}>
                  <Sparkles
                    size={13}
                    color="#B98525"
                    strokeWidth={2}
                  />

                  <Text style={styles.eyebrowText}>
                    {content.eyebrow}
                  </Text>
                </View>

                <Text style={styles.heading}>
                  {content.titleOnline}
                  <Text style={styles.headingAmpersand}> & </Text>
                  {content.titleOffline}
                </Text>
              </View>

              <View style={styles.headerIcon}>
                <Sparkles
                  size={22}
                  color={GOLD}
                  strokeWidth={1.8}
                />
              </View>
            </View>

            {/* DESCRIPTION */}
            <Text style={styles.description}>
              {content.description}
            </Text>

            {/* TRUST BADGES */}
            <View style={styles.trustRow}>
              <View style={styles.trustBadge}>
                <ShieldCheck
                  size={14}
                  color="#B98525"
                  strokeWidth={2}
                />

                <Text style={styles.trustText}>
                  {content.verifiedPandits}
                </Text>
              </View>

              <View style={styles.trustBadge}>
                <Star
                  size={13}
                  color="#B98525"
                  fill="#EBC46D"
                  strokeWidth={1.8}
                />

                <Text style={styles.trustText}>
                  {content.trustedService}
                </Text>
              </View>
            </View>

            {/* BOOKING CARDS */}
            <View style={styles.cardsRow}>
              {/* ONLINE POOJA */}
              <Pressable
                onPress={() => handleNavigate("/online-pooja")}
                accessibilityRole="button"
                accessibilityLabel={content.bookOnline}
                style={({ pressed }) => [
                  styles.experienceCard,
                  pressed && styles.cardPressed,
                ]}
              >
                <View
                  pointerEvents="none"
                  style={styles.cardGlow}
                />

                <View style={styles.cardTopRow}>
                  <View style={styles.experienceIcon}>
                    <Video
                      size={25}
                      color="#B98525"
                      strokeWidth={1.8}
                    />
                  </View>

                  <View style={styles.badge}>
                    <View style={styles.liveDot} />

                    <Text style={styles.badgeText}>
                      {content.onlineBadge}
                    </Text>
                  </View>
                </View>

                <Text style={styles.cardTitle}>
                  {content.online}
                </Text>

                <Text style={styles.cardDescription}>
                  {content.onlineDescription}
                </Text>

                <LinearGradient
                  colors={["#EBC46D", "#D9A441"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.cardButton}
                >
                  <Text
                    style={styles.cardButtonText}
                    numberOfLines={2}
                  >
                    {content.bookOnline}
                  </Text>

                  <ArrowRight
                    size={15}
                    color="#49320C"
                    strokeWidth={2.3}
                  />
                </LinearGradient>
              </Pressable>

              {/* OFFLINE POOJA */}
              <Pressable
                onPress={() => handleNavigate("/offline-pooja")}
                accessibilityRole="button"
                accessibilityLabel={content.bookOffline}
                style={({ pressed }) => [
                  styles.experienceCard,
                  pressed && styles.cardPressed,
                ]}
              >
                <View
                  pointerEvents="none"
                  style={styles.cardGlow}
                />

                <View style={styles.cardTopRow}>
                  <View style={styles.experienceIcon}>
                    <Landmark
                      size={25}
                      color="#B98525"
                      strokeWidth={1.8}
                    />
                  </View>

                  <View style={styles.badge}>
                    <Sparkles
                      size={10}
                      color="#B98525"
                      strokeWidth={2}
                    />

                    <Text style={styles.badgeText}>
                      {content.offlineBadge}
                    </Text>
                  </View>
                </View>

                <Text style={styles.cardTitle}>
                  {content.offline}
                </Text>

                <Text style={styles.cardDescription}>
                  {content.offlineDescription}
                </Text>

                <LinearGradient
                  colors={["#EBC46D", "#D9A441"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.cardButton}
                >
                  <Text
                    style={styles.cardButtonText}
                    numberOfLines={2}
                  >
                    {content.bookOffline}
                  </Text>

                  <ArrowRight
                    size={15}
                    color="#49320C"
                    strokeWidth={2.3}
                  />
                </LinearGradient>
              </Pressable>
            </View>

            {/* BOTTOM SIGNATURE */}
            <View style={styles.bottomNoteRow}>
              <View style={styles.noteLine} />

              <Text style={styles.bottomNote}>
                {content.bottomNote}
              </Text>

              <View style={styles.noteLine} />
            </View>
          </View>
        </ImageBackground>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    marginTop: 24,
    paddingHorizontal: 12,
    backgroundColor: "#FFFFFF",
  },

  panel: {
    overflow: "hidden",
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "#F0E1C3",
    backgroundColor: "#FFFFFF",

    shadowColor: "#A87928",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.09,
    shadowRadius: 16,
    elevation: 4,
  },

  backgroundImage: {
    width: "100%",
  },

  backgroundImageStyle: {
    opacity: 0.09,
  },

  panelContent: {
    padding: 17,
    paddingTop: 21,
    paddingBottom: 18,
  },

  topGlow: {
    position: "absolute",
    top: -65,
    right: -55,
    width: 180,
    height: 180,
    borderRadius: 100,
    backgroundColor: "rgba(223,174,69,0.10)",
  },

  bottomGlow: {
    position: "absolute",
    bottom: -70,
    left: -60,
    width: 170,
    height: 170,
    borderRadius: 100,
    backgroundColor: "rgba(223,174,69,0.07)",
  },

  topAccent: {
    position: "absolute",
    top: 0,
    left: "15%",
    width: "70%",
    height: 2,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  headerTextContainer: {
    flex: 1,
    minWidth: 0,
  },

  eyebrow: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#F0E0BD",
    backgroundColor: "#FFF8E9",
  },

  eyebrowText: {
    color: "#A87925",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },

  heading: {
    marginTop: 12,
    color: "#172033",
    fontSize: 21,
    lineHeight: 29,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  headingAmpersand: {
    color: GOLD,
  },

  headerIcon: {
    width: 45,
    height: 45,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#F0E1C3",
    backgroundColor: "#FFF9EC",
  },

  description: {
    marginTop: 10,
    color: "#737D8C",
    fontSize: 12,
    lineHeight: 19,
    fontWeight: "500",
  },

  trustRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
    marginTop: 15,
  },

  trustBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#F0E5D1",
    backgroundColor: "#FFFCF6",
  },

  trustText: {
    color: "#596477",
    fontSize: 9,
    fontWeight: "700",
  },

  cardsRow: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: 10,
    marginTop: 18,
  },

  experienceCard: {
    flex: 1,
    minWidth: 0,
    overflow: "hidden",
    padding: 11,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#EDE1CB",
    backgroundColor: "#FFFFFF",

    shadowColor: "#9C793E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 9,
    elevation: 2,
  },

  cardPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.975 }],
  },

  cardGlow: {
    position: "absolute",
    top: -30,
    right: -28,
    width: 95,
    height: 95,
    borderRadius: 50,
    backgroundColor: "rgba(223,174,69,0.10)",
  },

  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 4,
  },

  experienceIcon: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F0E0BD",
    backgroundColor: "#FFF7E6",
  },

  badge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    maxWidth: "58%",
    paddingHorizontal: 6,
    paddingVertical: 5,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#F0E1C3",
    backgroundColor: "#FFFAEF",
  },

  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#16A36A",
  },

  badgeText: {
    flexShrink: 1,
    color: "#A87925",
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 0.35,
  },

  cardTitle: {
    marginTop: 14,
    color: "#202B3D",
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "800",
  },

  cardDescription: {
    minHeight: 76,
    marginTop: 6,
    color: "#737D8C",
    fontSize: 10,
    lineHeight: 16,
    fontWeight: "500",
  },

  cardButton: {
    minHeight: 39,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 5,
    marginTop: 12,
    paddingHorizontal: 9,
    paddingVertical: 8,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#D9B66D",
  },

  cardButtonText: {
    flex: 1,
    color: "#49320C",
    fontSize: 10,
    lineHeight: 14,
    fontWeight: "800",
  },

  bottomNoteRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 19,
  },

  noteLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#EDE4D5",
  },

  bottomNote: {
    color: "#A17B3D",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
    textAlign: "center",
  },
});
