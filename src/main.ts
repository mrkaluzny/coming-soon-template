import "./style.css";
import svg0 from "../comingsoon-svg/Coming Soon.svg?raw";
import svg1 from "../comingsoon-svg/Coming Soon-1.svg?raw";
import svg2 from "../comingsoon-svg/Coming Soon-2.svg?raw";
import svg3 from "../comingsoon-svg/Coming Soon-3.svg?raw";
import svg4 from "../comingsoon-svg/Coming Soon-4.svg?raw";

const svgs = [svg0, svg1, svg2, svg3, svg4];

const i18n = {
  en: { tagline: "Something new is on the way" },
  pl: { tagline: "Coś nowego nadchodzi" },
};

function prepareSvg(svg: string): string {
  return svg
    .replace(/fill="white"/g, 'fill="currentColor"')
    .replace(/ width="\d+"/, "")
    .replace(/ height="\d+"/, "");
}

function init() {
  const container = document.getElementById("svg-container");
  if (!container) return;

  // Inject SVGs with staggered animation delays
  svgs.forEach((raw, i) => {
    const div = document.createElement("div");
    div.className = "svg-frame";
    div.innerHTML = prepareSvg(raw);
    // 3s cycle / 5 SVGs = 0.6s per slot
    div.style.animationDelay = `${-i * 0.6}s`;
    container.appendChild(div);
  });

  // i18n
  const lang = __LANGUAGE__ === "pl" ? "pl" : "en";
  const strings = i18n[lang];

  document.documentElement.lang = lang;

  const tagline = document.getElementById("tagline");
  if (tagline) tagline.textContent = strings.tagline;


}

init();
