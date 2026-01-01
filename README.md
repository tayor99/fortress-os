# Fortress OS - Personal Life Dashboard

A cyberpunk-themed personal dashboard to track your 2026 goals: career progression, financial savings ("Japa Fund"), fitness metrics, and daily habits.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Radix Primitives)
- **Database**: Supabase (PostgreSQL)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Drag & Drop**: @hello-pangea/dnd

## 🎨 Design Theme

**Cyberpunk / Hacker Dark Mode**

- Background: Deep Black (`#09090b`)
- Primary Accent: Neon Green (success/money indicators)
- Secondary Accent: Electric Blue (career/tech elements)
- Fonts: Inter (UI), JetBrains Mono (data/numbers)

## 📦 Installation

1. **Clone and install dependencies**:

```bash
cd fortress-os
npm install
```

2. **Set up Supabase**:

   - Create a new project at [supabase.com](https://supabase.com)
   - Copy your project URL and anon key
   - Create a `.env.local` file:

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

3. **Initialize the database**:

   - Go to your Supabase project SQL editor
   - Copy and run the SQL schema from `supabase-schema.sql`

4. **Run the development server**:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## 📊 Features

### Phase 1 (MVP)

- ✅ **Daily Habit Tracker**: GitHub-style heatmap showing 365 days of habit completion
- ✅ **Countdown Timer**: Days until September 1, 2026 departure date
- ✅ **Quick Log Entry**: Fast input for today's habits

### Phase 2

- 🔄 **Career Kanban Board**: Drag-and-drop job application tracking
- 5 columns: To Apply → Applied → Interviewing → Offer → Rejected

### Phase 3

- 💰 **Japa Fund**: Financial dashboard with savings gauge chart
- NGN to USD converter
- Monthly finance tracking

### Phase 4

- 💪 **Fitness Analytics**: Weight loss and performance charts
- Track body weight, pushups, skip time, squats

## 🗄️ Database Schema

The app uses 4 main tables:

1. **`daily_logs`**: Track 4 daily habits (no phone AM, prayer/study, deep work, workout)
2. **`job_applications`**: Career pipeline with status tracking
3. **`monthly_finance`**: Income, savings, and visa readiness score
4. **fitness_logs`**: Weekly body metrics

See `supabase-schema.sql` for the complete schema.

## 🎯 Development Roadmap

- [x] Project setup and configuration
- [ ] Dashboard with countdown and habit heatmap
- [ ] Daily log input modal
- [ ] Career Kanban board
- [ ] Finance tracking and charts
- [ ] Fitness analytics
- [ ] Settings page

## 📝 License

Personal project - all rights reserved.
