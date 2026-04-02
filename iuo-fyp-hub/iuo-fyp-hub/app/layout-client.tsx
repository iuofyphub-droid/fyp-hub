"use client";

import { SessionProvider, useSession, signOut } from "next-auth/react";
import Link from "next/link";

function Navbar() {
  const { data: session } = useSession();
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div>
          <Link href="/" className="font-bold text-xl hover:text-blue-100 transition-colors duration-200">
            🎓 IUO FYP HUB
          </Link>
        </div>
        <div className="space-x-6 flex items-center">
          {session ? (
            <>
              {session.user?.role === "ADMIN" && (
                <Link href="/admin" className="hover:text-blue-200 transition-colors duration-200 font-medium">
                  👨‍💼 Admin
                </Link>
              )}
              {session.user?.role === "STUDENT" && (
                <Link href="/student" className="hover:text-blue-200 transition-colors duration-200 font-medium">
                  📊 Dashboard
                </Link>
              )}
              <button
                onClick={() => signOut()}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-medium transition-colors duration-200 shadow-sm"
              >
                🚪 Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/signin" className="hover:text-blue-200 transition-colors duration-200 font-medium">
                🔐 Sign In
              </Link>
              <Link href="/auth/signup" className="bg-emerald-500 hover:bg-emerald-600 px-4 py-2 rounded-lg font-medium transition-colors duration-200 shadow-sm">
                📝 Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default function RootLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <Navbar />
      <main className="p-4">{children}</main>
    </SessionProvider>
  );
}
