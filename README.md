# React Sprint Calculator

A React application for calculating sprint schedules with customizable sprint lengths and non-working days.

## Features

- Select date range for sprint planning
- Customize sprint length (in days)
- Add non-working days (holidays, etc.)
- Automatically calculates working days (excluding weekends and non-working days)
- Displays sprint schedule in a table format

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Build for Production

Build the application for production:
```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
react_sprint_calculator/
├── src/
│   ├── components/
│   │   ├── Calculator.tsx          # Main calculator component
│   │   ├── DateRangePicker.tsx     # Date range selection
│   │   ├── NonWorkingDays.tsx      # Non-working days management
│   │   └── SprintDatesTable.tsx    # Sprint schedule table
│   ├── App.tsx                     # Root component
│   ├── App.css                     # App styles
│   ├── index.tsx                   # Entry point
│   └── index.css                   # Global styles
├── index.html                      # HTML template
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                  # Vite configuration
└── README.md                       # This file
```

## Usage

1. Select a start date and end date for your sprint planning period
2. Set the sprint length (default is 14 days)
3. Optionally add non-working days (holidays, company events, etc.)
4. Click "Calculate Sprints" to generate the sprint schedule
5. View the results in the table showing each sprint's dates and working days

## Technologies Used

- React 18
- TypeScript
- Vite (build tool)
- CSS3

## License

MIT

