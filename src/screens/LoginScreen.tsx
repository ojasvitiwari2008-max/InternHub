import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import { useAuth } from '../context/AuthContext';
import { RootStackParamList } from '../types/internship';
import { colors, fonts, radii, spacing } from '../theme/tokens';

type LoginNavigationProp =
  NativeStackNavigationProp<RootStackParamList, 'Login'>;

export function LoginScreen() {
  const navigation = useNavigation<LoginNavigationProp>();
  const { signIn } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin() {
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    try {
      setLoading(true);
      await signIn(email, password);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to log in. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <MaterialIcons
              name="work-outline"
              size={34}
              color={colors.onPrimary}
            />
          </View>

          <Text style={styles.appName}>InternHub</Text>
          <Text style={styles.tagline}>
            Your next opportunity starts here.
          </Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.heading}>Welcome back!</Text>
          <Text style={styles.subtitle}>
            Log in to explore internship opportunities.
          </Text>

          <Text style={styles.label}>Email address</Text>

          <View style={styles.inputContainer}>
            <MaterialIcons
              name="email"
              size={20}
              color={colors.onSurfaceVariant}
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor={colors.outline}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <Text style={styles.label}>Password</Text>

          <View style={styles.inputContainer}>
            <MaterialIcons
              name="lock-outline"
              size={20}
              color={colors.onSurfaceVariant}
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor={colors.outline}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />

            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <MaterialIcons
                name={showPassword ? 'visibility-off' : 'visibility'}
                size={21}
                color={colors.onSurfaceVariant}
              />
            </Pressable>
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable
            style={({ pressed }) => [
              styles.loginButton,
              pressed && styles.pressed,
              loading && styles.disabled,
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={colors.onPrimary} />
            ) : (
              <Text style={styles.loginButtonText}>Log In</Text>
            )}
          </Pressable>

          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>
              Don't have an account?
            </Text>

            <Pressable onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.signupLink}> Sign Up</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.pageMargin,
    paddingVertical: spacing.section,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 68,
    height: 68,
    borderRadius: radii.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.gutterMd,
  },
  appName: {
    fontFamily: fonts.displayBold,
    fontSize: 30,
    color: colors.primary,
  },
  tagline: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    color: colors.onSurfaceVariant,
    marginTop: spacing.gutterXs,
  },
  formContainer: {
    width: '100%',
  },
  heading: {
    fontFamily: fonts.displayBold,
    fontSize: 27,
    color: colors.onBackground,
    marginBottom: spacing.gutterSm,
  },
  subtitle: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.section,
  },
  label: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.onBackground,
    marginBottom: spacing.gutterSm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: radii.md,
    paddingHorizontal: spacing.gutterLg,
    height: 54,
    marginBottom: spacing.gutterLg,
    backgroundColor: colors.surfaceLowest,
  },
  input: {
    flex: 1,
    marginLeft: spacing.gutterMd,
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    color: colors.onBackground,
  },
  error: {
    fontFamily: fonts.bodyRegular,
    color: colors.error,
    fontSize: 13,
    marginBottom: spacing.gutterMd,
  },
  loginButton: {
    height: 54,
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.gutterSm,
  },
  loginButtonText: {
    fontFamily: fonts.bodySemiBold,
    color: colors.onPrimary,
    fontSize: 16,
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.6,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.gutterXl,
  },
  signupText: {
    fontFamily: fonts.bodyRegular,
    color: colors.onSurfaceVariant,
    fontSize: 14,
  },
  signupLink: {
    fontFamily: fonts.bodySemiBold,
    color: colors.secondary,
    fontSize: 14,
  },
});