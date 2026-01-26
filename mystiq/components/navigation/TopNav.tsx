import { Link, usePathname } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type NavItem = {
  label: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <View style={styles.nav}>
      <Text style={styles.brand}>Mystiq</Text>
      <View style={styles.links}>
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href as any} asChild>
              <Pressable style={styles.linkButton}>
                <Text style={[styles.linkText, active && styles.linkTextActive]}>
                  {item.label}
                </Text>
              </Pressable>
            </Link>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  brand: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a",
  },
  links: {
    flexDirection: "row",
    alignItems: "center",
  },
  linkButton: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginLeft: 8,
  },
  linkText: {
    fontSize: 14,
    color: "#334155",
  },
  linkTextActive: {
    color: "#0f172a",
    fontWeight: "600",
  },
});
