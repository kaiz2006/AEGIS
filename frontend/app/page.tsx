import AlertFeed from '../components/alerts/AlertFeed';
import VideoPanelGrid from '../components/video/VideoPanelGrid';
import IncidentTimeline from '../components/timeline/IncidentTimeline';

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-12 gap-4 h-full">
      <section className="col-span-4 flex flex-col space-y-4">
        <div className="bg-slate-900/80 rounded-xl border border-slate-800 shadow-lg flex-1">
          <AlertFeed />
        </div>
      </section>
      <section className="col-span-5 flex flex-col space-y-4">
        <VideoPanelGrid />
      </section>
      <section className="col-span-3 flex flex-col space-y-4">
        <IncidentTimeline />
      </section>
    </div>
  );
}

