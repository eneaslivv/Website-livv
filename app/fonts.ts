import localFont from 'next/font/local'
import { Inter } from 'next/font/google'

export const inter = Inter({
    subsets: ['latin'],
    weight: ['300', '400', '500'],
    variable: '--font-inter',
    display: 'swap',
    preload: true,
    fallback: ['system-ui', 'arial'],
})

// Mondwest is a display face for the admin screens (and Labs, later). next/font/local
// defaults to preload: true, which emitted a <link rel=preload> on every route; with
// preload off it loads only where the CSS variable is actually applied.
export const mondwest = localFont({
    src: '../public/fonts/ppmondwest-regular.otf',
    variable: '--font-mondwest',
    display: 'swap',
    preload: false,
})
