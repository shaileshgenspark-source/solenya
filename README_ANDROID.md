# How to Build Solenya Android App & APK

The Solenya Android project has been successfully generated using Capacitor. Follow these steps to build the final APK using Android Studio.

## Prerequisites
- **Android Studio** (Installed)
- **JDK 21** or higher (Usually included with Android Studio)

## Steps to Build

1.  **Open Project in Android Studio**
    *   Launch Android Studio.
    *   Click **Open** (or File > Open).
    *   Navigate to the `solenya-app` folder and select the `android` folder inside it (`solenya-app/android`).
    *   Click **OK**.

2.  **Wait for Gradle Sync**
    *   Android Studio will automatically sync the project and download necessary dependencies.
    *   This might take a few minutes the first time.
    *   *Note: If prompted to update Gradle or Android Gradle Plugin, it is generally safe to do so.*

3.  **Run on Device/Emulator**
    *   Connect your Android phone via USB (ensure USB Debugging is on) OR create/start an Android Emulator Device (AVD).
    *   Select your device in the top toolbar.
    *   Click the green **Run (▶)** button.

4.  **Build APK File**
    *   To generate an APK file to share:
    *   Go to **Build** > **Build Bundle(s) / APK(s)** > **Build APK(s)**.
    *   Once complete, a notification "APK(s) generated successfully" will appear.
    *   Click **locate** in the notification, or find it at:
        `solenya-app/android/app/build/outputs/apk/debug/app-debug.apk`

## Troubleshooting
*   **Java Version Error:** If you see an error about "invalid source release: 21", ensure Android Studio is using JDK 21. Go to **Settings** > **Build, Execution, Deployment** > **Build Tools** > **Gradle** and check the **Gradle JDK**.
*   **Sync Failed:** Try clicking "Try Again" or **File** > **Sync Project with Gradle Files**.
