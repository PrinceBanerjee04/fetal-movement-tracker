import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "expo-router";
import { saveSession } from "../storage/sessionStorage";

export default function CounterScreen() {
  const router = useRouter();

  const intervalRef = useRef<number | null>(null);

  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  // Cleanup
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  function startTimer() {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    setRunning(true);
  }

  function stopTimer() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setRunning(false);
  }

  function toggleTimer() {
    running ? stopTimer() : startTimer();
  }

  function format(sec: number) {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  async function handleSave() {
    await saveSession({
      id: Date.now().toString(),
      createdAt: Date.now(),
      durationSeconds: seconds,
      durationText: format(seconds),
    });
    router.back();
  }

  return (
    <View style={styles.container}>
      {/* Instruction */}
      <View style={styles.card}>
        <Text>Stop recording after</Text>
        <Text style={styles.bold}>10 kicks</Text>
      </View>

      {/* Timer */}
      <Text style={styles.timer}>{format(seconds)}</Text>

      {/* Play / Pause */}
      <TouchableOpacity style={styles.circle} onPress={toggleTimer}>
        <Text style={styles.playIcon}>
          {running ? "■" : "▶"}
        </Text>
      </TouchableOpacity>

      {/* Save */}
      <TouchableOpacity
        style={[
          styles.save,
          !running && seconds > 0 ? {} : { opacity: 0.4 },
        ]}
        disabled={running || seconds === 0}
        onPress={handleSave}
      >
        <Text style={styles.saveText}>Save</Text>
      </TouchableOpacity>

      <Text style={styles.link}>
        What if I am not getting enough kicks?
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: "#fff",
  },

  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 40,
  },
  bold: { fontWeight: "600" },

  timer: {
    fontSize: 42,
    color: "#ff5a5f",
    textAlign: "center",
    marginBottom: 24,
  },

  circle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 24,
    elevation: 2,
  },

  playIcon: { fontSize: 22 },

  save: {
    borderWidth: 1,
    borderRadius: 26,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveText: { fontWeight: "600" },

  link: {
    textAlign: "center",
    marginTop: 14,
    textDecorationLine: "underline",
  },
});