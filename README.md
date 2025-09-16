Feefence Web

Feefence Web is a web application that Provides FeeFence apk download

ui design is simple and user friendly
 -minimalistic design
 -easy navigation
 -responsive design
  - futuristic Black color theme ( and royal silver if needed)
  -Futuristic hover effects
  -Futuristic buttons
  -Futuristic cards
  -Futuristic typography
  -Futuristic icons
  -Futuristic layout
  -Futuristic spacing
  -Futuristic shadows
  -Futuristic transitions

- 3D Hover Effects ( like a torch moves on a dark background )

- 
images are in public folder 

Context

-   Main apk # App Locker - Android Application

A comprehensive Android app locker application built with Jetpack Compose and modern Android development practices.

## Features

### Core Functionality
- **App Selection & Blocking**: Select and block access to specific apps
- **Real-time Monitoring**: Uses Accessibility Service to monitor app launches
- **Permission Management**: Comprehensive permission setup and management
- **Modern UI**: Clean Material Design 3 interface with Jetpack Compose

### Security Features
- **Device Admin Protection**: Prevents uninstallation when enabled
- **Usage Statistics**: Track app usage and blocked attempts
- **Secure Storage**: Uses Room database for local data storage

### User Experience
- **Intuitive Setup**: Step-by-step permission setup process
- **App Search**: Easy search and selection of apps to block
- **Visual Feedback**: Clear status indicators and blocking screens

## Architecture

### Tech Stack
- **UI Framework**: Jetpack Compose with Material Design 3
- **Architecture**: MVVM with Repository pattern
- **Database**: Room for local data persistence
- **Navigation**: Navigation Compose
- **State Management**: StateFlow and Compose State
- **Dependency Injection**: Manual DI (can be upgraded to Hilt)

### Project Structure
```
app/src/main/java/com/feefence/
├── data/
│   ├── models/           # Data models
│   └── repository/       # Repository implementations
├── service/              # Background services
├── ui/
│   ├── components/       # Reusable UI components
│   ├── screens/          # Compose UI screens
│   └── theme/           # UI theme and styling
├── utils/                # Utility classes
├── viewmodel/            # ViewModels for MVVM
└── MainActivity.kt       # Main entry point
```

## Required Permissions

The app requires several permissions to function properly:

1. **Usage Access** (`PACKAGE_USAGE_STATS`)
   - Required to monitor app usage and detect launches
   - User must grant this in Android Settings

2. **Display Over Other Apps** (`SYSTEM_ALERT_WINDOW`)
   - Required to show blocking screen over other apps
   - User must grant this in Android Settings

3. **Accessibility Service** (`BIND_ACCESSIBILITY_SERVICE`)
   - Required for real-time app launch detection
   - User must enable in Accessibility Settings

4. **Device Administrator** (`BIND_DEVICE_ADMIN`) - Optional
   - Prevents uninstallation of the app locker
   - Recommended for enhanced security

## Setup Instructions

1. **Install the App**: Install the APK on your Android device
2. **Grant Permissions**: Follow the in-app setup to grant required permissions
3. **Select Apps**: Choose which apps you want to block
4. **Enable Protection**: Optionally enable device admin for uninstall protection

## Usage

1. **First Launch**: The app will guide you through permission setup
2. **App Selection**: Tap "Select Apps to Block" to choose apps
3. **Toggle Blocking**: Use switches to enable/disable blocking for specific apps
4. **Monitor Usage**: View blocked attempts and usage statistics

## Development

### Building the Project
```bash
./gradlew assembleDebug
```

### Running Tests
```bash
./gradlew test
```

### Key Components

#### AppBlockingService
- Accessibility service that monitors app launches
- Detects when blocked apps are opened
- Launches blocking screen and redirects to home

#### PermissionHelper
- Manages all required permissions
- Provides easy methods to check and request permissions
- Handles different Android versions

#### AppManager
- Retrieves list of installed apps
- Filters system apps
- Provides app information and icons

## Security Considerations

- All app data is stored locally using SharedPreferences and cache
- No network permissions required
- Device admin is optional but recommended
- Accessibility service only monitors app launches, no data collection

## Future Enhancements

- Time-based blocking schedules
- Usage analytics and reports
- PIN/Pattern protection
- Whitelist mode
- Parental controls
- Local database with Room

## License

This project is for educational purposes. Please ensure compliance with your local laws and regulations when using app blocking functionality.
 ,Feefence Payment and Unlocking Algorithms
Below are the proposed algorithms for handling payments and unlocking mechanisms in the original fee-based Feefence system, incorporating three distinct approaches as requested: On-The-Spot Payment (O.T.S), Over Thirty Days Payment (O.T.D), and Code Unlocking (No Payment). These are designed to complement the context of the original monetary model before its reimagining into a community-driven platform.

Context of Original Feefence System
In the initial concept of Feefence, financial penalties were used to enforce digital wellness goals by charging users for unlocking blocked apps. The escalating fee structure was:

