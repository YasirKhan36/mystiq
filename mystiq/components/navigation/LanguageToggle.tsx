import { Pressable, StyleSheet, Text, View } from "react-native";
import { useLanguage } from "../../lib/i18n/LanguageProvider";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <View style={styles.container}>
      {(["en", "ar"] as const).map((code) => {
        const active = language === code;
        return (
          <Pressable
            key={code}
            onPress={() => setLanguage(code)}
            style={[styles.button, active && styles.buttonActive]}
          >
            <Text style={[styles.text, active && styles.textActive]}>
              {code.toUpperCase()}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e2e8f0",
    borderRadius: 999,
    padding: 2,
  },
  button: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  buttonActive: {
    backgroundColor: "#0f172a",
  },
  text: {
    fontSize: 12,
    color: "#0f172a",
    fontFamily: "Inter_600SemiBold",
  },
  textActive: {
    color: "#ffffff",
  },
});
