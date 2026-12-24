import React, { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { useInternHub } from '../context/InternHubContext';
import {
  AppliedRecord,
  Domain,
  Internship,
  MainTabParamList,
  RootStackParamList,
  WorkMode,
} from '../types/internship';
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

interface AppliedCardRow {
  record: AppliedRecord;
  internship: Internship;
}

export function AppliedScreen() {
  const stackNav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const tabNav = useNavigation<BottomTabNavigationProp<MainTabParamList>>();
  const { internships, appliedRecords, withdrawApplication } = useInternHub();

  const rows = useMemo<AppliedCardRow[]>(() => {
    const byId = new Map<string, Internship>();
    internships.forEach((item) => byId.set(item.id, item));
    return appliedRecords
      .map((record) => {
        const internship = byId.get(record.internshipId);
        return internship ? { record, internship } : null;
      })
      .filter((entry): entry is AppliedCardRow => Boolean(entry));
  }, [internships, appliedRecords]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AppHeader />

      {rows.length === 0 ? (
        <View style={styles.emptyWrap}>
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconCircle}>
              <MaterialIcons name="work-outline" size={26} color={colors.secondary} />
            </View>
            <Text style={styles.emptyTitle}>No applications submitted</Text>
            <Text style={styles.emptyText}>
              When you apply to an internship, your submission history will appear here.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => tabNav.navigate('Explore')}
              style={({ pressed }) => [styles.primaryBtn, pressed && styles.primaryBtnPressed]}
            >
              <Text style={styles.primaryBtnText}>Explore Opportunities</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <FlatList
          data={rows}
          keyExtractor={(entry) => entry.record.internshipId}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={styles.gap} />}
          ListHeaderComponent={
            <View style={styles.header}>
              <View>
                <Text style={styles.heading}>Applied Internships</Text>
                <Text style={styles.subheading}>Track the status of your submitted applications.</Text>
              </View>
              <Text style={styles.count}>
                {rows.length === 1 ? '1 total' : `${rows.length} total`}
              </Text>
            </View>
          }
          renderItem={({ item: { record, internship } }) => (
            <View style={[styles.card, shadows.card]}>
              <View style={styles.cardHeader}>
                <View style={styles.cardLeft}>
                  <View style={styles.iconBox}>
                    <MaterialIcons
                      name={getDomainIcon(internship.domain)}
                      size={22}
                      color={colors.secondary}
                    />
                  </View>
                  <View style={styles.titleWrap}>
                    <Text style={styles.title} numberOfLines={1}>
                      {internship.title}
                    </Text>
                    <Text style={styles.company} numberOfLines={1}>
                      {internship.company}
                    </Text>
                  </View>
                </View>

                <View style={styles.statusBadge}>
                  <MaterialIcons
                    name="check-circle"
                    size={14}
                    color={colors.onSuccessContainer}
                  />
                  <Text style={styles.statusText}>{record.status}</Text>
                </View>
              </View>

              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <MaterialIcons
                    name={getModeIcon(internship.workMode)}
                    size={15}
                    color={colors.secondary}
                  />
                  <Text style={styles.metaText}>
                    {internship.workMode} · {internship.location}
                  </Text>
                </View>
                <Text style={styles.dateText}>Submitted {record.submittedAt}</Text>
              </View>

              <View style={styles.actionRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() =>
                    stackNav.navigate('InternshipDetail', { internship })
                  }
                  style={({ pressed }) => [styles.detailsBtn, pressed && styles.detailsBtnPressed]}
                >
                  <Text style={styles.detailsBtnText}>View Details</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Withdraw application for ${internship.title}`}
                  onPress={() => withdrawApplication(internship.id)}
                  style={({ pressed }) => [
                    styles.withdrawBtn,
                    pressed && styles.withdrawBtnPressed,
                  ]}
                >
                  <MaterialIcons name="delete-outline" size={18} color={colors.onSurfaceVariant} />
                </Pressable>
              </View>
            </View>
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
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
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.gutterMd,
    marginBottom: spacing.gutterLg,
  },
  heading: {
    fontFamily: fonts.displayBold,
    fontSize: 22,
    lineHeight: 28,
    color: colors.primary,
  },
  subheading: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  count: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    color: colors.onSurfaceVariant,
    fontVariant: ['tabular-nums'],
    paddingTop: 6,
  },
  list: {
    padding: spacing.pageMargin,
  },
  gap: {
    height: spacing.gutterLg,
  },
  card: {
    backgroundColor: colors.surfaceLowest,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    padding: spacing.gutterLg,
    gap: spacing.gutterMd,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.gutterSm,
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterMd,
    flex: 1,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrap: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 16,
    color: colors.primary,
  },
  company: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.onSurfaceVariant,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.gutterSm,
    paddingVertical: spacing.gutterXs,
    borderRadius: radii.default,
    backgroundColor: colors.successContainer,
  },
  statusText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    color: colors.onSuccessContainer,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.gutterSm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.onSurfaceVariant,
  },
  dateText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.onSurfaceVariant,
    fontVariant: ['tabular-nums'],
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterSm,
  },
  detailsBtn: {
    flex: 1,
    minHeight: 42,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsBtnPressed: {
    backgroundColor: colors.surfaceContainer,
  },
  detailsBtnText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.secondary,
  },
  withdrawBtn: {
    width: 42,
    height: 42,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceLowest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  withdrawBtnPressed: {
    backgroundColor: colors.errorContainer,
    borderColor: colors.error,
  },
  emptyWrap: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.pageMargin,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: spacing.section,
    paddingHorizontal: spacing.gutterXl,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    gap: spacing.gutterMd,
  },
  emptyIconCircle: {
    width: 56,
    height: 56,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 17,
    color: colors.primary,
    textAlign: 'center',
  },
  emptyText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    lineHeight: 21,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
  primaryBtn: {
    minHeight: 44,
    paddingHorizontal: spacing.gutterXl,
    borderRadius: radii.md,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.gutterXs,
  },
  primaryBtnPressed: {
    backgroundColor: colors.blueVibrant,
  },
  primaryBtnText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.onSecondary,
  },
});
