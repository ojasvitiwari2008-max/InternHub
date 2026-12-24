import React from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { NotificationItem } from '../types/internship';
import { colors, fonts, radii, shadows, spacing } from '../theme/tokens';

interface NotificationsModalProps {
  visible: boolean;
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onSelectNotification: (item: NotificationItem) => void;
}

export function NotificationsModal({
  visible,
  notifications,
  onClose,
  onMarkAllRead,
  onSelectNotification,
}: NotificationsModalProps) {
  const unreadCount = notifications.filter((item) => !item.read).length;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        <Pressable style={styles.backdropPress} onPress={onClose} />
        <View style={[styles.sheet, shadows.card]}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Notifications</Text>
              <Text style={styles.subtitle}>
                {unreadCount === 0 ? 'All caught up' : `${unreadCount} unread`}
              </Text>
            </View>
            <View style={styles.headerActions}>
              {unreadCount > 0 && (
                <Pressable
                  accessibilityRole="button"
                  onPress={onMarkAllRead}
                  style={({ pressed }) => [
                    styles.markReadButton,
                    pressed && styles.markReadPressed,
                  ]}
                >
                  <MaterialIcons name="done-all" size={16} color={colors.secondary} />
                  <Text style={styles.markReadText}>Mark read</Text>
                </Pressable>
              )}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close notifications"
                onPress={onClose}
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed && styles.closePressed,
                ]}
              >
                <MaterialIcons name="close" size={18} color={colors.onSurfaceVariant} />
              </Pressable>
            </View>
          </View>

          {notifications.length === 0 ? (
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyText}>No notifications yet.</Text>
            </View>
          ) : (
            <FlatList
              data={notifications}
              keyExtractor={(item) => item.id}
              style={styles.list}
              ItemSeparatorComponent={() => <View style={styles.divider} />}
              renderItem={({ item }) => (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => onSelectNotification(item)}
                  style={({ pressed }) => [
                    styles.row,
                    item.read ? styles.rowRead : styles.rowUnread,
                    pressed && styles.rowPressed,
                  ]}
                >
                  <View style={styles.rowContent}>
                    <View style={styles.rowTop}>
                      <Text
                        numberOfLines={1}
                        style={[styles.rowTitle, !item.read && styles.rowTitleUnread]}
                      >
                        {item.title}
                      </Text>
                      <Text style={styles.timeLabel}>{item.timeLabel}</Text>
                    </View>
                    <Text style={styles.rowMessage}>{item.message}</Text>
                  </View>
                  {item.internshipId && (
                    <MaterialIcons
                      name="chevron-right"
                      size={18}
                      color={colors.outline}
                    />
                  )}
                </Pressable>
              )}
            />
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 20, 47, 0.35)',
    justifyContent: 'flex-start',
    paddingTop: 96,
    paddingHorizontal: spacing.pageMargin,
  },
  backdropPress: {
    ...StyleSheet.absoluteFill,
  },
  sheet: {
    backgroundColor: colors.surfaceLowest,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    overflow: 'hidden',
    maxHeight: '65%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.gutterLg,
    paddingVertical: spacing.gutterMd,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
  },
  title: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 15,
    color: colors.primary,
  },
  subtitle: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.onSurfaceVariant,
    fontVariant: ['tabular-nums'],
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterXs,
  },
  markReadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterXs,
    paddingHorizontal: spacing.gutterSm,
    paddingVertical: 6,
    borderRadius: radii.default,
  },
  markReadPressed: {
    backgroundColor: colors.surfaceLow,
  },
  markReadText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    color: colors.secondary,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: radii.default,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closePressed: {
    backgroundColor: colors.surfaceLow,
  },
  list: {
    flexGrow: 0,
  },
  divider: {
    height: 1,
    backgroundColor: colors.outlineVariant,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.gutterLg,
    paddingVertical: spacing.gutterMd,
    gap: spacing.gutterSm,
  },
  rowUnread: {
    backgroundColor: colors.surface,
  },
  rowRead: {
    backgroundColor: colors.surfaceLowest,
  },
  rowPressed: {
    backgroundColor: colors.surfaceLow,
  },
  rowContent: {
    flex: 1,
    gap: 2,
  },
  rowTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.gutterSm,
  },
  rowTitle: {
    flex: 1,
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.onSurface,
  },
  rowTitleUnread: {
    fontFamily: fonts.bodySemiBold,
    color: colors.primary,
  },
  timeLabel: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  rowMessage: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.onSurfaceVariant,
  },
  emptyWrap: {
    paddingVertical: spacing.section,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    color: colors.onSurfaceVariant,
  },
});
