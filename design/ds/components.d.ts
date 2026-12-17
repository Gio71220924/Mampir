import type * as React from 'react';

/** Interface language for the words a component writes itself. Default 'en'. */
export type MampirLang = 'en' | 'id';

/** Y2 soft pill button: ink outline, soft shadow, a shine on filled ones. One `primary` (lime) per screen at most; `danger` only for deleting for good. */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'quiet' | 'danger';
  size?: 'md' | 'sm';
}
export declare function Button(props: ButtonProps): React.ReactElement;

/** Save a place. Saved shows the pink stop on ink. */
export interface SaveToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  saved?: boolean;
  onChange?: (saved: boolean) => void;
  /** Default "Save" ("Simpan" in 'id'). */
  label?: string;
  /** Default "Saved" ("Tersimpan" in 'id'). */
  savedLabel?: string;
  size?: 'md' | 'sm';
  lang?: MampirLang;
}
export declare function SaveToggle(props: SaveToggleProps): React.ReactElement;

/** A transit mode and line, such as MRT North-South or KRL Bogor. */
export interface LineChipProps {
  /** Short mode name: "MRT", "LRT", "KRL", "TJ". */
  mode: string;
  /** Line or corridor name. */
  line?: string;
  /** The operator's own line colour from your route data. Omitted: the dot uses `text`. */
  lineColor?: string;
  /** URL of the operator's official logo. Shown in place of the dot and mode name. */
  logo?: string;
  /** Operator name for screen readers when `logo` is set. Defaults to `mode`. */
  logoAlt?: string;
  /** false for a symbol-only logo (MRT Jakarta's): the mode name then stays beside it. Default true. */
  logoHasName?: boolean;
  title?: string;
  className?: string;
}
export declare function LineChip(props: LineChipProps): React.ReactElement;

export interface RouteStep {
  title: string;
  detail?: string;
  /** How you travel from this step to the next. */
  leg?: 'walk' | 'ride';
  mode?: string;
  line?: string;
  lineColor?: string;
  logo?: string;
  logoAlt?: string;
  logoHasName?: boolean;
}
/** A route as a line with stops. The last step is the destination. */
export interface RouteStepsProps {
  steps: RouteStep[];
  /** Index of the step the person is at now; drawn as the pink stop. */
  current?: number;
  'aria-label'?: string;
  /** Sets the default aria-label: "Route" or "Rute". */
  lang?: MampirLang;
  className?: string;
}
export declare function RouteSteps(props: RouteStepsProps): React.ReactElement;

export interface PlaceAccess {
  mode: string;
  line?: string;
  lineColor?: string;
  logo?: string;
  logoAlt?: string;
  logoHasName?: boolean;
  station?: string;
  walkMinutes?: number;
}
/** A place with its nearest transit and a save toggle. */
export interface PlaceCardProps {
  name: string;
  category?: string;
  area?: string;
  image?: string;
  imageAlt?: string;
  access?: PlaceAccess;
  saved?: boolean;
  onSaveChange?: (saved: boolean) => void;
  /** Walk line and save labels: "6 min walk from Blok M" or "Jalan 6 mnt dari Blok M". */
  lang?: MampirLang;
  className?: string;
}
export declare function PlaceCard(props: PlaceCardProps): React.ReactElement;

/** The top bar of a pushed screen: a thin back arrow, the screen's name beside it on the left, one optional action. */
export interface NavBarProps {
  /** The screen's name, short. Wraps to two lines at most. Leave out on status screens whose headline is the message. */
  title?: string;
  /** Link target for back. Use this or `onBack`. */
  backHref?: string;
  onBack?: () => void;
  /** Material Symbols name. Default "arrow_back_ios_new"; "close" for a full-screen result. */
  icon?: string;
  /** Screen-reader name of the back button. Default "Back" ("Kembali" in 'id'). */
  backLabel?: string;
  /** One 44 px action, such as a map or share button. */
  right?: React.ReactNode;
  lang?: MampirLang;
  className?: string;
}
export declare function NavBar(props: NavBarProps): React.ReactElement;

/** The 6-digit sign-in code: boxes over one real input with autocomplete="one-time-code". */
export interface CodeInputProps {
  value: string;
  onChange?: (value: string) => void;
  /** Called once all digits are in: submit here, no button press needed. */
  onComplete?: (value: string) => void;
  /** default: caret on the next box. error: pink edge on every box. expired: empty and off. */
  state?: 'default' | 'error' | 'expired';
  /** Default 6. */
  length?: number;
  /** Screen-reader name. Default "6-digit code" ("Kode 6 digit" in 'id'). */
  label?: string;
  /** id of the ErrorNote that explains an error. */
  describedBy?: string;
  lang?: MampirLang;
  className?: string;
}
export declare function CodeInput(props: CodeInputProps): React.ReactElement;

/** What went wrong and what to do, placed under the thing that failed. Announced to screen readers. */
export interface ErrorNoteProps {
  children: React.ReactNode;
  /** Pass the same id to the field's aria-describedby. */
  id?: string;
  /** md (16 px) beside a main control, sm (12 px) under a form field. Default md. */
  size?: 'md' | 'sm';
  className?: string;
}
export declare function ErrorNote(props: ErrorNoteProps): React.ReactElement;

