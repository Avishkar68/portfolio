import * as Tooltip from "@radix-ui/react-tooltip";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaReact, FaGlobe } from "react-icons/fa";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTailwindcss,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiSocketdotio,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiOracle,
  SiTensorflow,
  SiGit,
  SiGithub,
  SiGitlab,
  SiBitbucket,
  SiVercel,
} from "react-icons/si";
import { FiLink2, FiMail, FiServer } from "react-icons/fi";

const ICON_MAP = {
  react: FaReact,
  nextjs: SiNextdotjs,
  javascript: SiJavascript,
  tailwindcss: SiTailwindcss,
  html5: SiHtml5,
  css3: SiCss3,
  nodejs: SiNodedotjs,
  express: SiExpress,
  api: FiServer,
  socketio: SiSocketdotio,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  redis: SiRedis,
  oracle: SiOracle,
  tensorflow: SiTensorflow,
  webhook: FiLink2,
  cheerio: FaGlobe,
  emailjs: FiMail,
  git: SiGit,
  github: SiGithub,
  gitlab: SiGitlab,
  bitbucket: SiBitbucket,
  vercel: SiVercel,
};

const SCALE = 1.65;
const DISTANCE = 95;
const SPRING = {
  mass: 0.12,
  stiffness: 200,
  damping: 16,
};

function DockItem({ mouseX, item }) {
  const ref = useRef(null);
  const Icon = ICON_MAP[item.iconKey] || FiServer;

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const scaleRaw = useTransform(
    distance,
    [-DISTANCE, 0, DISTANCE],
    [1, SCALE, 1]
  );
  const scale = useSpring(scaleRaw, SPRING);

  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <motion.button
          ref={ref}
          type="button"
          style={{ scale }}
          className="group relative flex h-11 w-11 origin-bottom items-center justify-center rounded-sm border border-border bg-bg text-muted transition-colors hover:border-accent hover:text-ink focus-visible:border-accent focus-visible:text-ink"
          aria-label={item.name}
        >
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </motion.button>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content
          side="top"
          sideOffset={10}
          className="z-50 border border-border bg-surface-elevated px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink shadow-xl"
        >
          {item.name}
          <Tooltip.Arrow className="fill-border" />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

const TechDock = ({ items }) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <Tooltip.Provider delayDuration={60}>
      {/* Desktop interactive magnification dock */}
      <motion.div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="hidden items-end gap-2.5 sm:flex"
      >
        {items.map((item) => (
          <DockItem key={item.name} mouseX={mouseX} item={item} />
        ))}
      </motion.div>

      {/* Mobile clean monochrome list */}
      <div className="flex flex-wrap gap-2 sm:hidden">
        {items.map((item) => {
          const Icon = ICON_MAP[item.iconKey] || FiServer;
          return (
            <span
              key={item.name}
              className="inline-flex items-center gap-2 border border-border bg-bg px-3 py-2 text-xs text-muted"
            >
              <Icon className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
              {item.name}
            </span>
          );
        })}
      </div>
    </Tooltip.Provider>
  );
};

export default TechDock;
