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
    () => (language === "ar" ? "بريدك الإلكتروني" : "Your email"),
    [language]
  );

  const handleSubmit = async () => {
    if (!email.trim()) {
      setStatus("error");
      setMessage(language === "ar" ? "أدخل بريدك الإلكتروني" : "Enter your email");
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
          ? "تم الاشتراك بنجاح. شكرًا لك!"
          : "Subscribed successfully. Thank you!"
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
      <Text style={[styles.caption, isRTL && styles.captionRtl]}>
        {language === "ar"
          ? "انضم إلى قائمتنا لتحديثات الإصدارات الجديدة"
          : "Join our email list for new releases and updates"}
      </Text>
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
          style={[
            styles.button,
            status === "loading" && styles.buttonDisabled,
          ]}
          disabled={status === "loading"}
        >
          <Text style={[styles.buttonText, isRTL && styles.buttonTextRtl]}>
            {language === "ar" ? "اشترك" : "Subscribe"}
          </Text>
        </Pressable>
      </View>
      {status !== "idle" && message ? (
        <Text
          style={[
            styles.message,
            status === "success" ? styles.success : styles.error,
            isRTL && styles.messageRtl,
          ]}
        >
          {message}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 4,
  },
  containerRtl: {
    alignItems: "flex-end",
  },
  caption: {
    fontSize: 14,
    color: "#64748b",
    fontFamily: "Inter_400Regular",
    marginBottom: 10,
  },
  captionRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_400Regular",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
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
    paddingVertical: 10,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  inputRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_400Regular",
  },
  button: {
    backgroundColor: "#0f172a",
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  buttonTextRtl: {
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  message: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  messageRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_400Regular",
  },
  success: {
    color: "#15803d",
  },
  error: {
    color: "#b91c1c",
  },
});
