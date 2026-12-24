import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors, fonts, radii, spacing } from '../theme/tokens';

export function LoadingState() {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 900,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [rotation]);

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      <View style={styles.ringWrap}>
        <Animated.View style={{ transform: [{ rotate: spin }] }}>
          <Svg width={48} height={48} viewBox="0 0 48 48" fill="none">
            <Circle cx={24} cy={24} r={19} stroke={colors.secondaryContainer} strokeWidth={4} />
            <Path
              d="M24 5C34.4934 5 43 13.5066 43 24"
              stroke={colors.secondary}
              strokeWidth={4}
              strokeLinecap="round"
            />
          </Svg>
        </Animated.View>
      </View>

      <View style={styles.copy}>
        <Text style={styles.title}>Finding opportunities for you...</Text>
        <Text style={styles.subtitle}>
          Matching internships with your profile and preferred domains.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.pageMargin,
    paddingVertical: spacing.section,
    gap: spacing.gutterXl,
  },
  ringWrap: {
    width: 80,
    height: 80,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    alignItems: 'center',
    gap: spacing.gutterSm,
    maxWidth: 280,
  },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.2,
    color: colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    lineHeight: 21,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
});
