import Link from "next/link";

export type Crumb = {
  name: string;
  path: string;
};

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Brotkrumen-Navigation" className="text-sm text-warmgray-500">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden>›</span>}
              {isLast ? (
                <span aria-current="page" className="text-warmgray-700">
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="hover:text-terra-600">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
