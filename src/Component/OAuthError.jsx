import { useEffect, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";

export default function OAuthError() {
  const navigate = useNavigate();
  const location = useLocation();
  const [errorMessage, setErrorMessage] = useState('');
  const [provider, setProvider] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const message = params.get("message") || 'حدث خطأ في تسجيل الدخول';
    const providerParam = params.get("provider") || 'OAuth';
    
    setErrorMessage(decodeURIComponent(message));
    setProvider(providerParam);
    
    console.log('❌ OAuth Error:', { message, provider: providerParam });
  }, [location]);

  const handleRetry = () => {
    navigate("/signin", { replace: true });
  };

  const getProviderName = () => {
    switch(provider.toLowerCase()) {
      case 'facebook':
        return 'Facebook';
      case 'google':
        return 'Google';
      default:
        return 'OAuth';
    }
  };

  return (
    <div style={{ 
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
      color: "#fff",
      textAlign: "center",
      padding: '20px'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '15px',
        padding: '40px',
        backdropFilter: 'blur(10px)',
        maxWidth: '500px',
        width: '100%',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div style={{
          fontSize: '4rem',
          marginBottom: '20px'
        }}>❌</div>
        
        <h1 style={{ 
          margin: '0 0 20px 0', 
          fontSize: '2rem',
          fontWeight: 'bold'
        }}>
          فشل تسجيل الدخول
        </h1>
        
        <p style={{ 
          margin: '0 0 20px 0', 
          fontSize: '1.1rem',
          opacity: 0.9,
          lineHeight: '1.6'
        }}>
          حدث خطأ أثناء تسجيل الدخول عبر {getProviderName()}
        </p>
        
        {errorMessage && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '8px',
            padding: '15px',
            margin: '20px 0',
            fontSize: '0.9rem',
            fontFamily: 'monospace'
          }}>
            <strong>تفاصيل الخطأ:</strong><br />
            {errorMessage}
          </div>
        )}
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '15px',
          marginTop: '30px'
        }}>
          <button
            onClick={handleRetry}
            style={{
              background: '#fff',
              color: '#ee5a24',
              border: 'none',
              padding: '15px 30px',
              borderRadius: '8px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.background = '#f8f9fa';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.target.style.background = '#fff';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            🔄 المحاولة مرة أخرى
          </button>
          
          <Link 
            to="/"
            style={{
              color: '#fff',
              textDecoration: 'none',
              padding: '10px',
              borderRadius: '8px',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
            }}
            onMouseOut={(e) => {
              e.target.style.background = 'transparent';
            }}
          >
            🏠 العودة للصفحة الرئيسية
          </Link>
        </div>
        
        <div style={{
          marginTop: '30px',
          padding: '15px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '8px',
          fontSize: '0.9rem',
          opacity: 0.8
        }}>
          <strong>💡 نصائح:</strong><br />
          • تأكد من اتصالك بالإنترنت<br />
          • تحقق من إعدادات المتصفح<br />
          • جرب تسجيل الدخول بطريقة أخرى
        </div>
      </div>
    </div>
  );
}
