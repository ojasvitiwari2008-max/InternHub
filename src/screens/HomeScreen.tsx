import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { DomainChips } from '../components/DomainChips';
import { EmptySearchState } from '../components/EmptySearchState';
import { ErrorState } from '../components/ErrorState';
import { InternshipCard } from '../components/InternshipCard';
import { LoadingState } from '../components/LoadingState';
import { SearchBar } from '../components/SearchBar';
import { useInternHub } from '../context/InternHubContext';
import { FilterDomain, Internship, RootStackParamList } from '../types/internship';
import { colors, fonts, radii, spacing } from '../theme/tokens';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const {
    internships,
    status,
    errorMessage,
    retry,
    isSaved,
    getAppliedRecord,
  } = useInternHub();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDomain, setActiveDomain] = useState<FilterDomain>('All');

  const filteredInternships = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return internships.filter((item) => {
      const matchesDomain = activeDomain === 'All' || item.domain === activeDomain;
      if (!matchesDomain) {
        return false;
      }
      if (!query) {
        return true;
      }

      return (
        item.title.toLowerCase().includes(query) ||
        item.company.toLowerCase().includes(query) ||
        item.domain.toLowerCase().includes(query) ||
        item.workMode.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.skills.some((skill) => skill.toLowerCase().includes(query)) ||
        item.keywords.some((keyword) => keyword.toLowerCase().includes(query))
      );
    });
  }, [internships, searchQuery, activeDomain]);

  const handleOpenDetail = (internship: Internship) => {
    navigation.navigate('InternshipDetail', { internship });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveDomain('All');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AppHeader />

      {status === 'loading' && <LoadingState />}

      {status === 'error' && <ErrorState message={errorMessage} onRetry={retry} />}

      {status === 'success' && (
        <View style={styles.body}>
          <View style={styles.controlsTop}>
            <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
          </View>

          <DomainChips selected={activeDomain} onSelect={setActiveDomain} />

          {filteredInternships.length === 0 ? (
            <EmptySearchState onClearFilters={handleClearFilters} />
          ) : (
            <FlatList
              data={filteredInternships}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContent}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
              ListHeaderComponent={
                <View style={styles.resultsHeader}>
                  <Text style={styles.sectionTitle}>Featured Internships</Text>
                  <View style={styles.resultsRight}>
                    <Text style={styles.resultsCount}>
                      {filteredInternships.length === 1
                        ? '1 role'
                        : `${filteredInternships.length} roles`}
                    </Text>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel="Refresh internships"
                      onPress={retry}
                      style={({ pressed }) => [
                        styles.refreshButton,
                        pressed && styles.refreshPressed,
                      ]}
                    >
                      <MaterialIcons
                        name="refresh"
                        size={18}
                        color={colors.onSurfaceVariant}
                      />
                    </Pressable>
                  </View>
                </View>
              }
              renderItem={({ item }) => (
                <InternshipCard
                  internship={item}
                  saved={isSaved(item.id)}
                  applied={Boolean(getAppliedRecord(item.id))}
                  onPressDetails={handleOpenDetail}
                />
              )}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    flex: 1,
    paddingTop: spacing.gutterXl,
    gap: spacing.gutterLg,
  },
  controlsTop: {
    paddingHorizontal: spacing.pageMargin,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.gutterLg,
  },
  sectionTitle: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.primary,
  },
  resultsRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterSm,
  },
  resultsCount: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
    color: colors.onSurfaceVariant,
    fontVariant: ['tabular-nums'],
  },
  refreshButton: {
    width: 34,
    height: 34,
    borderRadius: radii.default,
    alignItems: 'center',
    justifyContent: 'center',
  },
  refreshPressed: {
    backgroundColor: colors.surfaceLow,
  },
  listContent: {
    paddingHorizontal: spacing.pageMargin,
    paddingBottom: spacing.gutterXl,
  },
  separator: {
    height: spacing.gutterLg,
  },
});
