// app/components/home_page/BeginYourJourneyToday.tsx

import Link from "next/link";


export default function BeginYourJourneyToday() {

    return (
        <div className = "w-full bg-primary-dark px-4 py-5 flex justify-around ">
            <div className ="flex flex-col text-white">
                <h2>
                    Begin Your Journey Today
                </h2>
                <p>
                    The first step towards a calmer,healthier and happier you.
                </p>

            </div>

            <Link
            href="/contact"
            className = "bg-white text-green-950 px-4 py-2 cursor-pointer rounded-md hover:bg-primary-hover transition-all duration-300"
          >
            Book a Session
          </Link>

        
            
        </div>
    )
}