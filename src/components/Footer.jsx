import { motion } from "motion/react";
import {  Mail, Phone, MapPin } from "lucide-react";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  const navLinks = ["Home", "Listings", "About", "Contact"];
  const socials = [
    { icon: FaInstagram, href: "#" },
    { icon: FaFacebookF, href: "#" },
    { icon: FaLinkedinIn, href: "#" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative z-10 border-4  px-4 md:px-12 pt-16 pb-8"
    >
      {/* Top: brand + CTA */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-stone-100/10">
        <div>
          <span className="font-[Inter] text-2xl font-bold text-stone-100 uppercase tracking-wide">
            BM <span className="text-amber-400/90">ESTATE</span>
          </span>
          <p className="font-[Inter] text-stone-100/60 text-sm mt-3 max-w-xs tracking-wide">
            Finding homes that feel like they were always meant to be yours.
          </p>
        </div>

        <button className="font-title font-medium rounded-4xl bg-stone-100/80 px-8 py-3 text-sm tracking-[0.1em] uppercase text-gray-700 w-fit">
          Book a Viewing
        </button>
      </div>

      {/* Middle: nav + contact */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-12 border-b border-stone-100/10">
        {/* Nav */}
        <div>
          <span className="font-[Inter] text-amber-400/90 text-xs tracking-[0.2em] uppercase">
            Navigate
          </span>
          <nav className="flex flex-col gap-3 mt-4">
            {navLinks.map((item) => (
              
               <a key={item}
                href={`#${item}`}
                className="font-[Inter] text-stone-100/80 hover:text-amber-400/90 transition-colors text-sm tracking-wide uppercase w-fit"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <span className="font-[Inter] text-amber-400/90 text-xs tracking-[0.2em] uppercase">
            Contact
          </span>
          <div className="flex flex-col gap-3 mt-4">
            
            <a  href="mailto:hello@bmestate.com"
              className="flex items-center gap-2 font-[Inter] text-stone-100/80 hover:text-amber-400/90 transition-colors text-sm tracking-wide"
            >
              <Mail size={16} /> hello@bmestate.com
            </a>
            
             <a href="tel:+1234567890"
              className="flex items-center gap-2 font-[Inter] text-stone-100/80 hover:text-amber-400/90 transition-colors text-sm tracking-wide"
            >
              <Phone size={16} /> +1 (234) 567-890
            </a>
            <span className="flex items-center gap-2 font-[Inter] text-stone-100/80 text-sm tracking-wide">
              <MapPin size={16} /> Downtown District, City
            </span>
          </div>
        </div>

        {/* Socials */}
        <div>
          <span className="font-[Inter] text-amber-400/90 text-xs tracking-[0.2em] uppercase">
            Follow
          </span>
          <div className="flex items-center gap-4 mt-4">
            {socials.map(({ icon: Icon, href }, i) => (
              
               <a key={i}
                href={href}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-stone-100/20 text-stone-100/80 hover:text-amber-400/90 hover:border-amber-400/50 transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6">
        <span className="font-[Inter] text-stone-100/50 text-xs tracking-wide">
          © {new Date().getFullYear()} BM Estate. All rights reserved.
        </span>
        <div className="flex items-center gap-6">
          <a href="#" className="font-[Inter] text-stone-100/50 hover:text-amber-400/90 text-xs tracking-wide transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="font-[Inter] text-stone-100/50 hover:text-amber-400/90 text-xs tracking-wide transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </motion.footer>
  );
}