# CartHawk Dealer Portal — Next.js

A fully responsive Next.js 14 dealer portal with dark/light theme support and multiple accent colors.

## 🚀 Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:3000
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with ThemeProvider
│   ├── page.tsx                # Redirects to /dealer
│   └── dealer/
│       └── page.tsx            # Dealer portal page
│
├── components/
│   ├── dealer/
│   │   ├── DealerLayout.tsx         # Main layout wrapper
│   │   ├── DealerSidebar.tsx        # Left navigation sidebar
│   │   ├── DealerHeader.tsx         # Top header with search & notifications
│   │   ├── FeatureRequestModal.tsx  # Feature request popup
│   │   └── sections/
│   │       ├── DashboardSection.tsx
│   │       ├── FleetSection.tsx
│   │       ├── ActivityLogSection.tsx
│   │       ├── TeamAnalyticsSection.tsx
│   │       ├── EarningsSection.tsx
│   │       ├── ServiceSection.tsx
│   │       ├── FaultsSection.tsx
│   │       ├── InventorySection.tsx
│   │       ├── PromotionsSection.tsx
│   │       ├── AIRevenueSection.tsx
│   │       ├── SettingsSection.tsx
│   │       ├── TrainingSection.tsx
│   │       └── SupportSection.tsx
│   └── ui/
│       └── ThemePanel.tsx           # Theme switcher (dark/light + accent color)
│
├── context/
│   ├── ThemeContext.tsx             # Theme state (mode + accent color)
│   └── DealerContext.tsx           # Active section state
│
└── styles/
    └── globals.css                  # Full design system CSS variables
```

## 🎨 Theme System

- **Dark / Light mode** toggle
- **6 accent colors**: Emerald, Blue, Teal, Coral, Purple, Gold
- Theme preferences saved in `localStorage`
- All CSS uses `var(--...)` tokens — fully consistent

## 📋 Portal Sections

| Section | Description |
|---|---|
| Dashboard | Overview metrics, alerts, service requests |
| Fleet | All 247 carts with status, battery, location |
| Activity Log | Real-time fleet event stream |
| Team Analytics | Performance metrics per technician |
| Earnings | Monthly revenue chart + payout history |
| Service Requests | Open tickets with priority management |
| Active Faults | Critical and warning fault tracker |
| Inventory & Orders | Stock levels + purchase orders |
| Promotions | Campaign builder and analytics |
| AI Revenue Pilot | AI-powered upsell opportunities |
| Settings | Business info, notifications, billing, team |
| Training | Video tutorials + downloadable guides |
| Support | Live chat, FAQ, ticket submission |
