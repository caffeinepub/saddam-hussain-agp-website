import { usePageMeta } from '../hooks/usePageMeta';

export default function HomePage() {
  usePageMeta({
    title: 'Saddam Hussain',
    description: 'Saddam Hussain portrait',
  });

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-neutral-50">
      <img 
        src="/assets/generated/saddam-hussain-photo-hero-v2.dim_1000x1200.png" 
        alt="Saddam Hussain" 
        className="max-w-full max-h-screen w-auto h-auto object-contain"
      />
    </div>
  );
}
