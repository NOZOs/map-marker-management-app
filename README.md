# HK Movie Cinema Map 🎬📍
# a map marker template

A React Native Expo application for discovering movie theaters and cinemas in Hong Kong. The app displays interactive map markers for cinema locations and provides detailed information about each venue, including movie showtimes and theater details.

## Features

- 🗺️ **Interactive Map**: Browse cinema locations across Hong Kong using an interactive map interface
- 📍 **Cinema Markers**: Custom markers displaying cinema locations with detailed information
- 🎭 **Cinema Details**: View cinema information including ratings, addresses, and available movies
- 🔐 **Authentication**: User authentication powered by AWS Amplify
- 📱 **Cross-Platform**: Runs on iOS, Android, and web platforms
- 🌙 **Theme Support**: Light and dark mode compatibility

## Tech Stack

- **Frontend**: React Native with Expo
- **Maps**: React Native Maps with custom markers
- **Backend**: AWS Amplify (GraphQL API, Authentication)
- **Navigation**: Expo Router with file-based routing
- **Authentication**: AWS Amplify UI React Native
- **State Management**: React hooks and local state
- **Styling**: React Native StyleSheet

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio/Emulator (for Android development)

### Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd map-marker-manager
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Configure AWS Amplify
   ```bash
   npm install -g @aws-amplify/cli
   amplify configure
   amplify init
   ```

4. Start the development server
   ```bash
   npx expo start
   ```

5. Run on your preferred platform:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser
   - Scan QR code with Expo Go app on your device

## Project Structure

```
├── app/                    # Main application screens (file-based routing)
│   ├── (tabs)/            # Tab-based navigation
│   │   ├── index.tsx      # Main map screen
│   │   ├── auth.tsx       # Authentication screen
│   │   ├── savedFilmList.tsx  # Saved cinemas list
│   │   └── (detail)/      # Cinema detail screens
├── components/            # Reusable UI components
├── assets/               # Static assets (images, data files)
│   ├── cinema.json       # Cinema location data
│   └── movie.json        # Movie information data
├── src/                  # AWS Amplify generated files
├── amplify/              # AWS Amplify backend configuration
└── constants/            # App constants and themes
```

## Key Features Implementation

### Map Integration
- Uses `expo-maps` for displaying Hong Kong cinema locations
- Custom markers with cinema-specific icons
- Interactive callouts with navigation to detail screens

### Data Management
- Cinema location data stored in JSON format
- Geographic filtering based on Hong Kong regions (HK Island, Kowloon, New Territories)
- Dynamic movie content based on cinema location

### Authentication
- AWS Amplify authentication integration
- Sign-in/sign-out functionality
- User session management

## Development Commands

```bash
# Start development server
npm start

# Run on specific platforms
npm run android
npm run ios
npm run web

# Lint code
npm run lint

# Reset project (removes example code)
npm run reset-project
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- [AWS Amplify](https://docs.amplify.aws/)
- [Expo Router](https://docs.expo.dev/router/introduction/)