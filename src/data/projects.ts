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

// TACTICAL TOPO PACK
import topoTwitch from '@/assets/projects/folder2/twitch.png';
import topoDiscord from '@/assets/projects/folder2/discord.png';
import topoDonate from '@/assets/projects/folder2/donate.png';
import topoTiktok from '@/assets/projects/folder2/tiktok.png';
import topoYoutube from '@/assets/projects/folder2/youtube.png';
import topoBlank from '@/assets/projects/folder2/blank.png';

// BLAKKGHOST
import blakkBanner from '@/assets/projects/blakkghost/banner.jpg';
import blakkPfp from '@/assets/projects/blakkghost/PFP.jpg';
import blakkLogo from '@/assets/projects/blakkghost/blakkghost.png';
import blakkAbout from '@/assets/projects/blakkghost/panels/ABOUTME.png';
import blakkDiscord from '@/assets/projects/blakkghost/panels/DISCORD.png';
import blakkDonate from '@/assets/projects/blakkghost/panels/DONATE.png';
import blakkInstagram from '@/assets/projects/blakkghost/panels/INSTAGRAM.png';
import blakkRules from '@/assets/projects/blakkghost/panels/RULES.png';
import blakkTiktok from '@/assets/projects/blakkghost/panels/TIKTOK.png';
import blakkTrade from '@/assets/projects/blakkghost/panels/TRADELINK.png';
import blakkTwitter from '@/assets/projects/blakkghost/panels/TWITTER.png';
import blakkVodYoutube from '@/assets/projects/blakkghost/panels/VODYOUTUBE.png';
import blakkBlank from '@/assets/projects/blakkghost/panels/blank.png';
import blakkSocials from '@/assets/projects/blakkghost/streaming/SOCIALS.png';
import blakkWebcam from '@/assets/projects/blakkghost/streaming/WEBCAM.png';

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
  subtitle?: string;
  maincard?: string;
  panels: PanelImage[];
  extras?: PanelImage[];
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
    id: 'blakkghost',
    name: 'BLAKKGHOST',
    banner: blakkBanner,
    avatar: blakkPfp,
    logo: blakkLogo,
    color: '#e5e7eb',
    subtitle: 'Full channel branding — Ghost Logo, 10 Panels, Webcam Frame & Banner',
    panels: [
      { label: 'About Me', src: blakkAbout },
      { label: 'Discord', src: blakkDiscord },
      { label: 'Donate', src: blakkDonate },
      { label: 'Instagram', src: blakkInstagram },
      { label: 'Rules', src: blakkRules },
      { label: 'TikTok', src: blakkTiktok },
      { label: 'Trade Link', src: blakkTrade },
      { label: 'Twitter', src: blakkTwitter },
      { label: 'VOD YouTube', src: blakkVodYoutube },
      { label: 'Blank Template', src: blakkBlank },
    ],
    extras: [
      { label: 'Webcam Overlay', src: blakkWebcam },
      { label: 'Socials Bar', src: blakkSocials },
    ],
  },
  {
    id: 'avingerr',
    name: 'AVINGERR',
    banner: '/assets/aistudio/banner_f9c35ab7.jpg',
    avatar: '/assets/aistudio/sticker_9c862930.png',
    logo: '/assets/aistudio/sticker_9c862930.png',
    color: '#a1a1aa',
    subtitle: 'Custom Mascot Kit — Crushed Paper Panels, Sticker Mascot & Channel Banner',
    panels: [
      { label: 'About', src: '/assets/aistudio/about_c8201fe9.png' },
      { label: 'Discord', src: '/assets/aistudio/discord_b415690c.png' },
      { label: 'Donations', src: '/assets/aistudio/donations_395cd84e.png' },
      { label: 'PC / Setup', src: '/assets/aistudio/pc_98018d58.png' },
      { label: 'Rules', src: '/assets/aistudio/rules_b09c4225.png' },
      { label: 'YouTube', src: '/assets/aistudio/youtube_3f60615c.png' },
      { label: 'Blank Panel', src: '/assets/aistudio/panel_bbf8f207.png' },
    ],
    extras: [
      { label: 'Channel Background', src: '/assets/aistudio/bcg_1e2eacfe.png' },
      { label: 'Paper Texture Backdrop', src: '/assets/aistudio/paper_d57861e4.jpg' },
    ],
  },
  {
    id: 'tactical-topo',
    name: 'TACTICAL TOPO',
    banner: topoTwitch,
    avatar: topoDiscord,
    logo: topoTwitch,
    color: '#d4d4d8',
    subtitle: 'Custom Panel Suite — 6 Topographic CS Operator Channel Panels',
    panels: [
      { label: 'Twitch', src: topoTwitch },
      { label: 'Discord', src: topoDiscord },
      { label: 'Donate', src: topoDonate },
      { label: 'TikTok', src: topoTiktok },
      { label: 'YouTube', src: topoYoutube },
      { label: 'Blank Template', src: topoBlank },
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
