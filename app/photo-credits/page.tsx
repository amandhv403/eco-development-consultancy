import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui";
import { allPhotos, pageUrl } from "@/lib/photos";

export const metadata = buildMetadata({
  title: "Photo Credits",
  description: "Credits for the royalty-free stock photography used on this website.",
  path: "/photo-credits",
});

export default function PhotoCreditsPage() {
  const list = allPhotos();
  return (
    <div className="t-nature bg-bg text-fg">
      <Container className="py-16 md:py-24">
        <p className="eyebrow">Photo credits</p>
        <h1 className="display-serif mt-4 text-5xl md:text-6xl">Thank you to the photographers.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg/75">
          The photographs on this website are royalty-free stock images from{" "}
          <a className="underline underline-offset-4" href="https://www.pexels.com" target="_blank" rel="noopener noreferrer">
            Pexels
          </a>
          , used for illustration. They do <strong>not</strong> show our projects, clients or specific locations unless a caption says otherwise. We will replace them with our own project photography as real projects are completed.
        </p>
        <ul className="mt-12 grid gap-px border border-fg/15 bg-fg/15 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.id} className="bg-bg p-5">
              <p className="font-serif text-xl">{p.by}</p>
              <p className="mt-1 text-sm text-fg/70">{p.alt}</p>
              <a className="link-arrow mt-3" href={pageUrl(p.id)} target="_blank" rel="noopener noreferrer">
                View on Pexels <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
