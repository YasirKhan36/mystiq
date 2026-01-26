import { useEffect, useRef, useState } from "react";
import {
  FlatList,
  ImageBackground,
  StyleSheet,
  useWindowDimensions,
  ViewToken,
  View,
} from "react-native";
import { perfumes } from "../../data/perfumes";
import { InfoSheet } from "./InfoSheet";

export function CatalogCarousel() {
  const { width, height } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList>(null);
  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 60 }).current;
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      const nextIndex = viewableItems[0]?.index ?? 0;
      setIndex(nextIndex ?? 0);
    }
  ).current;
  const dotOffset = Math.max(140, height * 0.22);

  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: index * width, animated: false });
  }, [width, index]);

  return (
    <View style={styles.container}>
      <FlatList
        key={width}
        ref={listRef}
        data={perfumes}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        snapToInterval={width}
        decelerationRate="fast"
        extraData={width}
        showsHorizontalScrollIndicator={false}
        viewabilityConfig={viewabilityConfig}
        onViewableItemsChanged={onViewableItemsChanged}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width, height }]}>
            <ImageBackground
              source={item.image}
              style={styles.background}
              imageStyle={[
                styles.backgroundImage,
                { transform: [{ translateY: -height * 0.05 }] },
              ]}
              resizeMode="contain"
            >
              <View style={styles.overlay} />
            </ImageBackground>
          </View>
        )}
      />
      <View style={[styles.dotsWrapper, { bottom: dotOffset }]}>
        <View style={styles.dots}>
          {perfumes.map((item, dotIndex) => (
            <View
              key={item.id}
              style={[
                styles.dot,
                dotIndex === index ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>
      </View>
      <InfoSheet perfume={perfumes[index]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  slide: {
    backgroundColor: "#f1f5f9",
  },
  background: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backgroundImage: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  dotsWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: "#0f172a",
  },
  dotInactive: {
    backgroundColor: "rgba(15, 23, 42, 0.3)",
  },
});
