import { memo } from 'react';

const Footer = memo(function Footer() {
  return (
    <footer id="contact-section" className="bg-[#0A0A0A] text-white w-full">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12">
        <div className="py-5 md:py-6 border-t border-white/10 flex justify-center items-center text-center">
          <div className="font-mono text-[10px] md:text-xs text-white/65 uppercase tracking-[0.14em] md:tracking-[0.2em] text-center">
            &copy; {new Date().getFullYear()} MUHAMMAD HABIBURRAHMAN AL-ARIF |{' '}
            <a href="mailto:habibmas2007@gmail.com" className="hover:text-cyan-400 transition-colors">
              habibmas2007@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
