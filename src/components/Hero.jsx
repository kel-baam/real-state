
import heroPic from "../assets/images/test.jpg"
import NavBar from "./NavBar";
import { motion } from "motion/react";

export default function Hero() {
    console.log("heroPic:", heroPic);
        return (
            <section 
            className="w-full  flex relative min-h-screen  w-full flex-col justify-between overflow-hidden "
            >
                <NavBar/>
               <img
                src={heroPic}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/85" />
                <div className=" border-amber-100 relative z-10 flex flex-wrap items-center justify-between px-4 md:px-12 lg:gap-12  md:pb-10  ">
                        <motion.h1
                            initial={{ y: 30 ,opacity: 0}}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: false, amount: 0.2 ,margin: "0px 0px -200px 0px"}}
                            transition={{duration: 1, ease: [0.76, 0, 0.24, 1] }}
                            style={{ transformOrigin: "bottom" }}
                            className="font-title text-xl lg:text-[400px]  md:text-[100px] leading-none font-normal text-stone-100">
                            ELITE
                        </motion.h1> 
                
                        <motion.div 
                        initial={{ opacity: 0, x: "100%" }}
                        whileInView={{ opacity: 1, x: "0%" }}
                        viewport={{ once: false, amount: 0 }}

                        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                        className="border-amber-600 max-w-md  ">
                            <span className="font-[Inter] mb-2 block text-xl lg:text-xl   tracking-[0.10em] text-amber-400/90 uppercase">
                                About BM State
                            </span>
                            <p className="font-[Inter] text-xs  lg:text-xl  md:text-sm leading-relaxed text-stone-100/80 ">
                                BM State is a private collection of architecturally distinct
                                homes, chosen for the way they feel to live in not just the way
                                they look in a photo
                                chosen for the way they feel to live in  not just the way
                                they look in a photo.
                            </p>
                        </motion.div>
                </div>
            </section>
        )
}