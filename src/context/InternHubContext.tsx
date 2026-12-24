import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  DEFAULT_PROFILE,
  INITIAL_NOTIFICATIONS,
} from '../data/internships';

import { useInternships } from '../hooks/useInternships';

import {
  readStorageJson,
  STORAGE_KEYS,
  writeStorageJson,
} from '../services/storage';

import {
  fetchUserProfile,
  saveUserProfile,
} from '../services/profileApi';

import {
  fetchSavedInternships,
  saveInternship,
  removeSavedInternship,
  fetchApplications,
  saveApplication,
  removeApplication,
} from '../services/userActivityApi';

import {
  fetchNotifications,
  createNotification,
  updateNotification,
  markAllNotificationsReadRemote,
} from '../services/notificationsApi';

import { useAuth } from './AuthContext';

import {
  AppliedRecord,
  Internship,
  LoadStatus,
  NotificationItem,
  UserProfile,
} from '../types/internship';

interface InternHubContextValue {
  internships: Internship[];
  status: LoadStatus;
  errorMessage: string | null;
  retry: () => void;
  simulateError: () => void;
  hydrated: boolean;
  savedIds: string[];
  appliedRecords: AppliedRecord[];
  profile: UserProfile;
  notifications: NotificationItem[];
  unreadCount: number;
  isSaved: (id: string) => boolean;
  getAppliedRecord: (id: string) => AppliedRecord | undefined;
  toggleSaved: (id: string) => void;
  applyToInternship: (id: string) => void;
  withdrawApplication: (id: string) => void;
  updateProfile: (next: UserProfile) => void;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
}

const InternHubContext =
  createContext<InternHubContextValue | null>(null);

function formatSubmittedDate(): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date());
  } catch {
    return new Date().toDateString();
  }
}

