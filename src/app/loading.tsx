export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-16 sm:px-6 sm:pt-10">
      <div className="surface h-56 animate-pulse p-6 sm:h-64 sm:p-8" />
      <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="surface h-24 animate-pulse p-4" />
        ))}
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="surface h-44 animate-pulse p-5" />
        ))}
      </div>
    </main>
  );
}
