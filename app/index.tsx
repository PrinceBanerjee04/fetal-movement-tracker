import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { useState, useCallback } from "react";
import { useRouter, useFocusEffect } from "expo-router";
import { getSessions, Session } from "../storage/sessionStorage";

export default function HomeScreen() {
  const router = useRouter();
  const [sessions, setSessions] = useState<Session[]>([]);

  async function loadSessions() {
    const data = await getSessions();
    setSessions(data);
  }

  useFocusEffect(
    useCallback(() => {
      loadSessions();
    }, [])
  );

  function formatDate(timestamp: number) {
    const date = new Date(timestamp);
    const day = date.toLocaleDateString("en-US", { weekday: "long" });
    const formatted = date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    return `${day} · ${formatted}`;
  }

  function renderItem({ item }: { item: Session }) {
    const minutes = Math.floor(item.durationSeconds / 60);

    return (
      <View style={styles.recordCard}>
        <Text style={styles.recordDate}>
          {formatDate(item.createdAt)}
        </Text>

        <Text style={styles.recordTime}>
          {minutes} mins
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Article Card */}
      <View style={styles.article}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1611078489935-0cb964de46c3?auto=format&fit=crop&w=800&q=80",
          }}
          style={styles.articleImage}
        />

        <View style={styles.articleOverlay}>
          <Text style={styles.articleTag}>Leap Articles</Text>
          <Text style={styles.articleTitle}>
            DFM (fetal movement)
          </Text>
        </View>
      </View>

      {/* Record Button */}
      <TouchableOpacity
        style={styles.recordBtn}
        onPress={() => router.push("/counter")}
      >
        <Text style={styles.recordBtnText}>
          Record fetal movement
        </Text>
      </TouchableOpacity>

      {/* Past Records */}
      <Text style={styles.pastTitle}>Past records</Text>

      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
    flex: 1,
  },

  /* Article */
  article: {
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 16,
  },
  articleImage: {
    height: 140,
    width: "100%",
  },
  articleOverlay: {
    position: "absolute",
    bottom: 12,
    left: 12,
  },
  articleTag: {
    color: "#fff",
    fontSize: 12,
    opacity: 0.9,
  },
  articleTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  /* Record Button */
  recordBtn: {
    borderWidth: 1,
    borderRadius: 26,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 24,
  },
  recordBtnText: {
    fontWeight: "600",
  },

  /* Past Records */
  pastTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },

  recordCard: {
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  recordDate: {
    fontSize: 14,
    fontWeight: "500",
  },

  recordTime: {
    fontSize: 14,
    fontWeight: "600",
  },
});