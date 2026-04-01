import { useState } from 'react';
import { Brain, Camera, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ChatPanel } from '@/components/campo-ai/ChatPanel';
import { PhotoDiagnosis } from '@/components/campo-ai/PhotoDiagnosis';
import { WhatsAppPanel } from '@/components/campo-ai/WhatsAppPanel';
import { PlotContext } from '@/components/campo-ai/PlotContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

type Tab = 'chat' | 'diagnostico' | 'whatsapp';

const TABS: { key: Tab; icon: typeof Brain; label: string }[] = [
  { key: 'chat', icon: Brain, label: 'Chat' },
  { key: 'diagnostico', icon: Camera, label: 'Diagnostico' },
  { key: 'whatsapp', icon: MessageCircle, label: 'WhatsApp' },
];

export default function CampoAI() {
  const t = getTheme(useAppStore((s) => s.theme));
  const [activeTab, setActiveTab] = useState<Tab>('chat');
  const isMobile = useIsMobile();

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden"
      style={{ background: t.bg, color: t.text }}>
      {/* Tab bar */}
      <div className="px-4 flex items-center gap-1 shrink-0"
        style={{ background: t.card, borderBottom: `1px solid ${t.border}` }}>
        {TABS.map(({ key, icon: Icon, label }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={cn(
              'flex items-center gap-1.5 px-4 py-3 text-sm font-medium font-sans transition-colors relative',
            )}
            style={{
              color: activeTab === key ? '#58CC02' : t.textMuted,
            }}
          >
            <Icon className="h-4 w-4" />
            {label}
            {activeTab === key && (
              <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full" style={{ background: '#58CC02' }} />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Main panel */}
        <div className="flex-1 min-w-0">
          {activeTab === 'chat' && <ChatPanel />}
          {activeTab === 'diagnostico' && <PhotoDiagnosis />}
          {activeTab === 'whatsapp' && <WhatsAppPanel />}
        </div>

        {/* Plot context sidebar (desktop only, chat tab only) */}
        {!isMobile && activeTab === 'chat' && (
          <div className="w-64 shrink-0 overflow-auto"
            style={{ background: t.card, borderLeft: `1px solid ${t.border}` }}>
            <PlotContext />
          </div>
        )}
      </div>
    </div>
  );
}
