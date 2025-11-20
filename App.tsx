
import React, { useState, useEffect } from 'react';
import { GeneratorForm } from './components/GeneratorForm';
import { AssetGallery } from './components/AssetGallery';
import { GeneratedAsset, PixelStyle, AssetCategory } from './types';
import { generatePixelArt } from './services/geminiService';
import { Gamepad2, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [assets, setAssets] = useState<GeneratedAsset[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('pixel_assets');
    if (saved) {
      try {
        setAssets(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load assets", e);
      }
    }
  }, []);

  // Save to local storage on update
  useEffect(() => {
    localStorage.setItem('pixel_assets', JSON.stringify(assets));
  }, [assets]);

  const handleGenerate = async (prompt: string, style: PixelStyle, category: AssetCategory) => {
    setIsGenerating(true);
    setError(null);
    try {
      const imageUrl = await generatePixelArt(prompt, style, category);
      
      const newAsset: GeneratedAsset = {
        id: Date.now().toString(),
        imageUrl,
        prompt,
        style,
        category,
        timestamp: Date.now(),
      };

      setAssets((prev) => [newAsset, ...prev]);
    } catch (err) {
      console.error(err);
      setError("Failed to forge asset. The magical energies are unstable (API Error). Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = (id: string) => {
    setAssets((prev) => prev.filter(a => a.id !== id));
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="border-b-4 border-retro-slate bg-retro-dark pt-8 pb-6 px-4 shadow-pixel mb-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-retro-blue p-3 border-2 border-white shadow-pixel">
              <Gamepad2 size={40} className="text-white" />
            </div>
            <div>
              <h1 className="text-5xl font-bold text-retro-white tracking-widest drop-shadow-md">
                Pixel<span className="text-retro-cyan">Forge</span>
              </h1>
              <p className="text-retro-gray text-xl tracking-wider">AI-Powered Game Asset Generator</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="text-retro-gray hover:text-retro-white transition-colors flex items-center gap-2">
                <span className="uppercase text-lg bg-retro-slate px-2 py-1 border border-retro-gray">v2.0 UI Edition</span>
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Error Message */}
        {error && (
          <div className="mb-8 bg-retro-red/20 border-2 border-retro-red p-4 flex items-center gap-3 text-retro-red shadow-pixel-sm animate-bounce">
            <AlertCircle size={24} />
            <span className="text-xl">{error}</span>
          </div>
        )}

        {/* Generator Section */}
        <section className="mb-16">
          <GeneratorForm onGenerate={handleGenerate} isGenerating={isGenerating} />
        </section>

        {/* Gallery Section */}
        <section>
          <div className="flex items-center justify-between mb-8 border-b-2 border-retro-slate pb-4">
            <h2 className="text-3xl text-retro-green uppercase tracking-widest flex items-center gap-3">
              <span className="w-3 h-3 bg-retro-green inline-block"></span>
              Recent Forgings
            </h2>
            <span className="text-retro-gray text-xl">{assets.length} Items</span>
          </div>
          <AssetGallery assets={assets} onDelete={handleDelete} />
        </section>
      </main>
      
      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-retro-dark border-t-4 border-retro-slate py-2 px-4 text-center z-10">
        <p className="text-retro-gray text-lg">
          POWERED BY <span className="text-retro-cyan">GEMINI IMAGEN</span> | PRESS START TO CREATE
        </p>
      </footer>
    </div>
  );
};

export default App;
