import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { EmailCapture } from "../../components/forms/EmailCapture";
import { SeoHead } from "../../components/seo/SeoHead";
import { useLanguage } from "../../lib/i18n/LanguageProvider";

export default function LandingPage() {
  const { language, isRTL } = useLanguage();
  const { width } = useWindowDimensions();
  const isNarrow = width < 900;
  const isMobile = width < 500;
  const isMobileWeb = Platform.OS === "web" && width < 500;
  const router = useRouter();

  return (
    <>
      <SeoHead
        title="Mystiq | Premium Fragrance House"
        description="Mystiq is a premium fragrance house crafting modern scents with a lasting signature. Explore the catalog and connect with our team."
      />
      <View style={styles.page}>
        <LinearGradient
          colors={["#f8fafc", "#eef2f7", "#ffffff"]}
          style={[styles.gradient, isNarrow && styles.gradientNarrow]}
        >
          <View
            style={[
              styles.hero,
              isNarrow && styles.heroStack,
              isRTL && !isNarrow && styles.heroRtl,
            ]}
          >
          <View style={[styles.copy, isNarrow && styles.copyStack, isRTL && !isNarrow && styles.copyRtl]}>
            <Text style={[styles.eyebrow, isRTL && styles.eyebrowRtl]}>
              {language === "ar" ? "دار عطور فاخرة" : "Premium fragrance house"}
            </Text>
            <Text style={[styles.title, isRTL && styles.titleRtl, isMobile && styles.titleMobile]}>
              {language === "ar"
                ? "مستوحى من السحر، صُمم ليبقى"
                : "Mystiq — crafted to linger"}
            </Text>
            <Text style={[styles.subtitle, isRTL && styles.subtitleRtl]}>
              {language === "ar"
                ? "عطور مُنسقة بعناية تحمل عمقًا، أناقة، وأثرًا مميزًا في كل قطرة."
                : "Curated scents with depth, elegance, and a signature trail in every drop."}
            </Text>
            <View
              style={[
                styles.ctaRow,
                isRTL && styles.ctaRowRtl,
                isNarrow && styles.ctaRowNarrow,
              ]}
            >
              <Pressable
                style={({ pressed }) => [
                  styles.primaryButton,
                  isMobileWeb && styles.primaryButtonMobile,
                  pressed && styles.primaryButtonPressed,
                ]}
                onPress={() => router.push("/(public)/catalog" as any)}
                accessibilityRole="link"
              >
                <Text style={[styles.primaryButtonText, isMobileWeb && styles.buttonTextMobile, isRTL && styles.buttonTextRtl]}>
                  {language === "ar" ? "استكشف الكتالوج" : "Explore Catalog"}
                </Text>
                <Text style={[styles.buttonArrow, isMobileWeb && styles.buttonArrowMobile]}>→</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.secondaryButton,
                  isMobileWeb && styles.secondaryButtonMobile,
                  isRTL && styles.secondaryButtonRtl,
                  isNarrow && styles.secondaryButtonNarrow,
                  pressed && styles.secondaryButtonPressed,
                ]}
                onPress={() => router.push("/(public)/contact" as any)}
                accessibilityRole="link"
              >
                <Text style={[styles.secondaryButtonText, isMobileWeb && styles.buttonTextMobile, isRTL && styles.buttonTextRtl]}>
                  {language === "ar" ? "تواصل معنا" : "Contact Us"}
                </Text>
              </Pressable>
            </View>
            <View style={[styles.emailSection, isRTL && styles.emailSectionRtl]}>
              <EmailCapture />
            </View>
          </View>
          {/* On wide screens, show visual on the side */}
          {!isNarrow && (
            <View style={styles.visual}>
              <Image
                source={require("../../assets/images/logoWtext.png")}
                style={[
                  styles.heroImage,
                  { width: 300, height: 300 },
                ]}
                resizeMode="contain"
              />
              <View style={styles.glow} />
            </View>
          )}
          </View>
        </LinearGradient>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  page: {
    width: "100%",
    flex: 1,
  },
  gradient: {
    borderRadius: 24,
    padding: "4%",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    width: "100%",
    alignSelf: "center",
    overflow: "hidden",
    minHeight: "70%",
  },
  gradientNarrow: {
    borderRadius: 18,
    paddingHorizontal: "5%",
    paddingTop: "5%",
    paddingBottom: "6%",
  },
  hero: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flex: 1,
    minHeight: "60%",
  },
  heroStack: {
    flexDirection: "column",
    alignItems: "flex-start",
  },
  heroRtl: {
    flexDirection: "row-reverse",
  },
  copy: {
    flex: 1,
    maxWidth: "55%",
  },
  copyStack: {
    maxWidth: "100%",
    alignItems: "flex-start",
  },
  copyRtl: {
    alignItems: "flex-end",
  },
  copyStackRtl: {
    alignItems: "center",
  },
  eyebrow: {
    textTransform: "uppercase",
    letterSpacing: 2,
    color: "#64748b",
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 8,
  },
  eyebrowRtl: {
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  title: {
    fontSize: 42,
    color: "#0f172a",
    fontFamily: "Inter_700Bold",
    marginBottom: 14,
  },
  titleMobile: {
    fontSize: 26,
  },
  titleRtl: {
    fontFamily: "NotoKufiArabic_700Bold",
  },
  subtitle: {
    fontSize: 17,
    color: "#475569",
    lineHeight: 26,
    fontFamily: "Inter_400Regular",
    marginBottom: 24,
  },
  subtitleRtl: {
    fontFamily: "NotoKufiArabic_400Regular",
  },
  ctaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
  },
  ctaRowNarrow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    width: "100%",
    flexWrap: "nowrap",
    gap: 8,
  },
  ctaRowRtl: {
    flexDirection: "row-reverse",
  },
  primaryButton: {
    backgroundColor: "#0f172a",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryButtonMobile: {
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  primaryButtonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  buttonTextMobile: {
    fontSize: 13,
  },
  buttonArrow: {
    color: "#ffffff",
    fontSize: 16,
    marginLeft: 8,
    fontFamily: "Inter_600SemiBold",
  },
  buttonArrowMobile: {
    fontSize: 13,
    marginLeft: 4,
  },
  secondaryButton: {
    borderWidth: 2,
    borderColor: "#0f172a",
    paddingVertical: 15,
    paddingHorizontal: 28,
    borderRadius: 999,
    marginLeft: 16,
    marginTop: 0,
    backgroundColor: "transparent",
  },
  secondaryButtonMobile: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    marginLeft: 0,
  },
  secondaryButtonPressed: {
    backgroundColor: "rgba(15, 23, 42, 0.05)",
  },
  secondaryButtonRtl: {
    marginLeft: 0,
    marginRight: 16,
  },
  secondaryButtonNarrow: {
    marginLeft: 0,
    marginTop: 0,
  },
  secondaryButtonText: {
    color: "#0f172a",
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  emailSection: {
    maxWidth: "100%",
    width: "100%",
  },
  emailSectionRtl: {
    alignSelf: "flex-end",
  },
  buttonTextRtl: {
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  visual: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: "50%",
  },
  heroImage: {
    zIndex: 2,
  },
  glow: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 260,
    backgroundColor: "rgba(198, 156, 109, 0.18)",
  },
});
