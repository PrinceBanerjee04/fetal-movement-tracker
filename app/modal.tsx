import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },

  dialog: {
    width: "90%",
    backgroundColor: "#f2f2f2",
    borderRadius: 20,
    padding: 16,
  },

  closeButton: {
    position: "absolute",
    right: 12,
    top: 12,
    backgroundColor: "#e0e0e0",
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },

  closeText: {
    fontSize: 14,
    fontWeight: "600",
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    marginTop: 4,
  },

  titleIcon: {
    fontSize: 18,
    marginRight: 6,
  },

  titleText: {
    fontSize: 16,
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
  },

  stepRow: {
    paddingVertical: 12,
    paddingHorizontal: 14,
  },

  stepLight: {
    backgroundColor: "#ffffff",
  },

  stepWhite: {
    backgroundColor: "rgba(230, 227, 227, 1)",
  },

  stepText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#333",
  },

  bold: {
    fontWeight: "600",
  },
});


const STEPS = [
  {
    text: (
      <>
        Choose a <Text style={styles.bold}>time</Text> when you are least
        distracted or when you typically feel the fetus move.
      </>
    ),
  },
  {
    text: (
      <>
        Get comfortable. Lie on your{" "}
        <Text style={styles.bold}>left side</Text> or sit with your feet
        propped up.
      </>
    ),
  },
  {
    text: (
      <>
        Place your <Text style={styles.bold}>hands on your belly</Text>.
      </>
    ),
  },
  {
    text: (
      <>
        <Text style={styles.bold}>Start a timer</Text> or watch the clock.
      </>
    ),
  },
  {
    text: (
      <>
        Count each kick until you reach{" "}
        <Text style={styles.bold}>
          10 kicks / flutters / swishes / rolls
        </Text>.
      </>
    ),
  },
  {
    text: (
      <>
        Once you reach 10 kicks,{" "}
        <Text style={styles.bold}>
          jot down how many minutes it took
        </Text>.
      </>
    ),
  },
];

export default function InfoOverlay() {
  const router = useRouter();

  return (
    <View style={styles.overlay}>
      <View style={styles.dialog}>
        {/* Close Button */}
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => router.back()}
        >
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>

        {/* Title */}
        <View style={styles.titleRow}>
          <Text style={styles.titleIcon}>👣</Text>
          <Text style={styles.titleText}>
            Steps to count fetal kicks
          </Text>
        </View>

        {/* Steps Card */}
        <View style={styles.card}>
          {STEPS.map((step, index) => (
            <View
              key={index}
              style={[
                styles.stepRow,
                index % 2 === 0
                  ? styles.stepLight
                  : styles.stepWhite,
              ]}
            >
              <Text style={styles.stepText}>
                {index + 1}. {step.text}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}