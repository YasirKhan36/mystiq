import { StyleSheet, Text, View } from "react-native";
import { PerfumeNotes } from "../../data/perfumes";
import { Language, useLanguage } from "../../lib/i18n/LanguageProvider";

type NotesBlockProps = {
  notes: PerfumeNotes;
};

const sectionLabels: Record<Language, { title: string; top: string; heart: string; base: string }> = {
  en: {
    title: "Fragrance Notes",
    top: "Top Notes",
    heart: "Heart Notes",
    base: "Base Notes",
  },
  ar: {
    title: "مكونات العطر",
    top: "النوتات العليا",
    heart: "نوتات القلب",
    base: "النوتات الأساسية",
  },
};

export function NotesBlock({ notes }: NotesBlockProps) {
  const { language, isRTL } = useLanguage();
  const labels = sectionLabels[language];

  const top = language === "ar" ? notes.top_ar : notes.top_en;
  const heart = language === "ar" ? notes.heart_ar : notes.heart_en;
  const base = language === "ar" ? notes.base_ar : notes.base_en;

  return (
    <View style={styles.container}>
      <Text style={[styles.title, isRTL && styles.titleRtl]}>
        {labels.title} | {sectionLabels[language === "ar" ? "en" : "ar"].title}
      </Text>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isRTL && styles.sectionTitleRtl]}>
          {labels.top} | {sectionLabels[language === "ar" ? "en" : "ar"].top}
        </Text>
        <Text style={[styles.sectionBody, isRTL && styles.sectionBodyRtl]}>
          {top.join(" • ")}
        </Text>
      </View>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isRTL && styles.sectionTitleRtl]}>
          {labels.heart} | {sectionLabels[language === "ar" ? "en" : "ar"].heart}
        </Text>
        <Text style={[styles.sectionBody, isRTL && styles.sectionBodyRtl]}>
          {heart.join(" • ")}
        </Text>
      </View>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isRTL && styles.sectionTitleRtl]}>
          {labels.base} | {sectionLabels[language === "ar" ? "en" : "ar"].base}
        </Text>
        <Text style={[styles.sectionBody, isRTL && styles.sectionBodyRtl]}>
          {base.join(" • ")}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  title: {
    fontSize: 16,
    color: "#0f172a",
    fontFamily: "Inter_600SemiBold",
  },
  titleRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  section: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 13,
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    fontFamily: "Inter_600SemiBold",
  },
  sectionTitleRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  sectionBody: {
    fontSize: 14,
    color: "#0f172a",
    fontFamily: "Inter_400Regular",
  },
  sectionBodyRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_400Regular",
  },
});
