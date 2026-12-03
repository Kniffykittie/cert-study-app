import StudyHubSidebar from '@/components/StudyHubSidebar'
import StudyHubBottomNav from '@/components/StudyHubBottomNav'
import FloatingChat from '@/components/FloatingChat'
import Toast from '@/components/Toast'

export default function StudyHubLayout({ children }) {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .study-hub-main {
            width: 100% !important;
            padding: 72px 16px 88px !important;
          }
        }
        @media print {
          :root { --background: #ffffff; --surface: #ffffff; --border: #cccccc; --text-primary: #111111; --text-secondary: #333333; }
          body { background: #ffffff !important; }
          .study-hub-chrome, .no-print { display: none !important; }
          .study-hub-main { padding: 0 !important; }
        }
      `}</style>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <div className="study-hub-chrome" style={{ display: 'contents' }}><StudyHubSidebar /></div>
        <main className="study-hub-main" style={{ flex: 1, minWidth: 0, padding: '32px 40px', overflowY: 'auto' }}>
          <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
            {children}
          </div>
        </main>
      </div>
      <div className="study-hub-chrome" style={{ display: 'contents' }}>
        <FloatingChat />
        <StudyHubBottomNav />
      </div>
      <Toast />
    </>
  )
}
