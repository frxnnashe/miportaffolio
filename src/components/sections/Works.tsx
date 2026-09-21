import { useState } from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { projects } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { Header } from "../atoms/Header";
import { TProject } from "../../types";
import { useLanguage } from "../../i18n/LanguageContext";

type ActiveImage = {
  src: string;
  alt: string;
} | null;

const ProjectCard: React.FC<
  { index: number; onImageOpen: (image: ActiveImage) => void } & TProject
> = ({
  index,
  name,
  description,
  tags,
  images,
  image,
  projectUrl,
  isPrivate,
  onImageOpen,
}) => {
  const { t } = useLanguage();
  const projectImages = images && images.length > 0 ? images : [image];

  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.3, 0.5)}
      className="w-full"
    >
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-[28px] font-bold text-white">{name}</h3>
          <div className="flex flex-wrap gap-2">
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projectImages.map((img, imgIndex) => (
          <motion.button
            key={img}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: imgIndex * 0.1 }}
            className="group relative aspect-video overflow-hidden rounded-xl bg-tertiary text-left"
            onClick={() =>
              onImageOpen({
                src: img,
                alt: `${name} - captura ${imgIndex + 1}`,
              })
            }
            aria-label={`${t("works.openImage") as string}: ${name}`}
          >
            <img
              src={img}
              alt={`${name} captura ${imgIndex + 1}`}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="absolute bottom-4 left-4 rounded-full bg-black/70 px-4 py-2 text-[13px] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {t("works.openImage") as string}
            </span>
          </motion.button>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        {projectUrl && !isPrivate ? (
          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] text-secondary transition-colors duration-200 hover:text-white"
          >
            {t("works.viewProject") as string}
          </a>
        ) : (
          <span className="text-[14px] text-secondary">
            {t("works.privateProject") as string}
          </span>
        )}
      </div>
    </motion.div>
  );
};

const Works = () => {
  const { t } = useLanguage();
  const [activeImage, setActiveImage] = useState<ActiveImage>(null);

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
          <ProjectCard
            key={project.name}
            index={index}
            onImageOpen={setActiveImage}
            {...project}
          />
        ))}
      </div>

      {activeImage ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveImage(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-black"
            onClick={() => setActiveImage(null)}
          >
            {t("works.closeImage") as string}
          </button>
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            className="max-h-[88vh] max-w-[95vw] rounded-lg object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </>
  );
};

export default SectionWrapper(Works, "");
