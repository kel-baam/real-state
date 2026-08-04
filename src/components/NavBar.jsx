import { motion } from "motion/react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function NavBar() {
  const navLinks = ["Home","About", "Listings",  "Contact"];

  return (
    <motion.header
      initial={{ y: "-100%", opacity: 0 }}
      whileInView={{ y: "0%", opacity: 1 }}
      viewport={{ once: false, amount: 0 }}
      transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
      className="relative z-10 flex items-center justify-between px-4 md:px-12 py-8 "
    >
      <span className="font-title italic  font-bold text-2xl lg:text-xl md:text-sm  text-stone-100 uppercase tracking-wide">
        BM <span className="text-amber-400/90">ESTATE</span>
      </span>

      {/* Desktop nav */}
      <nav className="hidden md:flex items-center lg:gap-10 md:gap-7">
        {navLinks.map((item) => (
          
          <a  key={item}
            href={`#${item}`}
            className="font-[Inter] lg:text-xl md:text-sm tracking-[0.12em] uppercase text-stone-100/80 hover:text-amber-400/90 transition-colors"
          >
            {item}
          </a>
        ))}
      </nav>

      {/* Right side: desktop button + mobile menu trigger, grouped as ONE flex item */}
      <div className="flex items-center">
        <button className="hidden md:block font-title font-medium rounded-4xl bg-stone-100/80 lg:px-6 md:px-4 lg:py-3 md:py-1 text-sm tracking-[0.1em] uppercase text-gray-700">
          Book a Viewing
        </button>

        <Sheet>
          <SheetTrigger asChild>
            <button className="md:hidden text-stone-100">
              <Menu size={28} />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-stone-900 border-stone-800 flex flex-col justify-between px-6 py-10"
          >
            <div className="flex flex-col gap-8 mt-10">
              {navLinks.map((item) => (
                
                 <a key={item}
                  href={`#${item}`}
                  className="font-[Inter] text-2xl tracking-[0.1em] uppercase text-stone-100/90 hover:text-amber-400/90 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            <button className="font-title font-medium rounded-4xl bg-stone-100/90 px-6 py-3 text-sm tracking-[0.1em] uppercase text-gray-700 w-full">
              Book a Viewing
            </button>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
}