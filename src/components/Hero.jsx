
import heroPic from "../assets/images/test.jpg"
import NavBar from "./NavBar";
import { motion } from "motion/react";

export default function Hero() {
    console.log("heroPic:", heroPic);
        return (
            <section id="Home"
            className=" w-full  flex relative min-h-screen flex-col justify-between overflow-hidden "
            >
                <NavBar/>
               <img
                src={heroPic}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/85" />
                <div className=" border-amber-100 relative z-10 flex flex-wrap items-center justify-between px-4 md:px-12 gap-5 lg:gap-12  pb-5 md:pb-10  ">
                        <motion.h1
                            initial={{ y: 30 ,opacity: 0}}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: false, amount: 0.2 ,margin: "0px 0px -200px 0px"}}
                            transition={{duration: 1, ease: [0.76, 0, 0.24, 1] }}
                            style={{ transformOrigin: "bottom" }}
                            className="mb-4 md:mb-0 font-title text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[220px] 2xl:text-[400px] leading-none font-normal  text-stone-100">
                            ELITE
                        </motion.h1> 
                
                        <motion.div
                            initial={{ opacity: 0, x: "100%" }}
                            whileInView={{ opacity: 1, x: "0%" }}
                            viewport={{ once: false, amount: 0 }}
                            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                            className="max-w-md"
                            >
                            <div className="flex items-center gap-3 md:mb-5">
                                <span className="h-px w-8 bg-amber-400/60" />
                                <span className="font-[Inter] text-sm tracking-[0.25em] text-amber-400/90 uppercase">
                                About BM Estate
                                </span>
                            </div>
                            <p className="font-title font-light italic text-lg md:text-xl lg:text-2xl leading-[1.6] text-stone-100/80">
                               Some homes you visit. Others you never want to leave. This is a collection of the second kind
                            </p>
                            </motion.div>
                </div>
            </section>
        )
}