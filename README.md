# WasteWise

WasteWise is a community-focused mobile app concept for improving local solid
waste collection, recycling, and responsible conversion of waste into useful
products. It is based on the project statement about building net-zero waste
communities and tracking waste from generation through collection and recycling.

## Project overview

The app is intended to help residents understand how to sort waste, request and
track collections, find local recycling options, and see the community impact
of taking part. The project can later include information about waste-to-energy
and landfill gas as renewable energy pathways. Any operational or environmental
figures added to the app should be sourced and clearly explained.

## Part 1: app setup

- **App name:** WasteWise
- **Platforms:** Android and iOS
- **Technology:** React Native with Expo and TypeScript
- **Entry point:** `src/app/_layout.tsx` (Expo Router)
- **App configuration:** `app.json`
- **Navigation:** Four bottom tabs for Home, Pickup, Recycle, and Profile
- **First screen:** A home dashboard with collection and recycling shortcuts

## Screen structure

Expo Router uses the files in `src/app` as screens. The root stack contains a
tab group; each tab has its own route file. Pickup prepares a local demo
request and sample schedule, then shows a status timeline; the request is not
sent to a collector. Collection history uses local records. Recycle
contains the sorting guide and a Pune e-waste directory. Its facility entries
come from MPCB's March 2024 list; they are processors, not confirmed public
drop-off points, so users should contact each facility before visiting. The
reports and pickup requests are saved on-device only. Points, rewards, and
community impact use illustrative data, not measured activity. Profile and
notification preferences are stored locally; push delivery is not connected.
The energy explainer summarizes torrefaction and landfill gas with linked
sources.

## Directory source

The Pune e-waste entries are transcribed from the Maharashtra Pollution Control
Board's [authorized e-waste facility page](https://www.mpcb.gov.in/en/waste-management/electronic-waste)
and its linked March 2024 list. Confirm registration and household drop-off
availability directly with a facility before arranging a handover.

## Sorting guide source

The guide uses the four household waste streams in India's Solid Waste
Management Rules, 2026. Local collection instructions still determine accepted
materials, colors, and handover routes. See the
[official Gazette notification](https://egazette.gov.in/WriteReadData/2026/269620.pdf).

## Run the app

Install a current Node.js LTS release, then run:

```sh
npm install
npm start
```

Use Expo Go or an emulator to open the app. The `npm run android` and
`npm run ios` scripts can launch an installed simulator or device workflow.

## 20-commit project roadmap

Each numbered item is intended to be added as a separate reviewable change.

1. App setup and project overview
2. Navigation and screen structure
3. Home dashboard
4. Waste categories and sorting guide
5. Submit a waste pickup request
6. Pickup scheduling
7. Request status tracking
8. Collection history (locally saved demo requests)
9. Recycling center directory (Pune e-waste processors)
10. Report a full bin or illegal dumping (demo form)
11. Recycling activity points (sample)
12. Rewards screen (preview)
13. Community impact dashboard (illustrative data)
14. Waste-to-energy explainer (source-linked)
15. User profile (locally saved)
16. Notification preferences (local only)
17. Local sample data and device storage
18. Input validation and empty states
19. Accessibility and visual polish
20. Final integration and handoff notes

## Project brief

The source project statement describes growing municipal waste, landfill
pressure, methane emissions, and the need for better community collection and
recycling. WasteWise focuses on the digital community service and tracking
parts of that brief. Physical processing such as torrefaction and landfill gas
capture are represented as educational information unless a real local service
or partner can be identified.

## Waste-to-energy sources

- [U.S. EPA: Basic information about landfill gas](https://www.epa.gov/lmop/basic-information-about-landfill-gas)
- [Review: Municipal solid waste torrefaction and feedstock variation](https://onlinelibrary.wiley.com/doi/10.1155/2024/4311062)

## Project handoff

See [HANDOFF.md](HANDOFF.md) for screen routes, local data behavior, known demo
limitations, and a manual walkthrough.
