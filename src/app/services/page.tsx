import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services",
  description:
    "24/7 emergency car recovery, vehicle towing, accident recovery, flatbed towing, luxury car transport, desert recovery and more across Dubai, UAE.",
};

const services = [
  {
    icon: "fa-solid fa-truck-pickup",
    img: "/images/emergency-car-recovery.webp",
    alt: "24/7 Emergency Car Recovery Dubai",
    title: "24/7 Emergency Car Recovery",
    desc: "Round-the-clock emergency recovery — day or night, we’re on the way within minutes of your call.",
    features: [
      "Available 24 hours a day, 365 days a year across Dubai",
      "Fast dispatch from our Dubai-based recovery team",
      "Transport to your home, garage or any Dubai address",
    ],
  },
  {
    icon: "fa-solid fa-truck-ramp-box",
    img: "/images/vehicle-towing-service.webp",
    alt: "Vehicle Towing Service Dubai",
    title: "Vehicle Towing Service",
    desc: "Safe, reliable towing for cars, vans and light vehicles wherever you’ve stopped in Dubai.",
    features: [
      "Safe towing for cars, vans and light vehicles",
      "Fully-insured fleet of flatbed and crane tow trucks",
      "Available across all Dubai areas and districts",
    ],
  },
  {
    icon: "fa-solid fa-triangle-exclamation",
    img: "/images/breakdown-recovery.webp",
    alt: "Breakdown Recovery Dubai",
    title: "Breakdown Recovery",
    desc: "Engine trouble, flat battery or a car that just won’t start — we’ll get you and your vehicle home safely.",
    features: [
      "On-site diagnostic assessment where possible",
      "Safe assistance on all Dubai roads and highways",
      "Recovery to any Dubai workshop or garage if needed",
    ],
  },
  {
    icon: "fa-solid fa-car-burst",
    img: "/images/accident-recovery.webp",
    alt: "Accident Recovery Dubai",
    title: "Accident Recovery",
    desc: "Sensitive, professional recovery after a collision, coordinated with insurers when needed.",
    features: [
      "Professional, careful handling at the scene",
      "Coordination with insurers and police on request",
      "Available on all Dubai roads including Sheikh Zayed Road",
    ],
  },
  {
    icon: "fa-solid fa-layer-group",
    img: "/images/flatbed-towing.webp",
    alt: "Flatbed Towing Service Dubai",
    title: "Flatbed Towing Service",
    desc: "Zero-contact, wheels-off-the-ground transport for vehicles that need the gentlest ride.",
    features: [
      "Wheels-off-the-ground transport for maximum safety",
      "Perfect for low-clearance and modified vehicles",
      "Damage-free loading and secure tie-down throughout",
    ],
  },
  {
    icon: "fa-solid fa-star",
    img: "/images/luxury-sports-car-transport.webp",
    alt: "Luxury Sports Car Transport Dubai",
    title: "Luxury & Sports Car Transport",
    desc: "Enclosed-care handling and flatbed transport built around high-value performance cars.",
    features: [
      "Specialist flatbed for supercars and performance vehicles",
      "Discreet, white-glove service throughout Dubai",
      "Trained crew experienced with high-value vehicles",
    ],
  },
  {
    icon: "fa-solid fa-truck-monster",
    img: "/images/suv-4x4-recovery.webp",
    alt: "SUV 4x4 Recovery Dubai",
    title: "SUV & 4x4 Recovery",
    desc: "Heavier-duty recovery equipment sized correctly for SUVs, pickups and 4x4s.",
    features: [
      "Heavy-duty recovery equipment for larger vehicles",
      "Desert and off-road capability across Dubai terrain",
      "Safe, careful extraction with no further damage",
    ],
  },
  {
    icon: "fa-solid fa-warehouse",
    img: "/images/recovery-to-garage.webp",
    alt: "Recovery to Garage Workshop Dubai",
    title: "Recovery to Garage / Workshop",
    desc: "We’ll take your vehicle straight to your trusted garage or workshop for repair.",
    features: [
      "Direct transport to your trusted workshop",
      "Available across all Dubai districts",
      "Safe, damage-free drop-off guaranteed",
    ],
  },
  {
    icon: "fa-solid fa-wrench",
    img: "/images/recovery-to-mechanic.webp",
    alt: "Recovery to Mechanic Dubai",
    title: "Recovery to Mechanic",
    desc: "Fast recovery to an independent mechanic of your choice, anywhere in Dubai.",
    features: [
      "Recovery to your mechanic of choice",
      "Available anywhere across Dubai",
      "Fully insured transport throughout",
    ],
  },
  {
    icon: "fa-solid fa-building",
    img: "/images/recovery-to-dealership.webp",
    alt: "Recovery to Dealership Dubai",
    title: "Recovery to Dealership",
    desc: "Vehicle recovery straight to your dealership for warranty work, service, or diagnostics.",
    features: [
      "Transport straight to your vehicle’s dealership",
      "Ideal for warranty work and manufacturer diagnostics",
      "Available for all makes and models sold in UAE",
    ],
  },
  {
    icon: "fa-solid fa-gem",
    img: "/images/luxury-exotic-car-towing.webp",
    alt: "Luxury Exotic Car Towing Dubai",
    title: "Luxury & Exotic Car Towing",
    desc: "Specialist towing for rare and exotic vehicles that demand extra precision.",
    features: [
      "Extra precision during loading and transport",
      "Specialist crew experienced with exotic vehicles",
      "White-glove service for high-value assets in Dubai",
    ],
  },
  {
    icon: "fa-solid fa-sun",
    img: "/images/desert-offroad-recovery.webp",
    alt: "Desert Off-Road Recovery Dubai",
    title: "Desert & Off-Road Recovery",
    desc: "Winch-equipped recovery for vehicles stuck in sand, mud or rough, unpaved terrain.",
    features: [
      "Winch-equipped vehicles for sand and mud recovery",
      "Desert recovery across Dubai and surrounding areas",
      "Expert crew trained for off-road extraction",
    ],
  },
  {
    icon: "fa-solid fa-truck",
    img: "/images/heavy-duty-truck-towing.webp",
    alt: "Heavy Duty Truck Towing Dubai",
    title: "Heavy-Duty & Truck Towing",
    desc: "Rated equipment and experienced crews for trucks, lorries and heavy vehicles.",
    features: [
      "Rated equipment for trucks and heavy vehicles",
      "Experienced crews for commercial recovery",
      "Available across Dubai’s industrial areas",
    ],
  },
  {
    icon: "fa-solid fa-van-shuttle",
    img: "/images/commercial-vehicle-towing.webp",
    alt: "Commercial Vehicle Towing Dubai",
    title: "Commercial Vehicle Towing",
    desc: "Reliable towing for vans, fleet vehicles and business-critical transport.",
    features: [
      "Reliable towing for vans and fleet vehicles",
      "Minimise downtime for your Dubai business",
      "Available for scheduled and emergency callouts",
    ],
  },
];

