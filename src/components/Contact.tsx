import { useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import MagneticButton from './MagneticButton';
import FlyThroughStage from './FlyThroughSection';
import SplitHeadline from './SplitHeadline';

interface ContactProps {
  enable3D: boolean;
}

const initialForm = {
  name: '',
  twitch: '',
  budget: '',
  type: '',
  contact: '',
  message: '',
};

const Contact = ({ enable3D }: ContactProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [form, setForm] = useState(initialForm);
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch('https://formspree.io/f/maqlaowj', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setSubmitted(true);
        setForm(initialForm);
      } else {
        setErrorMsg('Something went wrong. Please try again.');
      }
    } catch {
      setErrorMsg('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClasses =
    'w-full rounded-xl bg-[#181523] border border-white/15 px-4 py-2.5 text-[15px] text-[#f5f5f7] placeholder:text-[#8e8e9b] focus:outline-none focus:border-[#8238ec] focus:ring-2 focus:ring-[#8238ec]/30 transition-all';

  return (
    <FlyThroughStage
      stationId="contact"
      enable3D={enable3D}
      fallbackBandClass="band-dark"
    >
      <div className="apple-container">
        <div
          ref={ref}
          className={`max-w-[660px] mx-auto reveal ${visible ? 'is-visible' : ''}`}
        >
          <div className="text-center mb-8 px-4 py-2 scrim-readable">
            <p className="text-sm font-medium text-[#b282ff] mb-2">Get In Touch</p>
            <SplitHeadline
              as="h2"
              text="Commission a Project"
              visible={visible}
              className="section-headline text-[#f5f5f7] mb-3"
            />
            <p className="section-subhead text-[#b8b8c4]">
              Fill out the form below and I&apos;ll get back to you within 24 hours.
            </p>
          </div>

          {submitted ? (
            <div className="rounded-[26px] bg-[var(--surface-elevated)] border border-white/12 p-10 sm:p-12 text-center">
              <div className="w-12 h-12 rounded-full bg-[#8238ec]/20 text-[#b282ff] flex items-center justify-center mx-auto mb-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-[#f5f5f7] mb-2">Message Sent!</h3>
              <p className="text-[17px] text-[#b8b8c4] mb-7">
                Thanks for reaching out! I&apos;ll respond within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="link-apple-chevron text-[#b282ff]"
              >
                <span>Send another message</span>
                <span className="chevron" aria-hidden="true">›</span>
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              method="POST"
              className="rounded-[26px] bg-[var(--surface-elevated)] border border-white/12 p-6 sm:p-8 space-y-4"
            >
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#ff3b30]/15 border border-[#ff3b30]/40 px-4 py-3 text-sm text-[#ff8a80]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#f5f5f7] mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    required
                    name="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClasses}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-twitch" className="block text-sm font-medium text-[#f5f5f7] mb-1.5">
                    Twitch Username
                  </label>
                  <input
                    id="contact-twitch"
                    name="twitch"
                    value={form.twitch}
                    onChange={(e) => setForm({ ...form, twitch: e.target.value })}
                    className={inputClasses}
                    placeholder="twitch.tv/..."
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-budget" className="block text-sm font-medium text-[#f5f5f7] mb-1.5">
                    Budget
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className={inputClasses}
                  >
                    <option value="">Select budget</option>
                    <option value="20-30">$20 - $30</option>
                    <option value="30-40">$30 - $40</option>
                    <option value="40-50">$40 - $50</option>
                    <option value="50+">$50+</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-type" className="block text-sm font-medium text-[#f5f5f7] mb-1.5">
                    Project Type
                  </label>
                  <select
                    id="contact-type"
                    name="type"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className={inputClasses}
                  >
                    <option value="">Select type</option>
                    <option value="logo">Channel Logo</option>
                    <option value="panels">About Panels</option>
                    <option value="emotes">Emotes &amp; Badges</option>
                    <option value="overlay">Stream Overlays</option>
                    <option value="banner">Offline Banner</option>
                    <option value="full">Full Branding Kit</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-info" className="block text-sm font-medium text-[#f5f5f7] mb-1.5">
                  Contact Info (Email or Discord)
                </label>
                <input
                  id="contact-info"
                  required
                  name="contact"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  className={inputClasses}
                  placeholder="your@email.com or Discord#0000"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#f5f5f7] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  name="message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={3}
                  className={`${inputClasses} resize-none`}
                  placeholder="Tell me about your project..."
                />
              </div>

              <MagneticButton
                type="submit"
                strength={0.22}
                radius={95}
                disabled={submitting}
                className="btn-apple-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </MagneticButton>
            </form>
          )}
        </div>
      </div>
    </FlyThroughStage>
  );
};

export default Contact;
