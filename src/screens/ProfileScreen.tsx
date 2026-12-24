import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

import { AppHeader } from '../components/AppHeader';
import { useInternHub } from '../context/InternHubContext';
import { useAuth } from '../context/AuthContext';
import { ALL_DOMAINS } from '../data/internships';
import { Domain, MainTabParamList, UserProfile } from '../types/internship';
import { colors, fonts, radii, shadows, spacing } from '../theme/tokens';

export function ProfileScreen() {
  const tabNav = useNavigation<BottomTabNavigationProp<MainTabParamList>>();

  const { signOut, user } = useAuth();

  const {
    profile,
    savedIds,
    appliedRecords,
    updateProfile,
    retry,
    simulateError,
  } = useInternHub();

  const [draft, setDraft] = useState<UserProfile>({
    ...profile,
    fullName:
      user?.user_metadata?.full_name || profile.fullName,
    email: user?.email || profile.email,
  });
  const [savedNotice, setSavedNotice] = useState(false);

  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

useEffect(() => {
  setDraft({
    ...profile,
    fullName:
      user?.user_metadata?.full_name || profile.fullName,
    email: user?.email || profile.email,
  });
}, [profile, user]);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const toggleDomain = (domain: Domain) => {
    setDraft((prev) => {
      const exists = prev.preferredDomains.includes(domain);

      return {
        ...prev,
        preferredDomains: exists
          ? prev.preferredDomains.filter((d) => d !== domain)
          : [...prev.preferredDomains, domain],
      };
    });

    setSavedNotice(false);
  };

  const handleSave = () => {
    updateProfile(draft);
    setSavedNotice(true);

    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
    }

    noticeTimerRef.current = setTimeout(
      () => setSavedNotice(false),
      2400
    );
  };

  const handleReloadFeed = () => {
    tabNav.navigate('Explore');
    retry();
  };

  const handleSimulateError = () => {
    tabNav.navigate('Explore');
    simulateError();
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of InternHub?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
            } catch (error) {
              Alert.alert(
                'Logout Failed',
                error instanceof Error
                  ? error.message
                  : 'Something went wrong. Please try again.'
              );
            }
          },
        },
      ]
    );
  };

  const initials = draft.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AppHeader />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View>
            <Text style={styles.heading}>Profile</Text>

            <Text style={styles.subheading}>
              Manage your student details and internship preferences.
            </Text>
          </View>

          {/* Profile Summary */}

          <View style={[styles.summaryCard, shadows.card]}>
            <View style={styles.identityRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {initials || 'IH'}
                </Text>
              </View>

              <View style={styles.identityText}>
                <Text style={styles.profileName} numberOfLines={1}>
                  {draft.fullName}
                </Text>

                <Text style={styles.profileMeta} numberOfLines={1}>
                  {draft.university} · Class of {draft.graduationYear}
                </Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{savedIds.length}</Text>
                <Text style={styles.statLabel}>Saved</Text>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.stat}>
                <Text style={styles.statValue}>
                  {appliedRecords.length}
                </Text>
                <Text style={styles.statLabel}>Applied</Text>
              </View>
            </View>
          </View>

          {/* Candidate Information */}

          <View style={[styles.formCard, shadows.card]}>
            <Text style={styles.sectionTitle}>
              Candidate Information
            </Text>

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Full name</Text>

              <TextInput
                value={draft.fullName}
                onChangeText={(value) => {
                  setDraft((prev) => ({
                    ...prev,
                    fullName: value,
                  }));
                  setSavedNotice(false);
                }}
                style={styles.input}
                placeholderTextColor={colors.onSurfaceVariant}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Email address</Text>

              <TextInput
                value={draft.email}
                onChangeText={(value) => {
                  setDraft((prev) => ({
                    ...prev,
                    email: value,
                  }));
                  setSavedNotice(false);
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
                placeholderTextColor={colors.onSurfaceVariant}
              />
            </View>

            <View style={styles.fieldRow}>
              <View style={[styles.field, styles.fieldWide]}>
                <Text style={styles.fieldLabel}>University</Text>

                <TextInput
                  value={draft.university}
                  onChangeText={(value) => {
                    setDraft((prev) => ({
                      ...prev,
                      university: value,
                    }));
                    setSavedNotice(false);
                  }}
                  style={styles.input}
                  placeholderTextColor={colors.onSurfaceVariant}
                />
              </View>

              <View style={[styles.field, styles.fieldNarrow]}>
                <Text style={styles.fieldLabel}>Grad year</Text>

                <TextInput
                  value={draft.graduationYear}
                  onChangeText={(value) => {
                    setDraft((prev) => ({
                      ...prev,
                      graduationYear: value,
                    }));
                    setSavedNotice(false);
                  }}
                  keyboardType="numeric"
                  style={[styles.input, styles.tabular]}
                  placeholderTextColor={colors.onSurfaceVariant}
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Portfolio or GitHub</Text>

              <TextInput
                value={draft.portfolioUrl}
                onChangeText={(value) => {
                  setDraft((prev) => ({
                    ...prev,
                    portfolioUrl: value,
                  }));
                  setSavedNotice(false);
                }}
                autoCapitalize="none"
                style={styles.input}
                placeholderTextColor={colors.onSurfaceVariant}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Preferred domains</Text>

              <View style={styles.chipsWrap}>
                {ALL_DOMAINS.map((domain) => {
                  const selected =
                    draft.preferredDomains.includes(domain);

                  return (
                    <Pressable
                      key={domain}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      onPress={() => toggleDomain(domain)}
                      style={[
                        styles.domainChip,
                        selected
                          ? styles.domainChipActive
                          : styles.domainChipInactive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.domainChipText,
                          selected
                            ? styles.domainChipTextActive
                            : styles.domainChipTextInactive,
                        ]}
                      >
                        {domain}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Save Profile */}

            <View style={styles.saveRow}>
              <Pressable
                accessibilityRole="button"
                onPress={handleSave}
                style={({ pressed }) => [
                  styles.saveButton,
                  pressed && styles.saveButtonPressed,
                ]}
              >
                <MaterialIcons
                  name="save"
                  size={18}
                  color={colors.onSecondary}
                />

                <Text style={styles.saveButtonText}>
                  Save Changes
                </Text>
              </Pressable>

              {savedNotice && (
                <View style={styles.noticeRow}>
                  <MaterialIcons
                    name="check-circle"
                    size={16}
                    color={colors.success}
                  />

                  <Text style={styles.noticeText}>
                    Preferences saved
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* Feed States */}

          <View style={styles.statesCard}>
            <View>
              <Text style={styles.statesTitle}>Feed States</Text>

              <Text style={styles.statesSubtitle}>
                Preview the loading and error recovery views on the Explore screen.
              </Text>
            </View>

            <View style={styles.statesActions}>
              <Pressable
                accessibilityRole="button"
                onPress={handleReloadFeed}
                style={({ pressed }) => [
                  styles.stateBtn,
                  pressed && styles.stateBtnPressed,
                ]}
              >
                <MaterialIcons
                  name="refresh"
                  size={16}
                  color={colors.secondary}
                />

                <Text style={styles.stateBtnText}>
                  Reload Feed
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={handleSimulateError}
                style={({ pressed }) => [
                  styles.stateBtn,
                  pressed && styles.stateBtnPressed,
                ]}
              >
                <MaterialIcons
                  name="cloud-off"
                  size={16}
                  color={colors.error}
                />

                <Text style={styles.stateBtnText}>
                  Simulate Error
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Logout */}

          <Pressable
            accessibilityRole="button"
            onPress={handleLogout}
            style={({ pressed }) => [
              styles.logoutButton,
              pressed && styles.logoutButtonPressed,
            ]}
          >
            <MaterialIcons
              name="logout"
              size={19}
              color={colors.error}
            />

            <Text style={styles.logoutButtonText}>
              Log Out
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  flex: {
    flex: 1,
  },

  content: {
    padding: spacing.pageMargin,
    gap: spacing.gutterLg,
    paddingBottom: spacing.section,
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

  summaryCard: {
    padding: spacing.gutterLg,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    backgroundColor: colors.surfaceLowest,
    gap: spacing.gutterMd,
  },

  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterMd,
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: radii.full,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    fontFamily: fonts.displayBold,
    fontSize: 18,
    color: colors.onPrimary,
  },

  identityText: {
    flex: 1,
  },

  profileName: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 17,
    color: colors.primary,
  },

  profileMeta: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.onSurfaceVariant,
  },

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    paddingTop: spacing.gutterMd,
  },

  stat: {
    alignItems: 'center',
  },

  statValue: {
    fontFamily: fonts.displayBold,
    fontSize: 20,
    color: colors.primary,
    fontVariant: ['tabular-nums'],
  },

  statLabel: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },

  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: colors.outlineVariant,
  },

  formCard: {
    padding: spacing.gutterLg,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    backgroundColor: colors.surfaceLowest,
    gap: spacing.gutterMd,
  },

  sectionTitle: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 16,
    color: colors.primary,
  },

  field: {
    gap: 6,
  },

  fieldRow: {
    flexDirection: 'row',
    gap: spacing.gutterMd,
  },

  fieldWide: {
    flex: 2,
  },

  fieldNarrow: {
    flex: 1,
  },

  fieldLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.onSurfaceVariant,
  },

  input: {
    minHeight: 44,
    paddingHorizontal: spacing.gutterMd,
    paddingVertical: spacing.gutterSm,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    backgroundColor: colors.surfaceLowest,
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    color: colors.onSurface,
  },

  tabular: {
    fontVariant: ['tabular-nums'],
  },

  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.gutterSm,
    paddingTop: 2,
  },

  domainChip: {
    minHeight: 36,
    paddingHorizontal: spacing.gutterLg,
    paddingVertical: spacing.gutterSm,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },

  domainChipActive: {
    backgroundColor: colors.primaryContainer,
  },

  domainChipInactive: {
    backgroundColor: colors.surfaceLowest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },

  domainChipText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
  },

  domainChipTextActive: {
    color: colors.onPrimary,
  },

  domainChipTextInactive: {
    color: colors.onSurfaceVariant,
  },

  saveRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.gutterMd,
    paddingTop: spacing.gutterXs,
  },

  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.gutterSm,
    minHeight: 44,
    paddingHorizontal: spacing.gutterLg,
    borderRadius: radii.md,
    backgroundColor: colors.secondary,
  },

  saveButtonPressed: {
    backgroundColor: colors.blueVibrant,
  },

  saveButtonText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.onSecondary,
  },

  noticeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  noticeText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.success,
  },

  statesCard: {
    padding: spacing.gutterLg,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    backgroundColor: colors.surface,
    gap: spacing.gutterMd,
  },

  statesTitle: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 15,
    color: colors.primary,
  },

  statesSubtitle: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },

  statesActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.gutterSm,
  },

  stateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 40,
    paddingHorizontal: spacing.gutterMd,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    backgroundColor: colors.surfaceLowest,
  },

  stateBtnPressed: {
    backgroundColor: colors.surfaceLow,
  },

  stateBtnText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.primary,
  },

  logoutButton: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.gutterSm,
    borderWidth: 1,
    borderColor: colors.error,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceLowest,
    marginTop: spacing.gutterSm,
  },

  logoutButtonPressed: {
    backgroundColor: colors.errorContainer,
  },

  logoutButtonText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.error,
  },
});