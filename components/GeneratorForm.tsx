
import React, { useState } from 'react';
import { PixelStyle, AssetCategory } from '../types';
import { PixelButton } from './PixelButton';
import { PixelCard } from './PixelCard';
import { Wand2, Image as ImageIcon, Layout, MousePointer2, Grid, Box } from 'lucide-react';

interface GeneratorFormProps {
  onGenerate: (prompt: string, style: PixelStyle, category: AssetCategory) => Promise<void>;
  isGenerating: boolean;
}

export const GeneratorForm: React.FC<GeneratorFormProps> = ({ onGenerate, isGenerating }) => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState<PixelStyle>(PixelStyle.EIGHT_BIT);
  const [category, setCategory] = useState<AssetCategory>(AssetCategory.SPRITE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt, style, category);
    }
  };

  const getCategoryIcon = (cat: AssetCategory) => {
    switch(cat) {
      case AssetCategory.SPRITE: return <Box size={20} />;
      case AssetCategory.UI_FRAME: return <Layout size={20} />;
      case AssetCategory.BUTTON: return <MousePointer2 size={20} />;
      case AssetCategory.ICON_SET: return <Grid size={20} />;
      case AssetCategory.BACKGROUND: return <ImageIcon size={20} />;
      default: return <Box size={20} />;
    }
  };

  return (
    <PixelCard title="Forge New Asset" className="w-full max-w-3xl mx-auto mb-12">
      <form onSubmit={handleSubmit} className="space-y-8 mt-4">
        
        {/* Prompt Input */}
        <div className="space-y-2">
          <label className="block text-retro-blue text-xl uppercase mb-1">Asset Description</label>
          <div className="relative">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Main Menu Window, Start Button, Health Potion..."
              className="w-full bg-retro-dark border-2 border-retro-gray text-retro-white px-4 py-3 text-2xl font-pixel placeholder-retro-gray/50 focus:outline-none focus:border-retro-cyan focus:shadow-[0_0_10px_rgba(65,166,246,0.5)] transition-all"
              disabled={isGenerating}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-retro-gray">
              <Wand2 size={24} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Category Selection */}
          <div className="space-y-2">
            <label className="block text-retro-blue text-xl uppercase mb-1">Asset Type</label>
            <div className="grid grid-cols-1 gap-2">
              {Object.values(AssetCategory).map((c) => (
                <div 
                  key={c}
                  onClick={() => !isGenerating && setCategory(c)}
                  className={`
                    cursor-pointer border-2 px-3 py-2 text-lg transition-all flex items-center gap-3
                    ${category === c 
                      ? 'border-retro-orange bg-retro-orange/10 text-retro-orange shadow-pixel-sm' 
                      : 'border-retro-gray/50 text-retro-gray hover:border-retro-orange hover:text-retro-orange'
                    }
                    ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                >
                  {getCategoryIcon(c)}
                  <span>{c.split('(')[0]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Style Selection */}
          <div className="space-y-2">
            <label className="block text-retro-blue text-xl uppercase mb-1">Art Style</label>
            <div className="grid grid-cols-1 gap-2 h-64 overflow-y-auto pr-2 scrollbar-thin">
              {Object.values(PixelStyle).map((s) => (
                <div 
                  key={s}
                  onClick={() => !isGenerating && setStyle(s)}
                  className={`
                    cursor-pointer border-2 px-3 py-2 text-lg transition-all relative overflow-hidden
                    ${style === s 
                      ? 'border-retro-green bg-retro-green/10 text-retro-green shadow-pixel-sm' 
                      : 'border-retro-gray/50 text-retro-gray hover:border-retro-cyan hover:text-retro-cyan'
                    }
                    ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <span>{s}</span>
                    {style === s && <div className="w-2 h-2 bg-retro-green animate-pulse" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <PixelButton 
            type="submit" 
            disabled={!prompt.trim() || isGenerating} 
            isLoading={isGenerating}
            className="w-full sm:w-auto"
          >
            <span className="flex items-center gap-3 justify-center">
              <Wand2 size={20} />
              Generate Asset
            </span>
          </PixelButton>
        </div>
      </form>
    </PixelCard>
  );
};
