# StockChef Frontend — Restaurant Inventory Management

React + TypeScript frontend for StockChef.

## Quick Start
```bash
npm install
cp .env.example .env
npm start
# → http://localhost:3001
```

Make sure the backend is running on port 3000 first.

## Pages
| Route | Description |
|---|---|
| `/login` | Sign in |
| `/register` | Create account (choose role) |
| `/dashboard` | KPI cards + low stock alerts |
| `/items` | Inventory table — search, filter, low stock flag |
| `/suppliers` | Supplier cards — CRUD |
| `/orders` | Purchase orders — create, send, receive |
| `/movements` | Stock movement audit trail |
| `/sales` | Record sales (auto-deducts stock, auto-fills price) |
| `/reports` | Revenue chart, top items, stock by category, low stock table |
| `/categories` | Item categories with colour picker |
