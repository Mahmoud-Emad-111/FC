import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function OAuthSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // اقرأ التوكن وبيانات المستخدم من الـ URL
    const params = new URLSearchParams(location.search);
    const token = params.get("token");
    const user = params.get("user");
    const provider = params.get("provider");

    console.log('🔐 OAuth Success:', { token: !!token, user, provider });

    if (token) {
      localStorage.setItem("user", token);
      localStorage.setItem("isLogin", "true");
      if (user) {
        localStorage.setItem("userData", user);
      }

      // إظهار رسالة نجاح حسب المزود
      const providerName = provider === 'facebook' ? 'Facebook' : 'Google';
      console.log(`✅ تم تسجيل الدخول بنجاح عبر ${providerName}`);

      navigate("/Profile");
    } else {
      console.error('❌ لم يتم العثور على التوكن');
      navigate("/signin?error=oauth_failed");
    }
  }, [location, navigate]);

  return (
    <div style={{ color: "#fff", textAlign: "center", marginTop: "80px" }}>
      Logging you in...
    </div>
  );
}