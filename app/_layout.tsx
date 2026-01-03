import { Stack, useRouter } from "expo-router";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";

export default function RootLayout() {
  const router = useRouter();

  return (
    <Stack>
      {/* HOME */}
      <Stack.Screen
        name="index"
        options={{
          title: "DFM (Kick counter)",
          headerTitleAlign: "center",

          headerRight: () => (
            <View style={styles.babyContainer}>
              <Text style={styles.babyIcon}>👶</Text>
              <Text style={styles.babyCount}>0</Text>
            </View>
          ),
        }}
      />

      {/* Counter */}
      <Stack.Screen
        name="counter"
        options={{
          title: "Record DFM",
          headerTitleAlign: "center", 

          headerLeft: () => (
            <TouchableOpacity
              onPress={() => router.back()}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              style={styles.headerButton}
            >
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>
          ),

          headerRight: () => (
            <TouchableOpacity
              onPress={() => router.push("/modal")}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              style={styles.headerButton}
            >
              <Text style={styles.infoIcon}>ℹ️</Text>
            </TouchableOpacity>
          ),
        }}
      />

      {/* Info Modal */}
      <Stack.Screen
        name="modal"
        options={{
          presentation: "transparentModal",
          animation: "fade",
          headerShown: false,
        }}
      />
    </Stack>
  );
}


const styles = StyleSheet.create({
  headerButton: {
    width: 40,          
    alignItems: "center",
  },
  backIcon: {
    fontSize: 30,
    fontWeight: "600",
  },
  infoIcon: {
    fontSize: 18,
  },
  babyContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 8,
  },

  babyIcon: {
    fontSize: 18,
    marginRight: 4,
  },

  babyCount: {
    fontSize: 14,
    fontWeight: "600",
  },
});