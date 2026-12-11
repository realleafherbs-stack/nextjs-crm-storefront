// Shared by the initial inline script and client-side navigation sync.
const bodyClasses = [
  { path: "/compare", prefix: false, classes: "compare-page compare-page--refined" },
  { path: "/shop", prefix: false, classes: "shop-page" },
  { path: "/shop/", prefix: true, classes: "product-template" },
] as const;

export function getBodyClassForPath(pathname: string): string {
  return bodyClasses.find(({ path, prefix }) => prefix ? pathname.startsWith(path) : pathname === path)?.classes ?? "";
}

export function getBodyClassScript(): string {
  return `(${JSON.stringify(bodyClasses)}).some(function(r){if(r.prefix?location.pathname.startsWith(r.path):location.pathname===r.path){document.body.classList.add(...r.classes.split(" "));return true}return false});`;
}
