# PulseOS Utility Dashboard

A futuristic, graph-heavy system utilities dashboard built using **React**, **TypeScript**, and **Recharts**.
PulseOS provides a simulated real-time system monitoring experience with interactive charts, utility actions, alerts, and activity logs.

<img width="2892" height="1534" alt="image" src="https://github.com/user-attachments/assets/cc7f8078-2db1-455e-8663-eeedeb54435c" />


## Live Demo

[View Live Project](https://pulseos-utility-dashboard.vercel.app/)

## Project Overview

PulseOS Utility Dashboard is a TypeScript-based system utilities web application designed to provide a fast, responsive, and visually rich system monitoring experience. The dashboard simulates real-time system metrics such as CPU usage, memory usage, disk storage, network speed, and overall system health through interactive graphs and dashboard components.

The project also includes utility features such as cache cleaning, memory optimization, network checking, security scanning, temporary file clearing, and startup app analysis. Since browser-based applications cannot directly access real system-level data due to security restrictions, the dashboard uses simulated data that updates automatically to create a realistic monitoring environment.

## Features

* Real-time simulated CPU, memory, disk, and network monitoring
* Graph-heavy dashboard interface
* CPU usage line chart
* Memory usage trend chart
* Disk usage bar chart
* Storage distribution donut chart
* Network upload/download chart
* System health radar chart
* Metric cards with live status indicators
* Utility action buttons:

  * Clean Cache
  * Optimize Memory
  * Check Network
  * Scan Security
  * Clear Temporary Files
  * Analyze Startup Apps
* Dynamic alerts based on system values
* Activity logs with timestamps
* Dark futuristic dashboard UI
* Responsive layout for different screen sizes

## Tech Stack

* React
* TypeScript
* Recharts
* CSS
* Vite

## Challenge Constraints Covered

| Constraint    | Implementation                                                  |
| ------------- | --------------------------------------------------------------- |
| Domain        | System Utilities                                                |
| Language      | TypeScript                                                      |
| Budget        | Feature-rich implementation under the challenge limit           |
| Fast Response | Frontend-only app with simulated data and no backend dependency |

## How It Works

The application uses mock system data to simulate real-time monitoring. CPU, memory, network, and system health values update automatically at regular intervals. These values are displayed through charts, metric cards, alerts, and logs.

When a user clicks on utility actions such as cleaning cache or optimizing memory, the dashboard updates the system state, adds a log entry, and displays feedback to create an interactive demo experience.

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/situk0000/pulseos-utility-dashboard.git
```

Move into the project folder:

```bash
cd pulseos-utility-dashboard
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the local server URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## Build for Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```text
pulseos-utility-dashboard/
├── public/
├── src/
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── assets/
│   └── pulseos-preview.png
├── package.json
├── tsconfig.json
├── index.html
└── README.md
```

## Future Improvements

* Add real system monitoring using a desktop app wrapper like Electron
* Add authentication and user-specific dashboard settings
* Add downloadable system reports
* Add more utility modules such as process monitoring and firewall status
* Add light/dark theme toggle
* Store logs locally using browser storage

## Author

**Situ Kumari**
GitHub: [situk0000](https://github.com/situk0000)

## License

This project is created for learning, demonstration, and hackathon purposes.
