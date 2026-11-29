import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET() {
  try {
    const result = await pool.query(
      `SELECT "Id", "Title", "Author" FROM "Books" ORDER BY "Id"`
    );
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Ошибка получения книг" }, { status: 500 });
  }
}