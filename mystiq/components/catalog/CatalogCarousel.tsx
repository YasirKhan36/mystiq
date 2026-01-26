import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  ImageBackground,
  ImageSourcePropType,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { perfumes } from "../../data/perfumes";
import { InfoSheet } from "./InfoSheet";

const AUTO_SCROLL_INTERVAL = 3000;

export function CatalogCarousel() {
  const { width, height } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const [isSheetExpanded, setIsSheetExpanded] = useState(false);
  const scrollX = useRef(new Animated.Value(0)).current;
  const dotOffset = Math.max(140, height * 0.22);
  const autoScrollTimer = useRef<NodeJS.Timeout | null>(null);

  const goToIndex = useCallback(
    (nextIndex: number, animated = true) => {
      const clampedIndex = Math.max(0, Math.min(nextIndex, perfumes.length - 1));
      Animated.spring(scrollX, {
        toValue: -clampedIndex * width,
        useNativeDriver: true,
        tension: 50,
        friction: 12,
      }).start();
      setIndex(clampedIndex);
    },
    [scrollX, width]
  );

  const goNext = useCallback(() => {
    const nextIndex = index >= perfumes.length - 1 ? 0 : index + 1;
    goToIndex(nextIndex);
  }, [index, goToIndex]);

  // Auto-scroll logic
  useEffect(() => {
    if (isSheetExpanded) {
      if (autoScrollTimer.current) {
        clearInterval(autoScrollTimer.current);
        autoScrollTimer.current = null;
      }
      return;
    }

    autoScrollTimer.current = setInterval(() => {
      goNext();
    }, AUTO_SCROLL_INTERVAL);

    return () => {
      if (autoScrollTimer.current) {
        clearInterval(autoScrollTimer.current);
      }
    };
  }, [isSheetExpanded, goNext]);

  // Handle width changes
  useEffect(() => {
    scrollX.setValue(-index * width);
  }, [width, index, scrollX]);

  const panResponder = useMemo(() => {
    let startX = 0;

    return PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 10 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
      onPanResponderGrant: () => {
        startX = -index * width;
        scrollX.stopAnimation();
      },
      onPanResponderMove: (_, gesture) => {
        const nextX = startX + gesture.dx;
        const clampedX = Math.max(
          -(perfumes.length - 1) * width,
          Math.min(0, nextX)
        );
        scrollX.setValue(clampedX);
      },
      onPanResponderRelease: (_, gesture) => {
        const velocity = gesture.vx;
        const movedBy = gesture.dx;

        let nextIndex = index;
        if (Math.abs(movedBy) > width * 0.2 || Math.abs(velocity) > 0.3) {
          if (movedBy < 0 || velocity < -0.3) {
            nextIndex = Math.min(index + 1, perfumes.length - 1);
          } else {
            nextIndex = Math.max(index - 1, 0);
          }
        }
        goToIndex(nextIndex);
      },
    });
  }, [index, width, scrollX, goToIndex]);

  const handleDotPress = (dotIndex: number) => {
    goToIndex(dotIndex);
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.slidesContainer,
          {
            width: width * perfumes.length,
            transform: [{ translateX: scrollX }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        {perfumes.map((item) => (
          <View key={item.id} style={[styles.slide, { width, height }]}>
            <ImageBackground
              source={item.image as ImageSourcePropType}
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
        ))}
      </Animated.View>
      <View style={[styles.dotsWrapper, { bottom: dotOffset }]}>
        <View style={styles.dots}>
          {perfumes.map((item, dotIndex) => (
            <Pressable
              key={item.id}
              onPress={() => handleDotPress(dotIndex)}
              hitSlop={8}
            >
              <View
                style={[
                  styles.dot,
                  dotIndex === index ? styles.dotActive : styles.dotInactive,
                ]}
              />
            </Pressable>
          ))}
        </View>
      </View>
      <InfoSheet
        perfume={perfumes[index]}
        onExpandChange={setIsSheetExpanded}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
  },
  slidesContainer: {
    flexDirection: "row",
    cursor: Platform.OS === "web" ? "grab" : undefined,
  } as any,
  slide: {
    backgroundColor: "#f1f5f9",
    marginTop: -8,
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
    zIndex: 10,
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
