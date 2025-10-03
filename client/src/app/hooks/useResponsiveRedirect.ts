import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const useResponsiveRedirect = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      const isDesktop = window.innerWidth >= 768;

      if (isDesktop && location.pathname === "/home") {
        navigate("/");
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [location, navigate]);
};

export default useResponsiveRedirect;
