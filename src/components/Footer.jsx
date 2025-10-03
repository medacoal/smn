import React from "react";
import { Facebook, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="max-w-6xl mx-auto px-6 py-10 text-sm text-gray-600 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Company Info */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-2">SMN TECH AND ENGINEERING MULTISERVICE LIMITED</h4>
          <p>5 Ibironke Adewusi Street, Off AIT Road</p>
          <p>Lagos, Nigeria</p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Contact Us</h4>
          <p>Email: <a href="mailto:HGDFG@gmail.com" className="hover:text-smnPurple">smntech.eng.limited2024@gmail.com</a></p>
          <p>Phone: <a href="tel:+2348031234567" className="hover:text-smnPurple">+234 913 1942 445</a> <a href="" className="hover:text-smnPurple"></a></p>
        </div>

        {/* Socials */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Follow Us</h4>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-smnPurple">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-smnPurple">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-smnPurple">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="border-t py-4 text-center text-gray-500 text-xs">
        © {new Date().getFullYear()} SMN TECH AND ENGINEERING MULTISERVICE LIMITED. All rights reserved.
      </div>
    </footer>
  );
}
