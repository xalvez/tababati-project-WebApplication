// app/auth/login/layout.tsx
import React from "react";

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="min-h-screen bg-slate-50">
      {/* You can add a specific background or logo here just for login */}
      {children}
    </section>
  );
}