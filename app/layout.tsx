export const metadata = { title: "Hana Ghanati", description: "Portfolio" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-900">
        <div className="mx-auto max-w-6xl px-4">{children}</div>
        <footer className="fixed bottom-0 inset-x-0 border-t bg-white/80 backdrop-blur px-4">
          <div className="mx-auto max-w-6xl py-3 text-sm text-neutral-500 flex gap-6">
            <a>Advertising</a><a>Business</a><a>How Search works</a><a>Privacy</a><a>Terms</a><a>Settings</a>
          </div>
        </footer>
      </body>
    </html>
  );
}