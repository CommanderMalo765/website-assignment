import { Helmet } from "react-helmet-async";
import { FileText, Download, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";

const documents = [
  { title: "Resume", description: "Antonio Malo — Resume (2026)", href: "/documents/antonio-malo-resume-2026.pdf" },
  { title: "Cover Letter", description: "Antonio Malo — Internship Cover Letter", href: "/documents/antonio-malo-cover-letter.pdf" },
];
const MyDocuments = () => <>
  <Helmet><title>My Documents — Tony's Sweet Shop</title><meta name="description" content="Resume and cover letter for Antonio Malo." /></Helmet>
  <PageHeader eyebrow="Portfolio" title="My Documents">My resume and cover letter are available to view or download below.</PageHeader>
  <section className="container max-w-4xl py-14 md:py-20"><div className="space-y-8">
    {documents.map((doc) => <article key={doc.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-secondary text-accent"><FileText className="h-7 w-7" /></div>
      <h2 className="mb-2 font-display text-2xl text-primary">{doc.title}</h2><p className="mb-6 text-sm text-muted-foreground">{doc.description}</p>
      <div className="mb-6 flex flex-wrap gap-3">
        <Button asChild variant="caramel"><a href={doc.href} target="_blank" rel="noreferrer"><ExternalLink className="mr-2 h-4 w-4" />View PDF</a></Button>
        <Button asChild variant="outline"><a href={doc.href} download><Download className="mr-2 h-4 w-4" />Download</a></Button>
      </div>
      <iframe src={doc.href} title={`${doc.title} PDF preview`} className="h-[720px] w-full rounded-xl border border-border bg-white" loading="lazy" />
    </article>)}
  </div></section>
</>;
export default MyDocuments;
