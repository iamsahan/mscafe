import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  DocumentTextIcon,
  BriefcaseIcon,
  ChatBubbleLeftRightIcon,
  PhoneIcon,
  MapPinIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline";
import logo from "../../images/logo.png";

// Focused Google Ads landing page: tax preparation & tax consulting only.
// Intentionally has no site navbar/footer and no links to other services.

const BOOKING_URL = "https://api.leadconnectorhq.com/widget/bookings/tax-appt-msc";
const PHONE_DISPLAY = "478-219-9449";
const PHONE_HREF = "tel:+14782199449";

const trackBookingClick = (location) => {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "book_tax_appointment", { button_location: location });
      window.gtag("event", "conversion", { send_to: "AW-11205459902/lHy6CLyAl8gdEL7_lt8p" });
    }
  } catch (e) {
    // tracking must never block the booking link
  }
};

const trackCallClick = () => {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "call_tax_office");
      window.gtag("event", "conversion", { send_to: "AW-11205459902/FckLCL-Al8gdEL7_lt8p" });
    }
  } catch (e) {}
};

const services = [
  {
    icon: DocumentTextIcon,
    title: "Individual Tax Preparation",
    text: "We prepare and file your personal federal and state tax return, and walk you through it so you understand where you stand.",
  },
  {
    icon: BriefcaseIcon,
    title: "Small Business Tax Preparation",
    text: "Tax returns for self-employed individuals, LLCs and small businesses, with help organizing income and expenses.",
  },
  {
    icon: ChatBubbleLeftRightIcon,
    title: "Tax Consultation & Planning",
    text: "One-on-one guidance on deductions, record keeping and planning ahead so next tax season is easier.",
  },
];

const steps = [
  { title: "Book your appointment", text: "Pick a time online that works for you." },
  { title: "Bring your documents", text: "W-2s, 1099s, prior-year return and business records." },
  { title: "We prepare your return", text: "We review everything with you before filing." },
];

const BookButton = ({ location, className = "" }) => (
  <a
    href={BOOKING_URL}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => trackBookingClick(location)}
    className={`group inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-lg bg-[#f4b342] text-gray-900 hover:bg-[#e5a230] shadow-lg hover:shadow-xl transition-all duration-300 ${className}`}
  >
    <CalendarDaysIcon className="w-5 h-5 mr-2" />
    Book Your Tax Appointment
    <ArrowRightIcon className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
  </a>
);

const TaxPreparation = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Helmet>
        <title>Tax Preparation & Tax Consulting in Macon, GA | Money Solution Cafe</title>
        <meta
          name="description"
          content="Stress-free tax preparation and tax consulting for individuals and small businesses in Macon, GA. Book your tax appointment with Money Solution Cafe."
        />
        <link rel="canonical" href="https://moneysolutioncafe.com/tax-preparation" />
        <meta property="og:title" content="Tax Preparation & Tax Consulting | Money Solution Cafe" />
        <meta
          property="og:description"
          content="Tax preparation and tax consulting for individuals and small businesses. Book your appointment today."
        />
        <meta property="og:url" content="https://moneysolutioncafe.com/tax-preparation" />
      </Helmet>

      {/* Minimal header: logo + call + book, no site navigation */}
      <header className="bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <img src={logo} alt="Money Solution Cafe" className="h-10 w-auto" />
          <div className="flex items-center gap-4">
            <a
              href={PHONE_HREF}
              onClick={trackCallClick}
              className="hidden sm:inline-flex items-center text-white font-semibold hover:text-[#f4b342]"
            >
              <PhoneIcon className="w-5 h-5 mr-2" />
              {PHONE_DISPLAY}
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackBookingClick("header")}
              className="px-5 py-2 rounded-full font-semibold bg-[#f4b342] text-gray-900 hover:bg-[#e5a230] text-sm sm:text-base"
            >
              Book Now
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-[#4a1348] to-[#93268f] text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-6"
          >
            Stress-Free Tax Preparation
            <span className="block text-[#f4b342]">for Individuals & Small Businesses</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10"
          >
            Get your taxes done right by a tax professional with over 25 years of experience.
            In-person in Macon, GA or by phone.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <BookButton location="hero" />
            <a
              href={PHONE_HREF}
              onClick={trackCallClick}
              className="inline-flex items-center px-8 py-4 rounded-full font-semibold border border-white/40 hover:bg-white/10 transition"
            >
              <PhoneIcon className="w-5 h-5 mr-2" />
              Call {PHONE_DISPLAY}
            </a>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-4">Our Tax Services</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Personal, practical tax help from people who take the time to explain it.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="w-12 h-12 rounded-xl bg-[#93268f]/10 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-[#93268f]" />
                </div>
                <h3 className="text-xl font-bold mb-3">{title}</h3>
                <p className="text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={s.title} className="text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#f4b342] text-gray-900 font-extrabold text-xl flex items-center justify-center mb-4">
                  {i + 1}
                </div>
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-gray-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10">Why Money Solution Cafe</h2>
          <ul className="space-y-4">
            {[
              "Founded by Elyse Whisby, with over 25 years in tax preparation and small business consulting",
              "Local Macon, GA office, plus appointments by phone",
              "Every return reviewed with you before it is filed",
              "Help for both individuals and small business owners",
            ].map((item) => (
              <li key={item} className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-[#93268f] mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-lg text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-[#4a1348] text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Ready to get your taxes done?</h2>
          <p className="text-gray-300 mb-8">Book a time that works for you. It only takes a minute.</p>
          <BookButton location="footer_cta" />
        </div>
      </section>

      {/* Contact + disclaimer */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-6xl mx-auto px-4 text-center space-y-3 text-sm">
          <p className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6">
            <span className="inline-flex items-center">
              <MapPinIcon className="w-4 h-4 mr-1" /> 900 Pio Nono Ave, Macon, GA 31204
            </span>
            <a href={PHONE_HREF} onClick={trackCallClick} className="inline-flex items-center hover:text-white">
              <PhoneIcon className="w-4 h-4 mr-1" /> {PHONE_DISPLAY}
            </a>
          </p>
          <p className="max-w-3xl mx-auto">
            Money Solution Cafe is a private tax preparation and consulting business. We are not
            affiliated with, endorsed by, or acting on behalf of the IRS, the Georgia Department of
            Revenue, or any other government agency.
          </p>
          <p>© {new Date().getFullYear()} Money Solution Cafe</p>
        </div>
      </footer>
    </div>
  );
};

export default TaxPreparation;
