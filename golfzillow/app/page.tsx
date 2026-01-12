export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center" style={{ backgroundColor: 'var(--background)' }}>
      <main className="flex min-h-screen w-full flex-col items-center justify-between px-16 sm:items-start" style={{ backgroundColor: 'var(--background)' }}>
        {/* Main Header */}
        <div className="flex flex-col items-center justify-between">
          <h1 className="logo text-4xl font-bold">Fore</h1>
        </div>
      </main>
    </div>
  );
}
