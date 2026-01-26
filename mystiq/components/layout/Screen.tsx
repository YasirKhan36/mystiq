import { PropsWithChildren } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

type ScreenProps = PropsWithChildren<{
  scroll?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  safeAreaStyle?: StyleProp<ViewStyle>;
}>;

export function Screen({
  children,
  scroll = true,
  containerStyle,
  contentStyle,
  safeAreaStyle,
}: ScreenProps) {
  const safeAreaStyles = StyleSheet.flatten([styles.safeArea, safeAreaStyle]);
  const contentStyles = StyleSheet.flatten([styles.content, contentStyle]);

  if (!scroll) {
    return (
      <SafeAreaView style={safeAreaStyles}>
        <View style={contentStyles}>{children}</View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={safeAreaStyles}>
      <ScrollView contentContainerStyle={contentStyles}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  content: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
});
