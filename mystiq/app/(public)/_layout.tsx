import { Slot, usePathname } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Screen } from "../../components/layout/Screen";
import { TopNav } from "../../components/navigation/TopNav";
import { firebaseApp } from "../../lib/firebase";
import { useLanguage } from "../../lib/i18n/LanguageProvider";

export default function PublicLayout() {
  const { isRTL } = useLanguage();
  const pathname = usePathname();
  const isCatalog = pathname === "/catalog";

  if (firebaseApp) {
    // Firebase is initialized and ready for use.
  }

  return (
    <Screen
      scroll={!isCatalog}
      safeAreaStyle={styles.safeArea}
      contentStyle={[
        styles.content,
        isRTL && styles.contentRtl,
        isCatalog && styles.contentCatalog,
      ]}
    >
      <TopNav />
      <View
        style={[styles.pageContent, isCatalog && styles.pageContentCatalog]}
      >
        <Slot />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#f8fafc",
  },
  content: {
    writingDirection: "ltr",
  },
  contentRtl: {
    writingDirection: "rtl",
  },
  contentCatalog: {
    maxWidth: "100%",
    paddingHorizontal: 0,
    paddingVertical: 0,
    alignSelf: "stretch",
  },
  pageContent: {
    flex: 1,
    paddingTop: 32,
  },
  pageContentCatalog: {
    paddingTop: 16,
  },
});
