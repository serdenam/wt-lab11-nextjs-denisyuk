import Link from "next/link";
import pool from "@/lib/db";

export const instant = false;

type Book = {
  Id: number;
  Title: string;
  Author: string;
};

async function getBooks(): Promise<Book[]> {
  const result = await pool.query(
    `SELECT "Id", "Title", "Author" FROM "Books" ORDER BY "Id"`
  );
  return result.rows;
}

export default async function Books() {
  const books = await getBooks();

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Наша Библиотека
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book) => (
            <div 
              key={book.Id} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Красивая заглушка для книги */}
              <div className="h-48 bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center">
                <span className="text-6xl">📖</span>
              </div>
              
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {book.Title}
                </h2>
                <p className="text-gray-600 mb-4">
                  Автор: {book.Author}
                </p>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">ID: {book.Id}</span>
                  
                  {/* Ссылка на страницу книги */}
                  <Link 
                    href={`/books/${book.Id}`}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Подробнее
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}