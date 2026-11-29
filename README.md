# Tempotify

Transform your Spotify listening history into beautiful, shareable artwork. Create personalized "time capsule" visualizations of your top tracks and artists across different time ranges.

## Features

- **Multiple Aesthetic Templates** - Choose from Newspaper, Photography, Pastel Pink, Note, and Onyx styles
- **Time Range Selection** - View top tracks/artists from last month, 6 months, or all time
- **High-Resolution Export** - Download your artwork as JPEG images
- **localStorage Caching** - Spotify API responses cached for 24 hours to avoid rate limits
- **Responsive Design** - Works on desktop and mobile

## Templates

| Template | Description |
|----------|-------------|
| Newspaper | Vintage newspaper layout with your top artists/tracks |
| Photography | Polaroid-style grid with album/artist images |
| Pastel Pink | Soft aesthetic with grayscale imagery |
| Note | Handwritten sticky note style |
| Onyx | Dark, minimalist card design |

## Getting Started

### Prerequisites

- Node.js 18+
- Spotify Developer Account (for API credentials)
- Firebase Project (optional, for user data persistence)

### Installation

```bash
# Clone the repository
git clone https://github.com/Kunai672/tempotify.git
cd tempotify

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
```

### Environment Variables

```env
NEXT_PUBLIC_SPOTIFY_CLIENT_ID=your_spotify_client_id
NEXT_PUBLIC_SPOTIFY_REDIRECT_URI=http://localhost:3000/auth
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### Build

```bash
npm run build
npm start
```

## Architecture

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + daisyUI
- **Authentication**: Spotify OAuth 2.0 with PKCE
- **Caching**: localStorage with 24-hour TTL
- **Image Generation**: html-to-image
- **Deployment**: Vercel

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/
│   ├── template/          # Template components
│   │   ├── cards/         # Individual template implementations
│   │   └── shared/        # Reusable template parts
│   ├── main/              # Layout components (Navbar, Footer)
│   └── root/              # App-level providers
├── public/
│   ├── utils/
│   │   ├── spotify/       # Spotify API utilities
│   │   ├── cache.ts       # localStorage caching (24hr TTL)
│   │   └── firebase/      # Firebase utilities
│   └── ts/                # TypeScript types/enums
```

## Caching Strategy

Spotify API responses are cached in localStorage for 24 hours:
- Top tracks/artists/genres: cached per time range, limit, offset
- User profile: cached per access token
- Automatic expiration and cleanup

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run lint` and `npm run build`
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.