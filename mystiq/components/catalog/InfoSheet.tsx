import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { Perfume } from "../../data/perfumes";
import { useLanguage } from "../../lib/i18n/LanguageProvider";
import { NotesBlock } from "./NotesBlock";

type InfoSheetProps = {
  perfume: Perfume;
  onExpandChange?: (expanded: boolean) => void;
  totalDots: number;
  activeIndex: number;
  onDotPress: (index: number) => void;
};

export function InfoSheet({ perfume, onExpandChange, totalDots, activeIndex, onDotPress }: InfoSheetProps) {
  const { height } = useWindowDimensions();
  const { language, isRTL } = useLanguage();
  const collapsedHeight = Math.max(220, height * 0.28);
  const expandedHeight = Math.max(420, height * 0.8);
  const heightAnim = useRef(new Animated.Value(collapsedHeight)).current;
  const currentHeight = useRef(collapsedHeight);
  const [isExpanded, setIsExpanded] = useState(false);
  const isExpandedRef = useRef(isExpanded);

  // Keep ref in sync with state and notify parent
  useEffect(() => {
    isExpandedRef.current = isExpanded;
    onExpandChange?.(isExpanded);
  }, [isExpanded, onExpandChange]);

  useEffect(() => {
    const id = heightAnim.addListener(({ value }) => {
      currentHeight.current = value;
    });
    return () => {
      heightAnim.removeListener(id);
    };
  }, [heightAnim]);

  // Reset when perfume changes
  useEffect(() => {
    setIsExpanded(false);
    heightAnim.setValue(collapsedHeight);
    currentHeight.current = collapsedHeight;
  }, [perfume.id, collapsedHeight, heightAnim]);

  // Handle dimension changes - intentionally not including isExpanded to avoid loops
  useEffect(() => {
    const target = isExpandedRef.current ? expandedHeight : collapsedHeight;
    heightAnim.setValue(target);
    currentHeight.current = target;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collapsedHeight, expandedHeight]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onMoveShouldSetPanResponder: (_, gesture) =>
          Math.abs(gesture.dy) > 4 && Math.abs(gesture.dy) > Math.abs(gesture.dx),
        onPanResponderGrant: () => {
          heightAnim.stopAnimation();
        },
        onPanResponderMove: (_, gesture) => {
          const wasExpanded = isExpandedRef.current;
          const nextHeight = wasExpanded
            ? expandedHeight - gesture.dy
            : collapsedHeight - gesture.dy;
          const clamped = Math.min(
            Math.max(nextHeight, collapsedHeight),
            expandedHeight
          );
          heightAnim.setValue(clamped);
        },
        onPanResponderRelease: () => {
          const shouldExpand =
            currentHeight.current > (collapsedHeight + expandedHeight) / 2;

          const target = shouldExpand ? expandedHeight : collapsedHeight;
          Animated.spring(heightAnim, {
            toValue: target,
            useNativeDriver: false,
            tension: 120,
            friction: 20,
          }).start(() => {
            setIsExpanded(shouldExpand);
          });
        },
      }),
    [collapsedHeight, expandedHeight, heightAnim]
  );

  const toggleSheet = () => {
    const target = isExpanded ? collapsedHeight : expandedHeight;
    Animated.spring(heightAnim, {
      toValue: target,
      useNativeDriver: false,
      tension: 120,
      friction: 20,
    }).start(() => {
      setIsExpanded(!isExpanded);
    });
  };

  const title = language === "ar" ? perfume.name_ar : perfume.name_en;
  const tagline = language === "ar" ? perfume.tagline_ar : perfume.tagline_en;
  const description =
    language === "ar" ? perfume.description_ar : perfume.description_en;
  const sheetStyle = StyleSheet.flatten([styles.sheet, { height: heightAnim }]);

  return (
    <Animated.View style={sheetStyle} {...panResponder.panHandlers}>
      <View style={styles.dotsContainer}>
        <View style={styles.dots}>
          {Array.from({ length: totalDots }).map((_, dotIndex) => (
            <Pressable
              key={dotIndex}
              onPress={() => onDotPress(dotIndex)}
              hitSlop={8}
            >
              <View
                style={[
                  styles.dot,
                  dotIndex === activeIndex ? styles.dotActive : styles.dotInactive,
                ]}
              />
            </Pressable>
          ))}
        </View>
      </View>
      <Pressable onPress={toggleSheet} style={styles.headerPress}>
        <View style={styles.handle} />
        {!isExpanded && (
          <Text style={styles.swipeHint}>
            {Platform.OS === "web"
              ? language === "ar" ? "انقر للتوسيع" : "Click to expand"
              : language === "ar" ? "اسحب للأعلى" : "Swipe up"}
          </Text>
        )}
        <Text style={[styles.title, isRTL && styles.titleRtl]}>{title}</Text>
        <Text style={[styles.tagline, isRTL && styles.taglineRtl]}>{tagline}</Text>
      </Pressable>
      <ScrollView
        style={[
          styles.expandedContent,
          !isExpanded && styles.expandedContentCollapsed,
        ]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        scrollEnabled={isExpanded}
        pointerEvents={isExpanded ? "auto" : "none"}
      >
        <Text style={[styles.description, isRTL && styles.descriptionRtl]}>
          {description}
        </Text>
        <NotesBlock notes={perfume.notes} />
        <View style={styles.detailRow}>
          <View style={[styles.detailCard, isRTL ? styles.detailCardRtl : styles.detailCardLtr]}>
            <Text style={[styles.detailLabel, isRTL && styles.detailLabelRtl]}>
              {language === "ar" ? "الثبات" : "Longevity"}
            </Text>
            <Text style={[styles.detailValue, isRTL && styles.detailValueRtl]}>
              {language === "ar" ? "طويل" : "Long"}
            </Text>
          </View>
          <View style={[styles.detailCard, isRTL ? styles.detailCardRtl : styles.detailCardLtr]}>
            <Text style={[styles.detailLabel, isRTL && styles.detailLabelRtl]}>
              {language === "ar" ? "المزاج" : "Mood"}
            </Text>
            <Text style={[styles.detailValue, isRTL && styles.detailValueRtl]}>
              {language === "ar" ? "غني" : "Rich"}
            </Text>
          </View>
          <View style={styles.detailCard}>
            <Text style={[styles.detailLabel, isRTL && styles.detailLabelRtl]}>
              {language === "ar" ? "الموسم" : "Season"}
            </Text>
            <Text style={[styles.detailValue, isRTL && styles.detailValueRtl]}>
              {language === "ar" ? "مساء" : "Evening"}
            </Text>
          </View>
        </View>
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: -6 },
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  dotsContainer: {
    position: "absolute",
    top: -40,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: "#0f172a",
  },
  dotInactive: {
    backgroundColor: "rgba(15, 23, 42, 0.3)",
  },
  handle: {
    width: 44,
    height: 5,
    borderRadius: 999,
    backgroundColor: "#e2e8f0",
    alignSelf: "center",
    marginBottom: 4,
  },
  swipeHint: {
    fontSize: 11,
    color: "#94a3b8",
    textAlign: "center",
    marginBottom: 10,
    fontFamily: "Inter_400Regular",
    letterSpacing: 0.5,
  },
  headerPress: {
    paddingBottom: 4,
  },
  title: {
    fontSize: 26,
    color: "#0f172a",
    fontFamily: "Inter_700Bold",
  },
  titleRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_700Bold",
  },
  tagline: {
    marginTop: 6,
    fontSize: 14,
    color: "#475569",
    fontFamily: "Inter_400Regular",
  },
  taglineRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_400Regular",
  },
  expandedContent: {
    marginTop: 16,
    flex: 1,
  },
  expandedContentCollapsed: {
    height: 0,
    opacity: 0,
    overflow: "hidden",
  },
  scrollContent: {
    paddingBottom: 24,
  },
  description: {
    fontSize: 14,
    color: "#0f172a",
    lineHeight: 22,
    fontFamily: "Inter_400Regular",
  },
  descriptionRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_400Regular",
  },
  detailRow: {
    flexDirection: "row",
    marginTop: 16,
  },
  detailCard: {
    flex: 1,
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    padding: 12,
  },
  detailCardLtr: {
    marginRight: 12,
  },
  detailCardRtl: {
    marginLeft: 12,
  },
  detailLabel: {
    fontSize: 11,
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: 1,
    fontFamily: "Inter_600SemiBold",
  },
  detailLabelRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  detailValue: {
    marginTop: 6,
    fontSize: 14,
    color: "#0f172a",
    fontFamily: "Inter_600SemiBold",
  },
  detailValueRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
});
