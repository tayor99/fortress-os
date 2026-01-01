# Fortress OS - Setup Guide

## 🎯 Quick Start

Your Fortress OS project is ready! Here's how to get started:

### 1. Set Up Supabase

Before running the app, you need to configure your Supabase backend:

1. **Create a Supabase Project**

   - Go to [supabase.com](https://supabase.com)
   - Click "New Project"
   - Choose a name (e.g., "fortress-os")
   - Set a strong database password
   - Select a region close to you

2. **Get Your API Keys**

   - Go to Project Settings → API
   - Copy your `URL` and `anon/public` key

3. **Update Environment Variables**

   ```bash
   # Edit .env.local with your actual credentials
   NEXT_PUBLIC_SUPABASE_URL=your-actual-project-url.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-actual-anon-key
   ```

4. **Initialize the Database**
   - Go to Supabase SQL Editor
   - Copy the contents of `supabase-schema.sql`
   - Paste and run the SQL
   - You should now have 4 tables: `daily_logs`, `job_applications`, `monthly_finance`, `fitness_logs`

### 2. Run the Development Server

```bash
cd /Users/macbookpro/Documents/plans/fortress-os
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Test the Dashboard

**What's Working (Phase 1 MVP):**

- ✅ Countdown timer to September 1, 2026
- ✅ GitHub-style habit heatmap (365 days)
- ✅ "Add New Log" button in top bar
- ✅ Daily log modal with 4 habits:
  - 📵 No Phone Before 8am
  - 🙏 Prayer & Study
  - 🎯 4h Deep Work
  - 💪 Workout Completed
- ✅ Notes field for reflections
- ✅ Sidebar navigation

**Try it out:**

1. Click "Add New Log" button
2. Check off some habits
3. Add notes (optional)
4. Click "Save Log"
5. Refresh to see the heatmap update!

### 4. Next Steps (Future Phases)

**Phase 3: Career Kanban Board**

- Drag-and-drop job application tracking
- 5 status columns: To Apply → Applied → Interviewing → Offer → Rejected

**Phase 4: Japa Fund**

- Savings gauge chart (target: $15,000)
- NGN to USD converter
- Monthly finance tracking

**Phase 5: Fitness Analytics**

- Weight loss line chart
- Performance metrics (pushups, squats, skip time)
- Weekly log entry

## 🎨 Design Features

- **Cyberpunk Theme**: Deep black background (#09090b)
- **Neon Green**: Success/money indicators
- **Electric Blue**: Career/tech elements
- **Fonts**: Inter (UI), JetBrains Mono (data/numbers)

## 🔧 Troubleshooting

**Build Errors?**

- Make sure `.env.local` exists with valid Supabase credentials
- Run `npm install` to ensure all dependencies are installed

**Heatmap Not Updating?**

- Check browser console for errors
- Verify Supabase connection
- Try refreshing the page

**Can't Save Logs?**

- Verify database tables are created
- Check Supabase dashboard for errors
- Ensure API keys are correct

## 📁 Project Structure

```
fortress-os/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main dashboard
│   │   ├── career/page.tsx       # Career Kanban (placeholder)
│   │   ├── japa-fund/page.tsx    # Finance tracking (placeholder)
│   │   ├── fitness/page.tsx      # Fitness analytics (placeholder)
│   │   └── settings/page.tsx     # Settings (placeholder)
│   ├── components/
│   │   ├── sidebar.tsx           # Navigation sidebar
│   │   ├── top-bar.tsx           # Header with clock
│   │   ├── countdown-timer.tsx   # Sept 1, 2026 countdown
│   │   ├── habit-heatmap.tsx     # GitHub-style contribution grid
│   │   └── daily-log-modal.tsx   # Habit input form
│   └── lib/
│       ├── supabase.ts           # Database client
│       └── utils.ts              # Helper functions
├── supabase-schema.sql           # Database schema
└── .env.local                    # Environment variables
```

## 🚀 Deployment

When ready to deploy:

1. **Vercel (Recommended)**

   ```bash
   npm install -g vercel
   vercel
   ```

   - Add environment variables in Vercel dashboard

2. **Or any hosting platform that supports Next.js**
   - Make sure to add environment variables
   - Build command: `npm run build`
   - Output directory: `.next`

---

**Questions or Issues?**
Check the main [README.md](README.md) for more details!
