import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Domain, Internship, WorkMode } from '../types/internship';
import { colors, fonts, radii, shadows, spacing } from '../theme/tokens';

function getDomainIcon(domain: Domain): keyof typeof MaterialIcons.glyphMap {
  switch (domain) {
    case 'Development':
      return 'code';
    case 'Design':
      return 'palette';
    case 'Data':
      return 'analytics';
    case 'Security':
      return 'security';
  }
}

function getWorkModeVisual(mode: WorkMode): {
  icon: keyof typeof MaterialIcons.glyphMap;
  color: string;
} {
  switch (mode) {
    case 'Hybrid':
      return { icon: 'laptop-mac', color: colors.secondary };
    case 'Remote':
      return { icon: 'public', color: colors.success };
    case 'On-site':
      return { icon: 'apartment', color: colors.primary };
  }
}

interface InternshipCardProps {
  internship: Internship;
  saved?: boolean;
  applied?: boolean;
  onToggleSave?: (id: string) => void;
  onPressDetails: (internship: Internship) => void;
}

export function InternshipCard({
  internship,
  saved = false,
  applied = false,
  onToggleSave,
  onPressDetails,
}: InternshipCardProps) {
  const modeVisual = getWorkModeVisual(internship.workMode);

  return (
    <View style={[styles.card, shadows.card]}>
      <View style={styles.header}>
        <View style={styles.titleCluster}>
          <View style={styles.iconContainer}>
            <MaterialIcons
              name={getDomainIcon(internship.domain)}
              size={22}
              color={colors.secondary}
            />
          </View>
          <View style={styles.titleText}>
            <Text style={styles.title} numberOfLines={2}>
              {internship.title}
            </Text>
            <Text style={styles.company} numberOfLines={1}>
              {internship.company}
            </Text>
          </View>
        </View>

        <View style={styles.domainBadge}>
          <Text style={styles.domainBadgeText}>{internship.domain}</Text>
        </View>
      </View>

      <View style={styles.metaRow}>
        <View style={styles.metaGroup}>
          <View style={styles.metaItem}>
            <MaterialIcons name={modeVisual.icon} size={16} color={modeVisual.color} />
            <Text style={styles.metaText}>{internship.workMode}</Text>
          </View>
          <View style={styles.metaItem}>
            <MaterialIcons name="location-on" size={16} color={colors.onSurfaceVariant} />
            <Text style={styles.metaText}>{internship.location}</Text>
          </View>
        </View>

        {applied && (
          <View style={styles.appliedTag}>
            <MaterialIcons name="check-circle" size={14} color={colors.success} />
            <Text style={styles.appliedText}>Applied</Text>
          </View>
        )}
      </View>

      <View style={styles.footerRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`View details for ${internship.title}`}
          onPress={() => onPressDetails(internship)}
          style={({ pressed }) => [styles.ctaButton, pressed && styles.ctaPressed]}
        >
          <Text style={styles.ctaText}>View Details</Text>
        </Pressable>

        {onToggleSave && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              saved ? `Remove ${internship.title} from saved` : `Save ${internship.title}`
            }
            accessibilityState={{ selected: saved }}
            onPress={() => onToggleSave(internship.id)}
            style={({ pressed }) => [
              styles.bookmarkButton,
              saved && styles.bookmarkButtonActive,
              pressed && styles.bookmarkButtonPressed,
            ]}
          >
            <MaterialIcons
              name={saved ? 'bookmark' : 'bookmark-outline'}
              size={19}
              color={saved ? colors.secondary : colors.onSurfaceVariant}
            />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceLowest,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    padding: spacing.gutterLg,
    gap: spacing.gutterMd,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.gutterMd,
  },
  titleCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterMd,
    flex: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.primary,
  },
  company: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.onSurfaceVariant,
  },
  domainBadge: {
    paddingHorizontal: spacing.gutterSm,
    paddingVertical: spacing.gutterXs,
    borderRadius: radii.default,
    backgroundColor: colors.secondaryContainer,
  },
  domainBadgeText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
    color: colors.onSecondaryContainer,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.gutterSm,
    flexWrap: 'wrap',
  },
  metaGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.gutterLg,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterXs,
  },
  metaText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.onSurfaceVariant,
  },
  appliedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterXs,
  },
  appliedText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    color: colors.success,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterSm,
  },
  ctaButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.gutterLg,
    paddingVertical: spacing.gutterSm,
  },
  ctaPressed: {
    backgroundColor: colors.surfaceContainer,
  },
  ctaText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
    color: colors.secondary,
  },
  bookmarkButton: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceLowest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookmarkButtonActive: {
    backgroundColor: colors.surfaceLow,
    borderColor: colors.secondaryContainer,
  },
  bookmarkButtonPressed: {
    backgroundColor: colors.surfaceContainer,
  },
});
