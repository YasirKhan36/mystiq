import { StyleSheet, Text, View } from "react-native";

export default function LandingPage() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hi</Text>
      <Text style={styles.subtitle}>Landing page starter.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 420,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#0f172a",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#64748b",
  },
});
