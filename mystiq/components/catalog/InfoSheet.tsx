import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  PanResponder,
  Pressable,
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
};

export function InfoSheet({ perfume }: InfoSheetProps) {
  const { height } = useWindowDimensions();
  const { language, isRTL } = useLanguage();
  const collapsedHeight = Math.max(180, height * 0.22);
  const expandedHeight = Math.max(420, height * 0.7);
  const heightAnim = useRef(new Animated.Value(collapsedHeight)).current;
  const currentHeight = useRef(collapsedHeight);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const id = heightAnim.addListener(({ value }) => {
      currentHeight.current = value;
    });
    return () => {
      heightAnim.removeListener(id);
    };
  }, [heightAnim]);

  useEffect(() => {
    const target = isExpanded ? expandedHeight : collapsedHeight;
    heightAnim.setValue(target);
    currentHeight.current = target;
  }, [collapsedHeight, expandedHeight, heightAnim, isExpanded]);

  useEffect(() => {
    setIsExpanded(false);
  }, [perfume.id]);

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
          const nextHeight = isExpanded
            ? expandedHeight - gesture.dy
            : collapsedHeight - gesture.dy;
          const clamped = Math.min(
            Math.max(nextHeight, collapsedHeight),
            expandedHeight
          );
          heightAnim.setValue(clamped);
        },
        onPanResponderRelease: (_, gesture) => {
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
    [collapsedHeight, expandedHeight, heightAnim, isExpanded]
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
    <Animated.View style={sheetStyle}>
      <Pressable
        onPress={toggleSheet}
        style={styles.headerPress}
        {...panResponder.panHandlers}
      >
        <View style={styles.handle} />
        <Text style={[styles.title, isRTL && styles.titleRtl]}>{title}</Text>
        <Text style={[styles.tagline, isRTL && styles.taglineRtl]}>{tagline}</Text>
      </Pressable>
      <Text style={[styles.swipeHint, isRTL && styles.swipeHintRtl]}>
        {language === "ar" ? "اسحب للأعلى" : "Swipe up"}
      </Text>
      <View
        style={[
          styles.expandedContent,
          !isExpanded && styles.expandedContentCollapsed,
        ]}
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
      </View>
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
  handle: {
    width: 44,
    height: 5,
    borderRadius: 999,
    backgroundColor: "#e2e8f0",
    alignSelf: "center",
    marginBottom: 12,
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
  swipeHint: {
    marginTop: 12,
    fontSize: 12,
    color: "#94a3b8",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    fontFamily: "Inter_600SemiBold",
  },
  swipeHintRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  expandedContent: {
    marginTop: 16,
  },
  expandedContentCollapsed: {
    height: 0,
    opacity: 0,
    overflow: "hidden",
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
