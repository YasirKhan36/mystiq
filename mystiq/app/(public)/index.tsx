import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  Image,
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
  const isMobile = width < 600;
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
          style={[styles.gradient, isMobile && styles.gradientMobile]}
        >
          <View
            style={[
              styles.hero,
              isNarrow && styles.heroStack,
              isRTL && !isNarrow && styles.heroRtl,
            ]}
          >
          {/* On narrow screens, show visual first */}
          {isNarrow && (
            <View style={[styles.visual, styles.visualStack]}>
              <Image
                source={require("../../assets/images/logoWtext.png")}
                style={[
                  styles.heroImage,
                  { width: isMobile ? 80 : 100, height: isMobile ? 80 : 100 },
                ]}
                resizeMode="contain"
              />
              <View style={[styles.glow, isMobile && styles.glowMobile]} />
            </View>
          )}
          <View style={[styles.copy, isNarrow && styles.copyStack, isRTL && !isNarrow && styles.copyRtl]}>
            <Text style={[styles.eyebrow, isRTL && styles.eyebrowRtl]}>
              {language === "ar" ? "دار عطور فاخرة" : "Premium fragrance house"}
            </Text>
            <Text style={[styles.title, isRTL && styles.titleRtl]}>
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
                isMobile && styles.ctaRowMobile,
              ]}
            >
              <Pressable
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.primaryButtonPressed,
                ]}
                onPress={() => router.push("/(public)/catalog" as any)}
                accessibilityRole="link"
              >
                <Text style={[styles.primaryButtonText, isRTL && styles.buttonTextRtl]}>
                  {language === "ar" ? "استكشف الكتالوج" : "Explore Catalog"}
                </Text>
                <Text style={styles.buttonArrow}>→</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.secondaryButton,
                  isRTL && styles.secondaryButtonRtl,
                  isMobile && styles.secondaryButtonMobile,
                  pressed && styles.secondaryButtonPressed,
                ]}
                onPress={() => router.push("/(public)/contact" as any)}
                accessibilityRole="link"
              >
                <Text style={[styles.secondaryButtonText, isRTL && styles.buttonTextRtl]}>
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
                  { width: 260, height: 260 },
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
  },
  gradient: {
    borderRadius: 24,
    padding: 32,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
    overflow: "hidden",
  },
  gradientMobile: {
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
  },
  hero: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heroStack: {
    flexDirection: "column",
    alignItems: "center",
  },
  heroRtl: {
    flexDirection: "row-reverse",
  },
  copy: {
    flex: 1,
    maxWidth: 560,
  },
  copyStack: {
    maxWidth: "100%",
    marginTop: 16,
    alignItems: "center",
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
    fontSize: 32,
    color: "#0f172a",
    fontFamily: "Inter_700Bold",
    marginBottom: 10,
  },
  titleRtl: {
    fontFamily: "NotoKufiArabic_700Bold",
  },
  subtitle: {
    fontSize: 15,
    color: "#475569",
    lineHeight: 22,
    fontFamily: "Inter_400Regular",
    marginBottom: 14,
  },
  subtitleRtl: {
    fontFamily: "NotoKufiArabic_400Regular",
  },
  ctaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  ctaRowMobile: {
    flexDirection: "column",
    alignItems: "stretch",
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
  primaryButtonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  buttonArrow: {
    color: "#ffffff",
    fontSize: 16,
    marginLeft: 8,
    fontFamily: "Inter_600SemiBold",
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
  secondaryButtonPressed: {
    backgroundColor: "rgba(15, 23, 42, 0.05)",
  },
  secondaryButtonRtl: {
    marginLeft: 0,
    marginRight: 16,
  },
  secondaryButtonMobile: {
    marginLeft: 0,
    marginTop: 10,
  },
  secondaryButtonText: {
    color: "#0f172a",
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  emailSection: {
    maxWidth: 460,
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
  },
  visualStack: {
    flex: 0,
    width: "100%",
    marginBottom: 8,
    minHeight: 0,
  },
  heroImage: {
    zIndex: 2,
  },
  glow: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 200,
    backgroundColor: "rgba(198, 156, 109, 0.18)",
  },
  glowMobile: {
    width: 120,
    height: 120,
    borderRadius: 120,
  },
});
