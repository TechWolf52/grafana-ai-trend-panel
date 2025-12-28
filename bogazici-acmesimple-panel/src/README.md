# AI-Powered Trend Panel Plugin
**Developed by Alara Aşkın**

## Project Overview
This is a custom Grafana Panel Plugin that goes beyond simple visualization. It implements a **JavaScript-based Linear Regression AI** directly in the browser to analyze historical data trends and predict future values.

## Features (Grading Criteria)
- ✅ Displays "Developed by Alara Aşkın - Fall 2025" on the panel.
- ✅ **Bonus Features (AI & Math):** - Calculates the mathematical slope of the data series.
  - Predicts the *next* value using linear regression.
  - Dynamically changes the **Border Color** (Green for Uptrend, Red for Downtrend).
- ✅ **Bonus Feature (Interactivity):** Clicking the circle reveals a pop-up with the detailed AI prediction report.
- ✅ **Bonus Feature (Configuration):** Users can customize the inner circle color via the Panel Editor options.
- ✅ **Real Data:** The circle size reacts responsively to the actual data values from Grafana.

## Installation & Run Instructions
1. Unzip the project folder.
2. Install dependencies:
   ```bash
   npm install
