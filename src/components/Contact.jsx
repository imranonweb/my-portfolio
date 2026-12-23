import { useState } from 'react'
import {
  FaEnvelope,
  FaWhatsapp,
  FaPhone,
  FaCopy,
  FaCheck,
  FaFileLines,
} from 'react-icons/fa6'
import { profile } from '../data.js'
import { useMagnetic } from '../hooks/motion.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import SocialLinks from './SocialLinks.jsx'
import Garland from './Garland.jsx'

export default function Contact() {
  const [copied, setCopied] = useState(null)
  const sendBtnRef = useMagnetic(0.2)

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(null), 2200)
    } catch {
      if (key === 'email') window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <SectionHead title="Get in" accent="touch" />
        <Reveal variant="scale" className="contact-board">
          <Garland className="cb-garland" animated />
          <div className="cb-inner">
            <div className="cb-grid">
              <div className="cb-primary">
                <span className="cb-avail">
                  <i aria-hidden="true" /> Available for roles and internships
                </span>
                <p className="cb-prompt">
                  Have a role or web application to build? Reach out directly.
                </p>

                <div className="cb-mail">
                  <a href={`mailto:${profile.email}`} className="cb-address">
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    className={`cb-copy-ico ${copied === 'email' ? 'is-copied' : ''}`}
                    onClick={() => copy(profile.email, 'email')}
                    aria-label={copied === 'email' ? 'Email copied' : 'Copy email address'}
                    title={copied === 'email' ? 'Copied' : 'Copy email'}
                  >
                    {copied === 'email' ? (
                      <FaCheck aria-hidden="true" />
                    ) : (
                      <FaCopy aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="cb-secondary">
                  <span className="cb-phone-note">
                    <FaPhone aria-hidden="true" />
                    <a href={`tel:${profile.phone}`} className="cb-phone-link">
                      {profile.phoneDisplay}
                    </a>
                  </span>
                  <button
                    type="button"
                    className={`cb-copy-inline ${copied === 'phone' ? 'is-copied' : ''}`}
                    onClick={() => copy(profile.phone, 'phone')}
                    aria-label={copied === 'phone' ? 'Phone number copied' : 'Copy phone number'}
                    title={copied === 'phone' ? 'Copied' : 'Copy phone number'}
                  >
                    {copied === 'phone' ? (
                      <FaCheck aria-hidden="true" />
                    ) : (
                      <FaCopy aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div className="cb-actions">
                <a ref={sendBtnRef} className="btn btn-sun cb-cta-lg" href={`mailto:${profile.email}`}>
                  <FaEnvelope aria-hidden="true" /> Send Email
                </a>
                <div className="cb-actions-sub">
                  <a className="btn btn-line" href={profile.whatsapp} target="_blank" rel="noreferrer">
                    <FaWhatsapp aria-hidden="true" /> WhatsApp
                  </a>
                  <a className="btn btn-line" href={profile.resume} target="_blank" rel="noreferrer">
                    <FaFileLines aria-hidden="true" /> Resume
                  </a>
                </div>
              </div>
            </div>

            <SocialLinks labels className="contact-socials" />
          </div>
          <Garland className="cb-garland" animated />
        </Reveal>
      </div>
    </section>
  )
}
