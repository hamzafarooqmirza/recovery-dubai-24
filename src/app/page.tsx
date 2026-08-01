import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ReviewsSlider } from "@/components/ReviewsSlider";

export const metadata: Metadata = {
  openGraph: {
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Recovery Dubai 24 | 24/7 Emergency Recovery Services Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.webp"],
  },
};

const marqueeItems = [
  { icon: "fa-solid fa-truck-pickup", text: "24/7 Emergency Recovery" },
  { icon: "fa-solid fa-triangle-exclamation", text: "Roadside Assistance" },
  { icon: "fa-solid fa-truck-ramp-box", text: "Vehicle Towing" },
  { icon: "fa-solid fa-truck-monster", text: "Desert & Off-Road Recovery" },
  { icon: "fa-solid fa-car-burst", text: "Accident Recovery" },
  { icon: "fa-solid fa-layer-group", text: "Flatbed Towing" },
  { icon: "fa-solid fa-star", text: "Luxury Car Transport" },
  { icon: "fa-solid fa-location-dot", text: "Fast Response Dubai" },
];

const featureIcons = [
  { icon: "fa-solid fa-truck-pickup", label: "Emergency Recovery" },
  { icon: "fa-solid fa-truck-ramp-box", label: "Vehicle Towing" },
  { icon: "fa-solid fa-truck-monster", label: "Desert Recovery" },
  { icon: "fa-solid fa-car-burst", label: "Accident Recovery" },
  { icon: "fa-solid fa-star", label: "Luxury Transport" },
  { icon: "fa-solid fa-clock", label: "24/7 Support" },
];

const services = [
  {
    img: "/images/emergency-car-recovery.webp",
    alt: "24/7 Emergency Car Recovery Dubai",
    title: "24/7 Emergency Car Recovery",
    desc: "Round-the-clock emergency recovery — day or night, we’re on the way within minutes of your call across Dubai.",
  },
  {
    img: "/images/vehicle-towing-service.webp",
    alt: "Vehicle Towing Service Dubai",
    title: "Vehicle Towing Service",
    desc: "Safe, reliable towing for cars, vans and light vehicles wherever you’ve stopped in Dubai.",
  },
  {
    img: "/images/breakdown-recovery.webp",
    alt: "Breakdown Recovery Dubai",
    title: "Breakdown Recovery",
    desc: "Engine trouble, flat battery or a car that won’t start — we’ll get you and your vehicle home safely.",
  },
  {
    img: "/images/accident-recovery.webp",
    alt: "Accident Recovery Dubai",
    title: "Accident Recovery",
    desc: "Sensitive, professional recovery after a collision, coordinated with insurers when needed.",
  },
  {
    img: "/images/flatbed-towing.webp",
    alt: "Flatbed Towing Service Dubai",
    title: "Flatbed Towing Service",
    desc: "Zero-contact, wheels-off-the-ground transport for vehicles that need the safest, gentlest ride.",
  },
  {
    img: "/images/luxury-sports-car-transport.webp",
    alt: "Luxury Sports Car Transport Dubai",
    title: "Luxury & Sports Car Transport",
    desc: "Specialist flatbed handling and care for high-value performance and luxury vehicles in Dubai.",
  },
  {
    img: "/images/suv-4x4-recovery.webp",
    alt: "SUV 4x4 Recovery Dubai",
    title: "SUV & 4x4 Recovery",
    desc: "Heavier-duty recovery equipment sized correctly for SUVs, pickups and 4x4s across Dubai.",
  },
  {
    img: "/images/recovery-to-garage.webp",
    alt: "Recovery to Garage Workshop Dubai",
    title: "Recovery to Garage / Workshop",
    desc: "We’ll take your vehicle straight to your trusted garage or workshop anywhere in Dubai.",
  },
  {
    img: "/images/recovery-to-mechanic.webp",
    alt: "Recovery to Mechanic Dubai",
    title: "Recovery to Mechanic",
    desc: "Fast recovery to an independent mechanic of your choice, anywhere in Dubai.",
  },
  {
    img: "/images/recovery-to-dealership.webp",
    alt: "Recovery to Dealership Dubai",
    title: "Recovery to Dealership",
    desc: "Vehicle recovery straight to your dealership for warranty work, service, or diagnostics.",
  },
  {
    img: "/images/luxury-exotic-car-towing.webp",
    alt: "Luxury Exotic Car Towing Dubai",
    title: "Luxury & Exotic Car Towing",
    desc: "Specialist towing for rare and exotic vehicles that demand extra precision and care.",
  },
  {
    img: "/images/desert-offroad-recovery.webp",
    alt: "Desert Off-Road Recovery Dubai",
    title: "Desert & Off-Road Recovery",
    desc: "Winch-equipped recovery for vehicles stuck in sand, mud or rough terrain around Dubai.",
  },
  {
    img: "/images/heavy-duty-truck-towing.webp",
    alt: "Heavy Duty Truck Towing Dubai",
    title: "Heavy-Duty & Truck Towing",
    desc: "Rated equipment and experienced crews for trucks, lorries and heavy vehicles in Dubai.",
  },
  {
    img: "/images/commercial-vehicle-towing.webp",
    alt: "Commercial Vehicle Towing Dubai",
    title: "Commercial Vehicle Towing",
    desc: "Reliable towing for vans, fleet vehicles and business-critical transport across Dubai.",
  },
];

