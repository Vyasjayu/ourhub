
import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Star,
  ArrowUpRight,
  CalendarCheck,
  Sparkles,
  ShieldCheck,
} from "lucide-react-native";

type TrendingPoojasProps = {
  language?: "en" | "hi";
};

type PoojaItem = {
  id: number;
  name: string;
  hindiName: string;
  subtitle: string;
  hindiSubtitle: string;
  image: number;
  rating: string;
  reviews: string;
  hindiReviews: string;
  slug: string;
  type: "online" | "offline";
  tag: string;
  hindiTag: string;
};

const trendingPoojas: PoojaItem[] = [
  {
    id: 1,
    name: "Ganesh Pooja",
    hindiName: "गणेश पूजा",
    subtitle: "For new beginnings",
    hindiSubtitle: "नई शुरुआत के लिए",
    image: require("../../../assets/images/pooja/ganesh.jpg"),
    rating: "4.9",
    reviews: "1.2k+",
    hindiReviews: "1.2k+",
    slug: "ganesh-pooja",
    type: "online",
    tag: "MOST POPULAR",
    hindiTag: "सबसे लोकप्रिय",
  },
  {
    id: 2,
    name: "Satyanarayan Pooja",
    hindiName: "सत्यनारायण पूजा",
    subtitle: "For peace & prosperity",
    hindiSubtitle: "सुख-शांति और समृद्धि के लिए",
    image: require("../../../assets/images/pooja/satyanarayan.jpg"),
    rating: "4.8",
    reviews: "950+",
    hindiReviews: "950+",
    slug: "satyanarayan-pooja",
    type: "online",
    tag: "DEVOTEE FAVOURITE",
    hindiTag: "भक्तों की पसंद",
  },
  {
    id: 3,
    name: "Mahamrityunjaya Jaap",
    hindiName: "महामृत्युंजय जाप",
    subtitle: "For health & well-being",
    hindiSubtitle: "स्वास्थ्य और कल्याण के लिए",
    image: require("../../../assets/images/pooja/shiva.jpg"),
    rating: "5.0",
    reviews: "700+",
    hindiReviews: "700+",
    slug: "mahamrityunjaya-jaap",
    type: "online",
    tag: "TOP RATED",
    hindiTag: "उच्च रेटिंग",
  },
  {
    id: 4,
    name: "Lakshmi Pooja",
    hindiName: "लक्ष्मी पूजा",
    subtitle: "For abundance & fortune",
    hindiSubtitle: "धन-समृद्धि और सौभाग्य के लिए",
    image: require("../../../assets/images/pooja/lakshmi.jpg"),
    rating: "4.9",
    reviews: "850+",
    hindiReviews: "850+",
    slug: "lakshmi-pooja",
    type: "offline",
    tag: "AUSPICIOUS",
    hindiTag: "शुभ अवसर",
  },
];

