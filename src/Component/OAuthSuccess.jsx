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

    if (token) {
      localStorage.setItem("user", token);
      localStorage.setItem("isLogin", "true");
      if (user) {
        localStorage.setItem("userData", user);
      }
      navigate("/Profile");
    }
  }, [location, navigate]);

  return (
    <div style={{ color: "#fff", textAlign: "center", marginTop: "80px" }}>
      Logging you in...
    </div>
  );
}