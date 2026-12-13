export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 pt-6 pb-16 sm:px-6 sm:pt-8">
      <div className="surface h-40 animate-pulse p-6" />
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="surface h-24 animate-pulse p-4" />
        ))}
      </div>
      <div className="surface mt-4 h-48 animate-pulse" />
      <div className="surface mt-4 h-40 animate-pulse" />
    </main>
  );
}