const whyChoose = [
  {
    icon: "fa-solid fa-gauge-high",
    title: "Fast Response",
    desc: "Our Dubai-based fleet means we’re rarely far away — help reaches you quickly wherever you’ve broken down.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Fully Insured",
    desc: "Every technician is trained and insured, handling your vehicle carefully from loading to drop-off.",
  },
  {
    icon: "fa-solid fa-hand-holding-dollar",
    title: "Fair, Upfront Pricing",
    desc: "No hidden fees or surprise call-outs. You’ll always know the cost before we start.",
  },
];

const areas = [
  "Sheikh Zayed Road", "Downtown Dubai", "Dubai Marina",
  "Business Bay", "Deira & Bur Dubai", "JBR & Palm",
  "Dubai Airport", "Al Quoz Industrial",
];

const DUBAI_MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d231283.32823847658!2d55.077316999999994!3d25.2048493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1690000000000!5m2!1sen!2s";

export default function Home() {
  return (
    <>
      <Header activePath="/" />

      <main>
        {/* Hero */}
        <section className="hero-bg text-white">
          <div className="container-site grid items-center gap-8 py-10 sm:py-16 lg:grid-cols-[1.15fr_.85fr] lg:gap-12 lg:py-28">
            <div className="fade-up">
              <p className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-red/30 bg-red/15 px-3 py-1.5 text-xs font-semibold text-red-100 sm:px-4 sm:py-2 sm:text-sm">
                <i className="fa-solid fa-bolt flex-shrink-0"></i>
                <span>Available 24/7 for urgent roadside recovery in Dubai</span>
              </p>
              <h1 className="mb-4 text-3xl leading-tight font-extrabold sm:mb-6 sm:text-4xl lg:text-6xl">
                Recovery Dubai 24 <span className="block text-red">24/7 Breakdown &amp; Towing</span>
              </h1>
              <p className="mb-6 text-base text-white/80 sm:mb-8 sm:text-lg">
                Need help at the roadside in Dubai? We provide fast, reliable vehicle recovery, towing,
                accident assistance and vehicle transport across Dubai and the UAE.
              </p>
              <div className="mb-7 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:gap-4">
                <a
                  href="tel:+971555794974"
                  className="btn-glow flex min-h-[52px] w-full items-center justify-center rounded-full bg-red px-6 py-4 text-center text-sm font-bold text-white transition sm:w-auto sm:px-7 sm:text-base"
                >
                  <i className="fa-solid fa-phone mr-2"></i>Call +971 55 579 4974
                </a>
                <a
                  href="https://wa.me/971555794974"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-whatsapp px-6 py-4 text-center text-sm font-bold text-white transition hover:bg-green-600 sm:w-auto sm:px-7 sm:text-base"
                >
                  <i className="fa-brands fa-whatsapp mr-2"></i>WhatsApp Us
                </a>
              </div>
              <div className="mb-6 grid grid-cols-2 gap-2 sm:mb-8 sm:grid-cols-4 sm:gap-3">
                <div className="rounded-xl border border-white/20 bg-white/10 p-3 text-center sm:rounded-2xl sm:p-4">
                  <strong className="block text-xl text-red sm:text-2xl">24/7</strong>
                  <span className="text-xs text-slate-300">Available</span>
                </div>
                <div className="rounded-xl border border-white/20 bg-white/10 p-3 text-center sm:rounded-2xl sm:p-4">
                  <strong className="block text-xl text-red sm:text-2xl">Fast</strong>
                  <span className="text-xs text-slate-300">Response</span>
                </div>
                <div className="rounded-xl border border-white/20 bg-white/10 p-3 text-center sm:rounded-2xl sm:p-4">
                  <strong className="block text-xl text-red sm:text-2xl">15+</strong>
                  <span className="text-xs text-slate-300">Years Experience</span>
                </div>
                <div className="rounded-xl border border-white/20 bg-white/10 p-3 text-center sm:rounded-2xl sm:p-4">
                  <strong className="block text-xl text-red sm:text-2xl">Insured</strong>
                  <span className="text-xs text-slate-300">Fully</span>
                </div>
              </div>
            </div>
            <div className="fade-up hidden lg:block">
              <Image
                src="/images/hero.webp"
                alt="Recovery Dubai 24 tow truck on Dubai road"
                width={900}
                height={700}
                priority
                className="w-full rounded-3xl object-cover shadow-2xl"
                style={{ maxHeight: "520px" }}
              />
            </div>
          </div>
        </section>

        {/* Marquee */}
        <section className="marquee-container py-5">
          <div className="marquee-content">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-3 px-8 text-sm font-semibold text-slate-200">
                <i className={`${item.icon} text-red`}></i>
                {item.text}
                <span className="mx-2 text-red">✶</span>
              </span>
            ))}
          </div>
        </section>

        {/* Feature Icons Row */}
        <section className="bg-navy py-14">
          <div className="container-site">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
              {featureIcons.map((item) => (
                <div key={item.label} className="feature-icon-card fade-up">
                  <i className={`${item.icon} mb-3 text-3xl text-red`}></i>
                  <p className="text-sm font-semibold text-slate-200">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section className="bg-white py-20">
          <div className="container-site grid items-center gap-12 lg:grid-cols-2">
            <div className="fade-up order-2 lg:order-1">
              <Image
                src="/images/car-and-towing-van.webp"
                alt="Recovery Dubai 24 tow truck loading a vehicle"
                width={1615}
                height={1080}
                className="min-h-[360px] w-full rounded-3xl object-cover shadow-2xl"
              />
            </div>
            <div className="fade-up order-1 lg:order-2">
              <p className="mb-3 font-bold text-red">Dubai’s Trusted Recovery Team</p>
              <h2 className="mb-5 text-3xl font-extrabold text-navy lg:text-4xl">
                Recovery Dubai 24 — Here When You Need Us
              </h2>
              <p className="mb-6 leading-8 text-navy/70">
                We help drivers across Dubai who need quick roadside support, safe vehicle transport or recovery
                after a breakdown. From non-starting cars to accident pickups, our aim is to make the
                process simple and stress-free.
              </p>
              <p className="mb-8 leading-8 text-navy/70">
                Our team handles everything from routine roadside callouts to complex accident recoveries,
                working with private drivers, fleet operators and insurance partners across Dubai and the UAE.
              </p>
              <div className="mb-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-navy/10 p-5">
                  <i className="fa-solid fa-shield-halved mb-3 text-2xl text-red"></i>
                  <h3 className="font-bold text-navy">Fully Insured</h3>
                  <p className="mt-1 text-sm text-navy/70">Careful loading and transport from start to finish.</p>
                </div>
                <div className="rounded-2xl border border-navy/10 p-5">
                  <i className="fa-solid fa-location-dot mb-3 text-2xl text-red"></i>
                  <h3 className="font-bold text-navy">Dubai Coverage</h3>
                  <p className="mt-1 text-sm text-navy/70">We know Dubai’s roads and districts well.</p>
                </div>
                <div className="rounded-2xl border border-navy/10 p-5">
                  <i className="fa-solid fa-clock mb-3 text-2xl text-red"></i>
                  <h3 className="font-bold text-navy">Available 24/7</h3>
                  <p className="mt-1 text-sm text-navy/70">Prioritising urgent roadside cases when you need us.</p>
                </div>
                <div className="rounded-2xl border border-navy/10 p-5">
                  <i className="fa-solid fa-comments mb-3 text-2xl text-red"></i>
                  <h3 className="font-bold text-navy">Clear Communication</h3>
                  <p className="mt-1 text-sm text-navy/70">We keep you updated throughout the whole process.</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href="tel:+971555794974" className="rounded-full bg-navy px-7 py-4 text-center font-bold text-white transition hover:bg-navy-light">
                  <i className="fa-solid fa-phone mr-2"></i>Call Us Now
                </a>
                <a href="/about" className="rounded-full border-2 border-navy px-7 py-4 text-center font-bold text-navy transition hover:bg-navy hover:text-white">
                  Learn More About Us
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services Dark Cards */}
        <section id="services" className="bg-navy py-20">
          <div className="container-site">
            <div className="fade-up mx-auto mb-12 max-w-3xl text-center">
              <p className="mb-3 font-bold text-red">Services We Offer</p>
              <h2 className="mb-4 text-3xl font-extrabold text-white lg:text-4xl">Our Key Service Offerings</h2>
              <p className="text-slate-400">
                From roadside breakdowns to full accident recovery, our range of services covers every
                situation you might face on Dubai’s roads.
              </p>
            </div>
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article key={service.title} className="dark-service-card fade-up flex flex-col">
                  <Image
                    src={service.img}
                    alt={service.alt}
                    width={900}
                    height={600}
                    className="h-52 w-full rounded-t-3xl object-cover"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-2 text-xl font-bold text-white">{service.title}</h3>
                    <p className="mb-5 flex-1 text-slate-400">{service.desc}</p>
                    <div className="mt-auto flex gap-3">
                      <a
                        href="tel:+971555794974"
                        className="flex-1 rounded-full bg-red px-4 py-2.5 text-center text-sm font-bold text-white transition hover:bg-red-dark"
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
            <div className="fade-up mt-10 text-center">
              <a href="/services" className="inline-block rounded-full border-2 border-red px-8 py-4 font-bold text-red transition hover:bg-red hover:text-white">
                View Full Service Details <i className="fa-solid fa-arrow-right ml-2"></i>
              </a>
            </div>
          </div>
        </section>

        {/* Why Choose */}
        <section className="bg-slate-50 py-20">
          <div className="container-site">
            <div className="fade-up mx-auto mb-12 max-w-3xl text-center">
              <p className="mb-3 font-bold text-red">Why Drivers Call Us</p>
              <h2 className="mb-4 text-3xl font-extrabold text-navy lg:text-4xl">Simple, Safe and Reliable</h2>
              <p className="text-navy/70">No confusing steps. Call or message us and we&rsquo;ll explain the next move clearly.</p>
            </div>
            <div className="grid gap-7 md:grid-cols-3">
              {whyChoose.map((item) => (
                <div key={item.title} className="fade-up rounded-3xl border border-navy/10 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy/5">
                    <i className={`${item.icon} text-3xl text-red`}></i>
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-navy">{item.title}</h3>
                  <p className="text-navy/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Slider */}
        <section className="overflow-hidden bg-white py-20">
          <div className="container-site fade-up mb-10">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-3 font-bold text-red">Customer Feedback</p>
              <h2 className="mb-3 text-3xl font-extrabold text-navy lg:text-4xl">What Our Customers Say</h2>
              <p className="text-sm text-navy/50">Hover or tap to pause</p>
            </div>
          </div>
          <ReviewsSlider />
        </section>

        {/* Areas */}
        <section id="areas" className="bg-navy py-20 text-white">
          <div className="container-site grid items-center gap-12 lg:grid-cols-2">
            <div className="fade-up">
              <p className="mb-3 font-bold text-red">Coverage</p>
              <h2 className="mb-5 text-3xl font-extrabold lg:text-4xl">Supporting Drivers Across Dubai</h2>
              <p className="mb-8 leading-8 text-slate-400">
                Our fleet covers Sheikh Zayed Road, city streets and desert roads alike. Share your location
                and we&rsquo;ll guide you on the best recovery or roadside support option.
              </p>
              <div className="mb-8 flex flex-wrap gap-3 text-sm font-semibold">
                {areas.map((area) => (
                  <span key={area} className="rounded-full border border-red/40 bg-white/5 px-4 py-2 text-slate-200">
                    <i className="fa-solid fa-location-dot mr-2 text-xs text-red"></i>{area}
                  </span>
                ))}
              </div>
              <a href="/areas" className="inline-block rounded-full bg-red px-7 py-4 font-bold text-white transition hover:bg-red-dark">
                See Full Coverage Area <i className="fa-solid fa-arrow-right ml-2"></i>
              </a>
            </div>
            <div className="fade-up">
              <Image
                src="/images/car-towing.webp"
                alt="Recovery Dubai 24 technician attending a vehicle"
                width={2000}
                height={1333}
                className="min-h-[380px] w-full rounded-3xl object-cover shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="bg-slate-50 py-16">
          <div className="container-site">
            <div className="fade-up mx-auto mb-8 max-w-2xl text-center">
              <p className="mb-3 font-bold text-red">Find Us</p>
              <h2 className="text-3xl font-extrabold text-navy lg:text-4xl">Recovery Dubai 24 — Dubai, UAE</h2>
            </div>
            <div className="fade-up w-full overflow-hidden rounded-3xl border border-navy/10 shadow-2xl" style={{ height: "420px" }}>
              <iframe
                src={DUBAI_MAP_SRC}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Recovery Dubai 24 Location"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-parallax-bg py-24 text-center text-white">
          <div className="container-site fade-up">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-red/40 bg-red/20 px-5 py-2 text-sm font-bold text-red">
              <i className="fa-solid fa-triangle-exclamation"></i> Stuck? Need Recovery Now?
            </p>
            <h2 className="mb-5 text-3xl font-extrabold lg:text-5xl">We Are Ready to Help</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
              Call Recovery Dubai 24 or message us on WhatsApp for immediate roadside assistance across Dubai.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a href="tel:+971555794974" className="btn-glow rounded-full bg-red px-8 py-4 font-bold text-white transition">
                <i className="fa-solid fa-phone mr-2"></i>Call +971 55 579 4974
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
