# Rchart and Dashboard

A React analytics dashboard template showcasing membership pricing plans and interactive data charts with Recharts and Axios.

## Features
- Responsive navigation bar with mobile slide-out menu
- Three-tier gym membership pricing cards (`Basic`, `Standard`, `Premium`)
- Multi-subject student score `BarChart` and `ComposedChart` via Recharts
- Async iPhone pricing `AreaChart` fetched via Axios with loading spinner

## Tech Stack
- React 18, Vite, Tailwind CSS
- Recharts, Axios, React Loader Spinner, React Icons

## Project Structure
- `Navbar` / `Link_items` — Responsive navigation
- `Price_options` / `Price_option` / `Features` — Pricing card layout
- `Bar_chart` — Student marks visualization
- `Phones` — Live API phone price AreaChart

## Run Locally
```bash
npm install
npm run dev
```
