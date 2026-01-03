import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "FETAL_SESSIONS";

export type Session = {
  id: string;
  createdAt: number;
  durationSeconds: number;
  durationText: string;
};

export async function getSessions(): Promise<Session[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error("Error loading sessions", error);
    return [];
  }
}

export async function saveSession(session: Session) {
  try {
    const existing = await getSessions();
    const updated = [session, ...existing]; // newest first
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error("Error saving session", error);
  }
}