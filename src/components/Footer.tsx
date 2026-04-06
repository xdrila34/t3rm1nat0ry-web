import logo from '@/assets/logo.png';

const Footer = () => (
  <footer className="border-t border-border py-8 px-4">
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <img src={logo} alt="T3RM1NAT0Ry" className="w-6 h-6 object-contain" />
        <span className="text-sm text-muted-foreground">T3RM1NAT0Ry © 2026</span>
      </div>
      <div className="flex gap-6 text-sm text-muted-foreground">
        <a href="https://twitter.com/t3rm1nat0ry" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Twitter</a>
        <a href="https://discord.com/users/1436430293027258511" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Discord</a>
        <a href="https://instagram.com/t3rm1nat0ry" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Instagram</a>
      </div>
    </div>
  </footer>
);

export default Footer;
