import { StyleSheet, View } from "react-native";
import { CatalogCarousel } from "../../components/catalog/CatalogCarousel";
import { SeoHead } from "../../components/seo/SeoHead";

export default function CatalogPage() {
  return (
    <>
      <SeoHead
        title="Mystiq Catalog | Signature Scents"
        description="Explore the Mystiq catalog with a curated selection of premium fragrances and signature notes."
      />
      <View style={styles.container}>
        <CatalogCarousel />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: "80%",
    backgroundColor: "#f8fafc",
    overflow: "hidden",
    width: "100%",
  },
});
