import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1e3a5f] text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/logo.png"
                alt="CareFax PRO"
                width={40}
                height={40}
                className="object-contain brightness-0 invert"
              />
              <span className="text-xl font-bold">CareFax PRO</span>
            </div>
            <p className="text-white/70 mb-4 max-w-sm">
              Smart caregiver verification system. Protect your agency and clients
              with comprehensive background checks and professional networking.
            </p>
            <a
              href="https://carefax.net"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f5a623] hover:underline font-medium"
            >
              Visit CareFax.net →
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/login" className="text-white/70 hover:text-white transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-white/70 hover:text-white transition-colors">
                  Register Agency
                </Link>
              </li>
              <li>
                <Link href="/caregivers" className="text-white/70 hover:text-white transition-colors">
                  Caregiver Network
                </Link>
              </li>
              <li>
                <Link href="/dashboard/plans" className="text-white/70 hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-white/70">
              <li>support@carefax.net</li>
              <li>(305) 555-0100</li>
              <li>Miami, FL 33101</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © {currentYear} CareFax PRO. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/50">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              HIPAA Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
