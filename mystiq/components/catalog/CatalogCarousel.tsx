import { useEffect, useRef, useState } from "react";
import {
  FlatList,
  ImageBackground,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { perfumes } from "../../data/perfumes";
import { InfoSheet } from "./InfoSheet";

export function CatalogCarousel() {
  const { width, height } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList>(null);
  const dotOffset = Math.max(160, height * 0.28);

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
        onMomentumScrollEnd={(event) => {
          const nextIndex = Math.round(
            event.nativeEvent.contentOffset.x / width
          );
          setIndex(nextIndex);
        }}
        renderItem={({ item }) => (
          <View style={{ width, height }}>
            <ImageBackground
              source={item.image}
              style={styles.background}
              imageStyle={styles.backgroundImage}
              resizeMode="cover"
            >
              <View style={styles.overlay} />
            </ImageBackground>
          </View>
        )}
      />
      <View style={[styles.dots, { bottom: dotOffset }]}>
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
      <InfoSheet perfume={perfumes[index]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    backgroundColor: "rgba(15, 23, 42, 0.2)",
  },
  dots: {
    position: "absolute",
    bottom: 220,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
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
