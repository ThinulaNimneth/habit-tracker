# Habit Tracker

## About the project

Habit Tracker is a mobile application I developed for the  Advanced Mobile Developer coursework. The app helps users create and manage personal habits and keep track of their daily progress.


## Main features

* User registration and login
* Firebase Authentication
* Add, view, edit and delete habits 
* Mark habits as completed and track progress
* View habit statistics and streak information
* Set local reminders for habits
* Tab and stack navigation

## Technologies used

* React Native
* Expo
* TypeScript
* Firebase Authentication
* Cloud Firestore
* React Context API for shared application state
* AsyncStorage for authentication persistence
* Expo Notifications
* Tailwind CSS

## Screens and navigation

The application includes authentication screens and the main app screens:

* Login – sign in to an existing account
* Register – create a new account
* Home – view a summary of habits and progress
* Habits – view and manage the habit list
* Habit form – add a new habit or edit an existing one
* Habit details – view an individual habit
* Statistics – view progress information
* Profile – view account details and log out

## Requirements

Before running the project, install:

* Node.js 
* npm
* code editor
* ExpoGo for  testing

## Setup and run the project

1. Clone or download this repository.
  
2. Open the project folder in a terminal.
  
3. Install the project packages:
  
      npm install
  
4. Configure Firebase as explained below.
  
5. Start the Expo development server:
  
      npx expo start
  
6. Follow the instructions shown in the terminal to open the app on a device or emulator.
  


## Project structure

    src/
      app/
        (auth)/             # Login and registration screens
        (dashboard)/        # Main app screens and habit routes
      components/           # Reusable UI components
      context/               # Authentication, habits and loader state
      hooks/                 # Custom React hooks
      service/               # Firebase, authentication, habit and notification services
      types/                 # TypeScript types
      utils/                 # Date and helper functions
    
    firestore.rules           # Firestore security rules
    app.json                  # Expo app configuration
    eas.json                  # EAS Build configuration

## Android APK

The Android APK was built using EAS Build . I installed the generated APK on an Android phone and tested the app, including the login flow.

Download / install page:

[Habit Tracker – Android APK build](https://expo.dev/accounts/nimnethnetwork/projects/habit-tracker/builds/cb2b0290-c87a-439e-98b8-2a7ef1d837ef)

Open the link on an Android phone, download the APK  and install it.


## Download
Android APK: https://expo.dev/accounts/nimnethnetwork/projects/habit-tracker/builds/cb2b0290-c87a-439e-98b8-2a7ef1d837ef