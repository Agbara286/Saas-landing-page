# EliXerAI - Intelligent SaaS Platform

![Project Status](https://img.shields.io/badge/status-in%20development-orange)
![License](https://img.shields.io/badge/license-MIT-blue)

**EliXerAI** is a modern SaaS platform designed to elevate business workflows with adaptive AI. We seamlessly bridge the gap between data and decisions, delivering real-time insights and autonomous efficiency without disrupting existing ecosystems.

## 🚀 Features

-   **Modern UI/UX:** Built with a mobile-first approach using Tailwind CSS.
-   **Dark/Light Mode:** Seamless theme switching powered by Zustand.
-   **Responsive Navigation:** Fully adaptive navbar and footer components.
-   **Fast Performance:** Powered by Vite for lightning-fast HMR and build times.

## 🛠️ Tech Stack

-   **Framework:** [React](https://reactjs.org/) (with TypeScript)
-   **Build Tool:** [Vite](https://vitejs.dev/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **State Management:** [Zustand](https://github.com/pmndrs/zustand)
-   **Icons:** Heroicons / SVG

## 📦 Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

Make sure you have Node.js installed.

### Installation

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/your-username/edge-ai-saas.git](https://github.com/your-username/edge-ai-saas.git)
    cd edge-ai-saas
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

## 📂 Project Structure

```text
src/
├── assets/          # Static assets (images, icons)
├── components/
│   ├── elements/    # Structural components (Navbar, Footer)
│   ├── shared/      # Reusable UI components (Buttons, Containers)
├── store/           # State management (ThemeStore)
├── App.tsx          # Main application entry
└── main.tsx         # DOM renderer
