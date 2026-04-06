"use client";

import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

function ContactForm() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_nn4dsys",
        "template_mkcmfam",
        form.current,
        "t0yYezKbfOM01xGRo"
      )
      .then(
        () => {
          alert("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.log("FAILED...", error);
          alert("Failed to send message");
        }
      );
  };

  return (
    <section className="min-h-screen bg-[#0B1120] text-white flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-4xl">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Contact Me
        </h2>

        <div className="bg-[#1E293B]/60 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-lg">

          <form ref={form} onSubmit={sendEmail} className="space-y-6">

            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                name="user_name"
                placeholder="Your Name"
                required
                className="w-full p-3 rounded-lg bg-[#0F172A] border border-white/10"
              />

              <input
                type="email"
                name="user_email"
                placeholder="Your Email"
                required
                className="w-full p-3 rounded-lg bg-[#0F172A] border border-white/10"
              />
            </div>

            <textarea
              name="message"
              rows={5}
              placeholder="Your Message"
              required
              className="w-full p-3 rounded-lg bg-[#0F172A] border border-white/10"
            ></textarea>

            <div className="text-center">
              <button
                type="submit"
                className="px-8 py-3 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] transition"
              >
                Send Message
              </button>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;