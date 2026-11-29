# WasteWise handoff

## Run it

```sh
npm install
npm start
```

Open the project with Expo Go or an emulator. The app targets Android and iOS
and uses Expo Router under `src/app/`.

## Main routes

| Screen | Route | Entry point |
| --- | --- | --- |
| Home | `/(tabs)` | App launch |
| Pickup request and schedule | `/(tabs)/pickup` | Home card or Pickup tab |
| Sorting guide and Pune directory | `/(tabs)/recycle`, `/centers` | Recycle tab |
| Collection history | `/history` | Home activity or Profile |
| Issue report | `/report` | Home quick link |
| Activity points and rewards | `/points`, `/rewards` | Profile |
| Community impact | `/impact` | Home or Profile |
| Waste-to-energy explainer | `/energy` | Home or Profile |
| Profile and notification preferences | `/(tabs)/profile`, `/notifications` | Profile tab |

## Local data

The app uses AsyncStorage for pickup request drafts, issue reports, profile
details, and notification preferences. Data stays on the device and is not
synced to an account or municipal service. AsyncStorage is unencrypted; avoid
entering sensitive personal information. The sample points, rewards, and
community impact values are illustrative and are not earned or measured.

Notification switches store preferences only. The app does not request
notification permission or deliver push notifications. Pickup schedules and
issue reports are saved locally, but no collector or municipality receives
them.

## Directory and educational information

Pune e-waste processor details are transcribed from the MPCB facility list
linked on its electronic-waste page. The list is dated March 2024. Entries are
processors, not confirmed public drop-off sites; users should verify current
registration and household acceptance before visiting.

The energy screen links to the U.S. EPA's landfill-gas explainer and a review
article about municipal solid-waste torrefaction. It describes pathways only;
WasteWise does not claim that a local plant or energy project is operating.

## Walkthrough

1. Open Pickup, choose a waste stream and bag count, and prepare a sample date.
2. Open Collection history to see the request saved on-device.
3. Open Report a local issue and save a full-bin or dumping report with a
   location. It remains a local demo record.
4. Edit the display name and community in Profile, then leave and reopen the
   screen to confirm the values persist.
5. Change notification preferences and revisit the screen to confirm they
   persist. No push message is sent.
6. Browse Recycle, the Pune directory, Points, Rewards, Community Impact, and
   Waste to Energy. Sample data and demo status are labeled in the app.

## Final implementation checks

Run the project checks from the repository root:

```sh
npx expo lint
npx tsc --noEmit
```

The project uses Expo SDK 58 and the Expo-compatible AsyncStorage package.