export default function TrendingPoojas({
  language = "en",
}: TrendingPoojasProps) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isHindi = language === "hi";

  const cardWidth = Math.min(width * 0.73, 290);

  // Existing dynamic pooja booking screen ko open karein.
  const openPoojaBooking = (pooja: PoojaItem) => {
    router.push({
      pathname: "/pooja/booking",
      params: {
        slug: pooja.slug,
        pooja: pooja.name,
        hindi: pooja.hindiName,
        type: pooja.type,
      },
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headingLeft}>
          <View style={styles.headingIcon}>
            <Sparkles size={18} color="#F4C542" />
          </View>

          <View style={styles.headingText}>
            <Text style={styles.eyebrow}>
              {isHindi ? "अपने अनुष्ठान खोजें" : "DISCOVER YOUR RITUAL"}
            </Text>

            <Text style={styles.heading}>
              {isHindi ? "लोकप्रिय पूजाएँ" : "Trending Poojas"}
            </Text>

            <Text style={styles.subtitle}>
              {isHindi
                ? "हर अवसर के लिए पवित्र पूजा-पाठ"
                : "Sacred rituals for every occasion"}
            </Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push("/pooja" as any)}
          hitSlop={8}
          style={({ pressed }) => [
            styles.viewAllButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.viewAllText}>
            {isHindi ? "सभी देखें" : "View all"}
          </Text>
          <ArrowUpRight size={15} color="#F4C542" />
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        decelerationRate="fast"
      >
        {trendingPoojas.map((pooja) => (
          <Pressable
            key={pooja.id}
            accessibilityRole="button"
            accessibilityLabel={
              isHindi ? pooja.hindiName : pooja.name
            }
            onPress={() => openPoojaBooking(pooja)}
            style={({ pressed }) => [
              styles.card,
              { width: cardWidth },
              pressed && styles.cardPressed,
            ]}
          >
            <View style={styles.imageContainer}>
              <Image
                source={pooja.image}
                style={styles.image}
                resizeMode="cover"
              />

              <View style={styles.imageOverlay} />

              <View style={styles.tag}>
                <Sparkles size={10} color="#F4C542" />
                <Text style={styles.tagText}>
                  {isHindi ? pooja.hindiTag : pooja.tag}
                </Text>
              </View>

              <View style={styles.ratingBadge}>
                <Star
                  size={12}
                  color="#F4C542"
                  fill="#F4C542"
                />
                <Text style={styles.ratingText}>{pooja.rating}</Text>
              </View>

              <View style={styles.imageCaption}>
                <Text style={styles.imageCaptionText}>
                  {isHindi
                    ? "OURHUB धार्मिक सेवाएँ"
                    : "OURHUB SACRED SERVICES"}
                </Text>
              </View>
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.poojaName} numberOfLines={1}>
                {isHindi ? pooja.hindiName : pooja.name}
              </Text>

              <Text style={styles.poojaSubtitle} numberOfLines={2}>
                {isHindi ? pooja.hindiSubtitle : pooja.subtitle}
              </Text>

              <View style={styles.metaRow}>
                <View style={styles.bookingInfo}>
                  <View style={styles.metaIcon}>
                    <CalendarCheck size={13} color="#F4C542" />
                  </View>

                  <Text style={styles.bookingText}>
                    {isHindi
                      ? `${pooja.hindiReviews} बुकिंग`
                      : `${pooja.reviews} bookings`}
                  </Text>
                </View>

                <View style={styles.verified}>
                  <ShieldCheck size={13} color="#72D6A0" />
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.bottomRow}>
                <View style={styles.priceContainer}>
                  <Text style={styles.priceLabel}>
                    {isHindi ? "सेवा" : "SERVICE"}
                  </Text>

                  <Text style={styles.priceValue}>
                    {isHindi ? "कीमत पूछें" : "Request price"}
                  </Text>
                </View>

                <Pressable
                  accessibilityRole="button"
                  onPress={() => openPoojaBooking(pooja)}
                  style={({ pressed }) => [
                    styles.bookButton,
                    pressed && styles.bookButtonPressed,
                  ]}
                >
                  <Text style={styles.bookButtonText}>
                    {isHindi ? "बुक करें" : "Book"}
                  </Text>
                  <ArrowUpRight size={15} color="#111827" />
                </Pressable>
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.scrollHint}>
        <View style={styles.hintLine} />
        <Text style={styles.hintText}>
          {isHindi ? "देखने के लिए स्वाइप करें" : "SWIPE TO EXPLORE"}
        </Text>
        <View style={styles.hintLine} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
  },
  header: {
    paddingHorizontal: 16,
    marginBottom: 19,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 11,
  },
  headingIcon: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: "#182437",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.30)",
    alignItems: "center",
    justifyContent: "center",
  },
  headingText: {
    flex: 1,
  },
  eyebrow: {
    color: "#D5B75E",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 3,
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: "#92A0B4",
    fontSize: 11,
    marginTop: 4,
    lineHeight: 17,
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginLeft: 8,
    paddingVertical: 10,
  },
  viewAllText: {
    color: "#F4C542",
    fontSize: 12,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.65,
  },
  scrollContent: {
    paddingLeft: 16,
    paddingRight: 16,
    gap: 15,
    paddingBottom: 9,
  },
  card: {
    borderRadius: 23,
    overflow: "hidden",
    backgroundColor: "#0B1728",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.09)",
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.985 }],
  },
  imageContainer: {
    height: 178,
    width: "100%",
    position: "relative",
    overflow: "hidden",
    backgroundColor: "#101C2C",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(4,10,20,0.10)",
  },
  tag: {
    position: "absolute",
    top: 12,
    left: 12,
    maxWidth: "76%",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: "rgba(5,11,20,0.88)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.28)",
  },
  tagText: {
    color: "#F4D985",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.3,
    flexShrink: 1,
  },
  ratingBadge: {
    position: "absolute",
    right: 12,
    top: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: "rgba(5,11,20,0.90)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.25)",
  },
  ratingText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },
  imageCaption: {
    position: "absolute",
    left: 12,
    bottom: 11,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: "rgba(5,11,20,0.66)",
  },
  imageCaptionText: {
    color: "#FFFFFF",
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
  cardContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 13,
  },
  poojaName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  poojaSubtitle: {
    color: "#94A3B8",
    fontSize: 11,
    marginTop: 5,
    lineHeight: 17,
    minHeight: 34,
  },
  metaRow: {
    marginTop: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bookingInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    flexShrink: 1,
  },
  metaIcon: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: "rgba(244,197,66,0.09)",
    alignItems: "center",
    justifyContent: "center",
  },
  bookingText: {
    color: "#B1BDCC",
    fontSize: 11,
    fontWeight: "600",
    flexShrink: 1,
  },
  verified: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: "rgba(114,214,160,0.09)",
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    marginTop: 13,
    marginBottom: 12,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  priceContainer: {
    flexShrink: 1,
  },
  priceLabel: {
    color: "#8291A5",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.1,
  },
  priceValue: {
    color: "#F4D985",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 4,
  },
  bookButton: {
    minWidth: 91,
    minHeight: 39,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "#F4C542",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  bookButtonPressed: {
    backgroundColor: "#E7B52D",
  },
  bookButtonText: {
    color: "#111827",
    fontSize: 12,
    fontWeight: "800",
  },
  scrollHint: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 8,
  },
  hintLine: {
    width: 24,
    height: 1,
    backgroundColor: "rgba(244,197,66,0.25)",
  },
  hintText: {
    color: "#64748B",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },
});
