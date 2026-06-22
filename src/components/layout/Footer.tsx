'use client';

import { motion } from 'framer-motion';

const footerLinks = {
  Studio: ['About', 'Process', 'Careers', 'Press'],
  Services: ['Websites', 'Mobile Apps', 'AI Systems', 'SaaS Platforms', 'VR Experiences'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 rounded-full bg-orange opacity-80" />
                <div className="absolute inset-1 rounded-full bg-bg" />
                <div className="absolute inset-2 rounded-full bg-orange opacity-60" />
              </div>
              <span className="text-lg font-semibold tracking-[0.18em]">TRUTUTU</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Premium product studio building digital products that move business forward.
              Websites · Apps · AI Systems · SaaS · VR.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Dribbble', 'GitHub'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-xs text-white/30 hover:text-white transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs font-medium tracking-widest text-white/30 uppercase mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} TRUTUTU Studio. All rights reserved.
          </p>
          <p className="text-white/20 text-xs mt-2 md:mt-0">
            Built with{' '}
            <span className="text-orange">♥</span>
            {' '}in Toronto, Canada
          </p>
        </div>
      </div>
    </footer>
  );
}
