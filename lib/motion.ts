import { Variants } from "framer-motion";

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: .6,
    },
  },
};

export const stagger: Variants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: .15,
    },
  },
};