import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';

import { DOMAIN_FILTERS } from '../data/internships';
import { FilterDomain } from '../types/internship';
import { colors, fonts, radii, spacing } from '../theme/tokens';

interface DomainChipsProps {
  selected: FilterDomain;
  onSelect: (domain: FilterDomain) => void;
}

export function DomainChips({
  selected,
  onSelect,
}: DomainChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scrollView}
      contentContainerStyle={styles.row}
    >
      {DOMAIN_FILTERS.map((domain) => {
        const isSelected = domain === selected;

        return (
          <Pressable
            key={domain}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelect(domain)}
            style={({ pressed }) => [
              styles.chip,
              isSelected
                ? styles.chipSelected
                : styles.chipDefault,
              pressed && !isSelected && styles.chipPressed,
            ]}
          >
            <Text
              style={[
                styles.label,
                isSelected
                  ? styles.labelSelected
                  : styles.labelDefault,
              ]}
            >
              {domain}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    height: 48,
    flexGrow: 0,
    flexShrink: 0,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterSm,
    paddingHorizontal: spacing.pageMargin,
  },

  chip: {
    minHeight: 38,
    paddingHorizontal: spacing.gutterLg,
    paddingVertical: spacing.gutterSm,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },

  chipSelected: {
    backgroundColor: colors.primaryContainer,
  },

  chipDefault: {
    backgroundColor: colors.surfaceLowest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },

  chipPressed: {
    backgroundColor: colors.surfaceLow,
  },

  label: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
  },

  labelSelected: {
    color: colors.onPrimary,
  },

  labelDefault: {
    color: colors.onSurfaceVariant,
  },
});