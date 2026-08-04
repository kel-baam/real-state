import { motion } from "motion/react";
import aboutHouse from "../assets/images/about.jpeg";

export default function About() {
  return (
    <section id="About" className="w-full min-h-screen px-6 md:px-12 py-24 md:py-32">
      <div className="flex flex-col md:flex-row items-stretch gap-12 md:gap-10 h-full">

        {/* Quote / headline */}
        <div className="md:pr-8 flex flex-1 flex-col justify-end max-w-xl">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-[Inter] text-xs tracking-[0.2em] text-stone-500 uppercase mb-6 block"
          >
            01 — Philosophy
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            className="font-title italic font-light text-3xl md:text-4xl leading-snug text-stone-100 max-w-sm"
          >
              Every home should feel like it was waiting for you
          </motion.h2>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          className="flex-1 h-full"
        >
          <img
            src={aboutHouse}
            alt="Featured architecture"
            className="w-full h-[400px] md:h-[820px] object-cover"
          />
        </motion.div>

        {/* Body copy */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          className="flex flex-1 flex-col justify-start md:pl-8"
        >
          <span className="font-[Inter] mb-4 block text-xs md:text-sm tracking-[0.2em] text-amber-400/90 uppercase">
            About Us
          </span>
          <p className="font-title font-normal text-lg md:text-2xl leading-[1.6] text-stone-300">
           Every home in this collection was walked through before it was ever photographed. 
           We noticed the light in the afternoon, the way a staircase turns, the quiet at the back of the garden,
           the things a listing photo can never quite capture. 
           BM Estate exists for people who want a home to feel right, not just look right.
          </p>
          <p className="font-[Inter] text-sm text-stone-400/70 leading-relaxed mt-6 max-w-sm">
            Every property reflects a philosophy of craftsmanship, space,
            and timeless design.
          </p>
        </motion.div>

      </div>
    </section>
  );
}