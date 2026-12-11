import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

export const portfolioEase = CustomEase.create(
  "portfolioEase",
  "M0,0 C0.22,1 0.36,1 1,1"
);
