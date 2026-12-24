import { supabase } from './supabase';
import { NotificationItem } from '../types/internship';

// Fetch notifications
export async function fetchNotifications(
  userId: string
): Promise<NotificationItem[]> {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map((item) => ({
    id: item.id,
    title: item.title,
    message: item.message,
    timeLabel: item.time_label,
    read: item.is_read,
    internshipId: item.internship_id ?? undefined,
  }));
}

// Create notification
export async function createNotification(
  userId: string,
  notification: NotificationItem
): Promise<void> {
  const { error } = await supabase
    .from('notifications')
    .upsert({
      id: notification.id,
      user_id: userId,
      title: notification.title,
      message: notification.message,
      time_label: notification.timeLabel,
      is_read: notification.read,
      internship_id: notification.internshipId ?? null,
    });

  if (error) {
    throw new Error(error.message);
  }
}

// Update notification
export async function updateNotification(
  userId: string,
  id: string,
  read: boolean
): Promise<void> {
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: read })
    .eq('user_id', userId)
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }
}

// Mark all notifications as read
export async function markAllNotificationsReadRemote(
  userId: string
): Promise<void> {
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('user_id', userId);

  if (error) {
    throw new Error(error.message);
  }
}