
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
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

const C = {
  background: "#080A0D",
  card: "#11151B",
  gold: "#DFAE45",
  goldLight: "#F3C75F",
  white: "#FFFFFF",
  muted: "#8993A2",
  border: "rgba(223,174,69,0.22)",
};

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

export default function HowItWorks() {
  const { width } = useWindowDimensions();

  const compact = width < 360;

  return (
    <View style={styles.container}>
      {/* Section heading */}
      <View style={styles.headingRow}>
        <View style={styles.headingIcon}>
          <Sparkles
            size={17}
            color={C.goldLight}
            strokeWidth={1.8}
          />
        </View>

        <View style={styles.headingText}>
          <Text style={styles.heading}>How It Works</Text>
          <Text style={styles.subheading}>
            Great service in 4 simple steps
          </Text>
        </View>

        <View style={styles.stepBadge}>
          <Text style={styles.stepBadgeText}>4 STEPS</Text>
        </View>
      </View>

      {/* Steps card */}
      <View style={styles.card}>
        <View style={styles.topGlow} />

        <View style={styles.stepsRow}>
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <React.Fragment key={step.id}>
                <View style={styles.step}>
                  {/* Icon circle */}
                  <View style={styles.iconOuter}>
                    <View style={styles.iconCircle}>
                      <Icon
                        size={compact ? 19 : 22}
                        color={C.goldLight}
                        strokeWidth={1.8}
                      />
                    </View>
                  </View>

                  {/* Step number */}
                  <View style={styles.numberBadge}>
                    <Text style={styles.numberText}>
                      {String(step.id).padStart(2, "0")}
                    </Text>
                  </View>

                  {/* Labels */}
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

                {!isLast && (
                  <View style={styles.connector}>
                    <View style={styles.connectorLine} />
                    <ChevronRight
                      size={15}
                      color={C.gold}
                      strokeWidth={2}
                    />
                  </View>
                )}
              </React.Fragment>
            );
          })}
        </View>

        {/* Bottom information */}
        <View style={styles.bottomInfo}>
          <View style={styles.bottomIcon}>
            <CheckCircle2
              size={15}
              color={C.goldLight}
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

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 8,
  },

  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  headingIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.09)",
    borderWidth: 1,
    borderColor: C.border,
  },

  headingText: {
    flex: 1,
    marginLeft: 11,
  },

  heading: {
    color: C.white,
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
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: "rgba(223,174,69,0.08)",
    borderWidth: 1,
    borderColor: C.border,
  },

  stepBadgeText: {
    color: C.goldLight,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.6,
  },

  card: {
    position: "relative",
    overflow: "hidden",
    paddingTop: 20,
    paddingBottom: 13,
    paddingHorizontal: 10,
    borderRadius: 22,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.16)",
  },

  topGlow: {
    position: "absolute",
    top: 0,
    left: "18%",
    right: "18%",
    height: 1,
    backgroundColor: "rgba(243,199,95,0.55)",
  },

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

  iconOuter: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.055)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.24)",
  },

  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0B0F14",
    borderWidth: 1,
    borderColor: "rgba(243,199,95,0.18)",
  },

  numberBadge: {
    minWidth: 23,
    height: 17,
    paddingHorizontal: 5,
    marginTop: -7,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 7,
    backgroundColor: C.goldLight,
    borderWidth: 2,
    borderColor: C.card,
  },

  numberText: {
    color: "#17120A",
    fontSize: 8,
    fontWeight: "900",
  },

  stepTitle: {
    marginTop: 9,
    color: C.white,
    fontSize: 11,
    fontWeight: "900",
    textAlign: "center",
  },

  compactTitle: {
    fontSize: 10,
  },

  stepSubtitle: {
    marginTop: 3,
    color: C.goldLight,
    fontSize: 9,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 13,
  },

  compactSubtitle: {
    fontSize: 8,
  },

  connector: {
    width: 15,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginHorizontal: 1,
  },

  connectorLine: {
    position: "absolute",
    left: -3,
    right: -3,
    top: 26,
    height: 1,
    backgroundColor: "rgba(223,174,69,0.24)",
  },

  bottomInfo: {
    marginTop: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.065)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  bottomIcon: {
    marginRight: 7,
  },

  bottomText: {
    flexShrink: 1,
    color: "#A0A9B6",
    fontSize: 9,
    lineHeight: 14,
    fontWeight: "500",
    textAlign: "center",
  },
});
