import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { addSubscriber } from "../../lib/firebase/firestore";
import { useLanguage } from "../../lib/i18n/LanguageProvider";

export function EmailCapture() {
  const { language, isRTL } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState<string>("");

  const placeholder = useMemo(
    () => (language === "ar" ? "بريدك الإلكتروني" : "Enter your email address"),
    [language]
  );

  const handleSubmit = async () => {
    if (!email.trim()) {
      setStatus("error");
      setMessage(language === "ar" ? "أدخل بريدك الإلكتروني" : "Please enter your email");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      await addSubscriber({
        email: email.trim(),
        language,
        pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
      });
      setStatus("success");
      setMessage(
        language === "ar"
          ? "✓ تم الاشتراك بنجاح!"
          : "✓ You're on the list!"
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage(
        language === "ar"
          ? "تعذر الاشتراك. حاول مرة أخرى."
          : "Unable to subscribe. Please try again."
      );
    }
  };

  return (
    <View style={[styles.container, isRTL && styles.containerRtl]}>
      <View style={styles.headerRow}>
        <View style={styles.iconBadge}>
          <Text style={styles.iconText}>✉</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={[styles.headline, isRTL && styles.headlineRtl]}>
            {language === "ar"
              ? "كن أول من يعلم"
              : "Be the first to know"}
          </Text>
          <Text style={[styles.caption, isRTL && styles.captionRtl]}>
            {language === "ar"
              ? "احصل على تحديثات حصرية عند إطلاق عطور جديدة"
              : "Get exclusive updates on new fragrance launches"}
          </Text>
        </View>
      </View>
      <View style={[styles.inputRow, isRTL && styles.inputRowRtl]}>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder={placeholder}
          placeholderTextColor="#94a3b8"
          style={[styles.input, isRTL && styles.inputRtl]}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Pressable
          onPress={handleSubmit}
          style={({ pressed }) => [
            styles.button,
            status === "loading" && styles.buttonDisabled,
            pressed && styles.buttonPressed,
          ]}
          disabled={status === "loading"}
        >
          <Text style={[styles.buttonText, isRTL && styles.buttonTextRtl]}>
            {language === "ar" ? "اشترك" : "Subscribe"}
          </Text>
        </Pressable>
      </View>
      {status !== "idle" && message ? (
        <View style={[styles.messageRow, status === "success" && styles.successRow]}>
          <Text
            style={[
              styles.message,
              status === "success" ? styles.success : styles.error,
              isRTL && styles.messageRtl,
            ]}
          >
            {message}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },
  containerRtl: {
    alignItems: "flex-end",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#f1f5f9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  iconText: {
    fontSize: 20,
  },
  headerText: {
    flex: 1,
  },
  headline: {
    fontSize: 16,
    color: "#0f172a",
    fontFamily: "Inter_700Bold",
    marginBottom: 2,
  },
  headlineRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_700Bold",
  },
  caption: {
    fontSize: 13,
    color: "#64748b",
    fontFamily: "Inter_400Regular",
  },
  captionRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_400Regular",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 6,
  },
  inputRowRtl: {
    flexDirection: "row-reverse",
  },
  input: {
    flex: 1,
    color: "#0f172a",
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  inputRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_400Regular",
  },
  button: {
    backgroundColor: "#0f172a",
    borderRadius: 999,
    paddingHorizontal: 24,
    paddingVertical: 12,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  buttonTextRtl: {
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  messageRow: {
    marginTop: 12,
    paddingHorizontal: 4,
  },
  successRow: {
    backgroundColor: "#f0fdf4",
    borderRadius: 8,
    padding: 10,
    marginTop: 12,
  },
  message: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
  messageRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_500Medium",
  },
  success: {
    color: "#15803d",
  },
  error: {
    color: "#b91c1c",
  },
});
