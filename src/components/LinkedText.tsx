import { Fragment } from "react";
import Link from "next/link";

export type TextLink = {
  /** Exact words in the sentence that become the link. */
  phrase: string;
  href: string;
};

/** Shows a sentence with the given words turned into ordinary links. */
export function LinkedText({ text, links = [] }: { text: string; links?: TextLink[] }) {
  const found = links
    .map((link) => ({ ...link, start: text.indexOf(link.phrase) }))
    .filter((link) => link.start >= 0)
    .sort((a, b) => a.start - b.start);

  return (
    <>
      {found.map((link, idx) => {
        const previous = found[idx - 1];
        const from = previous ? previous.start + previous.phrase.length : 0;
        return (
          <Fragment key={link.phrase}>
            {text.slice(from, link.start)}
            <Link
              href={link.href}
              className="font-semibold text-[#1557A0] underline underline-offset-[3px] transition-colors hover:text-[#10254D]"
            >
              {link.phrase}
            </Link>
          </Fragment>
        );
      })}
      {text.slice(found.length ? found[found.length - 1].start + found[found.length - 1].phrase.length : 0)}
    </>
  );
}
