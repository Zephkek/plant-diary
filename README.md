# Plant Diary

Plant Diary is a mobile app for people who forget to water their plants. Each plant has a water tank that goes down day after day. When it is empty the plant needs water, and one press fills it up again.

Made with Expo (SDK 58), React Native and TypeScript for the Mobile Development module at EPI Digital School.

## Screenshots

<table>
  <tr>
    <th width="25%">My plants</th>
    <th width="25%">Add a plant</th>
    <th width="25%">Plant page</th>
    <th width="25%">Water a plant</th>
  </tr>
  <tr>
    <td><img src="docs/my-plants.png" width="200"></td>
    <td><img src="docs/add-a-plant.png" width="200"></td>
    <td><img src="docs/plant-page.png" width="200"></td>
    <td><img src="docs/watering.webp" width="200"></td>
  </tr>
</table>

The screenshots come from the browser version, with drawn plants in place of photos.

## Video

https://github.com/user-attachments/assets/b99bbd1c-b035-4bd6-a009-d8a961ceb44f


## Features

- List of the plants with their photo, name, place and water level
- "Needs water" on the plants that are due, and those plants come first
- Add a plant with a photo from the camera or the gallery
- The form refuses an empty name or an empty place and says why
- If the camera is refused, a message is shown and the app keeps working
- Plant page with all the details, Watered today, Share and Remove (with a confirmation)
- The phone sends a notification when a plant needs water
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

Then scan the QR code with your phone, or press `a` for the Android emulator or `w` for the browser. Use a phone or the emulator to test the camera and the notifications. The browser has no notifications and does not keep the photos after a reload.

## Code

| File | Role |
| --- | --- |
| `src/context/PlantsContext.tsx` | The shared list: load, save, add, water, remove |
| `src/app/index.tsx` | My plants, the home screen |
| `src/app/add.tsx` | Add a plant |
| `src/app/plant/[id].tsx` | The page of one plant |
| `src/app/_layout.tsx` | Declares the three screens |
| `src/components/WaterTank.tsx` | The water that goes up and down |
| `src/components/` | Also `PlantCard`, `Stepper` and `Button` |
| `src/utils/water.ts` | Watering calculations |
| `src/utils/reminders.ts` | Plans one notification per plant |
| `src/utils/photos.ts` | Copies a photo into the app's own folder |
| `src/styles.ts` | All the colours and styles |
