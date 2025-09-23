'use client';

import React from 'react';

function Contact() {

  return (
    <section id="contact" className="pt-16 px-2 sm:px-5 min-h-svh">
      <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-6">Get in touch</h2>
      <div className="max-w-3xl mx-auto">
        <p className="text-white/80 mb-8">Have a question, an opportunity, or just want to say hello? Drop a message below, I'll get back to you as soon as I can.</p>

        <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-lg p-5 sm:p-8">
          <form method="POST" action="https://formspree.io/f/xeoedpnk" className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm text-white/80 mb-1">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/10 focus:border-indigo-400 focus:outline-none px-3 py-2"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-white/80 mb-1">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/10 focus:border-indigo-400 focus:outline-none px-3 py-2"
                />
              </div>
            </div>

            {/* Subject removed per provided snippet. Add it back if needed; Formspree will capture any extra fields. */}

            <div>
              <label htmlFor="message" className="block text-sm text-white/80 mb-1">Message</label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Write your message here..."
                rows={6}
                className="w-full rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/10 focus:border-indigo-400 focus:outline-none px-3 py-2"
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-lg bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 text-white font-medium transition-colors"
              >
                Send message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
