import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { useInternHub } from '../context/InternHubContext';
import { NotificationItem, RootStackParamList } from '../types/internship';
import { colors, fonts, radii, spacing } from '../theme/tokens';
import { NotificationsModal } from './NotificationsModal';

export function AppHeader() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {
    internships,
    notifications,
    unreadCount,
    markAllNotificationsRead,
    markNotificationRead,
  } = useInternHub();
  const [modalVisible, setModalVisible] = useState(false);

  const handleSelectNotification = (item: NotificationItem) => {
    markNotificationRead(item.id);
    if (item.internshipId) {
      const target = internships.find((entry) => entry.id === item.internshipId);
      if (target) {
        setModalVisible(false);
        navigation.navigate('InternshipDetail', { internship: target });
      }
    }
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.brandRow}>
          <View style={styles.logoBox}>
            <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
              <Rect x={3} y={7} width={18} height={13} rx={3} stroke="#FFFFFF" strokeWidth={2} />
              <Path
                d="M8 7V5C8 3.89543 8.89543 3 10 3H14C15.1046 3 16 3.89543 16 5V7"
                stroke="#618BFF"
                strokeWidth={2}
              />
              <Circle cx={12} cy={13} r={2} fill="#618BFF" />
            </Svg>
          </View>
          <Text style={styles.brandTitle}>InternHub</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            unreadCount > 0 ? `Notifications, ${unreadCount} unread` : 'Notifications'
          }
          onPress={() => setModalVisible(true)}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <MaterialIcons name="notifications" size={20} color={colors.primary} />
          {unreadCount > 0 && <View style={styles.dot} />}
        </Pressable>
      </View>

      <NotificationsModal
        visible={modalVisible}
        notifications={notifications}
        onClose={() => setModalVisible(false)}
        onMarkAllRead={markAllNotificationsRead}
        onSelectNotification={handleSelectNotification}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
    paddingHorizontal: spacing.pageMargin,
    paddingVertical: spacing.gutterMd,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterSm,
  },
  logoBox: {
    width: 36,
    height: 36,
    borderRadius: radii.md,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.1,
    color: colors.primary,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceLowest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    backgroundColor: colors.surfaceLow,
  },
  dot: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: radii.full,
    backgroundColor: colors.secondary,
  },
});
