export type CatExpression = 'happy' | 'sad' | 'surprised' | 'sleeping' | 'blushing' | 'teary' | 'love';

export type CatPose = 'sitting' | 'reaching' | 'hugging' | 'curled' | 'flopped' | 'running';

export type EnvironmentMode = 'day' | 'night' | 'rainy' | 'sunset' | 'secret' | 'anniversary';

export type MochiAccessory = 'bow' | 'flower' | 'party' | 'glasses';
export type MiloAccessory = 'star' | 'bandana' | 'crown' | 'glasses';

export interface MemoryItem {
  id: string;
  title: string;
  detail: string;
  emoji: string;
  date?: string;
  isCustom?: boolean;
}

export interface LoveNote {
  id: string;
  text: string;
  color: string;
  rotation: number;
  author: string;
}

export type OverlayType =
  | null
  | 'tap_love'
  | 'send_hug'
  | 'send_kiss'
  | 'how_much'
  | 'comfort'
  | 'secret_terminal'
  | 'reunion'
  | 'miss_you_dramatic'
  | 'random_message'
  | 'games_hub'
  | 'anniversary_letter';

export interface PawPrint {
  id: number;
  x: number;
  y: number;
  rotation: number;
}

export type GameTab = 'heart_catcher' | 'treat_throw' | 'meow_translator' | 'scratch_card' | 'hide_seek';

export interface FallingHeart {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
  points: number;
  emoji: string;
}

export interface TreatItem {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  caught?: boolean;
}

export interface AnniversaryDetails {
  husbandName: string;
  wifeName: string;
  weddingDate: string;
  customMessage: string;
}
