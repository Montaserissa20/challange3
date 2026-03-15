# Developer Mood Tracker

A simple Expo React Native app built for a class assignment to practice the core concepts of React Native: **JSX, Components, Props, and State**.

## Project Idea

Developer Mood Tracker is a small mobile app where the user can select their current developer mood from a set of reusable mood buttons.

When the user taps a mood button, the selected mood is updated on the main screen and shown inside a larger display card.

This project was built as a prototype to demonstrate:
- reusable components
- passing data with props
- updating UI with state
- handling button press events in React Native

---

## Features

- Select a developer mood from multiple options
- Display the currently selected mood in a main card
- Reusable mood button component
- Separate mood display component
- Clean and simple mobile UI
- Beginner-friendly React Native structure

---

## React Native Concepts Used

### JSX
The UI is written using JSX inside React Native components.

### Components
The project is divided into reusable components such as:
- `MoodButton`
- `MoodDisplay`

### Props
Props are used to pass data from the parent component to child components, such as:
- `emoji`
- `label`
- `description`
- `onPress`
- `isSelected`

### State
The main screen stores the currently selected mood using `useState`.

When a button is pressed, the state changes and the UI updates automatically.

---

## Project Structure

```bash
DeveloperMoodTracker/
├── App.js
├── components/
│   ├── MoodButton.js
│   └── MoodDisplay.js
├── constants/
│   └── moods.js
├── assets/
├── app.json
├── package.json
└── README.md
