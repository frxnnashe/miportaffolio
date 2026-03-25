import { navLinks } from "../../constants";
import { config } from "../../constants/config";
import { useLanguage } from "../../i18n/LanguageContext";

const Footer = () => {
  const { t, language } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-tertiary w-full border-t border-white/10 px-6 py-12 sm:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8">
        {/* Navigation Links */}
        <nav className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-secondary hover:text-white cursor-pointer text-[16px] font-medium transition-colors duration-200"
            >
              {t(`nav.${link.id}`) as string}
            </button>
          ))}
        </nav>

        {/* Contact Info */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
          <a
            href={`mailto:${config.html.email}`}
            className="text-secondary hover:text-white text-[16px] transition-colors duration-200"
          >
            {config.html.email}
          </a>
          <span className="hidden text-white/30 sm:block">|</span>
          <a
            href="https://wa.me/543541221485"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:text-white text-[16px] transition-colors duration-200"
          >
            +54 3541 221485
          </a>
        </div>

        {/* Divider */}
        <div className="h-px w-full max-w-md bg-white/10" />

        {/* Copyright */}
        <p className="text-secondary text-center text-[14px]">
          © {currentYear} {config.html.fullName}. {t("footer.rights") as string}.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
