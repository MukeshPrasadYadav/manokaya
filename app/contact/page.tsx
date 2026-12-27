// app/contact/page.tsx
// app/Contact/page.tsx

import ContactUsForm from "../components/contact_us/ContactFormSection";
import ContactHero from "../components/contact_us/ContactUsHeroSection";
import OtherWaysToReachUs from "../components/contact_us/OtherWaysToReachUs";


export default function ContactPage () {
    
    return (
        <main className="min-h-screen bg-background">
            <ContactHero />
            <ContactUsForm />
            <OtherWaysToReachUs />
        </main>
    )
}