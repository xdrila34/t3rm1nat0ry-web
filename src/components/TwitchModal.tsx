import { useEffect, useState } from 'react';
import type { Project } from '@/data/projects';

interface Props {
  project: Project;
  onClose: () => void;
}

type ModalTab = 'about' | 'logo' | 'banner' | 'extras';

const TwitchModal = ({ project, onClose }: Props) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('about');
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  const tabs: { id: ModalTab; label: string }[] = [
    { id: 'about', label: `About Panels (${project.panels.length})` },
    { id: 'logo', label: 'Channel Logo' },
    { id: 'banner', label: '1080p Banner' },
    ...(project.extras?.length
      ? [{ id: 'extras' as const, label: `Stream Overlays (${project.extras.length})` }]
      : []),
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} Twitch channel branding preview`}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[24px] border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ backgroundColor: '#0e0e10' }}
      >
        {/* Simulated Twitch Top Chrome */}
        <div
          className="sticky top-0 z-10 flex items-center justify-between px-5 h-12 border-b border-white/10"
          style={{ backgroundColor: '#18181b' }}
        >
          <div className="flex items-center gap-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#9146ff" aria-hidden="true">
              <path d="M11.64 5.93H13.07V10.21H11.64M14.86 5.93H16.29V10.21H14.86M7.5 0L2.14 5.36V18.64H7.5V24L12.86 18.64H17.14L23.57 12.21V0M21.43 11.5L17.86 15.07H13.57L10.71 17.93V15.07H7.5V1.43H21.43V11.5Z" />
            </svg>
            <span className="text-xs font-medium text-[#efeff1]">Twitch Channel Preview</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close channel preview"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#adadb8] hover:text-white hover:bg-white/10 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Channel Banner */}
        <div className="relative h-48 sm:h-72 overflow-hidden">
          <img
            src={project.banner}
            alt={`${project.name} channel banner`}
            className={`w-full h-full ${
              project.banner.endsWith('.png') ? 'object-contain p-4' : 'object-cover'
            }`}
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e10] via-transparent to-transparent" />
        </div>

        {/* Channel Header */}
        <div className="relative px-5 sm:px-8 -mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 flex-shrink-0"
              style={{ borderColor: '#0e0e10' }}
            >
              <img
                src={project.avatar}
                alt={project.name}
                className={`w-full h-full ${
                  project.avatar.endsWith('.png') ? 'object-contain' : 'object-cover'
                }`}
                decoding="async"
              />
            </div>
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-bold text-[#efeff1]">{project.name}</h2>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="#9146ff" aria-label="Verified">
                  <path d="M12.5 3.5L6 10L3.5 7.5L2 9L6 13L14 5L12.5 3.5Z" />
                </svg>
              </div>
              <p className="text-sm text-[#adadb8]">Branding by T3RM1NAT0Ry</p>
            </div>
            <button
              type="button"
              onClick={() => setFollowing((f) => !f)}
              className="px-5 py-2 rounded-full text-sm font-semibold flex-shrink-0 transition-colors"
              style={{
                backgroundColor: following ? '#2f2f35' : '#9146ff',
                color: '#ffffff',
              }}
            >
              {following ? 'Following' : 'Follow'}
            </button>
          </div>

          {/* Interactive Tabs */}
          <div className="flex flex-wrap gap-6 mt-6 border-b border-[#2f2f35]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="pb-3 text-sm font-medium border-b-2 transition-colors"
                style={{
                  color: activeTab === tab.id ? '#b282ff' : '#adadb8',
                  borderColor: activeTab === tab.id ? '#9146ff' : 'transparent',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Tab Content */}
        <div className="px-5 sm:px-8 py-8">
          {activeTab === 'about' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-center">
                {project.panels.map((panel) => (
                  <div key={panel.label} className="rounded-xl overflow-hidden">
                    <img
                      src={panel.src}
                      alt={`${project.name} ${panel.label} panel`}
                      className="w-full h-auto rounded-lg"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center">
                <div className="p-6 text-center">
                  <p className="text-xs text-[#adadb8] mb-3">Channel Logo</p>
                  <img
                    src={project.logo}
                    alt={`${project.name} logo`}
                    className="max-h-28 max-w-[200px] object-contain mx-auto"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'logo' && (
            <div className="flex flex-col items-center justify-center py-10 gap-5">
              <div className="p-6">
                <img
                  src={project.logo}
                  alt={`${project.name} logo`}
                  className="max-h-52 max-w-[280px] object-contain mx-auto"
                />
              </div>
              <p className="text-sm text-[#adadb8]">High-resolution 1080×1080 channel identity mark</p>
            </div>
          )}

          {activeTab === 'banner' && (
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={project.maincard ?? project.banner}
                  alt={`${project.name} full wallpaper banner`}
                  className="w-full h-auto object-contain"
                />
              </div>
              <p className="text-sm text-[#adadb8] text-center">
                1920×1080 offline banner &amp; wallpaper artwork
              </p>
            </div>
          )}

          {activeTab === 'extras' && project.extras && (
            <div className="grid grid-cols-1 gap-6">
              {project.extras.map((extra) => (
                <div key={extra.label} className="rounded-2xl overflow-hidden p-4">
                  <p className="text-xs font-medium text-[#adadb8] mb-4">{extra.label}</p>
                  <img
                    src={extra.src}
                    alt={`${project.name} ${extra.label}`}
                    className="w-full max-h-[420px] object-contain mx-auto"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Attribution Footer */}
        <div className="px-8 py-4 text-center border-t border-[#2f2f35]">
          <p className="text-xs text-[#adadb8]">
            Channel design by <span className="font-semibold text-[#b282ff]">T3RM1NAT0Ry</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TwitchModal;
