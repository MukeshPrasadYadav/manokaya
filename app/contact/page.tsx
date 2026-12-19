// app/contact/page.tsx
// app/Contact/page.tsx

import ContactUsForm from "../components/contact_us/ContactFormSection";
import ContactHero from "../components/contact_us/ContactUsHeroSection";
import FAQSection from "../components/contact_us/FAQSection";


export default function ContactPage () {
    
    return (
        <main className="min-h-screen bg-[#fcfbf7]">
            <ContactHero />
            <FAQSection />
            <ContactUsForm />        
        </main>
    )
}