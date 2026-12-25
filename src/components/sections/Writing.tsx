import { SectionHeader } from "../ui/SectionHeader";

const NOTES = [
  {
    title: "Keeping large React tables responsive",
    context: "AxiomVault · Data-heavy interfaces",
    body: "Rendering every row in a large dataset adds work the browser does not need to do. List virtualization limits the DOM to the visible window, while stable row identity and deliberate loading states help keep interactions understandable as data changes.",
  },
  {
    title: "Designing reconciliation around exceptions",
    context: "SaveCircle · Financial workflows",
    body: "Payment workflows need a clear home for records that do not match automatically. An unmatched-payment queue makes exceptions visible for review, while explicit approval steps and reconciliation views help administrators understand what is pending and what has been resolved.",
  },
  {
    title: "Making storefront cart state dependable",
    context: "Yamlfoods · E-commerce",
    body: "A cart is more than a list of products: quantities, coupon calculations, and checkout progress need predictable ownership. Centralized client state keeps those interactions coordinated, while the server remains the authority for prices and payment decisions.",
  },
];

export const Writing = () => (
  <section
    id="writing"
    className="section-padding border-y border-zinc-200 bg-zinc-50/60 dark:border-zinc-900 dark:bg-zinc-900/20"
  >
    <div className="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Writing & notes"
        title="Field notes from frontend work"
        description="Short practical notes on the interface problems behind selected projects."
      />
      <div className="grid gap-8 md:grid-cols-3">
        {NOTES.map((note) => (
          <article
            key={note.title}
            className="border-t-2 border-zinc-300 pt-5 dark:border-zinc-700"
          >
            <p className="font-mono text-xs uppercase text-zinc-500">
              {note.context}
            </p>
            <h3 className="mt-3 font-display text-xl font-semibold">
              {note.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {note.body}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
