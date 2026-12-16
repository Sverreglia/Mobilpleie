
import VideoSection from "../../features/homepage/components/VideoSection/VideoSection"
import WhyChooseUs from "@/features/homepage/components/WhyChooseUs/WhyChooseUs"
import styles from "./home.module.css"
import HowItWorks from "@/features/homepage/components/howItWorks/HowItWorks"
import Services from "@/features/homepage/components/services/Services"
import InteriorExteriorDetailing from "@/features/homepage/components/interiorExteriorDetailing/InteriorExteriorDetailing"
import CallToAction from "@/features/homepage/components/callToAction/CallToAction"
import Testimonials from "@/features/homepage/components/testimonials/Testimonials"




export default function Home() {
    return (
        <>
            <main className={styles.main}>


                <VideoSection/>


                <WhyChooseUs/>

                <Testimonials/>

                <HowItWorks/>

                <CallToAction/>
                


                <Services/>

                <InteriorExteriorDetailing/>


            </main>
            
        </>
    )
}
