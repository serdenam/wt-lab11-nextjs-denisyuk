import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
      <div className="text-center p-12 bg-white rounded-3xl shadow-2xl max-w-2xl">
        <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-6">
          📚 Библиотека
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Обзорная работа по Next.js
        </p>
        
        <nav className="flex flex-wrap justify-center gap-4">
          <Link 
            href="/about" 
            className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition-colors shadow-lg"
          >
            О приложении
          </Link>
          <Link 
            href="/books" 
            className="bg-purple-500 text-white px-6 py-3 rounded-xl hover:bg-purple-600 transition-colors shadow-lg"
          >
            Книги
          </Link>
          <Link 
            href="/contacts" 
            className="bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-colors shadow-lg"
          >
            Контакты
          </Link>
        </nav>
      </div>
    </main>
  );
}