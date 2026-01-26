import { usePathname, useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { useLanguage } from "../../lib/i18n/LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

type NavItem = {
  label_en: string;
  label_ar: string;
  href: string;
};

const navItems: NavItem[] = [
  { label_en: "Home", label_ar: "الرئيسية", href: "/(public)" },
  { label_en: "Catalog", label_ar: "الكتالوج", href: "/(public)/catalog" },
  { label_en: "Contact", label_ar: "تواصل", href: "/(public)/contact" },
];

export function TopNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { isRTL, language } = useLanguage();
  const { width } = useWindowDimensions();
  const isCompact = width < 900;
  const midGap = Math.round(width * 0.05);

  const normalizeHref = (href: string) => {
    const normalized = href.replace("/(public)", "");
    return normalized.length ? normalized : "/";
  };

  return (
    <View
      style={[
        styles.nav,
        isCompact && styles.navCompact,
        isRTL && !isCompact && styles.navRtl,
      ]}
    >
      <View style={[styles.brandRow, isRTL && styles.brandRowRtl]}>
        <Image
          source={require("../../assets/images/logoWtext.png")}
          style={[styles.logo, isRTL && styles.logoRtl, isCompact && styles.logoCompact]}
          resizeMode="contain"
        />
      </View>
      {!isCompact ? <View style={{ width: midGap }} /> : null}
      <View
        style={[
          styles.links,
          isRTL && styles.linksRtl,
          isCompact && styles.linksCompact,
        ]}
      >
        {navItems.map((item) => {
          const active = pathname === normalizeHref(item.href);
          return (
            <Pressable
              key={String(item.href)}
              onPress={() => router.push(item.href as any)}
              accessibilityRole="link"
              style={[styles.linkButton, isRTL && styles.linkButtonRtl]}
            >
              <Text
                style={[
                  styles.linkText,
                  active && styles.linkTextActive,
                  isRTL && styles.linkTextRtl,
                ]}
              >
                {language === "ar" ? item.label_ar : item.label_en}
              </Text>
            </Pressable>
          );
        })}
        <LanguageToggle />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  navCompact: {
    flexDirection: "column",
    alignItems: "center",
    paddingBottom: 4,
  },
  navRtl: {
    flexDirection: "row-reverse",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  brandRowRtl: {
    flexDirection: "row-reverse",
  },
  logo: {
    width: 180,
    height: 48,
    marginRight: 12,
  },
  logoCompact: {
    width: 160,
    height: 44,
    marginRight: 0,
  },
  logoRtl: {
    marginRight: 0,
    marginLeft: 10,
  },
  links: {
    flexDirection: "row",
    alignItems: "center",
  },
  linksCompact: {
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 6,
  },
  linksRtl: {
    flexDirection: "row-reverse",
  },
  linkButton: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginLeft: 8,
  },
  linkButtonRtl: {
    marginLeft: 0,
    marginRight: 8,
  },
  linkText: {
    fontSize: 14,
    color: "#0f172a",
    fontFamily: "Inter_400Regular",
  },
  linkTextRtl: {
    fontFamily: "NotoKufiArabic_400Regular",
  },
  linkTextActive: {
    color: "#0f172a",
    fontFamily: "Inter_600SemiBold",
  },
});
