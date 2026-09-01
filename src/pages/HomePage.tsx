import React, { useState, useEffect } from 'react';
import { Layers } from 'lucide-react';
import HomePageV1 from './HomePageV1';
import HomePageV2 from './HomePageV2';

type HomeVersion = 'v1' | 'v2';

const STORAGE_KEY = 'redihire-home-version';
const DEFAULT_VERSION: HomeVersion = 'v2';

const HomePage: React.FC = () => {
  const [version, setVersion] = useState<HomeVersion>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'v1' || saved === 'v2' ? saved : DEFAULT_VERSION;
    } catch {
      return DEFAULT_VERSION;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, version);
    } catch {
      // ignore storage failures (e.g. private browsing)
    }
  }, [version]);

  return (
    <div>
      {version === 'v1' ? <HomePageV1 /> : <HomePageV2 />}

      <div className="fixed bottom-24 right-6 z-50 flex items-center bg-white rounded-full shadow-lg border border-gray-200 p-1 text-sm">
        <Layers className="w-4 h-4 text-gray-400 ml-2 mr-1" />
        <button
          onClick={() => setVersion('v1')}
          className={`px-3 py-1.5 rounded-full transition-colors ${
            version === 'v1' ? 'bg-primary text-white' : 'text-gray-600 hover:text-primary'
          }`}
        >
          Classic
        </button>
        <button
          onClick={() => setVersion('v2')}
          className={`px-3 py-1.5 rounded-full transition-colors ${
            version === 'v2' ? 'bg-primary text-white' : 'text-gray-600 hover:text-primary'
          }`}
        >
          New
        </button>
      </div>
    </div>
  );
};

export default HomePage;
