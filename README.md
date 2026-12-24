# InternHub (React Native + Expo Go + TypeScript)

Complete mobile conversion of **InternHub** built with React Native, Expo SDK 52, TypeScript, React Navigation, and AsyncStorage.

## Run in Expo Go

```bash
cd expo-app
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app on iOS or Android.

- Runs immediately out of the box using the bundled curated 8-role catalog.
- To fetch from a live public JSON endpoint instead, copy `.env.example` to `.env` and set `EXPO_PUBLIC_INTERNSHIPS_API_URL`.
- Bookmarks, submitted applications, notifications, and profile preferences persist locally via `@react-native-async-storage/async-storage`.
