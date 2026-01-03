# 📱 Daily Fetal Movement Tracker (DFM – Kick Counter)

A React Native (Expo) mobile application that helps expectant mothers track daily fetal movements by recording the time taken to feel **10 fetal kicks**.  
The app works **completely offline**, stores data locally, and closely follows the provided Figma designs.

---

## ✨ Features

### 🏠 Home Screen
- Displays a list of previously saved fetal movement records
- Each record shows:
  - Date (formatted)
  - Time taken in minutes
- Records persist even after app restarts
- Static educational article section
- “Record fetal movement” action button

### ⏱ Record DFM Screen
- Manual **start / pause** timer
- Timer does **not** start automatically
- User starts the timer when counting begins
- User pauses the timer after completing 10 kicks
- Save button enabled only after pausing
- Ability to go back without saving

### ℹ️ Information Overlay
- Opens as a **centered overlay** (not a separate screen)
- Current screen remains visible underneath with dimmed background
- Step-by-step instructions for counting fetal movements
- Alternating background colors between steps for better readability
- Close button to dismiss the overlay

### 💾 Local Data Storage
- Uses AsyncStorage
- All data stored locally on the device
- Automatically loads records on app startup
- Sessions sorted by most recent first

---

## 🧠 App Flow

1. User opens the app → Home Screen
2. Taps **Record fetal movement**
3. Starts timer when fetal movement counting begins
4. Pauses timer after 10 kicks
5. Saves the session
6. Saved session instantly appears on Home Screen
7. App restart still shows all saved records

---

## 🗂 Data Structure

Each fetal movement session is stored as a structured object:

```ts
{
  id: string,              // Unique identifier
  createdAt: number,       // Timestamp
  durationSeconds: number, // Total time in seconds
  durationText: string     // Formatted time (MM:SS)
}