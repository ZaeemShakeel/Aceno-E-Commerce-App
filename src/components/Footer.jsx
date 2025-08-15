import React from "react";
import paymentLogo from "../assets/payment-logo.png";

function Footer() {
  const footerData = [
    {
      title: "Shop",
      links: ["Men", "Accessories", "New arrivals", "Modern", "Women"],
    },
    {
      title: "Information",
      links: ["Register", "Login", "My Cart", "Wishlist", "Product Compare"],
    },
    {
      title: "About",
      links: ["Our Store", "Blog", "About", "FAQs", "Contact"],
    },
    {
      title: "Services",
      links: [
        "Order history",
        "Privacy Policy",
        "Refund Policy",
        "Shipping Policy",
        "Terms of Service",
      ],
    },
  ];

  return (
    <footer className="bg-neutral-100">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
          {/* Contact Section */}
          <div>
            <h6 className="mb-4 font-semibold uppercase">Contact</h6>
            <p className="mb-4 flex items-center gap-2">
              <i className="fa-solid fa-location-dot"></i>
              New York, NY 10012, US
            </p>
            <p className="mb-4 flex items-center gap-2">
              <i className="fa-solid fa-phone"></i>+ 01 234 567 88
            </p>
            <p className="mb-4 flex items-center gap-2">
              <i className="fa-solid fa-envelope"></i>
              info@example.com
            </p>
          </div>

          {/* Dynamic Links */}
          {footerData.map((section, index) => (
            <div key={index}>
              <h6 className="mb-4 font-semibold uppercase">{section.title}</h6>
              {section.links.map((link, idx) => (
                <p key={idx} className="mb-2">
                  <a
                    href="#"
                    className="text-neutral-600 hover:text-black transition"
                  >
                    {link}
                  </a>
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <img src={paymentLogo} alt="payments" className="w-40" />
          <span className="text-center md:text-left text-sm">
            Copyright © <b>ACENO</b>. by{" "}
            <a href="http://zaeemshakeel.netlify.app/" target="blank">
              <b>Zaeem Shakeel</b>
            </a>{" "}
            All rights reserved.
          </span>
          <div className="flex gap-2">
            <select
              name="Currency"
              className="border rounded px-2 py-1 text-sm"
            >
              <option value="">$ - USD</option>
            </select>
            <select
              name="Language"
              className="border rounded px-2 py-1 text-sm"
            >
              <option value="">English</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
