 'use client';
import { useEffect, useRef, useState } from 'react';

export function LocalWebcamPanel() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;

    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 960, height: 540 },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch (e: any) {
        console.error(e);
        setError('Unable to access camera. Check browser permissions.');
      }
    }

    void start();

    return () => {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  return (
    <div className="relative bg-black rounded-xl overflow-hidden border border-sky-700/60 shadow-lg h-full">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        muted
        playsInline
      />
      <div className="absolute top-1 left-2 text-[10px] px-2 py-0.5 rounded-full bg-sky-600/60 text-slate-50">
        Laptop Camera (Local Only)
      </div>
      {error && (
        <div className="absolute inset-0 flex items-center justify-center text-xs text-red-300 bg-black/60">
          {error}
        </div>
      )}
    </div>
  );
}

