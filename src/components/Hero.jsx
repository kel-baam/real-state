
import heroPic from "../assets/images/test.jpg"


export default function Hero() {
    console.log("heroPic:", heroPic);
        return (
            <section 
            className=" flex relative min-h-screen  w-full flex-col justify-between overflow-hidden "
            // style={{ backgroundImage: `url(${heroPic})`}}
            >
               <img
                src={heroPic}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
            />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/85" />

            </section>
        )
}