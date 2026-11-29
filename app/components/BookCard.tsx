type BookCardProps = {
    title: string;
    author: string;
  };
  
  export default function BookCard({ title, author }: BookCardProps) {
    return (
      <article>
        <h2>{title}</h2>
        <p>Автор: {author}</p>
      </article>
    );
  }