import pool from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";

export const instant = false;

type Book = {
  Id: number;
  Title: string;
  Author: string;
  Year: number;
  IsAvailable: boolean;
};

async function getBook(id: string): Promise<Book | null> {
  const result = await pool.query(
    `SELECT "Id", "Title", "Author", "Year", "IsAvailable" FROM "Books" WHERE "Id" = $1`,
    [id]
  );
  return result.rows[0] || null;
}

export default async function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const book = await getBook(id);

  if (!book) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-2xl w-full">
        <div className="h-48 bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center rounded-2xl mb-6">
          <span className="text-8xl">📖</span>
        </div>
        
        <h1 className="text-4xl font-bold text-gray-800 mb-4">{book.Title}</h1>
        
        <div className="space-y-2 mb-8">
          <p className="text-lg text-gray-600"><strong>Автор:</strong> {book.Author}</p>
          <p className="text-lg text-gray-600"><strong>Год:</strong> {book.Year}</p>
          <p className="text-lg text-gray-600">
            <strong>Статус:</strong>{" "}
            {book.IsAvailable ? (
              <span className="text-green-600 font-semibold">В наличии</span>
            ) : (
              <span className="text-red-600 font-semibold">Выдана</span>
            )}
          </p>
        </div>
        
        <Link 
          href="/books" 
          className="inline-block bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition-colors"
        >
          ← Назад к книгам
        </Link>
      </div>
    </main>
  );
}