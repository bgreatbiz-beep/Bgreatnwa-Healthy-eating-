"use client";

import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = window.localStorage.getItem("bgreatnwa-cookie-consent");
    if (!consent) {
      const t = setTimeout(() => setVisible(true), 600);
      return () => clearTimeout(t);
    }
  }, []);

  function accept() {
    window.localStorage.setItem("bgreatnwa-cookie-consent", "accepted");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[70] mx-auto flex max-w-xl flex-wrap items-center justify-between gap-4 rounded-2xl bg-charcoal px-6 py-4 text-white shadow-[0_14px_40px_rgba(0,0,0,0.3)]">
      <p className="min-w-[200px] flex-1 text-sm opacity-85">
        We use cookies to improve your experience on this site. By continuing to browse, you agree to our use of cookies.
      </p>
      <button onClick={accept} className="btn-primary !py-2 !px-4 text-sm">
        Accept
      </button>
    </div>
  );
}
