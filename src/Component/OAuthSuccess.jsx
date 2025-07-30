import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from '../contexts/AuthContext';

export default function OAuthSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [status, setStatus] = useState('processing');
  const [message, setMessage] = useState('جاري تسجيل الدخول...');

  useEffect(() => {
    const processOAuth = async () => {
      try {
        console.log('🔐 OAuth Success - Processing...');

        // اقرأ التوكن من الـ URL أو الـ cookies
        const params = new URLSearchParams(location.search);
        const urlToken = params.get("token");
        const provider = params.get("provider") || 'google';

        // محاولة قراءة التوكن من الـ cookies أيضاً
        const cookieToken = getCookieToken();
        const token = urlToken || cookieToken;

        console.log('� Checking auth status:', {
          urlToken: !!urlToken,
          cookieToken: !!cookieToken,
          provider,
          finalToken: !!token
        });

        if (token) {
          setStatus('success');
          const providerName = provider === 'facebook' ? 'Facebook' : 'Google';
          setMessage(`✅ تم تسجيل الدخول بنجاح عبر ${providerName}`);

          // حفظ التوكن في localStorage
          localStorage.setItem("user", token);
          localStorage.setItem("isLogin", "true");

          // تحديث AuthContext
          if (login) {
            await login(token);
          }

          // انتظار قصير لإظهار رسالة النجاح
          setTimeout(() => {
            navigate("/Profile", { replace: true });
          }, 1500);

        } else {
          console.error('❌ لم يتم العثور على التوكن');
          setStatus('error');
          setMessage('❌ فشل في تسجيل الدخول - لم يتم العثور على التوكن');

          setTimeout(() => {
            navigate("/signin?error=oauth_failed", { replace: true });
          }, 2000);
        }
      } catch (error) {
        console.error('❌ OAuth processing error:', error);
        setStatus('error');
        setMessage('❌ حدث خطأ في تسجيل الدخول');

        setTimeout(() => {
          navigate("/signin?error=oauth_error", { replace: true });
        }, 2000);
      }
    };

    processOAuth();
  }, [location, navigate, login]);

  // دالة لقراءة التوكن من الـ cookies
  const getCookieToken = () => {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
      const [name, value] = cookie.trim().split('=');
      if (name === 'auth_token') {
        console.log('🍪 Found auth_token in cookies');
        return decodeURIComponent(value);
      }
    }
    return null;
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: "#fff",
      textAlign: "center",
      padding: '20px'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '15px',
        padding: '40px',
        backdropFilter: 'blur(10px)',
        maxWidth: '400px',
        width: '100%'
      }}>
        {status === 'processing' && (
          <>
            <div style={{
              width: '50px',
              height: '50px',
              border: '4px solid rgba(255,255,255,0.3)',
              borderTop: '4px solid white',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 20px'
            }}></div>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.5rem' }}>جاري المعالجة...</h2>
          </>
        )}

        {status === 'success' && (
          <>
            <div style={{
              fontSize: '3rem',
              marginBottom: '20px'
            }}>✅</div>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.5rem', color: '#4CAF50' }}>نجح!</h2>
          </>
        )}

        {status === 'error' && (
          <>
            <div style={{
              fontSize: '3rem',
              marginBottom: '20px'
            }}>❌</div>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.5rem', color: '#f44336' }}>خطأ!</h2>
          </>
        )}

        <p style={{ margin: 0, opacity: 0.9 }}>{message}</p>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}