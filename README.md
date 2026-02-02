# CurrencyHub - Live Exchange Rates 💱

A modern, feature-rich currency exchange rate website built with Next.js 14, featuring real-time rates, currency conversion, and historical charts.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## ✨ Features

- **Live Exchange Rates**: Real-time currency rates for major world currencies with auto-refresh
- **Currency Converter**: Intuitive two-way converter with swap functionality
- **Historical Charts**: Interactive charts showing rate trends over 7, 30, or 90 days
- **Favorites System**: Star and save your frequently used currencies
- **Dark Mode**: Beautiful dark theme with smooth transitions
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Server Components**: Leverages Next.js 14 App Router for optimal performance
- **SWR Integration**: Smart client-side caching with automatic revalidation

## 🚀 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Data Fetching**: [SWR](https://swr.vercel.app/)
- **API**: [Open Exchange Rates](https://openexchangerates.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Date Utilities**: [date-fns](https://date-fns.org/)

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- An API key from [Open Exchange Rates](https://openexchangerates.org/signup/free) (free tier available)

### Setup

1. **Clone the repository**
   ```bash
   cd Development
   git clone <repository-url>
   cd currency-exchange-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Copy the example env file:
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add your API key:
   ```env
   OPEN_EXCHANGE_RATES_API_KEY=your_actual_api_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Getting an API Key

1. Go to [Open Exchange Rates](https://openexchangerates.org/signup/free)
2. Sign up for a free account (1,000 requests/month)
3. Copy your App ID from the dashboard
4. Paste it into your `.env.local` file

## 📁 Project Structure

```
currency-exchange-app/
├── app/
│   ├── api/
│   │   ├── rates/route.ts          # Latest rates API endpoint
│   │   └── historical/route.ts     # Historical rates API endpoint
│   ├── converter/
│   │   └── page.tsx                # Currency converter page
│   ├── history/
│   │   └── page.tsx                # Historical charts page
│   ├── layout.tsx                  # Root layout with navigation
│   ├── page.tsx                    # Homepage with live rates
│   └── globals.css                 # Global styles
├── components/
│   ├── ui/                         # shadcn/ui components
│   ├── CurrencyCard.tsx            # Individual currency rate card
│   ├── CurrencyConverter.tsx       # Converter component
│   ├── HistoricalChart.tsx         # Chart component
│   ├── LoadingSkeletons.tsx        # Loading states
│   ├── Navigation.tsx              # Main navigation bar
│   ├── theme-provider.tsx          # Dark mode provider
│   └── theme-toggle.tsx            # Dark mode toggle button
├── hooks/
│   ├── useCurrencyRates.ts         # SWR hooks for fetching rates
│   ├── useFavorites.ts             # Favorites management hook
│   └── useLocalStorage.ts          # LocalStorage persistence hook
├── lib/
│   ├── api/
│   │   └── exchangeRates.ts        # API client for Open Exchange Rates
│   ├── constants.ts                # Currency definitions and constants
│   └── utils.ts                    # Utility functions
├── types/
│   └── currency.ts                 # TypeScript type definitions
└── public/                         # Static assets
```

## 🎨 Features in Detail

### Live Exchange Rates
- Displays 12 major world currencies
- Auto-refreshes every 60 seconds
- Manual refresh button
- Star currencies to add to favorites
- Shows last update timestamp

### Currency Converter
- Convert between any major currencies
- Real-time calculation as you type
- Swap button for quick reversal
- Shows current exchange rate
- Responsive design for mobile

### Historical Charts
- Interactive line charts using Recharts
- Choose between 7, 30, or 90-day periods
- Select up to 6 currencies to compare
- Statistics cards showing high/low/average/change
- Visual indicators for price trends

### Dark Mode
- System preference detection
- Smooth theme transitions
- Persistent theme selection
- Beautiful shadcn/ui design system

## 🌐 Supported Currencies

- 🇺🇸 USD - US Dollar
- 🇪🇺 EUR - Euro
- 🇬🇧 GBP - British Pound
- 🇯🇵 JPY - Japanese Yen
- 🇨🇭 CHF - Swiss Franc
- 🇨🇦 CAD - Canadian Dollar
- 🇦🇺 AUD - Australian Dollar
- 🇨🇳 CNY - Chinese Yuan
- 🇮🇳 INR - Indian Rupee
- 🇲🇽 MXN - Mexican Peso
- 🇧🇷 BRL - Brazilian Real
- 🇰🇷 KRW - South Korean Won

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard
4. Deploy!

### Build for Production

```bash
npm run build
npm start
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🔒 API Rate Limits

**Free Tier (Open Exchange Rates)**:
- 1,000 requests/month
- Hourly rate updates
- USD base currency only
- Historical data access included

The app is optimized to work within these limits:
- Server-side caching (1 hour for latest rates)
- Client-side caching with SWR (60 seconds)
- Efficient API calls

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- [Open Exchange Rates](https://openexchangerates.org/) for the API
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful components
- [Vercel](https://vercel.com/) for Next.js and hosting

## 📞 Support

If you encounter any issues:
1. Check that your API key is correctly set in `.env.local`
2. Verify you haven't exceeded the free tier limits
3. Check the console for error messages

---

Built with ❤️ using Next.js
