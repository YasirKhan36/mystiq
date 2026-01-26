import { useState } from "react";
import { usePathname, useRouter } from "expo-router";
import { Image, Modal, Pressable, StyleSheet, Text, View } from "react-native";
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
  const [menuOpen, setMenuOpen] = useState(false);

  const normalizeHref = (href: string) => {
    const normalized = href.replace("/(public)", "");
    return normalized.length ? normalized : "/";
  };

  const handleNav = (href: string) => {
    setMenuOpen(false);
    router.push(href as any);
  };

  return (
    <>
      <View style={styles.nav}>
        <Pressable onPress={() => setMenuOpen(true)} style={styles.hamburger}>
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
        </Pressable>
        <View style={styles.logoContainer}>
          <Image
            source={require("../../assets/images/logoWtext.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <View style={styles.toggleContainer}>
          <LanguageToggle />
        </View>
      </View>
      <Modal visible={menuOpen} animationType="fade" transparent>
        <Pressable style={styles.overlay} onPress={() => setMenuOpen(false)}>
          <View style={[styles.menu, isRTL && styles.menuRtl]}>
            {navItems.map((item) => {
              const active = pathname === normalizeHref(item.href);
              return (
                <Pressable
                  key={String(item.href)}
                  onPress={() => handleNav(item.href)}
                  style={styles.menuItem}
                >
                  <Text
                    style={[
                      styles.menuText,
                      active && styles.menuTextActive,
                      isRTL && styles.menuTextRtl,
                    ]}
                  >
                    {language === "ar" ? item.label_ar : item.label_en}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: "3%",
    width: "100%",
  },
  hamburger: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  hamburgerLine: {
    width: 22,
    height: 2,
    backgroundColor: "#0f172a",
    marginVertical: 2,
    borderRadius: 1,
  },
  logoContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    pointerEvents: "none",
  },
  logo: {
    width: 140,
    height: 40,
  },
  toggleContainer: {
    minWidth: 44,
    alignItems: "flex-end",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-start",
  },
  menu: {
    backgroundColor: "#fff",
    paddingTop: 80,
    paddingBottom: 32,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  menuRtl: {
    alignItems: "flex-end",
  },
  menuItem: {
    paddingVertical: 16,
  },
  menuText: {
    fontSize: 20,
    color: "#0f172a",
    fontFamily: "Inter_500Medium",
  },
  menuTextActive: {
    color: "#0f172a",
    fontFamily: "Inter_700Bold",
  },
  menuTextRtl: {
    fontFamily: "NotoKufiArabic_500Medium",
    textAlign: "right",
  },
});
