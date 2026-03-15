import Header from '@/components/common/Header';
import ProtectedRoute from '@/components/common/ProtectedRoute';

export default function ProtectedLayout({ children }) {
  return (
    <ProtectedRoute>
      <Header />
      {children}
    </ProtectedRoute>
  );
}
