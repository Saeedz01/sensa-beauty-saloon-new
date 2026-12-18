import { MENU_CATEGORIES } from "@/lib/sensa-service-menu";

export default function ServicesCategoryNav() {
  return (
    <nav
      aria-label="Service categories"
      className="sticky top-[68px] z-40 border-b border-line bg-cream/95 backdrop-blur-md"
    >
      <div className="site-container">
        <ul className="flex gap-2.5 overflow-x-auto py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {MENU_CATEGORIES.map((category) => (
            <li key={category.id} className="shrink-0">
              <a
                href={`#${category.id}`}
                className="type-button-sm inline-flex min-h-11 items-center rounded-full border border-brand/30 bg-sand px-4 py-2 text-brand transition-colors hover:border-brand hover:bg-sand"
              >
                {category.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
