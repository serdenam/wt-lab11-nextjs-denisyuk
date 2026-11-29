import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Библиотека</h1>
      <p>Обзорная работа по Next.js</p>
      
      <nav>
        <ul>
          <li><Link href="/about">О приложении</Link></li>
          <li><Link href="/books">Книги</Link></li>
          <li><Link href="/contacts">Контакты</Link></li>
        </ul>
      </nav>
    </main>
  );
}