/** One die-cut sticker from the Paspor. Coffee, food, street food, drinks and park art lives in assets/Stickers. */
export interface StickerProps {
  /** The sticker art (a PNG with its own white edge). */
  src: string;
  /** The spot's name. Empty when a label beside it already says it. */
  alt?: string;
  /** Width and height in px. Default 88. */
  size?: number;
  /** Tilt in degrees. Stickers on a page sit between -9 and 9. */
  rotate?: number;
  /** The rainbow sheen: every 10th spot in an area. */
  holo?: boolean;
  /** The dashed ring while its chip (name, rotate, Peel off) is open. */
  selected?: boolean;
  /** Bigger with a deeper shadow while it is being dragged. */
  lifted?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Sticker(props: StickerProps): React.ReactElement;

export interface StickerTrayItem { id: string; src: string; name: string; isNew?: boolean }
/** Stickers earned but not stuck yet. Each slot is a button that puts the sticker on the page. */
export interface StickerTrayProps {
  items: StickerTrayItem[];
  onPick?: (id: string) => void;
  /** Default "New stickers" ("Stiker baru"); the count is added. */
  title?: string;
  /** One line on the right, e.g. "Drag to stick. Tap to see the spot." */
  hint?: string;
  /** Shown when every sticker is on the page, e.g. "All stuck. Nice." */
  emptyText?: string;
  lang?: MampirLang;
  className?: string;
}
export declare function StickerTray(props: StickerTrayProps): React.ReactElement;

export interface ToastAction { label: string; onClick?: () => void; href?: string; tone?: 'lime' | 'plain' }
/** A change that already happened, with a way back. Announced politely (role status). */
export interface ToastProps {
  children: React.ReactNode;
  /** Up to two: the forward one lime ("Open"), Undo plain. */
  actions?: ToastAction[];
  /** A 40 px picture on the left, such as the sticker just earned. */
  image?: string;
  className?: string;
}
export declare function Toast(props: ToastProps): React.ReactElement;

/** On or off. Name it with a visible label (labelledBy) or, if there is none, label. */
export interface SwitchProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  labelledBy?: string;
  describedBy?: string;
  disabled?: boolean;
  className?: string;
}
export declare function Switch(props: SwitchProps): React.ReactElement;

/** Planned arrival struck through beside the new one. */
export interface EtaCompareProps {
  planned: string;
  now: string;
  /** "+6 min" in the pink pill. */
  delta?: string;
  plannedLabel?: string;
  nowLabel?: string;
  /** Screen-reader name for the card, e.g. "Arrival time". */
  label?: string;
  lang?: MampirLang;
  className?: string;
}
export declare function EtaCompare(props: EtaCompareProps): React.ReactElement;

export interface StepStripStep { src: string; label: string }
/** How something works in three pictures. Two to four steps; three reads best. */
export interface StepStripProps {
  steps: StepStripStep[];
  /** Default "How it works" ("Cara kerjanya"). */
  label?: string;
  lang?: MampirLang;
  className?: string;
}
export declare function StepStrip(props: StepStripProps): React.ReactElement;

/** A short answer to the question the screen raises. */
export interface InfoCardProps {
  title: string;
  children?: React.ReactNode;
  /** A Material Symbols Rounded name, e.g. "timer". */
  icon?: string;
  className?: string;
}
export declare function InfoCard(props: InfoCardProps): React.ReactElement;

/** A picture of the one setting someone must change in another app. Hidden from screen readers. */
export interface SettingMockProps {
  /** The other app's own words, e.g. "General access" ("Akses umum"). */
  title: string;
  /** e.g. "Anyone with the link" ("Siapa saja yang memiliki link"). */
  value: string;
  /** e.g. "Viewer" ("Pelihat"). */
  role?: string;
  /** Material Symbols Rounded name. Default "public". */
  icon?: string;
  className?: string;
}
export declare function SettingMock(props: SettingMockProps): React.ReactElement;

declare global {
  interface Window {
    Mampir: {
      Button: typeof Button;
      SaveToggle: typeof SaveToggle;
      LineChip: typeof LineChip;
      RouteSteps: typeof RouteSteps;
      PlaceCard: typeof PlaceCard;
      NavBar: typeof NavBar;
      CodeInput: typeof CodeInput;
      ErrorNote: typeof ErrorNote;
      Sticker: typeof Sticker;
      StickerTray: typeof StickerTray;
      Toast: typeof Toast;
      Switch: typeof Switch;
      EtaCompare: typeof EtaCompare;
      StepStrip: typeof StepStrip;
      InfoCard: typeof InfoCard;
      SettingMock: typeof SettingMock;
    };
  }
}

/** The Y2 four-point star, in the text colour. Decorative. */
export interface SparkleProps { size?: number; color?: string; className?: string; }
export declare function Sparkle(props: SparkleProps): React.ReactElement;

/** Y2 window: a frame with a sky-blue title bar around a photo, an illustration or a preview. */
export interface WindowProps {
  /** Lowercase file name shown in the title bar, e.g. "kopi_sore.jpg". */
  title: string;
  /** Picture to fill the window with (object-fit: cover). */
  src?: string;
  /** Alt text for `src`; empty when the screen's text already says what it shows. */
  alt?: string;
  /** Height of the picture area in px. Default 188. */
  height?: number;
  /** Photo credit, shown on the picture, bottom left. */
  credit?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Window(props: WindowProps): React.ReactElement;

/** Y2 starburst sticker for a moment: "free!", "new!". One per screen at most. */
export interface BurstProps {
  /** The word, lowercase, one or two short words. */
  children: React.ReactNode;
  /** Px. Default 78. */
  size?: number;
  /** Default white; lime on a paper ground. */
  fill?: string;
  /** Degrees. Default -12. */
  tilt?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Burst(props: BurstProps): React.ReactElement;

/** Y2 tilted mono label for a slogan or a status on a moment screen. */
export interface TagProps {
  children: React.ReactNode;
  /** Default ink with lime text; light = white with ink. */
  tone?: 'ink' | 'light';
  /** Default true. */
  sparkle?: boolean;
  className?: string;
}
export declare function Tag(props: TagProps): React.ReactElement;
