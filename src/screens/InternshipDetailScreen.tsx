import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { useInternHub } from '../context/InternHubContext';
import { Domain, RootStackParamList, WorkMode } from '../types/internship';
import { colors, fonts, radii, shadows, spacing } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'InternshipDetail'>;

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

function getModeIcon(mode: WorkMode): keyof typeof MaterialIcons.glyphMap {
  switch (mode) {
    case 'Hybrid':
      return 'laptop-mac';
    case 'Remote':
      return 'public';
    case 'On-site':
      return 'apartment';
  }
}

export function InternshipDetailScreen({ route, navigation }: Props) {
  const { internship } = route.params;
  const { isSaved, getAppliedRecord, toggleSaved, applyToInternship } = useInternHub();

  const saved = isSaved(internship.id);
  const appliedRecord = getAppliedRecord(internship.id);
  const isApplied = Boolean(appliedRecord);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back to internships"
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [styles.iconBtn, pressed && styles.iconBtnPressed]}
          >
            <MaterialIcons name="arrow-back" size={20} color={colors.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>Internship Details</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={saved ? 'Remove bookmark' : 'Save internship'}
          accessibilityState={{ selected: saved }}
          onPress={() => toggleSaved(internship.id)}
          style={({ pressed }) => [
            styles.iconBtn,
            saved && styles.iconBtnSaved,
            pressed && styles.iconBtnPressed,
          ]}
        >
          <MaterialIcons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color={saved ? colors.secondary : colors.onSurfaceVariant}
          />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.card, shadows.card]}>
          <View style={styles.heroRow}>
            <View style={styles.heroIconBox}>
              <MaterialIcons
                name={getDomainIcon(internship.domain)}
                size={28}
                color={colors.onPrimary}
              />
            </View>
            <View style={styles.heroText}>
              <Text style={styles.roleTitle}>{internship.title}</Text>
              <Text style={styles.companyLine}>
                {internship.company} · {internship.industry}
              </Text>
            </View>
          </View>

          <View style={styles.badgeRow}>
            <View style={styles.domainBadge}>
              <Text style={styles.domainBadgeText}>{internship.domain}</Text>
            </View>
            <View style={styles.modeBadge}>
              <MaterialIcons
                name={getModeIcon(internship.workMode)}
                size={14}
                color={colors.secondary}
              />
              <Text style={styles.modeBadgeText}>{internship.workMode}</Text>
            </View>
          </View>

          <View style={styles.metaGrid}>
            <View style={styles.metaBlock}>
              <View style={styles.metaIconBox}>
                <MaterialIcons name="schedule" size={18} color={colors.secondary} />
              </View>
              <View>
                <Text style={styles.metaLabel}>Duration</Text>
                <Text style={styles.metaValue}>{internship.duration}</Text>
              </View>
            </View>

            <View style={styles.metaBlock}>
              <View style={styles.metaIconBox}>
                <MaterialIcons name="location-on" size={18} color={colors.secondary} />
              </View>
              <View style={styles.metaValueWrap}>
                <Text style={styles.metaLabel}>Location</Text>
                <Text style={styles.metaValue} numberOfLines={1}>
                  {internship.location}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={[styles.card, shadows.card]}>
          <Text style={styles.sectionHeading}>Internship Description</Text>
          <Text style={styles.bodyCopy}>{internship.description}</Text>
        </View>

        {internship.skills.length > 0 && (
          <View style={[styles.card, shadows.card]}>
            <Text style={styles.sectionHeading}>Required Skills</Text>
            <View style={styles.skillsWrap}>
              {internship.skills.map((skill) => (
                <View key={skill} style={styles.skillChip}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {internship.responsibilities.length > 0 && (
          <View style={[styles.card, shadows.card]}>
            <Text style={styles.sectionHeading}>Responsibilities</Text>
            <View style={styles.responsibilitiesList}>
              {internship.responsibilities.map((item) => (
                <View key={item} style={styles.responsibilityRow}>
                  <MaterialIcons
                    name="check-circle"
                    size={18}
                    color={colors.secondary}
                    style={styles.checkIcon}
                  />
                  <Text style={styles.responsibilityText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      <View style={[styles.bottomBar, shadows.bar]}>
        {isApplied && appliedRecord?.submittedAt && (
          <Text style={styles.submittedCaption}>Submitted {appliedRecord.submittedAt}</Text>
        )}
        <Pressable
          accessibilityRole="button"
          disabled={isApplied}
          onPress={() => applyToInternship(internship.id)}
          style={({ pressed }) => [
            styles.applyButton,
            isApplied ? styles.applyButtonSuccess : styles.applyButtonDefault,
            pressed && !isApplied && styles.applyButtonPressed,
          ]}
        >
          {isApplied && <MaterialIcons name="check-circle" size={18} color={colors.onSuccess} />}
          <Text style={styles.applyText}>
            {isApplied ? 'Application Submitted' : 'Apply Now'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.pageMargin,
    paddingVertical: spacing.gutterMd,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterMd,
  },
  headerTitle: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.primary,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceLowest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnSaved: {
    backgroundColor: colors.surfaceLow,
    borderColor: colors.secondaryContainer,
  },
  iconBtnPressed: {
    backgroundColor: colors.surfaceLow,
  },
  scrollContent: {
    paddingHorizontal: spacing.pageMargin,
    paddingTop: spacing.gutterXl,
    paddingBottom: spacing.gutterXl,
    gap: spacing.gutterLg,
  },
  card: {
    backgroundColor: colors.surfaceLowest,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    padding: spacing.gutterLg,
    gap: spacing.gutterMd,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.gutterMd,
  },
  heroIconBox: {
    width: 56,
    height: 56,
    borderRadius: radii.lg,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroText: {
    flex: 1,
    gap: spacing.gutterXs,
  },
  roleTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.2,
    color: colors.primary,
  },
  companyLine: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    lineHeight: 21,
    color: colors.onSurfaceVariant,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.gutterSm,
  },
  domainBadge: {
    paddingHorizontal: spacing.gutterMd,
    paddingVertical: spacing.gutterXs,
    borderRadius: radii.default,
    backgroundColor: colors.secondaryContainer,
  },
  domainBadgeText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.onSecondaryContainer,
  },
  modeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterXs,
    paddingHorizontal: spacing.gutterMd,
    paddingVertical: spacing.gutterXs,
    borderRadius: radii.default,
    backgroundColor: colors.surfaceLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  modeBadgeText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.secondary,
  },
  metaGrid: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    paddingTop: spacing.gutterMd,
    gap: spacing.gutterMd,
  },
  metaBlock: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterSm,
  },
  metaIconBox: {
    width: 36,
    height: 36,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaValueWrap: {
    flex: 1,
  },
  metaLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    lineHeight: 14,
    color: colors.onSurfaceVariant,
  },
  metaValue: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.primary,
    fontVariant: ['tabular-nums'],
  },
  sectionHeading: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.primary,
  },
  bodyCopy: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    lineHeight: 21,
    color: colors.onSurfaceVariant,
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.gutterSm,
  },
  skillChip: {
    paddingHorizontal: spacing.gutterMd,
    paddingVertical: spacing.gutterXs,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  skillText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.primary,
  },
  responsibilitiesList: {
    gap: spacing.gutterMd,
  },
  responsibilityRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.gutterSm,
  },
  checkIcon: {
    marginTop: 2,
  },
  responsibilityText: {
    flex: 1,
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    lineHeight: 21,
    color: colors.onSurfaceVariant,
  },
  bottomBar: {
    backgroundColor: colors.surfaceLowest,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    paddingHorizontal: spacing.pageMargin,
    paddingVertical: spacing.gutterMd,
    gap: spacing.gutterXs,
  },
  submittedCaption: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  applyButton: {
    width: '100%',
    minHeight: 48,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.gutterSm,
    paddingHorizontal: spacing.gutterXl,
    paddingVertical: spacing.gutterMd,
  },
  applyButtonDefault: {
    backgroundColor: colors.secondary,
  },
  applyButtonPressed: {
    backgroundColor: colors.blueVibrant,
  },
  applyButtonSuccess: {
    backgroundColor: colors.success,
  },
  applyText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
    color: colors.onSecondary,
  },
});
