# InternHub – Internship Discovery App

<p align="center">
  <strong>Discover internships. Save opportunities. Track your career journey.</strong>
</p>

InternHub is a React Native mobile application that helps students discover internship opportunities, explore role details, save interesting positions, track applications, and manage their professional profiles.

## 📱 App Listing

**App Name:** InternHub

**Category:** Education / Career Development

**Platform:** Android

**Version:** 1.0.0

**Short Description:**

Discover internship opportunities, search by domain, save interesting positions, and manage your applications in one place.

### Key Features

- 🔍 Discover and search internship opportunities.
- 🎯 Filter internships by Development, Design, Data, and Security.
- 📄 Explore detailed internship information.
- 🔖 Save interesting internships.
- 📋 Track submitted applications and their status.
- 👤 Create and manage your profile.
- 🔔 Receive application-related notifications.
- ☁️ Synchronize account information using Supabase.

## 📸 App Screenshots

### Explore Internships
![Home Screen](screenshots/home.png)

### Internship Details
![Internship Details](screenshots/details.png)

### Saved Internships
![Saved Internships](screenshots/saved.png)

### Applied Internships
![Applied Internships](screenshots/applied.png)

### User Profile
![User Profile](screenshots/profile.png)

## 📐 Responsive Layout Testing

The application was also checked using different screen dimensions.

Large-screen testing screenshots:

- [Large Home Screen](screenshots/large-home.png)
- [Large Internship Details](screenshots/largge-details.png)
- [Large Saved Screen](screenshots/large-saved.png)
- [Large Applied Screen](screenshots/large-applied.png)
- [Large Profile Screen](screenshots/large-profile.png)

## 📥 Download InternHub

**Latest Android Release:**

[⬇️ Download InternHub v1.0.0 (APK)](https://github.com/ojasvitiwari2008-max/InternHub/releases/tag/v1.0.0)

- Platform: Android
- Version: 1.0.0
- Package ID: com.internhub.app
- Build format: APK

Download the APK from GitHub Releases and install it on your Android device.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo SDK 58 | Development and native builds |
| TypeScript | Type-safe development |
| React Navigation | Screen navigation |
| Supabase | Backend, database and authentication |
| AsyncStorage | Local data persistence |
| Expo EAS | Android APK generation |

## 🔐 Privacy Note

InternHub uses Supabase for authentication, database storage, and account synchronization.

- Account information is stored using Supabase.
- Saved internships and applications are associated with user accounts.
- Row Level Security (RLS) policies help protect account-specific records.
- Supabase credentials are configured through environment variables.
- The application does not require users to share their Supabase service-role credentials.

Users should use their own Supabase project credentials when configuring their own instance.

## 🧪 Testing Notes

The following checks were completed:

| Test | Result |
|---|---|
| Expo Doctor | 20/20 checks passed |
| TypeScript validation | Passed |
| Android APK build | Successful |
| Android installation | Successful |
| Application launch | Successful |
| Small-screen testing | Completed |
| Large-screen browser testing | Completed |
| GitHub Release | Published |

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Visual Studio Code
- Expo Go (for development)

### 1. Clone the Repository

```bash
git clone https://github.com/ojasvitiwari2008-max/InternHub.git
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

Add your own Supabase credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Never include service-role keys or other secret credentials in a mobile application or public repository.

### 4. Start the Application

```bash
npx expo start
```

Scan the QR code using Expo Go.

## 🏗️ Android Release Build

InternHub uses Expo Application Services (EAS).

Log in:

```bash
npx eas-cli login
```

Generate an Android APK:

```bash
npx eas-cli build --platform android --profile preview
```

## ✅ Code Validation

Run TypeScript validation:

```bash
npm run typecheck
```

Run Expo configuration checks:

```bash
npx expo-doctor
```

## 🎯 Project Goal

InternHub aims to simplify internship discovery and application management by providing students with an organized platform to explore opportunities and manage their career journey.

---

**Built with React Native, Expo, TypeScript, and Supabase.**