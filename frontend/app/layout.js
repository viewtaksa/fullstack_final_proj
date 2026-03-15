import '@/styles/globals.css';
import AppProvider from '@/components/providers/AppProvider';
import OfflineIndicator from '@/components/common/OfflineIndicator';

export const metadata = {
  title: 'SimpleTarot - Tarot Card Readings',
  description: 'Explore tarot readings with comments and statistics',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-light">
        <AppProvider>
          <div className="min-h-screen">
            {children}
          </div>
          <OfflineIndicator />
        </AppProvider>
      </body>
    </html>
  );
}
