import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { projects } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { Header } from "../atoms/Header";
import { TProject } from "../../types";
import { useLanguage } from "../../i18n/LanguageContext";

const ProjectCard: React.FC<{ index: number } & TProject> = ({
  index,
  name,
  description,
  tags,
  images,
  sourceCodeLink,
}) => {
  const { t } = useLanguage();
  const projectImages = images && images.length > 0 ? images : [];
  
  return (
    <motion.div 
      variants={fadeIn("up", "spring", index * 0.3, 0.5)}
      className="w-full"
    >
      {/* Project Header */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-[28px] font-bold text-white">{name}</h3>
          <div className="flex gap-2">
            {tags.map((tag) => (
              <span key={tag.name} className={`text-[14px] ${tag.color}`}>
                #{tag.name}
              </span>
            ))}
          </div>
        </div>
        <p className="text-secondary mt-3 text-[16px] leading-[26px]">
          {description}
        </p>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projectImages.map((img, imgIndex) => (
          <motion.div
            key={imgIndex}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: imgIndex * 0.1 }}
            className="group relative aspect-video overflow-hidden rounded-xl bg-tertiary"
          >
            <img
              src={img}
              alt={`${name} screenshot ${imgIndex + 1}`}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </motion.div>
        ))}
      </div>

      {/* Link */}
      <div className="mt-6 flex justify-end">
        <a
          href={sourceCodeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[14px] text-secondary transition-colors duration-200 hover:text-white"
        >
          {t("works.viewProject") as string}
        </a>
      </div>
    </motion.div>
  );
};

const Works = () => {
  const { t } = useLanguage();
  
  return (
    <>
      <Header 
        useMotion={true} 
        p={t("works.subtitle") as string}
        h2={t("works.title") as string}
        content={t("works.content") as string}
      />

      <div className="mt-16 flex w-full flex-col gap-12">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "");
