import {
  Mail,
  MapPin,
  Phone,
  Send,
  Globe,
} from "lucide-react";

import { Link } from "react-router-dom";
import defaultLogo from "../assets/giu-logo.png";

export default function Footer({ settings }) {
  const logo =
    settings?.logo
      ? `https://giuwebsite.infinityfreeapp.com/giu-api/uploads/settings/${settings.logo}`
      : defaultLogo;

  const siteName =
    settings?.site_name ||
    settings?.website_name ||
    "Gedo International University";

  const tagline =
    settings?.tagline ||
    settings?.hero_description ||
    "Excellence Through Knowledge";

  const footerText =
    settings?.footer_text ||
    "GIU is committed to delivering quality education, innovation, leadership and practical learning experiences.";

  const address =
    settings?.address || "Balad-xaawo, Gedo, Somalia";

  const phone =
    settings?.phone || "+252 61 3426430";

  const email =
    settings?.email || "info@giu.edu.so";

  const whatsapp =
    settings?.whatsapp || "";

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#065F46] via-[#0CACEF] to-[#032B44] text-white">
      {/* GLOW */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* BRAND */}
          <div>
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur">
                <img
                  src={logo}
                  alt={siteName}
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <h2 className="max-w-[240px] text-2xl font-black leading-tight">
                  {siteName}
                </h2>

                <p className="mt-1 text-sm font-semibold text-cyan-100">
                  {tagline}
                </p>
              </div>
            </div>

            <p className="mt-6 leading-8 text-white/85">
              {footerText}
            </p>

            {/* SOCIALS */}
            <div className="mt-6 flex flex-wrap gap-4">
              {settings?.facebook && (
  <SocialLink
    href={settings.facebook}
    icon={<Globe size={18} />}
  />
)}

{settings?.instagram && (
  <SocialLink
    href={settings.instagram}
    icon={<Globe size={18} />}
  />
)}

{settings?.twitter && (
  <SocialLink
    href={settings.twitter}
    icon={<Globe size={18} />}
  />
)}

{settings?.linkedin && (
  <SocialLink
    href={settings.linkedin}
    icon={<Globe size={18} />}
  />
)}

{settings?.youtube && (
  <SocialLink
    href={settings.youtube}
    icon={<Globe size={18} />}
  />
)}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xl font-black">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col gap-4 text-white/85">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/academics">
                Academics
              </FooterLink>
              <FooterLink to="/research">
                Research
              </FooterLink>
              <FooterLink to="/news">News</FooterLink>
              <FooterLink to="/contact">
                Contact
              </FooterLink>
            </div>
          </div>

          {/* FACULTIES */}
          <div>
            <h3 className="text-xl font-black">
              Faculties
            </h3>

            <div className="mt-6 flex flex-col gap-4 text-white/85">
              <FooterLink to="/academics">
                Computer Science
              </FooterLink>

              <FooterLink to="/academics">
                Business Administration
              </FooterLink>

              <FooterLink to="/academics">
                Public Health
              </FooterLink>

              <FooterLink to="/academics">
                Education
              </FooterLink>

              <FooterLink to="/academics">
                Sharia & Law
              </FooterLink>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-xl font-black">
              Contact Information
            </h3>

            <div className="mt-6 space-y-5">
              <ContactItem
                icon={<MapPin size={18} />}
                text={address}
              />

              <ContactItem
                icon={<Phone size={18} />}
                text={phone}
              />

              <ContactItem
                icon={<Mail size={18} />}
                text={email}
              />

              {whatsapp && (
                <ContactItem
                  icon={<Send size={18} />}
                  text={whatsapp}
                />
              )}
            </div>

            {/* NEWSLETTER */}
            <div className="mt-8">
              <h4 className="font-black">
                Newsletter
              </h4>

              <div className="mt-4 flex overflow-hidden rounded-full border border-white/20 bg-white/10 backdrop-blur">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full bg-transparent px-5 py-3 text-white placeholder:text-white/60 outline-none"
                />

                <button className="bg-white px-5 font-black text-[#065F46] transition hover:bg-cyan-100">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-16 border-t border-white/15 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-white/80 md:flex-row">
            <p>
              © {new Date().getFullYear()} {siteName}. All
              rights reserved.
            </p>

            <div className="flex gap-6">
              <span className="cursor-pointer transition hover:text-white">
                Privacy Policy
              </span>

              <span className="cursor-pointer transition hover:text-white">
                Terms & Conditions
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="font-semibold transition hover:translate-x-1 hover:text-white"
    >
      {children}
    </Link>
  );
}

function ContactItem({ icon, text }) {
  return (
    <div className="flex items-center gap-3 text-white/85">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur">
        {icon}
      </div>

      <p className="font-semibold">
        {text}
      </p>
    </div>
  );
}

function SocialLink({ href, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur transition hover:scale-110 hover:bg-white hover:text-[#065F46]"
    >
      {icon}
    </a>
  );
}