import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { services } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { Header } from "../atoms/Header";
import { useLanguage } from "../../i18n/LanguageContext";

interface IServiceCard {
  index: number;
  id: string;
  icon: string;
}

const ServiceCard: React.FC<IServiceCard> = ({ index, id, icon }) => {
  const { t } = useLanguage();

  return (
    <Tilt
      glareEnable
      tiltEnable
      tiltMaxAngleX={30}
      tiltMaxAngleY={30}
      glareColor="#aaa6c3"
      className="h-full"
    >
      <motion.div
        variants={fadeIn("right", "spring", index * 0.15, 0.75)}
        className="green-pink-gradient shadow-card h-full rounded-[20px] p-[1px]"
      >
        <div className="bg-tertiary flex h-full min-h-[310px] flex-col items-center justify-center gap-5 rounded-[20px] px-5 py-8">
          <img src={icon} alt="" className="h-16 w-16 object-contain" />
          <h3 className="text-center text-[19px] font-bold leading-6 text-white">
            {t(`services.${id}.title`) as string}
          </h3>
          <p className="text-secondary text-center text-[13px] leading-5">
            {t(`services.${id}.description`) as string}
          </p>
        </div>
      </motion.div>
    </Tilt>
  );
};

const About = () => {
  const { t } = useLanguage();
  
  return (
    <>
      <Header 
        useMotion={true} 
        p={t("about.subtitle") as string}
        h2={t("about.title") as string}
      />

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="text-secondary mt-4 max-w-3xl text-[17px] leading-[30px]"
      >
        {t("about.content") as string}
      </motion.p>

      <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {services.map((service, index) => (
          <ServiceCard key={service.id} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
