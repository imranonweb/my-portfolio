import { useState } from 'react'
import {
  FaEnvelope,
  FaWhatsapp,
  FaPhone,
  FaCopy,
  FaCheck,
  FaFileLines,
  FaLocationDot,
} from 'react-icons/fa6'
import { profile } from '../data.js'
import { useMagnetic } from '../hooks/motion.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import SocialLinks from './SocialLinks.jsx'
import Garland from './Garland.jsx'

export default function Contact() {
  const [copied, setCopied] = useState(null)
  const copyBtnRef = useMagnetic(0.2)

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(null), 2400)
    } catch {
      if (key === 'email') window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <SectionHead
          title="Let&apos;s build"
          accent="something real"
          sub="Open to software engineering roles, internships, and technical collaborations."
        />
        <Reveal variant="scale" className="contact-board">
          <Garland className="cb-garland" animated />
          <div className="cb-inner">
            <div className="cb-primary">
              <div className="cb-primary-top">
                <span className="cb-avail">
                  <i aria-hidden="true" /> Available for roles &amp; internships
                </span>
                <span className="cb-location">
                  <FaLocationDot aria-hidden="true" /> {profile.location} · UTC+6
                </span>
              </div>
              <div className="cb-mail">
                <FaEnvelope aria-hidden="true" className="cb-icon" />
                <a href={`mailto:${profile.email}`} className="cb-address">
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="cb-actions">
              <button
                ref={copyBtnRef}
                type="button"
                className="btn btn-sun cb-cta-lg"
                onClick={() => copy(profile.email, 'email')}
                aria-live="polite"
              >
                {copied === 'email' ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
                {copied === 'email' ? 'Email Copied' : 'Copy Email'}
              </button>
              <a className="btn btn-line cb-cta-lg" href={`mailto:${profile.email}`}>
                <FaEnvelope aria-hidden="true" /> Open Mail App
              </a>
              <a className="btn btn-line" href={profile.whatsapp} target="_blank" rel="noreferrer">
                <FaWhatsapp aria-hidden="true" /> WhatsApp
              </a>
              <a className="btn btn-line" href={profile.resume} target="_blank" rel="noreferrer">
                <FaFileLines aria-hidden="true" /> Resume
              </a>
            </div>

            <div className="cb-secondary">
              <span className="cb-phone-note">
                <FaPhone aria-hidden="true" /> Direct phone:{' '}
                <a href={`tel:${profile.phone}`} className="cb-phone-link">
                  {profile.phoneDisplay}
                </a>
              </span>
              <button
                type="button"
                className="cb-copy-inline"
                onClick={() => copy(profile.phone, 'phone')}
                aria-label="Copy phone number"
              >
                {copied === 'phone' ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
                <span>{copied === 'phone' ? 'Copied' : 'Copy number'}</span>
              </button>
            </div>

            <SocialLinks labels className="contact-socials" />
          </div>
          <Garland className="cb-garland" animated />
        </Reveal>
      </div>
    </section>
  )
}
