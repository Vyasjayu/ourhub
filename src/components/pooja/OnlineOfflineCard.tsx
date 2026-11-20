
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
    eyebrow: isHindi ? "पवित्र अनुभव" : "Sacred Experiences",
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
    // Ensure this route exists in your Expo Router app.
    router.push(path as never);
  };

  return (
    <View style={styles.section}>
      {/* Premium outer panel */}
      <View style={styles.panel}>
        <ImageBackground
          source={{ uri: TEMPLE_IMAGE }}
          resizeMode="cover"
          style={styles.backgroundImage}
          imageStyle={styles.backgroundImageStyle}
        >
          {/* Cinematic dark overlay */}
          <LinearGradient
            colors={[
              "rgba(5,11,20,0.94)",
              "rgba(7,20,36,0.96)",
              "rgba(7,20,36,0.88)",
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />

          {/* Ambient gold glow */}
          <View
            pointerEvents="none"
            style={styles.topGlow}
          />
          <View
            pointerEvents="none"
            style={styles.bottomGlow}
          />

          {/* Fine top gold accent */}
          <LinearGradient
            colors={[
              "rgba(223,174,69,0)",
              "rgba(223,174,69,0.8)",
              "rgba(223,174,69,0)",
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
                    color="#F3C75F"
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
                  size={21}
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
                  size={13}
                  color={GOLD}
                  strokeWidth={2}
                />
                <Text style={styles.trustText}>
                  {content.verifiedPandits}
                </Text>
              </View>

              <View style={styles.trustBadge}>
                <Star
                  size={12}
                  color={GOLD}
                  fill={GOLD}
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
                      color="#F3C75F"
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

                <View style={styles.cardButton}>
                  <Text
                    style={styles.cardButtonText}
                    numberOfLines={2}
                  >
                    {content.bookOnline}
                  </Text>
                  <ArrowRight
                    size={14}
                    color="#F3C75F"
                    strokeWidth={2.3}
                  />
                </View>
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
                      color="#F3C75F"
                      strokeWidth={1.8}
                    />
                  </View>

                  <View style={styles.badge}>
                    <Sparkles
                      size={9}
                      color="#F3C75F"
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

                <View style={styles.cardButton}>
                  <Text
                    style={styles.cardButtonText}
                    numberOfLines={2}
                  >
                    {content.bookOffline}
                  </Text>
                  <ArrowRight
                    size={14}
                    color="#F3C75F"
                    strokeWidth={2.3}
                  />
                </View>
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
  },

  panel: {
    overflow: "hidden",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.32)",
    backgroundColor: "#080D16",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 22,
    elevation: 7,
  },

  backgroundImage: {
    width: "100%",
  },

  backgroundImageStyle: {
    opacity: 0.36,
  },

  panelContent: {
    padding: 17,
    paddingTop: 21,
    paddingBottom: 17,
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
    backgroundColor: "rgba(223,174,69,0.055)",
  },

  topAccent: {
    position: "absolute",
    top: 0,
    left: "15%",
    width: "70%",
    height: 1,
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
    borderColor: "rgba(223,174,69,0.26)",
    backgroundColor: "rgba(223,174,69,0.09)",
  },

  eyebrowText: {
    color: "#F3C75F",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },

  heading: {
    marginTop: 12,
    color: "#FFFFFF",
    fontSize: 21,
    lineHeight: 29,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  headingAmpersand: {
    color: GOLD,
  },

  headerIcon: {
    width: 43,
    height: 43,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.23)",
    backgroundColor: "rgba(0,0,0,0.32)",
  },

  description: {
    marginTop: 10,
    color: "#A8B0BE",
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
    borderColor: "rgba(255,255,255,0.10)",
    backgroundColor: "rgba(0,0,0,0.32)",
  },

  trustText: {
    color: "#D6DCE5",
    fontSize: 9,
    fontWeight: "600",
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
    borderRadius: 21,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.27)",
    backgroundColor: "rgba(8,17,29,0.94)",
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
    backgroundColor: "rgba(223,174,69,0.09)",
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
    borderColor: "rgba(223,174,69,0.30)",
    backgroundColor: "rgba(223,174,69,0.10)",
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
    borderColor: "rgba(223,174,69,0.23)",
    backgroundColor: "rgba(223,174,69,0.08)",
  },

  liveDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#F3C75F",
  },

  badgeText: {
    flexShrink: 1,
    color: "#F3C75F",
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 0.35,
  },

  cardTitle: {
    marginTop: 14,
    color: "#FFFFFF",
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "800",
  },

  cardDescription: {
    minHeight: 76,
    marginTop: 6,
    color: "#A3ADBC",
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
    borderColor: "rgba(223,174,69,0.30)",
    backgroundColor: "rgba(223,174,69,0.09)",
  },

  cardButtonText: {
    flex: 1,
    color: "#F3C75F",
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
    backgroundColor: "rgba(255,255,255,0.12)",
  },

  bottomNote: {
    color: "#858D9B",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1,
    textAlign: "center",
  },
});
