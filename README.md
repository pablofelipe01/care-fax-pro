# CareFax PRO

Smart Caregiver Verification Platform - Protect your agency and clients with comprehensive background verification, AI-powered profile analysis, and access to our professional caregiver network.

## Features

### For Agencies
- **Blacklist Verification** - Instantly check if a caregiver has been reported for misconduct, abuse, or negligence
- **AI Profile Analysis** - LinkedIn and social media analysis with AI-powered insights
- **Search History** - Track all verification searches with detailed results
- **Subscription Plans** - Flexible plans (Basic, Professional, Unlimited) to fit your needs

### For Caregivers
- **Professional Network** - Join our verified caregiver network
- **Profile Visibility** - Get discovered by agencies looking for qualified caregivers
- **Ratings & Reviews** - Build your reputation with verified reviews from agencies
- **Certification Tracking** - Showcase your certifications and experience

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Supabase (mocked for demo)
- **PWA**: Service Worker + Web Manifest

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/pablofelipe01/care-fax-pro.git

# Navigate to the project
cd care-fax-pro

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── caregivers/         # Caregiver network & registration
│   ├── dashboard/          # Agency dashboard
│   ├── login/              # Agency login
│   └── register/           # Agency registration
├── components/
│   ├── layout/             # Header, Footer, Sidebar, DashboardLayout
│   └── ui/                 # Reusable UI components
├── data/                   # Mock data
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities & Supabase client
└── types/                  # TypeScript definitions
```

## Demo Credentials

### Agency Login
- **Email**: admin@abchomecare.com
- **Password**: demo123

### Agency Registration
- **License**: HHA-12345 (ABC Home Care)
- **License**: HHA-67890 (Sunshine Caregivers)

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/login` | Agency login |
| `/register` | Agency registration + plan selection + payment |
| `/dashboard` | Agency dashboard |
| `/dashboard/search` | New caregiver verification search |
| `/dashboard/history` | Search history |
| `/dashboard/plans` | Subscription management |
| `/dashboard/settings` | Account settings |
| `/caregivers` | Caregiver network listing |
| `/caregivers/[id]` | Individual caregiver profile |
| `/caregivers/register` | Caregiver registration |

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#1e3a5f` | Headers, primary text |
| Secondary | `#4a90a4` | Links, accents |
| Accent | `#f5a623` | CTAs, highlights |
| Success | `#28a745` | Verified, clean status |
| Danger | `#dc3545` | Blacklisted, errors |
| Gray | `#6c757d` | Secondary text |

## License

MIT

## Contact

- Website: [carefax.net](https://carefax.net)
- Support: support@carefax.net
