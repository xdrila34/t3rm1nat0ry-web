import { useEffect } from 'react';
import type { Project } from '@/data/projects';

interface Props {
  project: Project;
  onClose: () => void;
}

const TwitchModal = ({ project, onClose }: Props) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-background/90" />
      <div
        className="relative w-full max-w-5xl max-h-[95vh] overflow-y-auto mt-4 mb-4 rounded-xl"
        onClick={e => e.stopPropagation()}
        style={{ backgroundColor: '#0e0e10' }}
      >
        {/* Fake Twitch Nav */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-4 h-12" style={{ backgroundColor: '#18181b' }}>
          <div className="flex items-center gap-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#9146ff">
              <path d="M11.64 5.93H13.07V10.21H11.64M14.86 5.93H16.29V10.21H14.86M7.5 0L2.14 5.36V18.64H7.5V24L12.86 18.64H17.14L23.57 12.21V0M21.43 11.5L17.86 15.07H13.57L10.71 17.93V15.07H7.5V1.43H21.43V11.5Z" />
            </svg>
            <div className="flex gap-4 text-xs">
              <span style={{ color: '#efeff1' }} className="font-medium">Browse</span>
              <span style={{ color: '#adadb8' }}>Esports</span>
              <span style={{ color: '#adadb8' }}>Music</span>
            </div>
          </div>
          <button onClick={onClose} className="text-foreground/60 hover:text-foreground transition-colors p-1">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Banner */}
        <div className="relative h-48 sm:h-64 overflow-hidden">
          <img src={project.banner} alt="" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e10] to-transparent" />
        </div>

        {/* Channel Header */}
        <div className="relative px-4 sm:px-8 -mt-12">
          <div className="flex items-end gap-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 flex-shrink-0" style={{ borderColor: '#0e0e10', backgroundColor: '#1f1f23' }}>
              <img src={project.avatar} alt={project.name} className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="flex-1 pb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-bold" style={{ color: '#efeff1' }}>{project.name}</h2>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="#9146ff">
                  <path d="M12.5 3.5L6 10L3.5 7.5L2 9L6 13L14 5L12.5 3.5Z" />
                </svg>
              </div>
              <p className="text-sm" style={{ color: '#adadb8' }}>Branding by T3RM1NAT0Ry</p>
            </div>
            <button className="px-5 py-1.5 rounded text-sm font-semibold flex-shrink-0" style={{ backgroundColor: '#9146ff', color: '#fff' }}>
              Follow
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-6 mt-6 border-b" style={{ borderColor: '#2f2f35' }}>
            <button className="pb-2 text-sm font-semibold border-b-2" style={{ color: '#9146ff', borderColor: '#9146ff' }}>About</button>
            <button className="pb-2 text-sm" style={{ color: '#adadb8' }}>Schedule</button>
            <button className="pb-2 text-sm" style={{ color: '#adadb8' }}>Videos</button>
          </div>
        </div>

        {/* Panels Grid — the actual designed panels */}
        <div className="px-4 sm:px-8 py-6">
          {/* Panel images in a 2-column grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {project.panels.map((panel, i) => (
              <div key={i} className="rounded-lg overflow-hidden cursor-pointer transition-opacity duration-200 hover:opacity-80">
                <img
                  src={panel.src}
                  alt={panel.label}
                  className="w-full h-auto rounded-lg"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* Logo showcase */}
          <div className="mt-8 flex items-center justify-center">
            <div className="p-6 rounded-xl" style={{ backgroundColor: '#1f1f23' }}>
              <p className="text-xs text-center mb-3" style={{ color: '#adadb8' }}>Channel Logo</p>
              <img src={project.logo} alt={`${project.name} logo`} className="max-h-32 max-w-[200px] object-contain mx-auto" loading="lazy" />
            </div>
          </div>
        </div>

        {/* Footer attribution */}
        <div className="px-8 py-4 text-center border-t" style={{ borderColor: '#2f2f35' }}>
          <p className="text-xs" style={{ color: '#adadb8' }}>
            Channel design by <span style={{ color: '#9146ff' }} className="font-semibold">T3RM1NAT0Ry</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TwitchModal;
