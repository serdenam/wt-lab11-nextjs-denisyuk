import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-2xl w-full">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">О приложении</h1>
        
        <p className="text-lg text-gray-600 mb-4">
          Это учебное приложение по дисциплине <strong>«Web-технологии»</strong>.
        </p>
        <p className="text-lg text-gray-600 mb-8">
          Приложение разработано с использованием <strong>Next.js</strong>, React и PostgreSQL.
        </p>
        
        <Link 
          href="/" 
          className="inline-block bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition-colors"
        >
          ← На главную
        </Link>
      </div>
    </main>
  );
}