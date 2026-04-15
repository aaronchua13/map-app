# Map Explorer - Pinned Locations

A modern, responsive map application built with React, Vite, and TypeScript. This app allows users to manage and save their favorite locations with automatic address resolution and persistent storage.

## 🚀 Features

- **Interactive Map**: Full-screen map powered by `react-leaflet` and OpenStreetMap.
- **Location Management**:
  - **Add Mode**: Click anywhere on the map to drop a pin.
  - **Automatic Geocoding**: Uses Nominatim API to resolve coordinates into human-readable addresses.
  - **Edit & Delete**: Update location names and descriptions or remove pins entirely.
- **Smart Navigation**: Smooth `flyTo` transitions when selecting locations from the list.
- **Responsive Design**:
  - **Desktop**: Floating panels with a sleek, modern UI.
  - **Mobile**: Bottom-sheet style list (similar to Google Maps) with optimized compact views.
- **Persistence**: All pinned locations are saved to `localStorage`, so your data stays with you across sessions.
- **Production Ready**: Optimized build with modular component architecture and clean code.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://reactjs.org/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Map Library**: [Leaflet](https://leafletjs.com/) & [React-Leaflet](https://react-leaflet.js.org/)
- **Icons**: [Lucide React](https://lucide.dev/) (SVG-based)
- **Geocoding**: [Nominatim (OpenStreetMap)](https://nominatim.org/)

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone git@github.com:aaronchua13/map-app.git
   cd map-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## 📂 Project Structure

- `src/components/ui/`: Reusable UI components (Buttons, Inputs, Modals, etc.).
- `src/components/layout/`: Responsive layout components (Sidebar, BottomSheet, Controls).
- `src/hooks/`: Custom hooks for state and logic (`usePins`).
- `src/utils/`: Utility functions for API calls and geocoding.
- `src/types.ts`: Shared TypeScript interfaces.

## 📄 License

This project is open-source and available under the MIT License.
