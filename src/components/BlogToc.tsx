interface TocItem {
  id: string;
  text: string;
}

const BlogToc = ({ items }: { items: TocItem[] }) => (
  <nav aria-label="Neste artigo" className="border border-border bg-card px-6 py-5">
    <p className="font-body text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-3">
      Neste artigo
    </p>
    <ol className="space-y-2">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="font-body text-sm text-foreground/80 hover:text-deep-green hover:underline underline-offset-4 transition-colors"
          >
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  </nav>
);

export default BlogToc;
