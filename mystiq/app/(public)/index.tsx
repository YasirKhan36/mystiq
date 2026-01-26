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
              isRTL && styles.heroRtl,
            ]}
          >
          <View style={[styles.copy, isNarrow && styles.copyStack]}>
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
                style={styles.primaryButton}
                onPress={() => router.push("/(public)/catalog" as any)}
                accessibilityRole="link"
              >
                <Text style={styles.primaryButtonText}>
                  {language === "ar" ? "استكشف الكتالوج" : "Explore Catalog"}
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.secondaryButton,
                  isRTL && styles.secondaryButtonRtl,
                  isMobile && styles.secondaryButtonMobile,
                ]}
                onPress={() => router.push("/(public)/contact" as any)}
                accessibilityRole="link"
              >
                <Text style={styles.secondaryButtonText}>
                  {language === "ar" ? "تواصل معنا" : "Contact Us"}
                </Text>
              </Pressable>
            </View>
            <View style={styles.emailSection}>
              <EmailCapture />
            </View>
          </View>
          <View style={[styles.visual, isNarrow && styles.visualStack]}>
            <Image
              source={require("../../assets/images/logoWtext.png")}
              style={[
                styles.heroImage,
                { width: isNarrow ? 200 : 260, height: isNarrow ? 200 : 260 },
              ]}
              resizeMode="contain"
            />
            <View style={styles.glow} />
          </View>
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
  },
  gradientMobile: {
    borderRadius: 18,
    padding: 20,
  },
  hero: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 520,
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
    maxWidth: 560,
  },
  copyStack: {
    maxWidth: "100%",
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
    textAlign: "right",
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  title: {
    fontSize: 38,
    color: "#0f172a",
    fontFamily: "Inter_700Bold",
    marginBottom: 12,
  },
  titleRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_700Bold",
  },
  subtitle: {
    fontSize: 16,
    color: "#475569",
    lineHeight: 26,
    fontFamily: "Inter_400Regular",
    marginBottom: 18,
  },
  subtitleRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_400Regular",
  },
  ctaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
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
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 999,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#cbd5f5",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 999,
    marginLeft: 12,
    marginTop: 0,
  },
  secondaryButtonRtl: {
    marginLeft: 0,
    marginRight: 12,
  },
  secondaryButtonMobile: {
    marginLeft: 0,
    marginTop: 12,
  },
  secondaryButtonText: {
    color: "#0f172a",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  emailSection: {
    maxWidth: 460,
  },
  visual: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 360,
  },
  visualStack: {
    width: "100%",
    marginTop: 24,
  },
  heroImage: {
    zIndex: 2,
  },
  glow: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 280,
    backgroundColor: "rgba(198, 156, 109, 0.18)",
  },
});
