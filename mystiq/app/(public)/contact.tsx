import { useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { ContactForm } from "../../components/forms/ContactForm";
import { SeoHead } from "../../components/seo/SeoHead";
import { useLanguage } from "../../lib/i18n/LanguageProvider";

const categories = [
  { key: "general", label_en: "General Inquiries", label_ar: "استفسارات عامة" },
  { key: "complaints", label_en: "Complaints", label_ar: "شكاوى" },
  { key: "feedback", label_en: "Feedback", label_ar: "ملاحظات" },
];

export default function ContactPage() {
  const { language, isRTL } = useLanguage();
  const [selected, setSelected] = useState("general");

  return (
    <>
      <SeoHead
        title="Mystiq Contact | Get in Touch"
        description="Reach out to the Mystiq team for inquiries, feedback, or support."
      />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, isRTL && styles.titleRtl]}>
            {language === "ar" ? "تواصل معنا" : "Contact Us"}
          </Text>
          <Text style={[styles.subtitle, isRTL && styles.subtitleRtl]}>
            {language === "ar"
              ? "اختر نوع الرسالة، أو راسلنا مباشرة عبر البريد الإلكتروني."
              : "Choose a category or email us directly."}
          </Text>
        </View>
        <View style={[styles.categoryRow, isRTL && styles.categoryRowRtl]}>
          {categories.map((item) => {
            const active = selected === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setSelected(item.key)}
                style={[
                  styles.categoryButton,
                  isRTL && styles.categoryButtonRtl,
                  active && styles.categoryButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    active && styles.categoryTextActive,
                    isRTL && styles.categoryTextRtl,
                  ]}
                >
                  {language === "ar" ? item.label_ar : item.label_en}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <View style={styles.directEmail}>
          <Text style={[styles.directLabel, isRTL && styles.directLabelRtl]}>
            {language === "ar" ? "راسلنا مباشرة" : "Email us directly"}
          </Text>
          <Pressable
            onPress={() => Linking.openURL("mailto:perfume.mystiq@gmail.com")}
          >
            <Text style={[styles.email, isRTL && styles.directLabelRtl]}>
              perfume.mystiq@gmail.com
            </Text>
          </Pressable>
        </View>
        <ContactForm
          category={
            language === "ar"
              ? categories.find((item) => item.key === selected)?.label_ar ?? ""
              : categories.find((item) => item.key === selected)?.label_en ?? ""
          }
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  header: {
    marginBottom: 8,
  },
  title: {
    fontSize: 30,
    color: "#0f172a",
    fontFamily: "Inter_700Bold",
  },
  titleRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_700Bold",
  },
  subtitle: {
    fontSize: 15,
    color: "#64748b",
    fontFamily: "Inter_400Regular",
  },
  subtitleRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_400Regular",
  },
  categoryRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 8,
  },
  categoryRowRtl: {
    flexDirection: "row-reverse",
  },
  categoryButton: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: "#ffffff",
    marginRight: 12,
    marginBottom: 12,
  },
  categoryButtonRtl: {
    marginRight: 0,
    marginLeft: 12,
  },
  categoryButtonActive: {
    backgroundColor: "#0f172a",
  },
  categoryText: {
    color: "#0f172a",
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  categoryTextActive: {
    color: "#ffffff",
  },
  categoryTextRtl: {
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  directEmail: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
  },
  directLabel: {
    fontSize: 13,
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    fontFamily: "Inter_600SemiBold",
  },
  directLabelRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  email: {
    marginTop: 6,
    fontSize: 16,
    color: "#0f172a",
    fontFamily: "Inter_600SemiBold",
  },
});
