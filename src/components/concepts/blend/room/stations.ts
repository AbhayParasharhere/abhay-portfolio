import { BUILDING, SECTIONS, STORY, WORK, CONTACT } from "../../copy";

export type StationId =
  | "dashboard"
  | "alerts"
  | "agent"
  | "erd"
  | "training"
  | "poster"
  | "experience"
  | "contact"
  | "about";

export const STATION_IDS: StationId[] = ["dashboard", "alerts", "agent", "erd", "training", "poster", "experience", "contact", "about"];

export const STATION_NAME: Record<StationId, string> = {
  dashboard: STORY.section,
  alerts: "Alerts",
  agent: BUILDING.items[1].name,
  erd: WORK[0].title,
  training: WORK[1].title,
  poster: WORK[2].title,
  experience: SECTIONS.experience,
  contact: CONTACT.title,
  about: SECTIONS.about,
};

/** Objects that animate something the real product does are labelled as illustrations. */
export const IS_ILLUSTRATION: Record<StationId, boolean> = {
  dashboard: false,
  alerts: true,
  agent: true,
  erd: true,
  training: false,
  poster: false,
  experience: false,
  contact: false,
  about: false,
};
