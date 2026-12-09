import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { ServicePage } from "@/data/blogConditionLinks";

const BlogServiceLink = ({ page }: { page: ServicePage }) => (
  <aside className="mt-12 border-l-2 border-deep-green/40 pl-6 py-1">
    <p className="font-body text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
      Atendimento no consultório
    </p>
    <Link
      to={page.href}
      className="group inline-flex items-center gap-2 font-display text-lg md:text-xl text-foreground hover:text-deep-green transition-colors"
    >
      {page.label}: avaliação e tratamento
      <ArrowRight
        className="w-4 h-4 transition-transform group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  </aside>
);

export default BlogServiceLink;
