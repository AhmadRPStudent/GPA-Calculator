# GPA Calculator

A simple React Native (Expo) app for tracking modules and their grades, and calculating an overall GPA. Built for CA1.

## Features

- View a list of modules, each showing a module code and grade (e.g. `Module:C110 - Grade:A`)
- Add a new module with a code and a grade (A to F)
- Edit or delete an existing module by tapping it
- Calculate the overall GPA across all listed modules, shown in an alert
- Data is saved on the device with AsyncStorage, so it persists between launches

## GPA Calculation

Each grade is converted to points:

| Grade | Points |
|-------|--------|
| A     | 4      |
| B     | 3      |
| C     | 2      |
| D     | 1      |
| F     | 0      |

The overall GPA is the average of the grade points of all modules, shown to one decimal place.

Example: modules with grades A, D, C and B give (4 + 1 + 2 + 3) / 4 = **2.5**.

If there are no modules, the GPA shows as 0.0.

## Screens

| Screen | File | Purpose |
|--------|------|---------|
| Home | `Home.js` | Lists modules, with **Add New Module** and **Calculate GPA** buttons |
| Add | `Add.js` | Form to add a module code and grade |
| Edit | `Edit.js` | Form to change or delete a module |

## Dependencies

- [Expo](https://expo.dev/)
- `react-native`
- `@react-navigation/native`
- `@react-navigation/native-stack`
- `@react-native-async-storage/async-storage`
- `@react-native-picker/picker`

## Getting Started

1. Clone the repository:
   ```bash
   git clone <https://github.com/AhmadRPStudent/GPA-Calculator.git>
   cd <GPA-Calculator>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the app:
   ```bash
   npm run android
   ```
4. Open it in Expo Go on your phone, or in an Android or iOS emulator.

## How Data Is Stored

The module list is stored as a JSON string in AsyncStorage under the key `gpadata`. On first launch, when nothing has been saved yet, the app loads the default modules from `Data.js`.

## Default Modules

| Module | Grade |
|--------|-------|
| C110   | A     |
| C337   | D     |
| C346   | C     |
| G107   | B     |