const process = [
  {
    step: "01",
    title: "Get in Touch",
    desc: "Call or message us on WhatsApp with your Dubai location and a quick description of the problem.",
    icon: "fa-solid fa-phone",
  },
  {
    step: "02",
    title: "Share Your Details",
    desc: "Tell us your vehicle type, pickup location and destination so we can plan the right response.",
    icon: "fa-solid fa-location-dot",
  },
  {
    step: "03",
    title: "We Reach You",
    desc: "Our Dubai team heads to your location and handles your vehicle with care from the moment we arrive.",
    icon: "fa-solid fa-truck-pickup",
  },
  {
    step: "04",
    title: "Safe Drop-Off",
    desc: "We deliver your vehicle to your chosen garage, home or storage location and keep you updated throughout.",
    icon: "fa-solid fa-circle-check",
  },
];

const faqs = [
  {
    q: "How quickly can you reach me in Dubai?",
    a: "Response times depend on your location and current job volume, but we prioritise urgent roadside enquiries and aim to reach you as quickly as possible across Dubai.",
  },
  {
    q: "Do you cover areas outside Dubai city?",
    a: "Yes. We regularly cover the wider UAE including Sheikh Zayed Road, industrial areas and surrounding Emirates. Get in touch if you are unsure whether your location is covered.",
  },
  {
    q: "Can you give me a price over the phone?",
    a: "We can give you a clear idea of cost once we know your vehicle type, location and destination. Call or WhatsApp us with the details for an accurate quote.",
  },
  {
    q: "Is my vehicle insured during recovery?",
    a: "Yes, we are fully insured and take care to load, transport and unload every vehicle safely from start to finish.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header activePath="/services" />

      <main>
        {/* Page Banner */}
        <section className="hero-bg text-white">
          <div className="container-site fade-up py-10 text-center sm:py-14 lg:py-20">
            <p className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-red/40 bg-red/15 px-3 py-1.5 text-xs font-semibold text-red-100 sm:mb-6 sm:px-4 sm:py-2 sm:text-sm">
              <i className="fa-solid fa-screwdriver-wrench flex-shrink-0"></i> Our Services
            </p>
            <h1 className="mb-3 text-3xl leading-tight font-extrabold sm:mb-5 sm:text-4xl lg:text-6xl">
              Recovery &amp; Towing Services Dubai
            </h1>
            <p className="mx-auto mb-5 max-w-2xl text-base text-white/80 sm:mb-8 sm:text-lg">
              Practical, professional support for breakdowns, accidents and roadside emergencies across Dubai and the UAE.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <a href="tel:+971555794974" className="btn-glow rounded-full bg-red px-5 py-3.5 text-center text-sm font-bold text-white transition sm:px-7 sm:py-4 sm:text-base">
                <i className="fa-solid fa-phone mr-2"></i>Call +971 55 579 4974
              </a>
              <a
                href="https://wa.me/971555794974"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-whatsapp px-5 py-3.5 text-center text-sm font-bold text-white transition hover:bg-green-600 sm:px-7 sm:py-4 sm:text-base"
              >
                <i className="fa-brands fa-whatsapp mr-2"></i>Message on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="bg-slate-50 py-20">
          <div className="container-site">
            <div className="fade-up mx-auto mb-12 max-w-3xl text-center">
              <p className="mb-3 font-bold text-red">What We Offer</p>
              <h2 className="mb-4 text-3xl font-extrabold text-navy lg:text-4xl">Complete Roadside &amp; Recovery Support</h2>
              <p className="text-navy/70">From a flat battery to a full accident recovery, our team handles every job with the same care and attention.</p>
            </div>
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article key={service.title} className="service-card fade-up flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white">
                  <Image src={service.img} alt={service.alt} width={900} height={600} className="h-48 w-full object-cover" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red/10">
                      <i className={`${service.icon} text-xl text-red`}></i>
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-navy">{service.title}</h3>
                    <p className="mb-4 text-navy/70">{service.desc}</p>
                    <ul className="mb-6 flex-1 space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-navy/70">
                          <i className="fa-solid fa-check mt-1 text-red"></i>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex gap-3">
                      <a
                        href="tel:+971555794974"
                        className="flex-1 rounded-full bg-navy px-4 py-2.5 text-center text-sm font-bold text-white transition hover:bg-navy-light"
                      >
                        <i className="fa-solid fa-phone mr-1.5"></i>Call Now
                      </a>
                      <a
                        href="https://wa.me/971555794974"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 rounded-full bg-whatsapp px-4 py-2.5 text-center text-sm font-bold text-white transition hover:bg-green-600"
                      >
                        <i className="fa-brands fa-whatsapp mr-1.5"></i>WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-navy py-20 text-white">
          <div className="container-site">
            <div className="fade-up mx-auto mb-12 max-w-3xl text-center">
              <p className="mb-3 font-bold text-red">How It Works</p>
              <h2 className="mb-4 text-3xl font-extrabold lg:text-4xl">Simple From First Call to Drop-Off</h2>
              <p className="text-white/70">No confusing steps. Here is exactly what happens when you contact us.</p>
            </div>
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">
              {process.map((item) => (
                <div key={item.step} className="dark-feature-card fade-up relative p-7">
                  <span className="absolute top-5 right-6 text-3xl font-extrabold text-white/15">{item.step}</span>
                  <i className={`${item.icon} mb-5 text-3xl text-red`}></i>
                  <h3 className="mb-2 text-xl font-bold">{item.title}</h3>
                  <p className="text-white/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white py-20">
          <div className="container-site mx-auto max-w-3xl">
            <div className="fade-up mb-12 text-center">
              <p className="mb-3 font-bold text-red">Common Questions</p>
              <h2 className="text-3xl font-extrabold text-navy lg:text-4xl">Frequently Asked Questions</h2>
            </div>
            <div className="grid gap-5">
              {faqs.map((faq) => (
                <div key={faq.q} className="fade-up rounded-2xl border border-navy/10 p-6">
                  <h3 className="mb-2 flex items-start gap-2 font-bold text-navy">
                    <i className="fa-solid fa-circle-question mt-1 text-red"></i>
                    {faq.q}
                  </h3>
                  <p className="pl-7 text-navy/70">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-red py-20 text-center text-white">
          <div className="container-site fade-up">
            <h2 className="mb-5 text-3xl font-extrabold lg:text-5xl">Need a Service Not Listed?</h2>
            <p className="mb-8 text-lg text-white/90">Get in touch and we will let you know how we can help with your specific situation in Dubai.</p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a href="tel:+971555794974" className="rounded-full bg-navy px-8 py-4 font-bold text-white transition hover:bg-navy-light">
                <i className="fa-solid fa-phone mr-2"></i>Call Now
              </a>
              <a
                href="https://wa.me/971555794974"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-whatsapp px-8 py-4 font-bold text-white transition hover:bg-green-600"
              >
                <i className="fa-brands fa-whatsapp mr-2"></i>WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
