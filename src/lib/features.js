// Life Hub (fitness/nutrition/health) is parked while the app ships study-only.
// Nothing is deleted — set NEXT_PUBLIC_LIFE_HUB_ENABLED=true in Vercel and redeploy to bring it back.
export const LIFE_HUB_ENABLED = process.env.NEXT_PUBLIC_LIFE_HUB_ENABLED === 'true'
