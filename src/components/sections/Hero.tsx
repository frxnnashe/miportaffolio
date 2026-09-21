import { motion } from "framer-motion";

import { styles } from "../../constants/styles";
import { config } from "../../constants/config";
import { useLanguage } from "../../i18n/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative mx-auto min-h-[720px] w-full overflow-hidden sm:min-h-[640px] lg:h-[70vh] lg:min-h-[620px]">
      <div
        className={`mx-auto flex min-h-[720px] max-w-7xl flex-col items-center justify-center gap-10 pb-28 pt-36 sm:min-h-[640px] lg:h-full lg:min-h-[620px] lg:flex-row lg:justify-between lg:gap-12 lg:pb-24 lg:pt-28 ${styles.paddingX}`}
      >
        <div className="z-10 flex w-full items-start gap-5 lg:max-w-[58%]">
          <div className="mt-5 flex flex-col items-center justify-center">
            <div className="h-5 w-5 rounded-full bg-[#3da9fc]" />
            <div className="gjr-gradient h-40 w-1 sm:h-80" />
          </div>

          <div>
            <h1 className={`${styles.heroHeadText} text-white`}>
              {t("hero.greeting") as string}{" "}
              <span className="text-[#3da9fc]">{config.hero.name}</span>
            </h1>
            <p className={`${styles.heroSubText} text-white-100 mt-2`}>
              {t("hero.role1") as string} <br className="hidden sm:block" />
              {t("hero.role2") as string}
            </p>
          </div>
        </div>

        <div className="z-10 flex w-full max-w-[460px] items-center justify-center rounded-[28px] bg-[#f5f7fb] p-6 shadow-[0_24px_72px_rgba(0,0,0,0.28)] sm:p-8 lg:w-[40%]">
          <img
            src="/gjr-logo.png"
            alt="Logo de GJR Desarrollos"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>

      <div className="absolute bottom-8 flex w-full items-center justify-center">
        <a href="#about">
          <div className="border-secondary flex h-[64px] w-[35px] items-start justify-center rounded-3xl border-4 p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="bg-secondary mb-1 h-3 w-3 rounded-full"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
