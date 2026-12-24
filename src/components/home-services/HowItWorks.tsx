import React from "react";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

import {
  CalendarDays,
  CheckCircle2,
  Home,
  UserCheck,
  ChevronRight,
  Sparkles,
} from "lucide-react-native";

// --------------------------------------------------
// COLORS
// --------------------------------------------------

const C = {
  background: "#FFFFFF",
  card: "#FFFFFF",
  navy: "#172F4B",
  navyLight: "#263F5C",
  gold: "#C49332",
  goldLight: "#D6A63A",
  goldSoft: "#FBF5E9",
  text: "#263449",
  muted: "#718096",
  border: "#E8EDF3",
  line: "#E7D8B7",
};

// --------------------------------------------------
// STEPS
// --------------------------------------------------

const steps = [
  {
    id: 1,
    title: "Choose",
    subtitle: "Your Service",
    description: "Find the right service",
    icon: Home,
  },
  {
    id: 2,
    title: "Book",
    subtitle: "A Time",
    description: "Pick a convenient slot",
    icon: CalendarDays,
  },
  {
    id: 3,
    title: "Meet",
    subtitle: "Your Expert",
    description: "Connect with a pro",
    icon: UserCheck,
  },
  {
    id: 4,
    title: "Enjoy",
    subtitle: "The Service",
    description: "Relax, we handle it",
    icon: CheckCircle2,
  },
];

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function HowItWorks() {
  const { width } = useWindowDimensions();

  const compact = width < 360;

  return (
    <View style={styles.container}>

      {/* SECTION HEADING */}

      <View style={styles.headingRow}>
        <View style={styles.headingIcon}>
          <Sparkles
            size={18}
            color={C.gold}
            strokeWidth={1.9}
          />
        </View>

        <View style={styles.headingText}>
          <Text style={styles.heading}>
            How It Works
          </Text>

          <Text style={styles.subheading}>
            Great service in 4 simple steps
          </Text>
        </View>

        <View style={styles.stepBadge}>
          <Text style={styles.stepBadgeText}>
            4 STEPS
          </Text>
        </View>
      </View>

      {/* STEPS CARD */}

      <View style={styles.card}>

        <View style={styles.topGlow} />

        <View style={styles.stepsRow}>
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <React.Fragment key={step.id}>

                <View style={styles.step}>

                  {/* ICON */}

                  <View style={styles.iconOuter}>
                    <View style={styles.iconCircle}>
                      <Icon
                        size={compact ? 19 : 22}
                        color={C.gold}
                        strokeWidth={1.9}
                      />
                    </View>
                  </View>

                  {/* NUMBER */}

                  <View style={styles.numberBadge}>
                    <Text style={styles.numberText}>
                      {String(step.id).padStart(2, "0")}
                    </Text>
                  </View>

                  {/* TITLE */}

                  <Text
                    style={[
                      styles.stepTitle,
                      compact && styles.compactTitle,
                    ]}
                    numberOfLines={1}
                  >
                    {step.title}
                  </Text>

                  <Text
                    style={[
                      styles.stepSubtitle,
                      compact && styles.compactSubtitle,
                    ]}
                    numberOfLines={2}
                  >
                    {step.subtitle}
                  </Text>

                </View>

                {/* CONNECTOR */}

                {!isLast && (
                  <View style={styles.connector}>
                    <View style={styles.connectorLine} />

                    <ChevronRight
                      size={15}
                      color={C.gold}
                      strokeWidth={2.2}
                    />
                  </View>
                )}

              </React.Fragment>
            );
          })}
        </View>

        {/* BOTTOM INFORMATION */}

        <View style={styles.bottomInfo}>

          <View style={styles.bottomIcon}>
            <CheckCircle2
              size={16}
              color={C.gold}
              strokeWidth={2}
            />
          </View>

          <Text style={styles.bottomText}>
            Simple booking. Trusted professionals. Hassle-free service.
          </Text>

        </View>

      </View>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({

  container: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 8,
    backgroundColor: C.background,
  },

  // HEADING

  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  headingIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.goldSoft,
    borderWidth: 1,
    borderColor: "#F0E2C4",
  },

  headingText: {
    flex: 1,
    marginLeft: 11,
  },

  heading: {
    color: C.navy,
    fontSize: 17,
    fontWeight: "900",
    letterSpacing: -0.35,
  },

  subheading: {
    color: C.muted,
    fontSize: 10,
    marginTop: 3,
    fontWeight: "500",
  },

  stepBadge: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: C.goldSoft,
    borderWidth: 1,
    borderColor: "#F0E2C4",
  },

  stepBadgeText: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.6,
  },

  // MAIN CARD

  card: {
    position: "relative",
    overflow: "hidden",
    paddingTop: 21,
    paddingBottom: 14,
    paddingHorizontal: 10,
    borderRadius: 22,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,

    shadowColor: C.navy,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.055,
    shadowRadius: 12,
    elevation: 2,
  },

  topGlow: {
    position: "absolute",
    top: 0,
    left: "18%",
    right: "18%",
    height: 2,
    backgroundColor: C.goldLight,
    opacity: 0.65,
  },

  // STEPS

  stepsRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  step: {
    flex: 1,
    alignItems: "center",
    minWidth: 0,
  },

  // ICON CIRCLE

  iconOuter: {
    width: 55,
    height: 55,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.goldSoft,
    borderWidth: 1,
    borderColor: "#F0E2C4",
  },

  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F3E6CA",
  },

  // NUMBER BADGE

  numberBadge: {
    minWidth: 24,
    height: 18,
    paddingHorizontal: 5,
    marginTop: -7,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 7,
    backgroundColor: C.goldLight,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  numberText: {
    color: "#FFFFFF",
    fontSize: 8,
    fontWeight: "900",
  },

  // LABELS

  stepTitle: {
    marginTop: 9,
    color: C.navy,
    fontSize: 11,
    fontWeight: "900",
    textAlign: "center",
  },

  compactTitle: {
    fontSize: 10,
  },

  stepSubtitle: {
    marginTop: 3,
    color: C.gold,
    fontSize: 9,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 13,
  },

  compactSubtitle: {
    fontSize: 8,
  },

  // CONNECTOR

  connector: {
    width: 15,
    height: 55,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginHorizontal: 1,
  },

  connectorLine: {
    position: "absolute",
    left: -3,
    right: -3,
    top: 27,
    height: 1,
    backgroundColor: C.line,
  },

  // BOTTOM INFO

  bottomInfo: {
    marginTop: 20,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: C.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  bottomIcon: {
    marginRight: 7,
  },

  bottomText: {
    flexShrink: 1,
    color: C.muted,
    fontSize: 9,
    lineHeight: 14,
    fontWeight: "600",
    textAlign: "center",
  },

});