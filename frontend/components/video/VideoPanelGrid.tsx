'use client';
import { useState } from 'react';
import VideoPanel from './VideoPanel';
import { LocalWebcamPanel } from './WebcamPanel';

export default function VideoPanelGrid() {
  const [showWebcam, setShowWebcam] = useState(false);
  const panels = [1, 2, 3, 4];

  return (
    <div className="flex flex-col h-full gap-3">
      <div className="flex items-center justify-between">
        <div className="text-xs text-slate-400">
          Live video panels &amp; optional local webcam preview.
        </div>
        <button
          type="button"
          onClick={() => setShowWebcam((v) => !v)}
          className="px-3 py-1 rounded-full text-xs border border-sky-500/60 text-sky-300 hover:bg-sky-500/10 transition-colors"
        >
          {showWebcam ? 'Turn Off Camera' : 'Turn On Camera'}
        </button>
      </div>

      {showWebcam && (
        <div className="h-48">
          <LocalWebcamPanel />
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 flex-1">
        {panels.map((id) => (
          <VideoPanel key={id} cameraId={`CAM-${id}`} />
        ))}
      </div>
    </div>
  );
}

