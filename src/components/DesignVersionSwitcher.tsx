import React from 'react';
import { Layers } from 'lucide-react';
import { useDesignVersion } from '../context/DesignVersionContext';

export const DesignVersionSwitcher: React.FC = () => {
  const { version, setVersion } = useDesignVersion();

  return (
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
  );
};

export default DesignVersionSwitcher;
