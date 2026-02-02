# Quick Start Guide 🚀

## Step 1: Get Your API Key

1. Visit [https://openexchangerates.org/signup/free](https://openexchangerates.org/signup/free)
2. Sign up for a free account
3. Verify your email
4. Go to your dashboard and copy your "App ID"

## Step 2: Add API Key

Edit the `.env.local` file in the project root:

```env
OPEN_EXCHANGE_RATES_API_KEY=your_app_id_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Replace `your_app_id_here` with your actual App ID from Open Exchange Rates.

## Step 3: Start the Development Server

```bash
npm run dev
```

## Step 4: Open Your Browser

Navigate to [http://localhost:3000](http://localhost:3000)

You should now see the CurrencyHub homepage with live exchange rates!

## Troubleshooting

### "Failed to fetch exchange rates"

This usually means:
- Your API key is not set correctly in `.env.local`
- Your API key is invalid
- You've exceeded the free tier limit (1,000 requests/month)

**Solution**: 
1. Double-check your `.env.local` file
2. Restart the dev server (`Ctrl+C` then `npm run dev`)
3. Check your API usage on the Open Exchange Rates dashboard

### Build Errors

If you get build errors:
```bash
rm -rf .next
npm run build
```

### Port Already in Use

If port 3000 is already in use:
```bash
npm run dev -- -p 3001
```

This will run the app on port 3001 instead.

## Features to Try

1. **Live Rates Page** (`/`)
   - View all major currency rates
   - Click the star icon to favorite currencies
   - Switch to the "Favorites" tab
   - Click "Refresh" to update rates manually

2. **Converter Page** (`/converter`)
   - Enter an amount (e.g., 100)
   - Select currencies from dropdowns
   - Click the swap button to reverse
   - See live conversion results

3. **History Page** (`/history`)
   - Select time period (7, 30, or 90 days)
   - Click currency badges to add/remove from chart
   - View statistics cards below chart
   - See trends and percentage changes

4. **Dark Mode**
   - Click the moon/sun icon in the navigation
   - Theme persists across sessions

## Next Steps

- Customize the currency list in `lib/constants.ts`
- Add more currencies
- Modify the refresh interval
- Deploy to Vercel (see main README.md)

Enjoy using CurrencyHub! 💱
