import { Github, Linkedin, Instagram, Mail } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/prof7turtle/Project-BinaryBrains", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/company/binarybrains-dit", label: "LinkedIn" },
    { icon: Instagram, href: "https://instagram.com/binarybrains.dit", label: "Instagram" },
    { icon: Mail, href: "mailto:binarybrains.dit@gmail.com", label: "Email" },
  ];

  return (
    <footer className="bg-[#000] text-white">
      <div className="mx-auto w-full max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Row 1 */}
        <div className="flex flex-col gap-5 pb-7 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display text-2xl font-bold leading-none text-[#F87216]">
            BinaryBrains
          </span>

          <div className="flex flex-wrap gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#222] text-white transition-colors hover:bg-[#333]"
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#333]" />

        {/* Row 2 */}
        <div className="flex flex-col gap-4 pt-6 text-sm text-[#D4D4D4] lg:flex-row lg:items-center lg:justify-between">
          <span>Copyright 2026 BinaryBrains DIT. All rights reserved.</span>

          <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-1 lg:justify-end">
            <span>DIT Pune, Maharashtra, India</span>
            <a
              href="mailto:binarybrains.dit@gmail.com"
              className="transition-colors hover:text-white"
            >
              binarybrains.dit@gmail.com
            </a>
            <a
              href="mailto:23510628.dit@dypvp.edu.in"
              className="transition-colors hover:text-white"
            >
              23510628.dit@dypvp.edu.in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;