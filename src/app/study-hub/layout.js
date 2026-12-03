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
      `}</style>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <StudyHubSidebar />
        <main className="study-hub-main" style={{ flex: 1, minWidth: 0, padding: '32px 40px', overflowY: 'auto' }}>
          <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
            {children}
          </div>
        </main>
      </div>
      <FloatingChat />
      <StudyHubBottomNav />
      <Toast />
    </>
  )
}
