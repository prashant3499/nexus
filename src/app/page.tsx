export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
      <main className="text-center p-8">
        <h1 className="text-6xl font-bold text-white mb-4">
          Nexus
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          A Next.js application with Vercel Speed Insights
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Documentation
          </a>
          <a
            href="https://vercel.com/docs/speed-insights"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Speed Insights
          </a>
        </div>
      </main>
    </div>
  );
}
