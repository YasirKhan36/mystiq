import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { addContactSubmission } from "../../lib/firebase/firestore";
import { useLanguage } from "../../lib/i18n/LanguageProvider";

type ContactFormProps = {
  category: string;
};

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm({ category }: ContactFormProps) {
  const { language, isRTL } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async () => {
    if (honeypot) {
      return;
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setStatusMessage(
        language === "ar"
          ? "يرجى تعبئة الحقول المطلوبة."
          : "Please fill in the required fields."
      );
      return;
    }

    setStatus("loading");
    setStatusMessage("");

    try {
      await addContactSubmission({
        category,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        subject: subject.trim() || undefined,
        message: message.trim(),
        language,
        pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
      });

      setStatus("success");
      setStatusMessage(
        language === "ar"
          ? "تم إرسال رسالتك بنجاح."
          : "Your message has been sent."
      );
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setStatusMessage(
        language === "ar"
          ? "تعذر الإرسال. حاول مرة أخرى."
          : "Unable to submit. Please try again."
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, isRTL && styles.labelRtl]}>
          {language === "ar" ? "الاسم الكامل" : "Full Name"}
        </Text>
        <TextInput
          value={name}
          onChangeText={setName}
          style={[styles.input, isRTL && styles.inputRtl]}
        />
      </View>
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, isRTL && styles.labelRtl]}>
          {language === "ar" ? "البريد الإلكتروني" : "Email"}
        </Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={[styles.input, isRTL && styles.inputRtl]}
        />
      </View>
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, isRTL && styles.labelRtl]}>
          {language === "ar" ? "رقم الهاتف (اختياري)" : "Phone (optional)"}
        </Text>
        <TextInput
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          style={[styles.input, isRTL && styles.inputRtl]}
        />
      </View>
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, isRTL && styles.labelRtl]}>
          {language === "ar" ? "الموضوع (اختياري)" : "Subject (optional)"}
        </Text>
        <TextInput
          value={subject}
          onChangeText={setSubject}
          style={[styles.input, isRTL && styles.inputRtl]}
        />
      </View>
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, isRTL && styles.labelRtl]}>
          {language === "ar" ? "رسالتك" : "Message"}
        </Text>
        <TextInput
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={5}
          style={[styles.textarea, isRTL && styles.inputRtl]}
        />
      </View>
      <TextInput
        value={honeypot}
        onChangeText={setHoneypot}
        style={styles.honeypot}
        autoComplete="off"
      />
      <Pressable
        onPress={handleSubmit}
        style={[styles.submit, status === "loading" && styles.submitDisabled]}
        disabled={status === "loading"}
      >
        <Text style={[styles.submitText, isRTL && styles.submitTextRtl]}>
          {language === "ar" ? "إرسال" : "Send"}
        </Text>
      </Pressable>
      {status !== "idle" && statusMessage ? (
        <Text
          style={[
            styles.status,
            status === "success" ? styles.success : styles.error,
            isRTL && styles.statusRtl,
          ]}
        >
          {statusMessage}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 4,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
  },
  fieldGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    color: "#475569",
    fontFamily: "Inter_600SemiBold",
  },
  labelRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  input: {
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: "#0f172a",
    fontFamily: "Inter_400Regular",
  },
  textarea: {
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: "#0f172a",
    fontFamily: "Inter_400Regular",
    minHeight: 120,
    textAlignVertical: "top",
  },
  inputRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_400Regular",
  },
  submit: {
    backgroundColor: "#0f172a",
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: "center",
  },
  submitDisabled: {
    opacity: 0.6,
  },
  submitText: {
    color: "#ffffff",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  submitTextRtl: {
    fontFamily: "NotoKufiArabic_600SemiBold",
  },
  status: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  statusRtl: {
    textAlign: "right",
    fontFamily: "NotoKufiArabic_400Regular",
  },
  success: {
    color: "#15803d",
  },
  error: {
    color: "#b91c1c",
  },
  honeypot: {
    position: "absolute",
    opacity: 0,
    height: 0,
  },
});
