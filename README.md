# Phone-Matchup - Frontend

React Frontend For Phone-Matchup. Lets Users Search For Smartphones By Brand And Budget, Then Displays Live Results Ranked By Specs Across Major Indian Retail Platforms.

## How It Works

Select A Brand And Set A Budget Using The Search Form. The App Sends A Request To The Backend ETL Pipeline And Displays Matching Phones As Cards, Each Showing Specs, Price, Platform Badge, And A Direct Link To The Listing.

## Setup

1. Install Dependencies:

```bash
npm install
```

2. Set The Backend URL In `vite.config.js` Or Create A `.env` File:

```env
VITE_API_URL=http://127.0.0.1:5000/ETLPipe
```

3. Run The Dev Server:

```bash
npm run dev
```

App Starts At `http://localhost:3000`.

## Project Structure

```
Phone-Matchup-Frontend/
├── index.html                     — App Entry Point
├── index.css                      — Global Stylesheet
├── src/
│   ├── App.jsx                    — Root Component, ETL Request Logic
│   ├── Main.jsx                   — React DOM Entry
│   ├── Components/
│   │   ├── BrandDropdown.jsx      — Searchable Brand Selector
│   │   ├── Header.jsx             — App Header With Platform Tags
│   │   ├── LoadingCard.jsx        — Skeleton Loading Cards
│   │   ├── PhoneCard.jsx          — Individual Phone Result Card
│   │   └── SearchForm.jsx         — Brand + Budget Search Form
│   └── Styles/
│       ├── Animations.css         — Animation Utilities
│       ├── Base.css               — Base Styles
│       └── Utilities.css          — Utility Classes
├── vite.config.js                 — Vite Config
├── tailwind.config.js             — Tailwind Config
├── postcss.config.js              — PostCSS Config
└── package.json                   — Dependencies
```

## Supported Platforms

Displays Results From:

- Flipkart
- Amazon India
- Croma
- Reliance Digital
- Vijay Sales
- Tata Cliq
- Poorvika
- Samsung Shop

## Dependencies

| Package        | Purpose                  |
| -------------- | ------------------------ |
| react          | UI Framework             |
| framer-motion  | Animations               |
| axios          | HTTP Requests            |
| lucide-react   | Icons                    |
| tailwindcss    | Utility-First CSS        |