
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useRouter } from "expo-router";
import type { LucideIcon } from "lucide-react-native";

import {
  ChevronDown,
  ChevronRight,
  Droplets,
  Paintbrush,
  Search,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Wrench,
  Zap,
  X,
  Trees,
  WashingMachine,
  Hammer,
  House,
  Fan,
} from "lucide-react-native";

import {
  serviceCategories,
  type ServiceCategory,
  type ServiceItem,
} from "../../data/home-services";

interface AllServicesSheetProps {
  open: boolean;
  onClose: () => void;
  onSelectCategory?: (categoryId: string) => void;
  onSelectService?: (
    categoryId: string,
    serviceId: string,
    serviceName: string
  ) => void;
}

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const SHEET_HEIGHT = Math.min(SCREEN_HEIGHT * 0.88, 780);

const C = {
  bg: "#080A0D",
  card: "#11151B",
  cardDark: "#0C1015",
  gold: "#DFAE45",
  goldLight: "#F3C75F",
  white: "#FFFFFF",
  muted: "#8D97A6",
  border: "rgba(255,255,255,0.075)",
};

type CategoryIconMap = Record<string, LucideIcon>;

const categoryIcons: CategoryIconMap = {
  ac: Snowflake,
  cleaning: Sparkles,
  "cleaning-pest": Sparkles,
  plumbing: Droplets,
  electrical: Zap,
  appliance: WashingMachine,
  carpentry: Hammer,
  painting: Paintbrush,
  sanitization: ShieldCheck,
  "water-purifier": Droplets,
  "chimney-hob": Fan,
  "bathroom-fittings": Droplets,
  waterproofing: ShieldCheck,
  gardening: Trees,
  "doors-windows": House,
  "home-maintenance": Wrench,
  laundry: WashingMachine,
};

const shortNames: Record<string, string> = {
  ac: "AC Repair",
  cleaning: "Cleaning",
  "cleaning-pest": "Cleaning & Pest",
  plumbing: "Plumbing",
  electrical: "Electrical",
  appliance: "Appliances",
  carpentry: "Carpentry",
  painting: "Painting",
  sanitization: "Sanitization",
  "water-purifier": "Water Purifier",
  "chimney-hob": "Chimney & Hob",
  "bathroom-fittings": "Bathroom",
  waterproofing: "Waterproofing",
  gardening: "Gardening",
  "doors-windows": "Doors & Windows",
  "home-maintenance": "Home Maintenance",
  laundry: "Laundry",
};

