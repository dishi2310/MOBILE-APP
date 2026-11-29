import AsyncStorage from '@react-native-async-storage/async-storage';

const keys = {
  collectionRequests: 'wastewise.collectionRequests.v1',
  issueReports: 'wastewise.issueReports.v1',
  profile: 'wastewise.profile.v1',
  notifications: 'wastewise.notifications.v1',
} as const;

export type SavedCollectionRequest = {
  id: string;
  wasteLabel: string;
  bagCount: number;
  notes: string;
  pickupDay: string;
  timeSlot: string;
  createdAt: string;
};

export type SavedIssueReport = {
  id: string;
  type: string;
  location: string;
  details: string;
  createdAt: string;
};

export type LocalProfile = { name: string; community: string };
export type NotificationPreferences = {
  pickupReminders: boolean;
  collectionUpdates: boolean;
  recyclingTips: boolean;
};

export const defaultProfile: LocalProfile = {
  name: 'WasteWise member',
  community: 'Pune',
};

export const defaultNotificationPreferences: NotificationPreferences = {
  pickupReminders: false,
  collectionUpdates: false,
  recyclingTips: false,
};

async function readList<T>(key: string): Promise<T[]> {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value === null) return [];
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

async function writeValue<T>(key: string, value: T): Promise<boolean> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export async function loadCollectionRequests() {
  return readList<SavedCollectionRequest>(keys.collectionRequests);
}

export async function saveCollectionRequest(request: SavedCollectionRequest) {
  const requests = await loadCollectionRequests();
  return writeValue(keys.collectionRequests, [request, ...requests]);
}

export async function loadIssueReports() {
  return readList<SavedIssueReport>(keys.issueReports);
}

export async function saveIssueReport(report: SavedIssueReport) {
  const reports = await loadIssueReports();
  return writeValue(keys.issueReports, [report, ...reports]);
}

export async function loadProfile(): Promise<LocalProfile> {
  try {
    const value = await AsyncStorage.getItem(keys.profile);
    if (value === null) return defaultProfile;
    const parsed: unknown = JSON.parse(value);
    if (typeof parsed !== 'object' || parsed === null) return defaultProfile;
    const candidate = parsed as Partial<LocalProfile>;
    return {
      name: typeof candidate.name === 'string' ? candidate.name : defaultProfile.name,
      community: typeof candidate.community === 'string' ? candidate.community : defaultProfile.community,
    };
  } catch {
    return defaultProfile;
  }
}

export async function saveProfile(profile: LocalProfile) {
  return writeValue(keys.profile, profile);
}

export async function loadNotificationPreferences(): Promise<NotificationPreferences> {
  try {
    const value = await AsyncStorage.getItem(keys.notifications);
    if (value === null) return defaultNotificationPreferences;
    const parsed: unknown = JSON.parse(value);
    if (typeof parsed !== 'object' || parsed === null) return defaultNotificationPreferences;
    const candidate = parsed as Partial<NotificationPreferences>;
    return {
      pickupReminders: typeof candidate.pickupReminders === 'boolean' ? candidate.pickupReminders : defaultNotificationPreferences.pickupReminders,
      collectionUpdates: typeof candidate.collectionUpdates === 'boolean' ? candidate.collectionUpdates : defaultNotificationPreferences.collectionUpdates,
      recyclingTips: typeof candidate.recyclingTips === 'boolean' ? candidate.recyclingTips : defaultNotificationPreferences.recyclingTips,
    };
  } catch {
    return defaultNotificationPreferences;
  }
}

export async function saveNotificationPreferences(preferences: NotificationPreferences) {
  return writeValue(keys.notifications, preferences);
}
