import { StyleSheet, Text, View } from "react-native";

export default function ContactPage() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact</Text>
      <Text style={styles.body}>Add your contact form here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#0f172a",
  },
  body: {
    fontSize: 16,
    color: "#475569",
  },
});
