import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  View,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

import { useAuth } from '../context/AuthContext';
import { useInternHub } from '../context/InternHubContext';

import { HomeScreen } from '../screens/HomeScreen';
import { InternshipDetailScreen } from '../screens/InternshipDetailScreen';
import { SavedScreen } from '../screens/SavedScreen';
import { AppliedScreen } from '../screens/AppliedScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { SignUpScreen } from '../screens/SignUpScreen';

import {
  MainTabParamList,
  RootStackParamList,
} from '../types/internship';

import { colors, fonts, shadows } from '../theme/tokens';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  const { savedIds, appliedRecords } = useInternHub();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.secondary,
        tabBarInactiveTintColor: colors.onSurfaceVariant,

        tabBarBadgeStyle: {
          backgroundColor: colors.secondary,
          color: colors.onSecondary,
          fontFamily: fonts.bodySemiBold,
          fontSize: 10,
        },

        tabBarStyle: {
          backgroundColor: colors.surfaceLowest,
          borderTopWidth: 1,
          borderTopColor: colors.outlineVariant,
          height: 64,
          paddingTop: 6,
          paddingBottom: 8,
          ...shadows.bar,
        },

        tabBarLabelStyle: {
          fontFamily: fonts.bodyMedium,
          fontSize: 12,
          lineHeight: 14,
          letterSpacing: 0.2,
        },

        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof MaterialIcons.glyphMap = 'explore';

          if (route.name === 'Saved') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          } else if (route.name === 'Applied') {
            iconName = focused ? 'work' : 'work-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return (
            <MaterialIcons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Explore" component={HomeScreen} />

      <Tab.Screen
        name="Saved"
        component={SavedScreen}
        options={{
          tabBarBadge: savedIds.length > 0 ? savedIds.length : undefined,
        }}
      />

      <Tab.Screen
        name="Applied"
        component={AppliedScreen}
        options={{
          tabBarBadge:
            appliedRecords.length > 0
              ? appliedRecords.length
              : undefined,
        }}
      />

      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.secondary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <Stack.Screen
              name="MainTabs"
              component={MainTabs}
            />

            <Stack.Screen
              name="InternshipDetail"
              component={InternshipDetailScreen}
            />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Login"
              component={LoginScreen}
            />

            <Stack.Screen
              name="SignUp"
              component={SignUpScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
});