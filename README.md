# Plant Diary

Plant Diary is a mobile app for people who forget to water their plants. It keeps the photo of each plant, its place and the date of its last watering, and shows which ones need water.

Made with Expo (SDK 57), React Native and TypeScript for the Mobile Development module at EPI Digital School.

## Screenshots

| My plants | Add a plant | Plant page |
| --- | --- | --- |
| <img src="docs/my-plants.jpg" width="240"> | <img src="docs/add-a-plant.jpg" width="240"> | <img src="docs/plant-page.jpg" width="240"> |

The screenshots come from the browser version, with drawn plants in place of photos.

## Video

Coming soon.

## Features

- List of the plants with their photo, name and place
- "Needs water" on the plants that are due, and those plants come first
- A water bar that goes down until the next watering
- Add a plant with a photo from the camera or the gallery
- The form refuses an empty name or an empty place and says why
- If the camera is refused, a message is shown and the app keeps working
- Plant page with all the details, Watered today, Share and Remove (with a confirmation)
- The plants are saved on the phone and are still there after closing the app
- A message when there are no plants yet

## Installation

You need Node.js and the Expo Go app on your phone, or an Android emulator.

```bash
git clone https://github.com/Zephkek/plant-diary.git
cd plant-diary
npm install
npx expo start
```

Then scan the QR code with your phone, or press `a` for the Android emulator or `w` for the browser. Use a phone or the emulator to test the camera, the browser does not keep the photos after a reload.

## Code

| File | Role |
| --- | --- |
| `src/app/index.tsx` | My plants, the home screen |
| `src/app/add.tsx` | Add a plant |
| `src/app/plant/[id].tsx` | The page of one plant |
| `src/app/_layout.tsx` | Declares the three screens |
| `src/context/PlantsContext.tsx` | The shared list: add, water, remove, load and save |
| `src/components/` | `PlantCard`, `WaterBar` and `Stepper` |
| `src/utils/water.ts` | Watering calculations |
| `src/utils/photos.ts` | Copies a photo into the app's own folder |
