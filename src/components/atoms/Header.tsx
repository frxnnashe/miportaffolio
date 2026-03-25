import React from "react";
import { motion } from "framer-motion";

import { styles } from "../../constants/styles";
import { textVariant } from "../../utils/motion";

interface IHeader {
  useMotion: boolean;
  p: string;
  h2: string;
  content?: string;
}

export const Header: React.FC<IHeader> = ({ useMotion, p, h2, content }) => {
  const Content = () => (
    <>
      <p className={styles.sectionSubText}>{p}</p>
      <h2 className={styles.sectionHeadText}>{h2}</h2>
      {content && (
        <p className="text-secondary mt-4 max-w-3xl text-[17px] leading-[30px]">
          {content}
        </p>
      )}
    </>
  );

  return useMotion === true ? (
    <motion.div variants={textVariant()}>
      <Content />
    </motion.div>
  ) : (
    <Content />
  );
};
