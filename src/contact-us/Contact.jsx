import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle, Facebook, Instagram, Twitter, Navigation } from 'lucide-react';
import SEO from '../components/SEO';


const LAT = 31.5759;
const LNG = 74.3273;
const ADDRESS_LABEL = "S.S Safety Solutions, 47 Brandreth Road near UBL Bank, Lahore, Pakistan";


const GMAPS_NAVIGATE = `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}&travelmode=driving`;


const MAP_EMBED = `https://maps.google.com/maps?q=${LAT},${LNG}&hl=en&z=18&output=embed`;

function Contact() {
  const siteUrl = "https://sssafetysolutions.pk";
  const contactUrl = `${siteUrl}/contact`;

  const breadcrumbs = [
    { name: "Home", url: siteUrl },
    { name: "Contact Us", url: contactUrl }
  ];

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact SS Safety Solutions",
    "description": "Get in touch with SS Safety Solutions for premium safety equipment inquiries. Call, email, or visit us in Pakistan.",
    "url": contactUrl,
    "publisher": {
      "@type": "Organization",
      "name": "SS Safety Solutions"
    }
  };

  return (
    <>
      <SEO
        title="Contact Us | SS Safety Solutions - Safety Equipment Pakistan"
        description="Get in touch with SS Safety Solutions for premium safety equipment inquiries. Call us at +92 334 7616779 or email info@sssafetysolutions.com. Nationwide delivery in Pakistan."
        keywords="contact SS Safety Solutions, safety equipment Pakistan, fire fighting equipment contact, PPE supplier Pakistan, safety gear inquiry"
        url={contactUrl}
        image={`${siteUrl}/contact-og.jpg`}
        type="website"
        breadcrumbs={breadcrumbs}
        schema={[contactSchema]}
      />

      {}
      <section className="relative py-24 md:py-36 overflow-hidden bg-gradient-to-br from-gray-900 via-red-900/40 to-gray-900">
        <div className="absolute inset-0 bg-black/50" />
        <img
          src="https://images.sssafetysolutions.pk/images/external/0b6510ed59ec-brave-firefighter-battling-flames-in-smo.jpg"
          alt="Brave Firefighters in Action"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-7xl font-extrabold text-white uppercase tracking-wider mb-8 drop-shadow-2xl"
          >
            Contact <span className="text-orange-500">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed drop-shadow-lg"
          >
            We're here to assist you with expert safety solutions. Get in touch today.
          </motion.p>
        </div>
      </section>

      {}
      <section className="py-20 md:py-28 bg-gradient-to-br from-gray-50 via-red-50/30 to-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold text-center text-red-800 uppercase tracking-wider mb-16"
          >
            Get in Touch
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

            {}
            <div className="space-y-8">

              {}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition"
              >
                <div className="flex items-center gap-4 mb-4">
                  <MapPin className="w-10 h-10 text-red-700 shrink-0" />
                  <h3 className="text-2xl font-bold text-red-700">Our Location</h3>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  S.S SAFETY SOLUTIONS<br />
                  47 Brandreth Road, near UBL Bank<br />
                  Lahore, Pakistan
                </p>

                {}
                <a
                  href={GMAPS_NAVIGATE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-red-700 hover:bg-red-800 active:scale-95 text-white font-bold text-base px-6 py-3 rounded-xl shadow-md transition-all duration-200"
                >
                  <Navigation className="w-5 h-5" />
                  Get Directions on Google Maps
                </a>
              </motion.div>

              {}
              <div className="grid sm:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="bg-white rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition"
                >
                  <Phone className="w-12 h-12 text-red-700 mx-auto mb-4" />
                  <a
                    href="tel:+923347616779"
                    className="text-xl font-bold text-gray-800 hover:text-red-700 transition"
                  >
                    +92 334 7616779
                  </a>
                  <p className="text-gray-600 mt-1">Call us anytime</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  className="bg-white rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition"
                >
                  <Mail className="w-12 h-12 text-red-700 mx-auto mb-4" />
                  <a
                    href="mailto:info@sssafety.in"
                    className="text-xl font-bold text-gray-800 hover:text-red-700 transition break-all"
                  >
                    info@sssafety.in
                  </a>
                  <p className="text-gray-600 mt-1">24/7 Email Support</p>
                </motion.div>
              </div>

              {}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="bg-white rounded-2xl shadow-xl p-8 text-center"
              >
                <Clock className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-red-700 mb-3">Working Hours</h3>
                <p className="text-lg text-gray-700">
                  Monday – Saturday: 9:00 AM – 7:00 PM<br />
                  Sunday: Closed
                </p>
              </motion.div>
            </div>

            {}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-8"
            >
              {



}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                {}
                <div className="relative">
                  <div className="relative pt-[75%]">
                    <iframe
                      className="absolute top-0 left-0 w-full h-full"
                      src={MAP_EMBED}
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="SS Safety Solutions Location — Brandreth Road, Lahore"
                    />
                  </div>

                  {}
                  <div className="flex items-center justify-between gap-3 px-4 py-3 bg-gray-50 border-t border-gray-200">
                    <div className="flex items-center gap-2 min-w-0">
                      <MapPin className="w-4 h-4 text-red-700 shrink-0" />
                      <span className="text-xs text-gray-600 truncate">47 Brandreth Rd, near UBL Bank, Lahore</span>
                    </div>
                    <a
                      href={GMAPS_NAVIGATE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1.5 bg-red-700 hover:bg-red-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      Open Maps
                    </a>
                  </div>
                </div>
              </div>

              {}
              <div className="grid grid-cols-2 gap-6">
                <img
                  src="https://images.sssafetysolutions.pk/images/external/213cf707ab23-aie-fire-exit-fire-safety-system-adobest.webp"
                  alt="Our Safety Store"
                  loading="lazy"
                  decoding="async"
                  className="rounded-xl shadow-xl object-cover h-56 w-full hover:scale-105 transition"
                />
                <img
                  src="https://images.sssafetysolutions.pk/images/external/540159d6ffac-fire-team-sitting-unfirom-occupation-saf.jpg"
                  alt="Our Team"
                  loading="lazy"
                  decoding="async"
                  className="rounded-xl shadow-xl object-cover h-56 w-full hover:scale-105 transition"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {}
      <section className="py-16 md:py-20 bg-gradient-to-br from-red-700 to-orange-700 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-extrabold uppercase tracking-wider mb-10"
          >
            Connect With Us
          </motion.h2>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
            {}
            <motion.a
              href="https://wa.me/923347616779?text=Hi%20I%20am%20Mr.%20Sufyan%20from%20S.S%20Safety%20Solutions.%20How%20can%20I%20help%20you?"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-4 bg-green-600 hover:bg-green-700 px-8 py-5 rounded-full font-bold text-xl shadow-xl transition-all duration-300"
            >
              <MessageCircle className="w-10 h-10" />
              Chat on WhatsApp
            </motion.a>

            {}
            <div className="flex gap-6">
              <motion.a
                href="#"
                whileHover={{ scale: 1.2 }}
                className="p-4 bg-white/20 rounded-full hover:bg-white/30 transition"
              >
                <Facebook className="w-8 h-8" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2 }}
                className="p-4 bg-white/20 rounded-full hover:bg-white/30 transition"
              >
                <Instagram className="w-8 h-8" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2 }}
                className="p-4 bg-white/20 rounded-full hover:bg-white/30 transition"
              >
                <Twitter className="w-8 h-8" />
              </motion.a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;