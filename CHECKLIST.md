# Setup Checklist ✓

Follow these steps to get your currency exchange website running:

## Before You Start

- [ ] Make sure Node.js 18+ is installed (`node --version`)
- [ ] Make sure npm is installed (`npm --version`)

## Setup Steps

### 1. Get Your API Key 🔑

- [ ] Go to https://openexchangerates.org/signup/free
- [ ] Create a free account (no credit card required)
- [ ] Verify your email address
- [ ] Log in to your dashboard
- [ ] Copy your "App ID" (this is your API key)

### 2. Configure Environment Variables 📝

- [ ] Open the `.env.local` file in the project root
- [ ] Replace `your_api_key_here` with your actual App ID
- [ ] Save the file

Your `.env.local` should look like:
```
OPEN_EXCHANGE_RATES_API_KEY=abc123def456...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Install Dependencies 📦

If not already done:
```bash
cd ~/Development/currency-exchange-app
npm install
```

- [ ] Dependencies installed successfully

### 4. Start the Development Server 🚀

```bash
npm run dev
```

- [ ] Server started without errors
- [ ] You see "Ready on http://localhost:3000"

### 5. Open in Browser 🌐

- [ ] Go to http://localhost:3000
- [ ] You see the CurrencyHub homepage
- [ ] Currency rates are loading (not showing errors)

### 6. Test the Features ✨

#### Homepage (Live Rates)
- [ ] Currency cards are displayed with flags and rates
- [ ] Click a star icon to favorite a currency
- [ ] Switch to "Favorites" tab
- [ ] Click "Refresh" button to update rates

#### Converter Page
- [ ] Click "Converter" in the navigation
- [ ] Enter an amount (e.g., 100)
- [ ] Select different currencies from dropdowns
- [ ] See the converted amount update
- [ ] Click the swap button to reverse currencies

#### History Page
- [ ] Click "History" in the navigation
- [ ] Chart loads with data
- [ ] Click "30 Days" and "90 Days" tabs
- [ ] Click currency badges to add/remove from chart
- [ ] See statistics cards below the chart

#### Dark Mode
- [ ] Click the sun/moon icon in navigation
- [ ] Theme switches between light and dark
- [ ] Refresh page - theme persists

## Troubleshooting ❓

### Issue: "Failed to fetch exchange rates"

**Causes:**
- API key not set or invalid
- .env.local file not saved
- Server not restarted after changing .env.local

**Solutions:**
1. Double-check your API key in .env.local
2. Make sure there are no spaces or quotes around the key
3. Stop the server (Ctrl+C) and run `npm run dev` again
4. Check your API usage on Open Exchange Rates dashboard

### Issue: "Cannot find module" errors

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 3000 already in use

**Solution:**
```bash
npm run dev -- -p 3001
```
Then open http://localhost:3001

### Issue: Build errors

**Solution:**
```bash
rm -rf .next
npm run build
```

## Production Build (Optional) 🏗️

To test the production build:

- [ ] Run `npm run build`
- [ ] Build completes successfully
- [ ] Run `npm start`
- [ ] Open http://localhost:3000

## Deploy to Vercel (Optional) 🚀

- [ ] Create a GitHub repository
- [ ] Push your code to GitHub
- [ ] Go to https://vercel.com
- [ ] Import your GitHub repository
- [ ] Add environment variable: `OPEN_EXCHANGE_RATES_API_KEY`
- [ ] Deploy!

## All Done! 🎉

If all checkboxes are ticked, your currency exchange website is fully functional!

### What You Have

✅ Live currency exchange rates
✅ Currency converter
✅ Historical charts
✅ Favorites system
✅ Dark mode
✅ Responsive design
✅ Production-ready code

### Next Steps

- Customize the currency list in `lib/constants.ts`
- Adjust styling in components
- Add more features (see IMPLEMENTATION.md)
- Deploy to production

Enjoy your new currency exchange website! 💱
