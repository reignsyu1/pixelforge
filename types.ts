
export interface GeneratedAsset {
  id: string;
  imageUrl: string;
  prompt: string;
  style: PixelStyle;
  category: AssetCategory;
  timestamp: number;
}

export enum AssetCategory {
  SPRITE = 'Object/Character Sprite',
  UI_FRAME = 'UI Frame/Window',
  BUTTON = 'UI Button/Banner',
  ICON_SET = 'Icon Set (Grid)',
  BACKGROUND = 'Tiled Background'
}

export enum PixelStyle {
  EIGHT_BIT = '8-bit NES Style',
  SIXTEEN_BIT = '16-bit SNES Style',
  GAMEBOY = 'Gameboy Green Monochrome',
  CYBERPUNK = 'Cyberpunk Neon',
  FANTASY_RPG = 'Fantasy RPG UI',
  ICONS = 'Inventory Icons'
}

export interface GenerationConfig {
  prompt: string;
  style: PixelStyle;
  category: AssetCategory;
}
