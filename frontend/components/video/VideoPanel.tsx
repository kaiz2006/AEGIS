type Props = {
  cameraId: string;
};

export default function VideoPanel({ cameraId }: Props) {
  return (
    <div className="relative bg-black rounded-xl overflow-hidden border border-slate-800 shadow-inner">
      <div className="absolute inset-0 flex items-center justify-center text-slate-600 text-xs">
        Live feed for {cameraId} (hook up to HLS/WebRTC)
      </div>
      <div className="pt-[56.25%]" />
      <div className="absolute bottom-0 left-0 right-0 px-2 py-1 bg-gradient-to-t from-black/70 to-transparent text-[10px] text-slate-200 flex justify-between">
        <span>{cameraId}</span>
        <span className="text-emerald-300">ONLINE</span>
      </div>
    </div>
  );
}

