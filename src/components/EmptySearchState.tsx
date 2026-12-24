import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface EmptySearchStateProps {
  onClearFilters: () => void;
}

export function EmptySearchState({
  onClearFilters,
}: EmptySearchStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.illustrationContainer}>
        <Image
          source={require('../../assets/images/empty_search_illustration.jpg')}
          style={styles.illustration}
          resizeMode="contain"
          accessibilityLabel="Magnifying glass over blank document cards"
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.heading}>
          No internships found.
        </Text>

        <Text style={styles.description}>
          Try another keyword or change your filters.
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Pressable
          onPress={onClearFilters}
          style={({ pressed }) => [
            styles.clearButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>
            Clear Filters
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
    gap: 12,
  },

  illustrationContainer: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },

  illustration: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },

  textContainer: {
    alignItems: 'center',
    maxWidth: 280,
    gap: 6,
  },

  heading: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: '#00142F',
    textAlign: 'center',
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '400',
    color: '#44474E',
    textAlign: 'center',
  },

  buttonContainer: {
    width: 220,
    paddingTop: 4,
  },

  clearButton: {
    backgroundColor: '#0051D5',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
});