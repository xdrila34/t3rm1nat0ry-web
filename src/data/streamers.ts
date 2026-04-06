export interface Streamer {
  id: string;
  name: string;
  displayName: string;
  followers: string;
  bio: string;
  avatarKey: string;
  bannerKey: string;
  color: string;
  panels: Panel[];
  schedule: ScheduleItem[];
  socials: Social[];
}

export interface Panel {
  title: string;
  content: string;
  type: 'about' | 'rules' | 'donate' | 'discord' | 'schedule' | 'specs';
}

export interface ScheduleItem {
  day: string;
  time: string;
  game: string;
}

export interface Social {
  platform: string;
  url: string;
}

export const streamers: Streamer[] = [
  {
    id: 'neonknight',
    name: 'NeonKnight',
    displayName: 'NeonKnight',
    followers: '142K',
    bio: 'Competitive FPS player & content creator. Former pro in VALORANT. Streaming neon-lit gameplay every night. Join the Knight\'s Order!',
    avatarKey: 'neonknight',
    bannerKey: 'neonknight',
    color: '#6366f1',
    panels: [
      { title: 'About Me', content: 'Hey! I\'m NeonKnight — a competitive FPS streamer who loves VALORANT, Apex, and anything with a neon aesthetic. I went pro in 2023 and now stream full-time. Come for the clutches, stay for the vibes.', type: 'about' },
      { title: 'Stream Rules', content: '1. Be respectful to everyone\n2. No spam or self-promo\n3. No backseat gaming unless asked\n4. English only in chat\n5. Have fun!', type: 'rules' },
      { title: 'Support / Donate', content: 'Tips are never required but always appreciated! Every donation gets a shoutout on stream. Your support helps me keep streaming full-time.', type: 'donate' },
      { title: 'Join Discord', content: 'Join 15,000+ members in our Discord! Game nights, giveaways, and more.', type: 'discord' },
    ],
    schedule: [
      { day: 'Monday', time: '7PM - 12AM EST', game: 'VALORANT' },
      { day: 'Wednesday', time: '7PM - 12AM EST', game: 'Apex Legends' },
      { day: 'Friday', time: '8PM - 2AM EST', game: 'Variety' },
      { day: 'Saturday', time: '3PM - 10PM EST', game: 'Tournament Day' },
    ],
    socials: [
      { platform: 'Twitter', url: '#' },
      { platform: 'YouTube', url: '#' },
      { platform: 'Discord', url: '#' },
      { platform: 'Instagram', url: '#' },
    ],
  },
  {
    id: 'shadowvortex',
    name: 'ShadowVortex',
    displayName: 'ShadowVortex',
    followers: '89K',
    bio: 'Horror game enthusiast & speedrunner. I play the games that keep you up at night. Darkness is my comfort zone.',
    avatarKey: 'shadowvortex',
    bannerKey: 'shadowvortex',
    color: '#7c3aed',
    panels: [
      { title: 'About Me', content: 'Welcome to the Vortex! I\'m a horror game streamer and speedrunner. I\'ve been streaming for 4 years, specializing in survival horror and psychological thrillers. Yes, I do get scared.', type: 'about' },
      { title: 'Chat Rules', content: '1. No spoilers!\n2. Be kind\n3. No jumpscares in donations\n4. Keep it chill\n5. Embrace the darkness', type: 'rules' },
      { title: 'Tip Jar', content: 'Your support fuels the horror marathon! Custom alerts for donations over $5.', type: 'donate' },
      { title: 'My Setup', content: 'RTX 4090 | i9-14900K | 64GB RAM | Triple Monitor | Blue Yeti X | Sony A7IV', type: 'specs' },
    ],
    schedule: [
      { day: 'Tuesday', time: '9PM - 3AM EST', game: 'Horror Night' },
      { day: 'Thursday', time: '9PM - 2AM EST', game: 'Speedruns' },
      { day: 'Saturday', time: '10PM - 4AM EST', game: 'New Horror Releases' },
    ],
    socials: [
      { platform: 'Twitter', url: '#' },
      { platform: 'YouTube', url: '#' },
      { platform: 'TikTok', url: '#' },
    ],
  },
  {
    id: 'pixelsiren',
    name: 'PixelSiren',
    displayName: 'PixelSiren',
    followers: '203K',
    bio: 'Retro gaming queen 👑 Indie dev & pixel artist. Building games live on stream! cozy vibes only 🌸',
    avatarKey: 'pixelsiren',
    bannerKey: 'pixelsiren',
    color: '#ec4899',
    panels: [
      { title: 'Welcome!', content: 'Hi I\'m PixelSiren! I\'m an indie game developer and pixel artist who streams the creative process. Watch me build games from scratch, play retro classics, and hang out with the coziest community on Twitch! 🌸', type: 'about' },
      { title: 'Community Guidelines', content: '1. Spread positivity!\n2. No negativity or toxicity\n3. Support fellow creators\n4. Be patient with my code 😅\n5. Pixel art requests welcome!', type: 'rules' },
      { title: 'Support My Work', content: 'Every bit and sub helps me keep making indie games! Tier 3 subs get early access to my game builds.', type: 'donate' },
      { title: 'My Games', content: 'Check out my published games on itch.io! Currently working on "Starlight Gardens" — a cozy farming RPG with pixel art.', type: 'discord' },
    ],
    schedule: [
      { day: 'Mon-Wed', time: '2PM - 7PM EST', game: 'Game Dev Stream' },
      { day: 'Friday', time: '3PM - 9PM EST', game: 'Retro Friday' },
      { day: 'Sunday', time: '1PM - 6PM EST', game: 'Art & Chill' },
    ],
    socials: [
      { platform: 'Twitter', url: '#' },
      { platform: 'YouTube', url: '#' },
      { platform: 'Discord', url: '#' },
      { platform: 'itch.io', url: '#' },
    ],
  },
  {
    id: 'cyberwolfgg',
    name: 'CyberWolfGG',
    displayName: 'CyberWolfGG',
    followers: '318K',
    bio: 'Warzone demon 🐺 | 6+ KD | Drop in, get kills, get out. No mercy. Competitive CoD since MW2.',
    avatarKey: 'cyberwolf',
    bannerKey: 'cyberwolf',
    color: '#06b6d4',
    panels: [
      { title: 'The Wolf\'s Den', content: 'What\'s up, I\'m CyberWolf. I\'ve been grinding CoD competitively since the original MW2. Currently dominating Warzone with a 6+ KD. I stream high-kill games, tournaments, and viewer lobbies.', type: 'about' },
      { title: 'Rules of the Pack', content: '1. Respect the pack\n2. No toxicity\n3. Callouts are welcome\n4. Don\'t stream snipe\n5. GGs only', type: 'rules' },
      { title: 'Donations', content: 'Support the grind! Top donator each month gets a free coaching session.', type: 'donate' },
      { title: 'PC Specs', content: 'RTX 4090 | Ryzen 9 7950X | 32GB DDR5 | 360Hz Monitor | Finalmouse UltralightX', type: 'specs' },
    ],
    schedule: [
      { day: 'Daily', time: '6PM - 1AM EST', game: 'Warzone' },
      { day: 'Wednesday', time: '8PM - 12AM EST', game: 'Viewer Lobbies' },
      { day: 'Sunday', time: '4PM - 11PM EST', game: 'Tournament Practice' },
    ],
    socials: [
      { platform: 'Twitter', url: '#' },
      { platform: 'YouTube', url: '#' },
      { platform: 'TikTok', url: '#' },
      { platform: 'Discord', url: '#' },
    ],
  },
  {
    id: 'mysticbyte',
    name: 'MysticByte',
    displayName: 'MysticByte',
    followers: '67K',
    bio: 'RPG loremaster & world builder. If it has a skill tree, I\'m playing it. D&D campaigns every Saturday!',
    avatarKey: 'mysticbyte',
    bannerKey: 'mysticbyte',
    color: '#8b5cf6',
    panels: [
      { title: 'Greetings, Adventurer!', content: 'I\'m MysticByte — your guide through the deepest RPG lore and the most complex builds. I stream JRPGs, CRPGs, and run D&D campaigns on Saturdays. Pull up a chair by the fire!', type: 'about' },
      { title: 'Tavern Rules', content: '1. No spoilers for current playthrough\n2. Lore discussions encouraged!\n3. Be kind to fellow adventurers\n4. D&D signups in Discord\n5. Respect the DM', type: 'rules' },
      { title: 'Support the Quest', content: 'Your gold coins help fund new campaigns and game purchases! Every sub unlocks exclusive D&D one-shot access.', type: 'donate' },
      { title: 'Discord Guild', content: 'Join 8,000+ adventurers! Weekly D&D sessions, build guides, and lore deep-dives.', type: 'discord' },
    ],
    schedule: [
      { day: 'Tue/Thu', time: '7PM - 12AM EST', game: 'RPG Playthrough' },
      { day: 'Saturday', time: '5PM - 11PM EST', game: 'D&D Campaign' },
      { day: 'Sunday', time: '2PM - 8PM EST', game: 'JRPG Sunday' },
    ],
    socials: [
      { platform: 'Twitter', url: '#' },
      { platform: 'YouTube', url: '#' },
      { platform: 'Discord', url: '#' },
    ],
  },
  {
    id: 'riftrebel',
    name: 'RiftRebel',
    displayName: 'RiftRebel',
    followers: '156K',
    bio: 'League of Legends challenger & coach. Climbing the rift one game at a time. Educational content & hype plays!',
    avatarKey: 'riftrebel',
    bannerKey: 'riftrebel',
    color: '#d946ef',
    panels: [
      { title: 'About RiftRebel', content: 'Hey, I\'m RiftRebel! Challenger-tier League of Legends player and coach. I\'ve been playing since Season 2 and streaming since 2020. My streams are a mix of educational content, coaching, and high-elo gameplay.', type: 'about' },
      { title: 'Stream Rules', content: '1. Constructive feedback only\n2. No flame in any form\n3. Coaching requests in Discord\n4. Respect all ranks\n5. GLHF!', type: 'rules' },
      { title: 'Coaching Info', content: 'Book a 1-on-1 coaching session! $30/hr for VOD review, $50/hr for live coaching. DM on Discord to book.', type: 'donate' },
      { title: 'Join the Rebellion', content: '12,000+ members! Free tier lists, guides, and coaching community.', type: 'discord' },
    ],
    schedule: [
      { day: 'Mon/Wed/Fri', time: '5PM - 11PM EST', game: 'Ranked Climb' },
      { day: 'Tuesday', time: '7PM - 10PM EST', game: 'Viewer Coaching' },
      { day: 'Saturday', time: '3PM - 9PM EST', game: 'Clash & Tournaments' },
    ],
    socials: [
      { platform: 'Twitter', url: '#' },
      { platform: 'YouTube', url: '#' },
      { platform: 'Discord', url: '#' },
      { platform: 'TikTok', url: '#' },
    ],
  },
];
