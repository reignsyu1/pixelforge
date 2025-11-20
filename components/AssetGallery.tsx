
import React from 'react';
import { GeneratedAsset } from '../types';
import { Download, Trash2 } from 'lucide-react';

interface AssetGalleryProps {
  assets: GeneratedAsset[];
  onDelete: (id: string) => void;
}

export const AssetGallery: React.FC<AssetGalleryProps> = ({ assets, onDelete }) => {
  if (assets.length === 0) {
    return (
      <div className="text-center py-20 opacity-50 border-2 border-dashed border-retro-gray rounded-lg">
        <p className="text-3xl mb-2">Inventory Empty</p>
        <p className="text-xl text-retro-gray">Forge some assets to begin...</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {assets.map((asset) => (
        <div 
          key={asset.id} 
          className="group relative bg-retro-dark border-4 border-retro-slate hover:border-retro-cyan transition-colors duration-300 shadow-pixel"
        >
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-[#ffffff] pattern-checkers">
             {/* CSS Pattern for transparency indication */}
            <div 
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)',
                backgroundSize: '20px 20px',
                backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
              }}
            />
            
            <img 
              src={asset.imageUrl} 
              alt={asset.prompt} 
              className="w-full h-full object-contain image-pixelated transform group-hover:scale-110 transition-transform duration-500"
            />
            
            {/* Overlay Actions */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
              <a 
                href={asset.imageUrl} 
                download={`pixelforge-${asset.id}.png`}
                className="bg-retro-blue text-white p-3 hover:bg-retro-cyan transition-colors border-2 border-white shadow-pixel-sm"
                title="Download"
              >
                <Download size={24} />
              </a>
              <button 
                onClick={() => onDelete(asset.id)}
                className="bg-retro-red text-white p-3 hover:bg-retro-orange transition-colors border-2 border-white shadow-pixel-sm"
                title="Delete"
              >
                <Trash2 size={24} />
              </button>
            </div>
          </div>

          {/* Info Card */}
          <div className="p-4 border-t-4 border-retro-slate bg-retro-dark">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs bg-retro-slate text-retro-cyan px-1 py-0.5 border border-retro-gray uppercase tracking-wider">
                {asset.category ? asset.category.split(' ')[0] : 'SPRITE'}
              </span>
              <span className="text-xs text-retro-gray opacity-50">
                {new Date(asset.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </span>
            </div>
            <h4 className="text-retro-yellow text-xl truncate font-bold mb-1">{asset.prompt}</h4>
            <div className="flex justify-between items-center">
              <span className="text-retro-gray text-sm uppercase">{asset.style.split(' ')[0]}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
