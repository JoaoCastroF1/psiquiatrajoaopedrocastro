import { doiUrl, pubmedUrl, type BlogReference } from "@/data/blogReferences";

const LINK_CLASS =
  "underline decoration-border underline-offset-2 hover:text-foreground transition-colors";

const BlogReferences = ({ refs }: { refs: BlogReference[] }) => (
  <section id="referencias" className="mt-16 pt-10 border-t border-border scroll-mt-28">
    <h2 className="font-display text-2xl md:text-[1.75rem] font-normal text-foreground leading-tight mb-6">
      Referências
    </h2>
    <ol className="list-decimal pl-5 space-y-3 marker:text-muted-foreground">
      {refs.map((ref) => (
        <li key={ref.pmid} className="font-body text-sm text-muted-foreground leading-relaxed pl-1">
          {ref.citation}{" "}
          <a href={pubmedUrl(ref.pmid)} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
            PubMed
          </a>
          {" · "}
          <a href={doiUrl(ref.doi)} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
            DOI
          </a>
        </li>
      ))}
    </ol>
  </section>
);

export default BlogReferences;
