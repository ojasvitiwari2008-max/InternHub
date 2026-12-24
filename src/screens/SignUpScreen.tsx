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

type SignUpNavigationProp =
  NativeStackNavigationProp<RootStackParamList, 'SignUp'>;

export function SignUpScreen() {
  const navigation = useNavigation<SignUpNavigationProp>();
  const { signUp } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSignUp() {
    setError('');
    setSuccess('');

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);

      await signUp(name,email, password);

      setSuccess(
        'Account registration successful. Check your email if confirmation is required.'
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to create your account. Please try again.'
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
              name="person-add-alt-1"
              size={34}
              color={colors.onPrimary}
            />
          </View>

          <Text style={styles.appName}>InternHub</Text>
          <Text style={styles.tagline}>
            Build your career, one opportunity at a time.
          </Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.heading}>Create an account</Text>

          <Text style={styles.subtitle}>
            Join InternHub and discover your next opportunity.
          </Text>

          <Text style={styles.label}>Full name</Text>

          <View style={styles.inputContainer}>
            <MaterialIcons
              name="person-outline"
              size={20}
              color={colors.onSurfaceVariant}
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor={colors.outline}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>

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
              placeholder="Create a password"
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

          <Text style={styles.label}>Confirm password</Text>

          <View style={styles.inputContainer}>
            <MaterialIcons
              name="lock-outline"
              size={20}
              color={colors.onSurfaceVariant}
            />

            <TextInput
              style={styles.input}
              placeholder="Re-enter your password"
              placeholderTextColor={colors.outline}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          {success ? <Text style={styles.success}>{success}</Text> : null}

          <Pressable
            style={({ pressed }) => [
              styles.signupButton,
              pressed && styles.pressed,
              loading && styles.disabled,
            ]}
            onPress={handleSignUp}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={colors.onPrimary} />
            ) : (
              <Text style={styles.signupButtonText}>Create Account</Text>
            )}
          </Pressable>

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>
              Already have an account?
            </Text>

            <Pressable onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}> Log In</Text>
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
    marginBottom: spacing.section,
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
    fontSize: 13,
    color: colors.onSurfaceVariant,
    marginTop: spacing.gutterXs,
    textAlign: 'center',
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
    marginBottom: spacing.gutterXl,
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
  success: {
    fontFamily: fonts.bodyRegular,
    color: colors.success,
    fontSize: 13,
    marginBottom: spacing.gutterMd,
  },
  signupButton: {
    height: 54,
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.gutterSm,
  },
  signupButtonText: {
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
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.gutterXl,
  },
  loginText: {
    fontFamily: fonts.bodyRegular,
    color: colors.onSurfaceVariant,
    fontSize: 14,
  },
  loginLink: {
    fontFamily: fonts.bodySemiBold,
    color: colors.secondary,
    fontSize: 14,
  },
});