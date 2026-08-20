import type { ReactNode } from "react";
import {
  HiOutlineShieldCheck,
  HiOutlineLightBulb,
  HiOutlineKey,
  HiOutlineLockClosed,
  HiOutlineHome,
  HiOutlineVideoCamera,
  HiOutlineWifi,
  HiOutlineBolt,
  HiOutlineWrenchScrewdriver,
  HiOutlineSpeakerWave,
  HiOutlineTv,
  HiOutlineMusicalNote,
  HiOutlinePaintBrush,
  HiOutlineSparkles,
  HiOutlineBuildingOffice2,
  HiOutlineCog6Tooth,
} from "react-icons/hi2";
import { FaSnowflake, FaFaucet, FaWater, FaPaintRoller } from "react-icons/fa";

export const serviceIconMap: Record<string, ReactNode> = {
  // 7 Core Services
  cctv: <HiOutlineVideoCamera />,
  lighting: <HiOutlineLightBulb />,
  access: <HiOutlineLockClosed />,
  automation: <HiOutlineHome />,
  ac: <FaSnowflake />,
  "audio-video": <HiOutlineSpeakerWave />,
  maintenance: <HiOutlineWrenchScrewdriver />,

  // Aliases & legacy keys
  video: <HiOutlineVideoCamera />,
  light: <HiOutlineLightBulb />,
  lock: <HiOutlineLockClosed />,
  key: <HiOutlineKey />,
  home: <HiOutlineHome />,
  wifi: <HiOutlineWifi />,
  bolt: <HiOutlineBolt />,
  snow: <FaSnowflake />,
  music: <HiOutlineMusicalNote />,
  tv: <HiOutlineTv />,
  faucet: <FaFaucet />,
  tools: <HiOutlineWrenchScrewdriver />,
  paint: <FaPaintRoller />,
  tank: <FaWater />,
  water: <FaWater />,
  improvements: <HiOutlineBuildingOffice2 />,
  shield: <HiOutlineShieldCheck />,
  sparkles: <HiOutlineSparkles />,
  gear: <HiOutlineCog6Tooth />,
};

export const iconByKey = (key: string): ReactNode => {
  return serviceIconMap[key] ?? <HiOutlineWrenchScrewdriver />;
};
