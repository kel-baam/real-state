import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // hook up to your backend / email service here
    console.log(form);
  };

  return (
    <section id="Contact" className="relative z-10 px-4 md:px-12 py-24 ">
      {/* Header */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-16"
      >
        <span className="font-[Inter] text-amber-400/90 text-sm tracking-[0.2em] uppercase">
          Get In Touch
        </span>
        <h2 className="font-[Inter] text-3xl md:text-5xl font-bold text-stone-100 uppercase tracking-wide mt-2 max-w-xl">
          Let's Find Your Next Home
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Left: info */}
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col justify-between"
        >
          <p className="font-[Inter] text-stone-100/60 text-base leading-relaxed max-w-sm tracking-wide">
            Whether you're buying, selling, or just exploring what's out
            there — reach out and we'll walk you through it, no pressure,
            no rush.
          </p>

          <div className="flex flex-col gap-6 mt-12">
            
             <a href="mailto:hello@bmestate.com"
              className="group flex items-center justify-between border-b border-stone-100/10 pb-4 hover:border-amber-400/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <Mail size={18} className="text-amber-400/90" />
                <span className="font-[Inter] text-stone-100 text-lg tracking-wide">
                  hello@bmestate.com
                </span>
              </div>
              <ArrowUpRight
                size={18}
                className="text-stone-100/40 group-hover:text-amber-400/90 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
              />
            </a>

            
           <a   href="tel:+1234567890"
              className="group flex items-center justify-between border-b border-stone-100/10 pb-4 hover:border-amber-400/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <Phone size={18} className="text-amber-400/90" />
                <span className="font-[Inter] text-stone-100 text-lg tracking-wide">
                  +1 (234) 567-890
                </span>
              </div>
              <ArrowUpRight
                size={18}
                className="text-stone-100/40 group-hover:text-amber-400/90 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
              />
            </a>

            <div className="flex items-center gap-4 pb-4">
              <MapPin size={18} className="text-amber-400/90" />
              <span className="font-[Inter] text-stone-100 text-lg tracking-wide">
                Downtown District, City
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right: form */}
        <motion.form
          initial={{ x: 30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-8"
        >
          <div className="relative">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder=" "
              required
              className="peer w-full bg-transparent border-b border-stone-100/20 py-3 font-[Inter] text-stone-100 text-lg tracking-wide focus:outline-none focus:border-amber-400/90 transition-colors"
            />
            <label className="absolute left-0 -top-4 font-[Inter] text-xs tracking-[0.15em] uppercase text-stone-100/50 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:-top-4 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.15em] transition-all pointer-events-none">
              Your Name
            </label>
          </div>

          <div className="relative">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder=" "
              required
              className="peer w-full bg-transparent border-b border-stone-100/20 py-3 font-[Inter] text-stone-100 text-lg tracking-wide focus:outline-none focus:border-amber-400/90 transition-colors"
            />
            <label className="absolute left-0 -top-4 font-[Inter] text-xs tracking-[0.15em] uppercase text-stone-100/50 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:-top-4 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.15em] transition-all pointer-events-none">
              Email Address
            </label>
          </div>

          <div className="relative">
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder=" "
              required
              rows={3}
              className="peer w-full bg-transparent border-b border-stone-100/20 py-3 font-[Inter] text-stone-100 text-lg tracking-wide focus:outline-none focus:border-amber-400/90 transition-colors resize-none"
            />
            <label className="absolute left-0 -top-4 font-[Inter] text-xs tracking-[0.15em] uppercase text-stone-100/50 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:-top-4 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.15em] transition-all pointer-events-none">
              What are you looking for?
            </label>
          </div>

          <button
            type="submit"
            className="font-title font-medium rounded-4xl bg-stone-100/80 hover:bg-amber-400/90 px-8 py-4 text-sm tracking-[0.1em] uppercase text-gray-700 w-fit mt-4 transition-colors"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}