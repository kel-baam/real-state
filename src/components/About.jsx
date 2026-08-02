import { motion } from "motion/react";
import aboutHouse from "../assets/images/about.jpeg";

export default function About() {
  return (
    <section className="w-full min-h-screen  h-full px-6 md:px-12 py-24 md:py-32">
      <div className="flex  flex-col md:flex-row items-stretch gap-12 md:gap-8 0 h-full">
        
        <div
          
          className="md:pr-8  flex flex-1 flex-col justify-end max-w-xl"
        >
          <motion.h2 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0. }}
          transition={{ duration: 0.9, ease: "easeOut",delay: 0.2  }}
          className="font-title text-3xl md:text-4xl leading-snug text-stone-100 max-w-sm">
            Design and architecture is the best of what you will find
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2}}

          className="flex-1 h-full"
        >
          <img
            src={aboutHouse}
            alt="Featured architecture"
            className="w-full h-[400px] md:h-[820px] object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          className="flex flex-1 flex-col justify-start md:pl-8 "
        >
          <span className="font-[Inter] mb-3 block text-sm md:text-xl  tracking-[0.12em] text-amber-500 uppercase italic">
            About Us
          </span>
          <p className="font-[Inter] text-base  md:text-2xl leading-9.5  italic text-stone-300">
            BM Estate is a private collection of architecturally distinct
            homes, chosen for the way they feel to live in, not just the way
            they look in a photo. Every property reflects a philosophy of
            craftsmanship, space, and timeless design.
          </p>
        </motion.div>

      </div>
    </section>
  );
}