First unlock: $1

Second unlock: $2

Third unlock: $4

Subsequent unlocks: Doubling each time (e.g., $8, $16, etc.)

The following algorithms expand on this monetary framework with the specified payment and unlocking options while maintaining the focus on app selection, blocking, and unlocking processes.

App Selection and Blocking Mechanism (Common to All Algorithms)
App Selection: Users select specific apps (e.g., social media, games) to block or restrict via the Feefence interface. This allows customization based on personal digital wellness goals, targeting apps that hinder productivity or well-being.

Blocking Mechanism: Selected apps are locked or restricted according to user-defined rules (e.g., specific times, daily limits). Access is prevented by the app’s technical enforcement until an unlock action is initiated.

1. On-The-Spot Payment (O.T.S) Algorithm
This method requires immediate payment upon unlocking a blocked app, ensuring instant financial accountability to deter lapses.

Unlocking Process:

User attempts to bypass the block on a selected app.

Feefence displays a confirmation prompt showing the current fee based on the escalating structure (e.g., $1 for first unlock, $2 for second, etc.).

User must complete payment immediately via a linked payment method (e.g., credit card, digital wallet) integrated into the app.

Upon successful payment verification, the app is unlocked for a predefined period (e.g., until the next blocking cycle or a set duration).

If payment fails or is declined, access remains blocked, and the user is prompted to retry or update payment details.

Fee Tracking: The system logs each unlock and updates the fee for the next attempt (doubling the previous amount).

User Notification: Post-payment, a receipt is generated in the app, and a notification reminds the user of their wellness goal and the increasing cost of future unlocks.

Purpose: This immediate penalty reinforces discipline by linking behavior directly to a tangible cost at the moment of decision.

2. Over Thirty Days Payment (O.T.D) Algorithm
This method allows deferred payment, accumulating fees in the user’s Feefence account to be settled within a 30-day period, offering flexibility while maintaining accountability.

Unlocking Process:

User attempts to bypass the block on a selected app.

Feefence displays a confirmation prompt showing the current fee based on the escalating structure (e.g., $1 for first unlock, $2 for second, etc.).

User confirms the unlock without immediate payment; the fee is added to their Feefence account balance.

The app is unlocked for a predefined period (e.g., until the next blocking cycle or a set duration).

Fees accumulate in the account for all unlocks during a billing cycle (30 days).

At the end of the 30-day period, the user receives a notification with the total outstanding balance and must pay via a linked payment method.

If payment is not made within a grace period (e.g., 7 additional days), access to Feefence features or app unlocks may be restricted until the balance is cleared.

Fee Tracking: The system maintains a running total of fees in the user’s account, visible in a dedicated “Billing” section, with reminders as the due date approaches.

User Notification: Each unlock triggers a notification of the added fee, and periodic reminders (e.g., weekly) inform the user of their accumulating balance.

Purpose: This deferred payment reduces immediate financial friction, potentially making the system feel less punitive while still enforcing accountability through eventual payment.

3. Code Unlocking (No Payment) Algorithm
This non-monetary option involves a secret code provided by guardians or friends to unlock apps, bypassing financial penalties and focusing on social trust or oversight.

Setup Process:

User designates trusted individuals (e.g., guardians, friends) as “accountability partners” within the Feefence app during initial setup or at any time.

Feefence generates a unique, time-limited secret code (e.g., a 6-digit PIN or QR code) for each partner, which can be shared securely with them via the app or manually.

The code is linked to the user’s account and can be regenerated or revoked by the user if needed.

Unlocking Process:

User attempts to bypass the block on a selected app.

Feefence displays a prompt requesting the secret code instead of a payment option.

User must obtain the code from their designated guardian or friend (e.g., by requesting it directly or through a notification sent via the app to the partner).

Upon entering the correct code, the app is unlocked for a predefined period (e.g., until the next blocking cycle or a set duration).

If the code is incorrect or not provided, access remains blocked, and the user may receive a reminder of their wellness goal.

Optional: The accountability partner receives a notification each time the code is used or requested, fostering a dialogue about the user’s digital habits.

Code Management: Codes expire after a set period (e.g., weekly or monthly) or after a certain number of uses to maintain security. Users can request new codes or assign new partners as needed.

User Notification: Post-unlock, a notification thanks the user for seeking support and may suggest a check-in with their partner to discuss progress.

Purpose: This method leverages social accountability and trust, eliminating financial stakes and aligning with the reimagined Feefence philosophy of human connection over punishment. It’s ideal for users who benefit from external oversight, such as younger individuals or those preferring non-monetary deterrents.

These three algorithms provide varied approaches to managing app unlocks in the original Feefence framework, ranging from immediate financial consequences (O.T.S), delayed financial accountability (O.T.D), to a completely non-monetary, socially driven solution (Code Unlocking). Each caters to different user needs and motivations while maintaining the core goal of promoting digital wellness through controlled access to selected apps.#   f e e f e n c e - w e b  
 