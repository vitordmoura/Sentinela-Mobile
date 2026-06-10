import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View, type ViewStyle } from "react-native";
import { useTheme } from "@/hooks/useTheme";

export function Skeleton({ width = "100%" as ViewStyle["width"], height = 16, radius = 8, style }: { width?: ViewStyle["width"]; height?: number; radius?: number; style?: ViewStyle }) {
  const { theme } = useTheme();
  const opacity = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 0.4, duration: 700, useNativeDriver: true }),
    ]));
    loop.start(); return () => loop.stop();
  }, [opacity]);
  return <Animated.View style={[{ width, height, borderRadius: radius, backgroundColor: theme.colors.surface2, opacity }, style]} />;
}

export function CityCardSkeleton() {
  const { theme } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: 18 }]}>
      <View style={styles.row}><Skeleton width="55%" height={16} /><Skeleton width={30} height={26} /></View>
      <Skeleton height={44} radius={8} />
      <View style={styles.row}>
        <Skeleton width="30%" height={40} radius={8} />
        <Skeleton width="30%" height={40} radius={8} />
        <Skeleton width="30%" height={40} radius={8} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, gap: 12, borderWidth: 1 },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
});
