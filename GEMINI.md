# Solenya - Digital Consent Manager

## Project Overview
Solenya is a comprehensive privacy dashboard and consent management platform designed for India's Digital Personal Data Protection (DPDP) Act, 2023. It empowers citizens ("Data Principals") to manage their digital consents, data requests, and digital legacy settings.

The application functions as a dual-platform solution:
1.  **Web Application:** A Next.js-based dashboard.
2.  **Android App:** A native Android application wrapped using Capacitor.

## Technology Stack
*   **Framework:** Next.js 16.1.6 (App Router)
*   **Runtime:** React 19.2.4
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS, Framer Motion (Glassmorphism & Neon aesthetic)
*   **Mobile Bridge:** Capacitor 8
*   **Icons:** Lucide React

## Development Workflow

### Prerequisites
*   Node.js 18+
*   Android Studio (for mobile builds)
*   JDK 21 (required for Android Gradle build)

### Web Development
*   **Start Dev Server:** `npm run dev` (Runs on http://localhost:3000)
*   **Lint Code:** `npm run lint`

### Production Build (Web & Mobile)
This project is configured for **Static Export** (`output: 'export'` in `next.config.js`) to support Capacitor.

1.  **Build Web Assets:**
    ```bash
    npm run build
    ```
    *This generates the static `out/` directory.*

2.  **Sync with Mobile:**
    ```bash
    npx cap sync
    ```
    *This copies the `out/` directory to `android/app/src/main/assets/public`.*

### Android Development
See `README_ANDROID.md` for detailed instructions.
*   **Open in Android Studio:**
    ```bash
    npx cap open android
    ```
*   **Build APK:** Use Android Studio's **Build > Build Bundle(s) / APK(s)** menu.
*   **APK Location:** `android/app/build/outputs/apk/debug/app-debug.apk`

## Project Structure

*   **`src/app/`**: Next.js App Router pages.
    *   `consents/`: Active/History consent management.
    *   `dashboard/`: Main privacy score and insights.
    *   `kill-switch/`: Emergency global consent revocation.
    *   `digital-legacy/`: Nominee management (Section 14 of DPDP Act).
    *   `grievances/`: Complaint tracking.
*   **`src/components/`**: Reusable UI components (Design System).
*   **`src/data/`**: Mock data for prototypes.
*   **`android/`**: Native Android project files (Gradle, Manifest).
*   **`out/`**: Static build output (Web root for Capacitor).

## Key Compliance Features (DPDP Act 2023)
*   **Section 6:** Consent Management & Withdrawal (Kill Switch).
*   **Section 11:** Right to Access Information (Data Requests).
*   **Section 13:** Grievance Redressal.
*   **Section 14:** Right to Nominate (Digital Legacy).

## Design System Notes
The UI implements a "premium" aesthetic featuring:
*   Dark mode default.
*   Glassmorphism (blur/transparency).
*   Neon gradients and glowing borders.
*   **Important:** `next/image` is configured with `unoptimized: true` to support static export.
