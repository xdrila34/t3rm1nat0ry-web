// CELESTIAL
import celestialBanner from '@/assets/projects/celestial/1080pwallpaperbanner.jpg';
import celestialPfp from '@/assets/projects/celestial/pfp.png';
import celestialLogo from '@/assets/projects/celestial/pnglogo.png';
import celestialDiscord from '@/assets/projects/celestial/DISCORD.jpg';
import celestialDonate from '@/assets/projects/celestial/DONATE.jpg';
import celestialInstagram from '@/assets/projects/celestial/INSTAGRAM.jpg';
import celestialLinktree from '@/assets/projects/celestial/LINKTREE.jpg';
import celestialRules from '@/assets/projects/celestial/RULES.jpg';
import celestialSteam from '@/assets/projects/celestial/STEAAM.jpg';
import celestialTiktok from '@/assets/projects/celestial/TIKTOK.jpg';
import celestialTrade from '@/assets/projects/celestial/TRADE.jpg';
import celestialTwitter from '@/assets/projects/celestial/TWITTER.jpg';
import celestialYoutube from '@/assets/projects/celestial/YOUTUBE.jpg';

// GULLY
import gullyBanner from '@/assets/projects/gully/1080pwallpaper.jpg';
import gullyLogo from '@/assets/projects/gully/logo.jpg';
import gullyAbout from '@/assets/projects/gully/ABOUT.jpg';
import gullyDiscord from '@/assets/projects/gully/DISCORD.jpg';
import gullyDonate from '@/assets/projects/gully/DONATE.jpg';
import gullyRules from '@/assets/projects/gully/RULES.jpg';
import gullySocials from '@/assets/projects/gully/SOCIALS.jpg';
import gullySteam from '@/assets/projects/gully/STEAM.jpg';
import gullyMaincard from '@/assets/projects/gully/maincard.jpg';

// NBK
import nbkBanner from '@/assets/projects/nbk/1080pWallpaper.jpg';
import nbkLogo from '@/assets/projects/nbk/logo.jpg';
import nbkAbout from '@/assets/projects/nbk/ABOUT.jpg';
import nbkDiscord from '@/assets/projects/nbk/DISCORD.jpg';
import nbkRules from '@/assets/projects/nbk/RULES.jpg';
import nbkSteam from '@/assets/projects/nbk/STEAM.jpg';
import nbkTwitter from '@/assets/projects/nbk/TWITTER.jpg';
import nbkMaincard from '@/assets/projects/nbk/maincard.jpg';

// PORTERDUB
import porterdubBanner from '@/assets/projects/porter/banner.png';
import porterdubLogo from '@/assets/projects/porter/pnglogo.png';
import porterdubAbout from '@/assets/projects/porter/ABOUT ME.jpg';
import porterdubDiscord from '@/assets/projects/porter/DISCORD.jpg';
import porterdubRules from '@/assets/projects/porter/RULES.jpg';
import porterdubSocials from '@/assets/projects/porter/SOCIALS.jpg';
import porterdubSteam from '@/assets/projects/porter/STEAM.jpg';
import porterdubMaincard from '@/assets/projects/porter/maincard.jpg';

export interface PanelImage {
  label: string;
  src: string;
}

export interface Project {
  id: string;
  name: string;
  banner: string;
  avatar: string;
  logo: string;
  color: string;
  maincard?: string;
  panels: PanelImage[];
}

export const projects: Project[] = [
  {
    id: 'celestial',
    name: 'CELESTIAL',
    banner: celestialBanner,
    avatar: celestialPfp,
    logo: celestialLogo,
    color: '#9146ff',
    panels: [
      { label: 'Discord', src: celestialDiscord },
      { label: 'Donate', src: celestialDonate },
      { label: 'Instagram', src: celestialInstagram },
      { label: 'Linktree', src: celestialLinktree },
      { label: 'Rules', src: celestialRules },
      { label: 'Steam', src: celestialSteam },
      { label: 'TikTok', src: celestialTiktok },
      { label: 'Trade', src: celestialTrade },
      { label: 'Twitter', src: celestialTwitter },
      { label: 'YouTube', src: celestialYoutube },
    ],
  },
  {
    id: 'gully',
    name: 'GULLY',
    banner: gullyBanner,
    avatar: gullyLogo,
    logo: gullyLogo,
    color: '#e74c3c',
    maincard: gullyMaincard,
    panels: [
      { label: 'About', src: gullyAbout },
      { label: 'Discord', src: gullyDiscord },
      { label: 'Donate', src: gullyDonate },
      { label: 'Rules', src: gullyRules },
      { label: 'Socials', src: gullySocials },
      { label: 'Steam', src: gullySteam },
    ],
  },
  {
    id: 'nbk',
    name: 'NBKGUAPO',
    banner: nbkBanner,
    avatar: nbkLogo,
    logo: nbkLogo,
    color: '#3498db',
    maincard: nbkMaincard,
    panels: [
      { label: 'About', src: nbkAbout },
      { label: 'Discord', src: nbkDiscord },
      { label: 'Rules', src: nbkRules },
      { label: 'Steam', src: nbkSteam },
      { label: 'Twitter', src: nbkTwitter },
    ],
  },
  {
    id: 'porterdub',
    name: 'PORTERDUB',
    banner: porterdubBanner,
    avatar: porterdubLogo,
    logo: porterdubLogo,
    color: '#2ecc71',
    maincard: porterdubMaincard,
    panels: [
      { label: 'About Me', src: porterdubAbout },
      { label: 'Discord', src: porterdubDiscord },
      { label: 'Rules', src: porterdubRules },
      { label: 'Socials', src: porterdubSocials },
      { label: 'Steam', src: porterdubSteam },
    ],
  },
];
