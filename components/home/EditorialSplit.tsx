import Image from "next/image";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";

export function EditorialSplit({
  eyebrow,
  title,
  body,
  cta,
  images,
  reverse,
}: {
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
  images: { src: string; alt: string }[];
  reverse?: boolean;
}) {
  return (
    <section className="py-10 md:py-16">
      <div className={cn("site-container grid items-center gap-8 md:grid-cols-12 md:gap-10", reverse && "md:[&>*:first-child]:order-2")}>
        <div className="grid grid-cols-2 gap-3 md:col-span-7 md:gap-4">
          {images.map((im, i) => (
            <div
              key={im.src}
              className={cn("relative overflow-hidden rounded-md bg-paper", i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square")}
            >
              <Image src={im.src} alt={im.alt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="md:col-span-5 md:px-6">
          <p className="label-caps text-ink-soft">{eyebrow}</p>
          <h2 className="display mt-3 text-5xl md:text-6xl">{title}</h2>
          <p className="mt-5 max-w-md text-ink-soft">{body}</p>
          <ButtonLink href={cta.href} className="mt-8">
            {cta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
