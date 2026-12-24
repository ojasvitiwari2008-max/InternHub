import React, { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { InternshipCard } from '../components/InternshipCard';
import { useInternHub } from '../context/InternHubContext';
import { Internship, MainTabParamList, RootStackParamList } from '../types/internship';
import { colors, fonts, radii, spacing } from '../theme/tokens';

export function SavedScreen() {
  const stackNav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const tabNav = useNavigation<BottomTabNavigationProp<MainTabParamList>>();
  const { internships, savedIds, toggleSaved, getAppliedRecord } = useInternHub();

  const savedList = useMemo(() => {
    const byId = new Map<string, Internship>();
    internships.forEach((item) => byId.set(item.id, item));
    return savedIds
      .map((id) => byId.get(id))
      .filter((item): item is Internship => Boolean(item));
  }, [internships, savedIds]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AppHeader />

      {savedList.length === 0 ? (
        <View style={styles.emptyWrap}>
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconCircle}>
              <MaterialIcons name="bookmark-outline" size={26} color={colors.secondary} />
            </View>
            <Text style={styles.emptyTitle}>No saved roles yet</Text>
            <Text style={styles.emptyText}>
              Tap the bookmark icon on any internship to keep track of roles here.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => tabNav.navigate('Explore')}
              style={({ pressed }) => [styles.primaryBtn, pressed && styles.primaryBtnPressed]}
            >
              <Text style={styles.primaryBtnText}>Browse Internships</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <FlatList
          data={savedList}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={styles.gap} />}
          ListHeaderComponent={
            <View style={styles.header}>
              <View>
                <Text style={styles.heading}>Saved Internships</Text>
                <Text style={styles.subheading}>Bookmarked opportunities you want to revisit.</Text>
              </View>
              <Text style={styles.count}>
                {savedList.length === 1 ? '1 role' : `${savedList.length} roles`}
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <InternshipCard
              internship={item}
              saved
              applied={Boolean(getAppliedRecord(item.id))}
              onToggleSave={toggleSaved}
              onPressDetails={(selected) =>
                stackNav.navigate('InternshipDetail', { internship: selected })
              }
            />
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
