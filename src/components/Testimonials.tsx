
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

import {
  Star,
  Quote,
  MapPin,
  MessageSquareQuote,
} from "lucide-react-native";

import { useLanguage } from "@/context/LanguageContext";

// --------------------------------------------------
// PREMIUM WHITE & GOLD THEME
// --------------------------------------------------

const C = {
  background: "#FFFFFF",
  card: "#FFFFFF",
  cardLight: "#FBF8F0",
  gold: "#B88722",
  goldLight: "#D4A63C",
  white: "#FFFFFF",
  text: "#172B45",
  muted: "#7B8797",
  border: "#E8ECF2",
  softGold: "#FBF7EC",
  dot: "#D5DBE4",
  green: "#16865B",
};

// --------------------------------------------------
// TESTIMONIALS
// --------------------------------------------------

const testimonials = [
  {
    id: "1",
    name: "Rahul Sharma",
    city: "Indore",
    image: "https://ourhubservices.com/images/testimonials/user1.jpg",
    service: {
      en: "Pooja Booking",
      hi: "पूजा बुकिंग",
    },
    review: {
      en: "Excellent service! Booking was quick and the pandit arrived on time. Really had a wonderful experience with OurHub.",
      hi: "बेहतरीन सर्विस! बुकिंग बहुत जल्दी हो गई और पंडित जी समय पर पहुंचे। OurHub के साथ बहुत अच्छा अनुभव रहा।",
    },
    rating: 5,
  },
  {
    id: "2",
    name: "Priya Verma",
    city: "Bhopal",
    image: "https://ourhubservices.com/images/testimonials/user2.jpg",
    service: {
      en: "AC Repair",
      hi: "AC रिपेयर",
    },
    review: {
      en: "Booked AC repair through OurHub. The service experience was smooth and the support team was very helpful.",
      hi: "OurHub के जरिए AC रिपेयर बुक किया। सर्विस का अनुभव शानदार रहा और सपोर्ट टीम ने भी बहुत मदद की।",
    },
    rating: 5,
  },
  {
    id: "3",
    name: "Amit Patel",
    city: "Ujjain",
    image: "https://ourhubservices.com/images/testimonials/user3.jpg",
    service: {
      en: "Customer Support",
      hi: "कस्टमर सपोर्ट",
    },
    review: {
      en: "Very smooth experience. The booking process was simple and customer support was excellent.",
      hi: "बहुत शानदार अनुभव रहा। बुकिंग प्रोसेस आसान था और कस्टमर सपोर्ट भी बेहतरीन था।",
    },
    rating: 5,
  },
];

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function Testimonials() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const { width } = useWindowDimensions();

  const listRef = useRef<FlatList<(typeof testimonials)[number]>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const [activeIndex, setActiveIndex] = useState(0);

  const cardWidth = Math.min(width - 40, 370);
  const itemGap = 14;
  const itemWidth = cardWidth + itemGap;
  const sidePadding = Math.max(20, (width - cardWidth) / 2);

  const heading = {
    badge: isHindi ? "ग्राहकों की राय" : "CUSTOMER STORIES",
    title: isHindi
      ? "हमारे ग्राहक क्या कहते हैं?"
      : "What Our Customers Say",
    subtitle: isHindi
      ? "हमारे ग्राहकों के अनुभव ही हमारी पहचान हैं।"
      : "Real experiences that inspire us to serve better.",
    footer: isHindi
      ? "हमारे साथ अपना अनुभव साझा करें"
      : "Share your experience with OurHub",
    footerSub: isHindi
      ? "आपकी राय हमारे लिए महत्वपूर्ण है।"
      : "Your feedback helps us serve you better.",
  };

  // --------------------------------------------------
  // AUTOMATIC SLIDER
  // --------------------------------------------------

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % testimonials.length;

      listRef.current?.scrollToOffset({
        offset: nextIndex * itemWidth,
        animated: true,
      });

      setActiveIndex(nextIndex);
    }, 4500);

    return () => clearInterval(timer);
  }, [activeIndex, itemWidth]);

  // --------------------------------------------------
  // PAGINATION
  // --------------------------------------------------

  const handleScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const nextIndex = Math.round(offsetX / itemWidth);

    setActiveIndex(
      Math.max(0, Math.min(nextIndex, testimonials.length - 1))
    );
  };

  // --------------------------------------------------
  // STAR RATING
  // --------------------------------------------------

  const renderStars = (rating: number) => {
    return (
      <View style={styles.ratingRow}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={13}
            color={index < rating ? C.gold : C.dot}
            fill={index < rating ? C.gold : "transparent"}
            strokeWidth={2}
          />
        ))}
      </View>
    );
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <View style={styles.container}>

      {/* SECTION HEADING */}

      <View style={styles.headingContainer}>
        <View style={styles.headingBadge}>
          <MessageSquareQuote
            size={14}
            color={C.gold}
            strokeWidth={2.2}
          />

          <Text style={styles.badgeText}>
            {heading.badge}
          </Text>
        </View>

        <Text style={styles.title}>
          {heading.title}
        </Text>

        <Text style={styles.subtitle}>
          {heading.subtitle}
        </Text>

        <View style={styles.headingDivider}>
          <View style={styles.dividerLine} />

          <Star
            size={13}
            color={C.gold}
            fill={C.gold}
          />

          <View style={styles.dividerLine} />
        </View>
      </View>

      {/* REVIEW SLIDER */}

      <Animated.FlatList
        ref={listRef}
        data={testimonials}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        snapToInterval={itemWidth}
        decelerationRate="fast"
        disableIntervalMomentum
        bounces={false}
        contentContainerStyle={{
          paddingHorizontal: sidePadding,
        }}
        ItemSeparatorComponent={() => (
          <View style={{ width: itemGap }} />
        )}
        onMomentumScrollEnd={handleScrollEnd}
        onScroll={Animated.event(
          [
            {
              nativeEvent: {
                contentOffset: {
                  x: scrollX,
                },
              },
            },
          ],
          {
            useNativeDriver: true,
          }
        )}
        scrollEventThrottle={16}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 1) * itemWidth,
            index * itemWidth,
            (index + 1) * itemWidth,
          ];

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.96, 1, 0.96],
            extrapolate: "clamp",
          });

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.78, 1, 0.78],
            extrapolate: "clamp",
          });

          return (
            <Animated.View
              style={[
                styles.card,
                {
                  width: cardWidth,
                  transform: [{ scale }],
                  opacity,
                },
              ]}
            >

              {/* CARD TOP */}

              <View style={styles.cardTop}>
                <View style={styles.quoteIcon}>
                  <Quote
                    size={23}
                    color={C.gold}
                    fill="#F2E4C4"
                  />
                </View>

                <View style={styles.ratingBadge}>
                  {renderStars(item.rating)}

                  <Text style={styles.ratingText}>
                    5.0
                  </Text>
                </View>
              </View>

              {/* REVIEW TEXT */}

              <Text style={styles.review}>
                “{item.review[language]}”
              </Text>

              {/* DIVIDER */}

              <View style={styles.cardDivider} />

              {/* CUSTOMER DETAILS */}

              <View style={styles.userRow}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.avatar}
                  accessibilityLabel={`${item.name} profile`}
                />

                <View style={styles.userInfo}>
                  <Text
                    style={styles.userName}
                    numberOfLines={1}
                  >
                    {item.name}
                  </Text>

                  <View style={styles.locationRow}>
                    <MapPin
                      size={11}
                      color={C.gold}
                    />

                    <Text style={styles.city}>
                      {item.city}
                    </Text>
                  </View>
                </View>

                <View style={styles.serviceTag}>
                  <Text
                    style={styles.serviceText}
                    numberOfLines={1}
                  >
                    {item.service[language]}
                  </Text>
                </View>
              </View>

              {/* CARD DECORATION */}

              <View style={styles.cardGlow} />
            </Animated.View>
          );
        }}
      />

      {/* PAGINATION */}

      <View style={styles.pagination}>
        {testimonials.map((item, index) => (
          <View
            key={item.id}
            style={[
              styles.dot,
              activeIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>

      {/* FEEDBACK STRIP */}

      <View style={styles.feedbackStrip}>
        <View style={styles.feedbackIcon}>
          <MessageSquareQuote
            size={19}
            color={C.gold}
          />
        </View>

        <View style={styles.feedbackContent}>
          <Text style={styles.feedbackTitle}>
            {heading.footer}
          </Text>

          <Text style={styles.feedbackSubtitle}>
            {heading.footerSub}
          </Text>
        </View>

        <View style={styles.feedbackStars}>
          <Star
            size={17}
            color={C.gold}
            fill={C.gold}
          />
        </View>
      </View>

    </View>
  );
}

// --------------------------------------------------
// PREMIUM WHITE THEME STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    marginTop: 26,
    marginBottom: 20,
    backgroundColor: C.background,
  },

  // HEADING

  headingContainer: {
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 21,
  },

  headingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 30,
    backgroundColor: C.softGold,
    borderWidth: 1,
    borderColor: "#EBDDBD",
  },

  badgeText: {
    color: C.gold,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
  },

  title: {
    color: C.text,
    fontSize: 23,
    lineHeight: 31,
    fontWeight: "900",
    textAlign: "center",
    marginTop: 12,
    letterSpacing: -0.5,
  },

  subtitle: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 6,
  },

  headingDivider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginTop: 14,
  },

  dividerLine: {
    width: 35,
    height: 1,
    backgroundColor: "#E8D8B5",
  },

  // REVIEW CARD

  card: {
    backgroundColor: C.card,
    borderRadius: 23,
    padding: 18,
    borderWidth: 1,
    borderColor: C.border,
    overflow: "hidden",
    minHeight: 205,

    shadowColor: "#172B45",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 3,
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  quoteIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: C.softGold,
    justifyContent: "center",
    alignItems: "center",
  },

  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 7,
    backgroundColor: "#FFFCF5",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#F0E5CD",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },

  ratingText: {
    color: C.gold,
    fontSize: 11,
    fontWeight: "900",
  },

  review: {
    color: C.text,
    fontSize: 13,
    lineHeight: 22,
    fontWeight: "500",
    marginTop: 15,
    minHeight: 66,
  },

  cardDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 14,
  },

  // CUSTOMER DETAILS

  userRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  avatar: {
    width: 43,
    height: 43,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: C.goldLight,
    backgroundColor: C.cardLight,
  },

  userInfo: {
    flex: 1,
    minWidth: 0,
  },

  userName: {
    color: C.text,
    fontSize: 13,
    fontWeight: "800",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },

  city: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "600",
  },

  serviceTag: {
    maxWidth: 105,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 9,
    backgroundColor: C.softGold,
    borderWidth: 1,
    borderColor: "#EBDDBD",
  },

  serviceText: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "800",
  },

  cardGlow: {
    position: "absolute",
    width: 95,
    height: 95,
    borderRadius: 50,
    backgroundColor: "#FFF9EC",
    top: -55,
    right: -35,
  },

  // PAGINATION

  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
    marginTop: 17,
    marginBottom: 17,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: C.dot,
  },

  activeDot: {
    width: 21,
    backgroundColor: C.gold,
  },

  // FEEDBACK STRIP

  feedbackStrip: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    paddingHorizontal: 13,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8ECF2",
    borderRadius: 16,
    gap: 11,

    shadowColor: "#172B45",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.045,
    shadowRadius: 8,
    elevation: 2,
  },

  feedbackIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: C.softGold,
    justifyContent: "center",
    alignItems: "center",
  },

  feedbackContent: {
    flex: 1,
  },

  feedbackTitle: {
    color: C.text,
    fontSize: 11,
    fontWeight: "800",
  },

  feedbackSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 3,
  },

  feedbackStars: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: C.softGold,
    justifyContent: "center",
    alignItems: "center",
  },
});
