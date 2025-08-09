
# Owner Portal (v0.1 MVP)

Next.js + Supabase MVP to view orders, compute income/expenses, submit price/discount/close requests, see platform-aware change history, and view update logs.

## 1) Environment variables (Vercel)
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_APP_NAME=Owner Portal
NEXT_PUBLIC_CLEANING_FEE=360
NEXT_PUBLIC_MANAGEMENT_FEE_PCT=15
```

## 2) Install & run locally
```
npm install
npm run dev
```

## 3) Deploy on Vercel
- Import this repo to Vercel
- Ensure env vars are set (Development + Production)
- Deploy

## Notes
- Auth is simplified via an HttpOnly cookie set by /api/login. Consider NextAuth/JWT + RLS for production.
- RLS is disabled for MVP; enable + policies in v0.2 with OAuth (Airbnb).
