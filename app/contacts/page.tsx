import Link from "next/link";

export default function Contacts() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-2xl w-full">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Контакты</h1>
        
        <div className="space-y-4 mb-8">
          <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
            <span className="text-2xl">📍</span>
            <div>
              <p className="font-semibold text-gray-800">Адрес</p>
              <p className="text-gray-600">г. Минск, ул. Пушкина, д. 10</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
            <span className="text-2xl">📞</span>
            <div>
              <p className="font-semibold text-gray-800">Телефон</p>
              <p className="text-gray-600">+375 (29) 123-45-67</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
            <span className="text-2xl">✉️</span>
            <div>
              <p className="font-semibold text-gray-800">Email</p>
              <p className="text-gray-600">info@example.com</p>
            </div>
          </div>
        </div>
        
        <Link 
          href="/" 
          className="inline-block bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-colors"
        >
          ← На главную
        </Link>
      </div>
    </main>
  );
}