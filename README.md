# InternHub – Internship Discovery Mobile App

InternHub is a React Native mobile application built with Expo and TypeScript. It helps students discover internship opportunities, explore role details, save interesting positions, track applications, and manage their profiles.

## Features

### Internship Discovery
- Browse available internship opportunities.
- Search by internship title, company, domain, work mode, location, and skills.
- Filter internships by domain:
  - Development
  - Design
  - Data
  - Security
- View detailed internship information.
- Get clear loading, error, and empty-search states.

### Saved Internships
- Bookmark interesting internships.
- View saved opportunities in a dedicated section.
- Automatically synchronize saved internships with the user's account.

### Application Tracking
- Apply to internships.
- View submitted applications.
- Track application status.
- Withdraw applications when needed.

### User Authentication and Profile
- Sign up and log in using email and password.
- Manage personal profile information.
- Maintain account-specific user data.
- Synchronize profile information with Supabase.

### Notifications
- Receive application-related notifications.
- Mark individual notifications as read.
- Mark all notifications as read.
- Retain notification data across sessions.

### Data Persistence
- AsyncStorage for local data persistence.
- Supabase for cloud storage and synchronization.
- Account-specific saved internships, applications, profiles, and notifications.

## App Screenshots

| Explore | Internship Details |
|---|---|
| <img src="screenshots/home.png" width="200" alt="Explore Screen" /> | <img src="screenshots/details.png" width="200" alt="Internship Details" /> |

| Saved Internships | Applied Internships |
|---|---|
| <img src="screenshots/saved.png" width="200" alt="Saved Internships" /> | <img src="screenshots/applied.png" width="200" alt="Applied Internships" /> |

| Notifications | User Profile |
|---|---|
| <img src="screenshots/notifications.png" width="200" alt="Notifications" /> | <img src="screenshots/profile.png" width="200" alt="User Profile" /> |

## Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo SDK 58 | Development and native app builds |
| TypeScript | Type-safe development |
| React Navigation | Screen navigation |
| Supabase | Backend, database, and authentication |
| AsyncStorage | Local data persistence |
| Expo EAS | Android APK builds |

## 📲 Download InternHub

Download the latest Android version:

[⬇️ Download InternHub v1.0.0](https://github.com/ojasvitiwari2008-max/InternHub/releases/tag/v1.0.0)

**Platform:** Android  
**Version:** 1.0.0 

## Project Structure

```text
expo-app/
│
├── assets/
│   ├── branding/
│   └── images/
│
├── src/
│   ├── components/
│   ├── config/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   ├── theme/
│   └── types/
│
├── app.json
├── eas.json
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Node.js
- npm
- Visual Studio Code
- Expo Go on your Android or iOS device

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root.

Add your Supabase project credentials:

EXPO_PUBLIC_SUPABASE_URL=https://zmihlhgvifjeezvyidjh.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_7waFouFn-oSvLA_TLIvVTQ_Htiln_iy
Use your own Supabase project URL and publishable key.

Never include Supabase service-role keys or other secret credentials in a mobile application.

3. Start the Application

npx expo start

Scan the QR code using Expo Go to run the application on your mobile device.

Backend Configuration

InternHub uses Supabase for backend services.

The application uses the following backend resources:

Supabase Authentication

internships – internship listings

profiles – user profile information

saved_internships – saved internship records

applications – application records

notifications – user notifications

Row Level Security (RLS) policies are used to restrict account-specific information to the authenticated user.

To run your own instance, configure the corresponding Supabase tables, authentication settings, permissions, and RLS policies.

Android APK Build

InternHub uses Expo Application Services (EAS) to generate Android APK builds.

Log in to EAS:

npx eas-cli login

Build the Android APK:

npx eas-cli build --platform android --profile preview

Make sure the required Supabase environment variables are configured in the EAS preview environment before building.

TypeScript Validation

Check the project for TypeScript errors:

npx tsc --noEmit

Expo Configuration Check

Run Expo Doctor to check project configuration and dependency compatibility:

npx expo-doctor

Project Goal

The goal of InternHub is to provide students with a simple and organized platform to discover internships, manage opportunities, track applications, and maintain their professional profiles through a mobile application.

Built with React Native, Expo, TypeScript, and Supabase.