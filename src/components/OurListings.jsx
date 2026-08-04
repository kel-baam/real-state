import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const rooms = [
  { id: "garden", label: "The Garden", sub: "Private landscaped courtyard",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1400&auto=format&fit=crop" },
  { id: "kitchen", label: "The Kitchen", sub: "Chef-grade, open concept",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1400&auto=format&fit=crop" },
  { id: "living", label: "The Living Room", sub: "Floor-to-ceiling light",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400&auto=format&fit=crop" },
  { id: "bedroom", label: "The Primary Suite", sub: "Quiet, calm, iconic",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1400&auto=format&fit=crop" },
  {
  id: "bathroom",label: "The Bath",sub: "Marble, light, stillness",
  image:
    "https://images.unsplash.com/photo-1759223607861-f0ef3e617739?q=80&w=1400&auto=format&fit=crop",
},
];

export default function RoomCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = rooms.length;
  const getIndex = (offset) => (activeIndex + offset + total) % total;

  // the 3 visible slots, tagged with their role for sizing/position
  const visible = [
    { ...rooms[getIndex(-1)], role: "prev" },
    { ...rooms[getIndex(0)], role: "center" },
    { ...rooms[getIndex(1)], role: "next" },
  ];

  const slotStyles = {
    prev: { width: "18vw", height: "55vh", opacity: 0.5, x: 0 },
    center: { width: "35vw", height: "70vh", opacity: 1, x: 0 },
    next: { width: "18vw", height: "55vh", opacity: 0.5, x: 0 },
  };

  return (
    <section id="Listings" className="relative z-10 px-4 md:px-12 py-5  overflow-hidden">
      <div className="mb-6">
        <span className="font-[Inter] text-amber-400/90 text-sm tracking-[0.2em] uppercase">
          Inside The Home
        </span>
        <h2 className="font-[Inter] text-3xl md:text-5xl font-bold text-stone-100 uppercase tracking-wide mt-2">
          Room by Room
        </h2>
      </div>

      <div className="flex items-center justify-center gap-4 md:gap-6 h-[90vh]">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((room) => (
            <motion.div
              key={room.id}
              layout
              onClick={() =>
                setActiveIndex(
                  room.role === "prev"
                    ? getIndex(-1)
                    : room.role === "next"
                    ? getIndex(1)
                    : activeIndex
                )
              }Listings
              initial={{
                opacity: 0,
                x: room.role === "next" ? 200 : room.role === "prev" ? -200 : 0,
              }}
              animate={{
                width: slotStyles[room.role].width,
                height: slotStyles[room.role].height,
                opacity: slotStyles[room.role].opacity,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: room.role === "prev" ? -200 : room.role === "next" ? 200 : 0,
              }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`relative shrink-0 rounded-2xl overflow-hidden border border-stone-100/10 ${
                room.role !== "center" ? "cursor-pointer hover:opacity-75" : ""
              }`}
            >
              <img
                src={room.image}
                alt={room.label}
                className="w-full h-full object-cover"
              />
              <div
                className={`absolute inset-0 ${
                  room.role === "center"
                    ? "bg-gradient-to-t from-black/70 via-black/5 to-transparent"
                    : "bg-black/40"
                }`}
              />

              {room.role === "center" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="absolute bottom-8 left-8"
                >
                  <h3 className="font-[Inter] text-3xl md:text-4xl font-bold text-stone-100 uppercase tracking-wide">
                    {room.label}
                  </h3>
                  <p className="font-[Inter] text-stone-100/70 text-sm tracking-[0.15em] uppercase mt-2">
                    {room.sub}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 mt-8">
        {rooms.map((room, i) => (
          <button
            key={room.id}
            onClick={() => setActiveIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === activeIndex ? "w-8 bg-amber-400/90" : "w-1.5 bg-stone-100/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
}