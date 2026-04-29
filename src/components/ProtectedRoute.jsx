import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function ProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth();
  const { t } = useLanguage();

  if (loading) {
    return (
      <div
        style={{
          display: 'flex',
          minHeight: '45vh',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--clr-text-muted, #94a3b8)',
        }}
      >
        {t('protected.loading')}
      </div>
    );
  }
  if (!currentUser) return <Navigate to="/login" replace />;
  return children;
}
