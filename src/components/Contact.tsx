"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const contactDetails = [
  {
    icon: Phone,
    label: "Call Us 24/7",
    values: ["+211 927 252 571", "+211 987 252 571"],
    href: "tel:+211927252571",
  },
  {
    icon: Mail,
    label: "Email Us",
    values: ["contact@medwastesolutions.com"],
    href: "mailto:contact@medwastesolutions.com",
  },
  {
    icon: MapPin,
    label: "Our Location",
    values: ["Juba, South Sudan"],
    href: "#",
  },
  {
    icon: Clock,
    label: "Availability",
    values: ["24 / 7 — 365 days a year"],
    href: "#",
  },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    facility: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production connect to an API endpoint; for now simulate success
    setSubmitted(true);
  };

  return (
    <div className="bg-brand-bg">
      {/* Contact Layout */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

            {/* Left: Info */}
            <div className="flex flex-col">
              <ScrollReveal direction="left">
                <p className="text-slate-400 font-medium tracking-[0.3em] uppercase text-xs mb-6">
                  Reach Out
                </p>
                <h2 className="font-heading text-5xl md:text-6xl font-light text-slate-900 leading-none tracking-tight mb-8">
                  Let&apos;s start a <br />
                  <span className="text-brand-teal font-medium">conversation.</span>
                </h2>
                <p className="text-lg text-slate-500 font-light leading-relaxed mb-12 max-w-md">
                  Whether you&apos;re a hospital, clinic, or laboratory — our team is ready to build a
                  tailored medical waste management plan for your facility.
                </p>
              </ScrollReveal>

              <div className="space-y-6">
                {contactDetails.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <ScrollReveal key={index} direction="left" delay={index * 0.08}>
                      <a
                        href={item.href}
                        className="group flex items-center gap-5 p-5 rounded-2xl bg-brand-bg hover:bg-brand-teal/5 border border-transparent hover:border-brand-teal/20 transition-all duration-300"
                      >
                        <div className="w-12 h-12 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center flex-shrink-0 group-hover:bg-brand-teal group-hover:text-white transition-all duration-300">
                          <Icon size={20} />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-slate-400 tracking-widest uppercase mb-1">
                            {item.label}
                          </p>
                          {item.values.map((val, i) => (
                            <p key={i} className="text-slate-800 font-medium">
                              {val}
                            </p>
                          ))}
                        </div>
                      </a>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>

            {/* Right: Form */}
            <ScrollReveal direction="right">
              <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl shadow-slate-200/60 border border-slate-100">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-16">
                    <div className="w-20 h-20 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mb-6">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 className="font-heading text-3xl font-light text-slate-900 mb-4">
                      Message Sent!
                    </h3>
                    <p className="text-slate-500 font-light max-w-xs">
                      Thank you for reaching out. Our team will contact you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <>
                    <h3 className="font-heading text-2xl font-medium text-slate-900 mb-8">
                      Send Us a Message
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="name" className="block text-xs font-medium text-slate-500 tracking-widest uppercase mb-2">
                            Full Name *
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={formState.name}
                            onChange={handleChange}
                            placeholder="Dr. Jane Doe"
                            className="w-full px-4 py-3 rounded-xl bg-brand-bg border border-slate-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none text-slate-800 placeholder:text-slate-400 transition-all text-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="facility" className="block text-xs font-medium text-slate-500 tracking-widest uppercase mb-2">
                            Facility Name *
                          </label>
                          <input
                            id="facility"
                            name="facility"
                            type="text"
                            required
                            value={formState.facility}
                            onChange={handleChange}
                            placeholder="City General Hospital"
                            className="w-full px-4 py-3 rounded-xl bg-brand-bg border border-slate-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none text-slate-800 placeholder:text-slate-400 transition-all text-sm"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="email" className="block text-xs font-medium text-slate-500 tracking-widest uppercase mb-2">
                            Email Address *
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formState.email}
                            onChange={handleChange}
                            placeholder="you@hospital.com"
                            className="w-full px-4 py-3 rounded-xl bg-brand-bg border border-slate-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none text-slate-800 placeholder:text-slate-400 transition-all text-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-xs font-medium text-slate-500 tracking-widest uppercase mb-2">
                            Phone Number
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formState.phone}
                            onChange={handleChange}
                            placeholder="+211 ..."
                            className="w-full px-4 py-3 rounded-xl bg-brand-bg border border-slate-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none text-slate-800 placeholder:text-slate-400 transition-all text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="message" className="block text-xs font-medium text-slate-500 tracking-widest uppercase mb-2">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={formState.message}
                          onChange={handleChange}
                          placeholder="Tell us about your facility's waste management needs..."
                          className="w-full px-4 py-3 rounded-xl bg-brand-bg border border-slate-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none text-slate-800 placeholder:text-slate-400 transition-all text-sm resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="group w-full flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 hover:bg-brand-teal text-white font-medium rounded-full transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
                      >
                        <span>Send Message</span>
                        <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                          <ArrowRight size={14} />
                        </div>
                      </button>
                    </form>
                  </>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
