
import heroPic from "../assets/images/test.jpg"
import NavBar from "./NavBar";

export default function Hero() {
    console.log("heroPic:", heroPic);
        return (
            <section 
            className=" flex relative min-h-screen  w-full flex-col justify-between overflow-hidden "
            // style={{ backgroundImage: `url(${heroPic})`}}
            >
                <NavBar/>
               <img
                src={heroPic}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/85" />
                    <div className=" border-amber-100 relative z-10 flex flex-wrap items-end justify-between px-10  md:px-90 gap-12 md:gap-0 pb-12 md:pb-100 ">
                        <h1 className="font-[display]  text-6xl md:text-[800px] leading-[1.05] font-extralight text-stone-100">
                            Bm State
                        </h1>
                
                        <div className="border-amber-600 max-w-7xl  border-amber-400/50 ">
                            <span className="font-sans mb-2 block text-xl md:text-[50px] tracking-[0.18em] text-amber-400/90 uppercase">
                                About BM State
                            </span>
                            <p className="font-sans text-xl  md:text-8xl leading-relaxed text-stone-100/85">
                                BM State is a private collection of architecturally distinct
                                homes, chosen for the way they feel to live in — not just the way
                                they look in a photo.
                            </p>
                    </div>
                </div>
            </section>
        )
}