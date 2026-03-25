import { motion } from "framer-motion";
import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";
import { textVariant } from "../../utils/motion";
import { styles } from "../../constants/styles";
import { useLanguage } from "../../i18n/LanguageContext";

// Tech name styles with different gradient colors
const getTechStyle = (name: string): string => {
  const techStyles: Record<string, string> = {
    HTML: "from-orange-500 to-red-500",
    CSS: "from-blue-400 to-blue-600",
    Java: "from-red-500 to-orange-600",
    React: "from-cyan-400 to-blue-500",
    Vue: "from-green-400 to-emerald-600",
    Firebase: "from-yellow-400 to-orange-500",
    MongoDB: "from-green-500 to-emerald-700",
  };
  return techStyles[name] || "from-purple-400 to-pink-500";
};

const Tech = () => {
  const { t } = useLanguage();
  
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>{t("tech.subtitle") as string}</p>
        <h2 className={styles.sectionHeadText}>{t("tech.title") as string}</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mt-16 flex flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8"
      >
        {technologies.map((technology, index) => (
          <motion.div
            key={technology.name}
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: index * 0.1,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.1,
              transition: { duration: 0.2 },
            }}
            className="group relative cursor-default"
          >
            {/* Glow effect */}
            <div
              className={`absolute inset-0 rounded-xl bg-gradient-to-r ${getTechStyle(
                technology.name
              )} opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-40`}
            />

            {/* Card */}
            <div className="relative flex min-h-[80px] min-w-[100px] items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10 sm:min-h-[90px] sm:min-w-[120px] sm:px-6 sm:py-4">
              <span
                className={`bg-gradient-to-r ${getTechStyle(
                  technology.name
                )} bg-clip-text text-center text-sm font-bold text-transparent sm:text-base md:text-lg`}
              >
                {technology.name}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </>
  );
};

export default SectionWrapper(Tech, "");
