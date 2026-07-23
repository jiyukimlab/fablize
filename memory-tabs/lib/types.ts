export type EmotionKey =
  | "comfort"
  | "flutter"
  | "focus"
  | "motivation"
  | "reminisce"
  | "record";

export type Emotion = {
  key: EmotionKey;
  /** Korean label shown in the UI */
  label: string;
  /** primary spine color */
  color: string;
  /** darker shade for the spine edge / border */
  edge: string;
  /** legible ink color placed on top of the spine */
  ink: string;
  /** emoji dot used in tooltips / legend */
  dot: string;
};

/** The six "shelves" of the little pixel library. */
export const EMOTIONS: Emotion[] = [
  { key: "comfort",    label: "위로", color: "#7C9A6E", edge: "#526B47", ink: "#F3EFE1", dot: "🟢" },
  { key: "flutter",    label: "설렘", color: "#6E8FB6", edge: "#42607F", ink: "#F3EFE1", dot: "🔵" },
  { key: "focus",      label: "집중", color: "#D8B24A", edge: "#9C7C22", ink: "#3A2E0C", dot: "🟡" },
  { key: "motivation", label: "동기", color: "#C4633F", edge: "#8B3C21", ink: "#F7ECE4", dot: "🔴" },
  { key: "reminisce",  label: "회상", color: "#8E6FA6", edge: "#5E4577", ink: "#F3EFE1", dot: "🟣" },
  { key: "record",     label: "기록", color: "#9A7B4F", edge: "#6B5230", ink: "#F5EEDE", dot: "🟤" },
];

export const EMOTION_MAP: Record<EmotionKey, Emotion> = EMOTIONS.reduce(
  (acc, e) => {
    acc[e.key] = e;
    return acc;
  },
  {} as Record<EmotionKey, Emotion>,
);

export type Entry = {
  id: string;
  /** the sentence that stayed with you today */
  text: string;
  /** where it came from — book / video / free text */
  source: string;
  emotion: EmotionKey;
  /** epoch millis */
  createdAt: number;
};
