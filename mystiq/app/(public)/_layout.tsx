import { Slot } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Screen } from "../../components/layout/Screen";
import { TopNav } from "../../components/navigation/TopNav";
import { firebaseApp } from "../../lib/firebase";

export default function PublicLayout() {
  if (firebaseApp) {
    // Firebase is initialized and ready for use.
  }

  return (
    <Screen>
      <TopNav />
      <View style={styles.pageContent}>
        <Slot />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  pageContent: {
    flex: 1,
    paddingTop: 32,
  },
});