export function InternHubProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const {
    internships,
    status,
    errorMessage,
    retry,
    simulateError,
  } = useInternships();

  const { user } = useAuth();
  const userId = user?.id ?? null;

  const userStorageKey = (key: string) =>
    userId ? `${key}_${userId}` : null;

  const savedKey = userStorageKey(STORAGE_KEYS.savedIds);
  const appliedKey = userStorageKey(STORAGE_KEYS.appliedRecords);
  const profileKey = userStorageKey(STORAGE_KEYS.profile);
  const notificationsKey = userStorageKey(STORAGE_KEYS.notifications);

  const [hydrated, setHydrated] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [appliedRecords, setAppliedRecords] =
    useState<AppliedRecord[]>([]);

  const [profile, setProfile] =
    useState<UserProfile>(DEFAULT_PROFILE);

  const [notifications, setNotifications] =
    useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Load account-specific information.
  useEffect(() => {
    let active = true;

    async function hydrate() {
      setHydrated(false);

      if (!userId) {
        setSavedIds([]);
        setAppliedRecords([]);
        setProfile(DEFAULT_PROFILE);
        setNotifications(INITIAL_NOTIFICATIONS);
        setHydrated(true);
        return;
      }

      const defaultUserProfile: UserProfile = {
        ...DEFAULT_PROFILE,
        fullName: user?.user_metadata?.full_name || '',
        email: user?.email || '',
      };

      const [
        localSaved,
        localApplied,
        localProfile,
        localNotifications,
      ] = await Promise.all([
        readStorageJson<string[]>(savedKey!, []),
        readStorageJson<AppliedRecord[]>(appliedKey!, []),
        readStorageJson<UserProfile>(
          profileKey!,
          defaultUserProfile
        ),
        readStorageJson<NotificationItem[]>(
          notificationsKey!,
          INITIAL_NOTIFICATIONS
        ),
      ]);

      let finalSaved = localSaved;
      let finalApplied = localApplied;
      let finalNotifications = localNotifications;
      let remoteProfile: UserProfile | null = null;

      // Load saved internships.
      try {
        const remoteSaved =
          await fetchSavedInternships(userId);

        finalSaved = remoteSaved;

        if (remoteSaved.length === 0 && localSaved.length > 0) {
          for (const id of localSaved) {
            await saveInternship(userId, id);
          }

          finalSaved = localSaved;
        }
      } catch (error) {
        console.error('Could not fetch saved internships:', error);
      }

      // Load applications.
      try {
        const remoteApplications =
          await fetchApplications(userId);

        finalApplied = remoteApplications;

        if (
          remoteApplications.length === 0 &&
          localApplied.length > 0
        ) {
          for (const record of localApplied) {
            await saveApplication(userId, record);
          }

          finalApplied = localApplied;
        }
      } catch (error) {
        console.error('Could not fetch applications:', error);
      }

      // Load profile.
      try {
        remoteProfile = await fetchUserProfile(userId);
      } catch (error) {
        console.error('Could not fetch profile:', error);
      }

      // Load notifications.
      try {
        const remoteNotifications =
          await fetchNotifications(userId);

        if (remoteNotifications.length > 0) {
          finalNotifications = remoteNotifications;
        } else if (localNotifications.length > 0) {
          for (const notification of localNotifications) {
            await createNotification(userId, notification);
          }

          finalNotifications = localNotifications;
        }
      } catch (error) {
        console.error('Could not fetch notifications:', error);
      }

      if (!active) return;

      setSavedIds(finalSaved);
      setAppliedRecords(finalApplied);
      setNotifications(finalNotifications);

      // Select the remote profile or local fallback.
      const finalProfile: UserProfile = remoteProfile ?? {
        ...localProfile,
        fullName:
          localProfile.fullName ||
          defaultUserProfile.fullName,
        email: user?.email || localProfile.email,
      };

      setProfile(finalProfile);

      if (!remoteProfile) {
        saveUserProfile(userId, finalProfile).catch((error) => {
          console.error('Could not save profile:', error);
        });
      }

      setHydrated(true);
    }

    hydrate();

    return () => {
      active = false;
    };
  }, [userId]);

  // Save data locally.
  useEffect(() => {
    if (!hydrated || !savedKey) return;
    writeStorageJson(savedKey, savedIds);
  }, [savedIds, hydrated, savedKey]);

  useEffect(() => {
    if (!hydrated || !appliedKey) return;
    writeStorageJson(appliedKey, appliedRecords);
  }, [appliedRecords, hydrated, appliedKey]);

  useEffect(() => {
    if (!hydrated || !profileKey) return;
    writeStorageJson(profileKey, profile);
  }, [profile, hydrated, profileKey]);

  useEffect(() => {
    if (!hydrated || !notificationsKey) return;
    writeStorageJson(notificationsKey, notifications);
  }, [notifications, hydrated, notificationsKey]);

  // Sync profile with Supabase.
  useEffect(() => {
    if (!hydrated || !userId) return;

    saveUserProfile(userId, profile).catch((error) => {
      console.error('Could not sync profile:', error);
    });
  }, [profile, hydrated, userId]);

  const savedIdSet = useMemo(
    () => new Set(savedIds),
    [savedIds]
  );

  const appliedMap = useMemo(() => {
    const map = new Map<string, AppliedRecord>();

    appliedRecords.forEach((record) => {
      map.set(record.internshipId, record);
    });

    return map;
  }, [appliedRecords]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications]
  );

  const isSaved = useCallback(
    (id: string) => savedIdSet.has(id),
    [savedIdSet]
  );

  const getAppliedRecord = useCallback(
    (id: string) => appliedMap.get(id),
    [appliedMap]
  );

  // Save or remove an internship.
  const toggleSaved = useCallback(
    (id: string) => {
      const alreadySaved = savedIdSet.has(id);

      setSavedIds((prev) =>
        alreadySaved
          ? prev.filter((item) => item !== id)
          : [id, ...prev]
      );

      if (userId) {
        const action = alreadySaved
          ? removeSavedInternship(userId, id)
          : saveInternship(userId, id);

        action.catch((error) => {
          console.error('Could not update saved internship:', error);
        });
      }
    },
    [savedIdSet, userId]
  );

  // Submit an application.
  const applyToInternship = useCallback(
    (id: string) => {
      if (appliedMap.has(id)) return;

      const record: AppliedRecord = {
        internshipId: id,
        submittedAt: formatSubmittedDate(),
        status: 'Submitted',
      };

      setAppliedRecords((prev) => [record, ...prev]);

      if (userId) {
        saveApplication(userId, record).catch((error) => {
          console.error('Could not save application:', error);
        });
      }

      const internship = internships.find(
        (item) => item.id === id
      );

      if (internship) {
        const notification: NotificationItem = {
          id: `notif-apply-${id}-${Date.now()}`,
          title: 'Application submitted',
          message: `Your application for ${internship.title} at ${internship.company} was received.`,
          timeLabel: 'Just now',
          read: false,
          internshipId: id,
        };

        setNotifications((prev) => [
          notification,
          ...prev,
        ]);

        if (userId) {
          createNotification(userId, notification).catch((error) => {
            console.error('Could not create notification:', error);
          });
        }
      }
    },
    [appliedMap, internships, userId]
  );

  // Withdraw an application.
  const withdrawApplication = useCallback(
    (id: string) => {
      setAppliedRecords((prev) =>
        prev.filter((record) => record.internshipId !== id)
      );

      if (userId) {
        removeApplication(userId, id).catch((error) => {
          console.error('Could not withdraw application:', error);
        });
      }
    },
    [userId]
  );

  // Update profile.
  const updateProfile = useCallback(
    (next: UserProfile) => {
      setProfile(next);
    },
    []
  );

  // Mark all notifications as read.
  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) =>
      prev.map((item) => ({
        ...item,
        read: true,
      }))
    );

    if (userId) {
      markAllNotificationsReadRemote(userId).catch((error) => {
        console.error('Could not update notifications:', error);
      });
    }
  }, [userId]);

  // Mark one notification as read.
  const markNotificationRead = useCallback(
    (id: string) => {
      setNotifications((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, read: true }
            : item
        )
      );

      if (userId) {
        updateNotification(userId, id, true).catch((error) => {
          console.error('Could not update notification:', error);
        });
      }
    },
    [userId]
  );

  const value = useMemo<InternHubContextValue>(
    () => ({
      internships,
      status,
      errorMessage,
      retry,
      simulateError,
      hydrated,
      savedIds,
      appliedRecords,
      profile,
      notifications,
      unreadCount,
      isSaved,
      getAppliedRecord,
      toggleSaved,
      applyToInternship,
      withdrawApplication,
      updateProfile,
      markAllNotificationsRead,
      markNotificationRead,
    }),
    [
      internships,
      status,
      errorMessage,
      retry,
      simulateError,
      hydrated,
      savedIds,
      appliedRecords,
      profile,
      notifications,
      unreadCount,
      isSaved,
      getAppliedRecord,
      toggleSaved,
      applyToInternship,
      withdrawApplication,
      updateProfile,
      markAllNotificationsRead,
      markNotificationRead,
    ]
  );

  return (
    <InternHubContext.Provider value={value}>
      {children}
    </InternHubContext.Provider>
  );
}

export function useInternHub(): InternHubContextValue {
  const context = useContext(InternHubContext);

  if (!context) {
    throw new Error(
      'useInternHub must be used within an InternHubProvider'
    );
  }

  return context;
}