import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, fonts, radii, spacing } from '../theme/tokens';

interface ErrorStateProps {
  message?: string | null;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <View style={styles.container} accessibilityRole="alert">
      <Image
        source={require('../../assets/images/error_illustration.jpg')}
        accessibilityLabel="Disconnected cloud illustration"
        resizeMode="contain"
        style={styles.illustration}
      />

      <View style={styles.copy}>
        <Text style={styles.title}>Something went wrong.</Text>
        <Text style={styles.subtitle}>
          {message ?? "We couldn't load internships. Please try again."}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onRetry}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <MaterialIcons name="refresh" size={18} color={colors.onSecondary} />
        <Text style={styles.buttonText}>Retry</Text>
      </Pressable>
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
    gap: spacing.gutterLg,
  },
  illustration: {
    width: 176,
    height: 176,
    borderRadius: radii.lg,
  },
  copy: {
    alignItems: 'center',
    gap: spacing.gutterSm,
    maxWidth: 280,
  },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.25,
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
  button: {
    flexDirection: 'row',
    width: 220,
    minHeight: 46,
    gap: spacing.gutterSm,
    borderRadius: radii.md,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.gutterXl,
    paddingVertical: spacing.gutterMd,
    marginTop: spacing.gutterSm,
  },
  buttonPressed: {
    backgroundColor: colors.blueVibrant,
  },
  buttonText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
    color: colors.onSecondary,
  },
});
