## TaskFlow

A small task management app I built to organize my daily work. Tasks support priorities, filtering, and stay saved locally between sessions.

### What it does

- Add, edit and delete tasks
- Mark tasks as completed or active
- Three priority levels: low, medium, high
- Filter the list by status
- Basic stats on the profile screen (total, active, completed, completion rate)
- All data persists locally, no backend needed

### Stack

- React Native with Expo
- TypeScript
- React Navigation (native stack + bottom tabs)
- Context API with useReducer for state
- AsyncStorage for persistence

### Folder structure

```
src/
  components/    reusable UI pieces
  screens/       app screens
  context/       global task state
  navigation/    navigation setup
  types/         shared TypeScript types
  utils/         storage helpers
  theme/         colors
```

### Running locally

You will need Node.js 18 or higher and the Expo CLI.

```
git clone <your-repo-url>
cd TaskFlow
npm install
npm start
```

Once Expo is running, press `i` for iOS simulator, `a` for Android, or scan the QR code with Expo Go on your phone.

### Notes

I kept the state layer simple with Context and a reducer instead of pulling in Redux, since the app is small enough that an extra library felt unnecessary. Data is saved to AsyncStorage on every change, which is fine at this scale but would need debouncing for a bigger dataset.

Some things I would add next if I kept working on it: due dates with notifications, search, and maybe categories or tags.