export default function AllServicesSheet({
  open,
  onClose,
  onSelectCategory,
  onSelectService,
}: AllServicesSheetProps) {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    null
  );
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set()
  );

  const slideY = useRef(new Animated.Value(SHEET_HEIGHT)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const closing = useRef(false);

  const totalServices = useMemo(
    () =>
      serviceCategories.reduce(
        (total, category) => total + category.services.length,
        0
      ),
    []
  );

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    return serviceCategories
      .filter((category) =>
        selectedCategory ? category.id === selectedCategory : true
      )
      .map((category) => {
        if (!query) return category;

        const categoryMatches =
          category.name.toLowerCase().includes(query) ||
          category.shortName.toLowerCase().includes(query);

        if (categoryMatches) return category;

        const matchingServices = category.services.filter((service) => {
          return (
            service.name.toLowerCase().includes(query) ||
            (service.description ?? "").toLowerCase().includes(query)
          );
        });

        return {
          ...category,
          services: matchingServices,
        };
      })
      .filter((category) => category.services.length > 0);
  }, [search, selectedCategory]);

  const visibleServiceCount = useMemo(
    () =>
      filteredCategories.reduce(
        (total, category) => total + category.services.length,
        0
      ),
    [filteredCategories]
  );

  useEffect(() => {
    if (!open) {
      closing.current = false;
      return;
    }

    closing.current = false;

    slideY.setValue(SHEET_HEIGHT);
    backdropOpacity.setValue(0);

    Animated.parallel([
      Animated.spring(slideY, {
        toValue: 0,
        damping: 25,
        stiffness: 190,
        mass: 0.85,
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();
  }, [open, slideY, backdropOpacity]);

  useEffect(() => {
    if (!open || !search.trim()) return;

    setExpandedCategories((current) => {
      const next = new Set(current);

      filteredCategories.forEach((category) => {
        next.add(category.id);
      });

      return next;
    });
  }, [open, search, filteredCategories]);

  const closeSheet = (afterClose?: () => void) => {
    if (closing.current) return;

    closing.current = true;
    Keyboard.dismiss();

    Animated.parallel([
      Animated.timing(slideY, {
        toValue: SHEET_HEIGHT,
        duration: 210,
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (!finished) {
        closing.current = false;
        return;
      }

      setSearch("");
      setSelectedCategory(null);
      setExpandedCategories(new Set());

      onClose();

      if (afterClose) {
        requestAnimationFrame(afterClose);
      }
    });
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((current) => {
      const next = new Set(current);

      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }

      return next;
    });
  };

  const selectFilter = (categoryId: string | null) => {
    setSelectedCategory(categoryId);

    if (categoryId) {
      setExpandedCategories((current) => {
        const next = new Set(current);
        next.add(categoryId);
        return next;
      });
    }
  };

  const handleServiceClick = (
    categoryId: string,
    service: ServiceItem
  ) => {
    closeSheet(() => {
      onSelectService?.(categoryId, service.id, service.name);

      router.push({
        pathname: "/services/[serviceId]/book",
        params: {
          serviceId: service.id,
          serviceName: service.name,
          categoryId,
        },
      } as never);
    });
  };

  const handleCategorySelect = (categoryId: string) => {
    closeSheet(() => {
      onSelectCategory?.(categoryId);
    });
  };

  const clearFilters = () => {
    Keyboard.dismiss();
    setSearch("");
    setSelectedCategory(null);
    setExpandedCategories(new Set());
  };

  const renderCategory = ({ item }: { item: ServiceCategory }) => {
    const Icon: LucideIcon = categoryIcons[item.id] ?? Wrench;
    const expanded = expandedCategories.has(item.id);

    return (
      <View style={styles.categoryCard}>
        <View style={styles.categoryHeader}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${expanded ? "Collapse" : "Expand"} ${item.name}`}
            onPress={() => toggleCategory(item.id)}
            style={({ pressed }) => [
              styles.categoryMain,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.categoryIcon}>
              <Icon
                size={23}
                color={C.goldLight}
                strokeWidth={1.8}
              />
            </View>

            <View style={styles.categoryInfo}>
              <Text numberOfLines={2} style={styles.categoryTitle}>
                {item.name}
              </Text>

              <Text style={styles.categorySubtitle}>
                {item.services.length} services available
              </Text>
            </View>

            <View
              style={[
                styles.expandButton,
                expanded && styles.expandButtonActive,
              ]}
            >
              <ChevronDown
                size={17}
                color={expanded ? "#111111" : C.muted}
                style={{
                  transform: [
                    { rotate: expanded ? "180deg" : "0deg" },
                  ],
                }}
              />
            </View>
          </Pressable>

          {onSelectCategory && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Select ${item.name} category`}
              onPress={() => handleCategorySelect(item.id)}
              style={({ pressed }) => [
                styles.categorySelectButton,
                pressed && styles.pressed,
              ]}
            >
              <ChevronRight size={18} color={C.goldLight} />
            </Pressable>
          )}
        </View>

        {expanded && (
          <View style={styles.serviceList}>
            {item.services.map((service, index) => (
              <Pressable
                key={service.id}
                accessibilityRole="button"
                accessibilityLabel={`Book ${service.name}`}
                onPress={() => handleServiceClick(item.id, service)}
                style={({ pressed }) => [
                  styles.serviceRow,
                  index === item.services.length - 1 &&
                    styles.lastServiceRow,
                  pressed && styles.servicePressed,
                ]}
              >
                <View style={styles.serviceIcon}>
                  <Wrench
                    size={14}
                    color={C.goldLight}
                    strokeWidth={1.8}
                  />
                </View>

                <View style={styles.serviceInfo}>
                  <Text numberOfLines={2} style={styles.serviceName}>
                    {service.name}
                  </Text>

                  <Text
                    numberOfLines={2}
                    style={styles.serviceDescription}
                  >
                    {service.description ?? "Professional home service"}
                  </Text>
                </View>

                <ChevronRight size={17} color="#697383" />
              </Pressable>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <Modal
      visible={open}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={() => closeSheet()}
    >
      <View style={styles.modalRoot}>
        <Animated.View
          pointerEvents="box-none"
          style={[
            StyleSheet.absoluteFill,
            { opacity: backdropOpacity },
          ]}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close services sheet"
            onPress={() => closeSheet()}
            style={styles.backdrop}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.sheet,
            {
              transform: [{ translateY: slideY }],
            },
          ]}
        >
          <View style={styles.handleArea}>
            <View style={styles.handle} />
          </View>

          <View style={styles.sheetHeader}>
            <View style={styles.headingIcon}>
              <Sparkles size={21} color={C.goldLight} />
            </View>

            <View style={styles.headerText}>
              <View style={styles.titleRow}>
                <Text style={styles.sheetTitle}>All Services</Text>

                <View style={styles.totalBadge}>
                  <Text style={styles.totalBadgeText}>
                    {totalServices}
                  </Text>
                </View>
              </View>

              <Text style={styles.sheetSubtitle}>
                Trusted experts for your everyday needs
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close"
              hitSlop={8}
              onPress={() => closeSheet()}
              style={({ pressed }) => [
                styles.closeButton,
                pressed && styles.pressed,
              ]}
            >
              <X size={20} color={C.white} />
            </Pressable>
          </View>

          <View style={styles.searchContainer}>
            <Search size={19} color={C.goldLight} />

            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search AC, plumbing, cleaning..."
              placeholderTextColor="#697383"
              style={styles.searchInput}
              returnKeyType="search"
              autoCorrect={false}
              autoCapitalize="none"
              selectionColor={C.goldLight}
              accessibilityLabel="Search services"
            />

            {search.length > 0 && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                onPress={() => setSearch("")}
                hitSlop={8}
                style={styles.clearButton}
              >
                <X size={16} color="#A8B0BC" />
              </Pressable>
            )}
          </View>

          <View style={styles.filterSection}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={styles.filterContent}
            >
              <Pressable
                onPress={() => selectFilter(null)}
                style={[
                  styles.filterChip,
                  selectedCategory === null && styles.filterChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    selectedCategory === null && styles.filterTextActive,
                  ]}
                >
                  All
                </Text>
              </Pressable>

              {serviceCategories.map((category) => {
                const Icon: LucideIcon =
                  categoryIcons[category.id] ?? Wrench;

                const active = selectedCategory === category.id;

                return (
                  <Pressable
                    key={category.id}
                    onPress={() =>
                      selectFilter(active ? null : category.id)
                    }
                    style={[
                      styles.filterChip,
                      active && styles.filterChipActive,
                    ]}
                  >
                    <Icon
                      size={14}
                      color={active ? "#111111" : "#A0A9B6"}
                      strokeWidth={1.8}
                    />

                    <Text
                      numberOfLines={1}
                      style={[
                        styles.filterText,
                        active && styles.filterTextActive,
                      ]}
                    >
                      {shortNames[category.id] ?? category.shortName}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          <View style={styles.resultHeader}>
            <View style={styles.resultTextGroup}>
              <Text style={styles.resultTitle}>
                {search.trim()
                  ? "Search Results"
                  : selectedCategory
                    ? "Selected Category"
                    : "Explore Categories"}
              </Text>

              <Text style={styles.resultSubtitle}>
                Find the right expert for your home
              </Text>
            </View>

            <View style={styles.resultCountBadge}>
              <Text style={styles.resultCount}>
                {visibleServiceCount}
              </Text>

              <Text style={styles.resultCountLabel}>services</Text>
            </View>
          </View>

          <FlatList
            data={filteredCategories}
            keyExtractor={(item) => item.id}
            renderItem={renderCategory}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.categoryList}
            initialNumToRender={8}
            keyboardDismissMode="on-drag"
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <View style={styles.emptyIcon}>
                  <Search size={27} color="#687384" />
                </View>

                <Text style={styles.emptyTitle}>No service found</Text>

                <Text style={styles.emptyText}>
                  Try another keyword or explore all categories.
                </Text>

                <Pressable
                  onPress={clearFilters}
                  style={({ pressed }) => [
                    styles.resetButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.resetButtonText}>
                    Clear Filters
                  </Text>
                </Pressable>
              </View>
            }
          />

          <View style={styles.bottomSpace} />
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "transparent",
  },

  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0,0,0,0.78)",
  },

  sheet: {
    width: "100%",
    maxWidth: 480,
    height: SHEET_HEIGHT,
    alignSelf: "center",
    backgroundColor: C.bg,
    borderTopLeftRadius: 29,
    borderTopRightRadius: 29,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "rgba(223,174,69,0.25)",
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOpacity: 0.55,
    shadowRadius: 25,
    shadowOffset: { width: 0, height: -10 },
    elevation: 24,
  },

  handleArea: {
    height: 25,
    alignItems: "center",
    justifyContent: "center",
  },

  handle: {
    width: 44,
    height: 4,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.22)",
  },

  sheetHeader: {
    paddingHorizontal: 18,
    paddingBottom: 15,
    flexDirection: "row",
    alignItems: "center",
  },

  headingIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.09)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.2)",
  },

  headerText: {
    flex: 1,
    marginLeft: 11,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  sheetTitle: {
    color: C.white,
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  totalBadge: {
    minWidth: 27,
    height: 22,
    marginLeft: 8,
    paddingHorizontal: 7,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.12)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.25)",
  },

  totalBadgeText: {
    color: C.goldLight,
    fontSize: 10,
    fontWeight: "900",
  },

  sheetSubtitle: {
    marginTop: 4,
    color: C.muted,
    fontSize: 10,
    fontWeight: "500",
  },

  closeButton: {
    width: 39,
    height: 39,
    marginLeft: 10,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#171B21",
    borderWidth: 1,
    borderColor: C.border,
  },

  pressed: {
    opacity: 0.72,
  },

  searchContainer: {
    height: 52,
    marginHorizontal: 18,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.17)",
  },

  searchInput: {
    flex: 1,
    height: "100%",
    marginLeft: 9,
    color: C.white,
    fontSize: 12,
    paddingVertical: 0,
  },

  clearButton: {
    width: 30,
    height: 30,
    marginLeft: 6,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.05)",
  },

  filterSection: {
    marginTop: 13,
  },

  filterContent: {
    paddingHorizontal: 18,
    alignItems: "center",
  },

  filterChip: {
    minHeight: 35,
    marginRight: 8,
    paddingHorizontal: 12,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
  },

  filterChipActive: {
    backgroundColor: C.goldLight,
    borderColor: C.goldLight,
  },

  filterText: {
    marginLeft: 5,
    color: "#A0A9B6",
    fontSize: 10,
    fontWeight: "800",
  },

  filterTextActive: {
    color: "#111111",
  },

  resultHeader: {
    paddingHorizontal: 19,
    paddingTop: 17,
    paddingBottom: 9,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  resultTextGroup: {
    flex: 1,
    marginRight: 8,
  },

  resultTitle: {
    color: C.white,
    fontSize: 13,
    fontWeight: "900",
  },

  resultSubtitle: {
    color: "#737E8E",
    marginTop: 4,
    fontSize: 9,
  },

  resultCountBadge: {
    minWidth: 65,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "rgba(223,174,69,0.08)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.17)",
  },

  resultCount: {
    color: C.goldLight,
    fontSize: 13,
    fontWeight: "900",
  },

  resultCountLabel: {
    color: "#A7AEB8",
    fontSize: 8,
    marginTop: 1,
  },

  categoryList: {
    paddingHorizontal: 17,
    paddingTop: 4,
    paddingBottom: 15,
  },

  categoryCard: {
    marginBottom: 10,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
  },

  categoryHeader: {
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 11,
    paddingRight: 9,
  },

  categoryMain: {
    flex: 1,
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
  },

  categoryIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.075)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.18)",
  },

  categoryInfo: {
    flex: 1,
    marginLeft: 11,
    marginRight: 8,
  },

  categoryTitle: {
    color: C.white,
    fontSize: 12,
    fontWeight: "900",
  },

  categorySubtitle: {
    color: "#808A99",
    marginTop: 5,
    fontSize: 9,
    fontWeight: "500",
  },

  expandButton: {
    width: 31,
    height: 31,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.045)",
  },

  expandButtonActive: {
    backgroundColor: C.goldLight,
  },

  categorySelectButton: {
    width: 31,
    height: 39,
    marginLeft: 5,
    alignItems: "center",
    justifyContent: "center",
    borderLeftWidth: 1,
    borderLeftColor: C.border,
  },

  serviceList: {
    backgroundColor: C.cardDark,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },

  serviceRow: {
    minHeight: 61,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.045)",
  },

  lastServiceRow: {
    borderBottomWidth: 0,
  },

  servicePressed: {
    backgroundColor: "rgba(223,174,69,0.07)",
  },

  serviceIcon: {
    width: 31,
    height: 31,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.07)",
  },

  serviceInfo: {
    flex: 1,
    marginLeft: 10,
    marginRight: 7,
  },

  serviceName: {
    color: "#F1F3F6",
    fontSize: 11,
    fontWeight: "700",
  },

  serviceDescription: {
    color: "#798392",
    fontSize: 9,
    marginTop: 4,
  },

  emptyState: {
    minHeight: 260,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },

  emptyIcon: {
    width: 62,
    height: 62,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
  },

  emptyTitle: {
    marginTop: 14,
    color: C.white,
    fontSize: 15,
    fontWeight: "900",
  },

  emptyText: {
    marginTop: 6,
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    textAlign: "center",
  },

  resetButton: {
    marginTop: 15,
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 13,
    backgroundColor: "rgba(223,174,69,0.1)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.24)",
  },

  resetButtonText: {
    color: C.goldLight,
    fontSize: 10,
    fontWeight: "900",
  },

  bottomSpace: {
    height: 12,
  },
});
