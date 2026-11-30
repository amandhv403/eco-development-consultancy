import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="t-forest bg-bg text-fg">
      <Container className="py-32 text-center">
        <p className="eyebrow">404</p>
        <h1 className="display-serif mt-4 text-5xl md:text-7xl">This path leads nowhere.</h1>
        <p className="mx-auto mt-6 max-w-md text-fg/75">The page you are looking for may have moved. Let’s get you back on track.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-light">
            Back to home
          </Link>
          <Link href="/services" className="btn-outline-light">
            Our services
          </Link>
        </div>
      </Container>
    </div>
  );
}
