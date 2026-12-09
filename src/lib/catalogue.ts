// Catalogue photos live in the top-level `catalogue/` folder of the repo:
//
//   catalogue/<Category name>/<Bag name>.jpg
//
// The folder name becomes the category tab and the file name becomes the bag's
// name ("Executive-Laptop-Bag.jpg" -> "Executive Laptop Bag"). A number at the
// start of a folder or file name only sets the order and is not shown
// ("1 Laptop Bags" comes before "2 Office Bags"). Photos are resized and
// converted to WebP during the build, so camera originals are fine to upload.

const thumbs = import.meta.glob<string>(
  "/catalogue/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default", query: "?w=640&format=webp&quality=78" },
);
const fulls = import.meta.glob<string>(
  "/catalogue/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default", query: "?w=1600&format=webp&quality=82" },
);

export type CatalogueItem = {
  name: string;
  thumb: string;
  full: string;
};

export type CatalogueCategory = {
  name: string;
  slug: string;
  items: CatalogueItem[];
};

const LEADING_NUMBER = /^\d+[\s._-]*/;

const sortKey = (raw: string) => {
  const m = raw.match(/^(\d+)/);
  return { n: m ? Number(m[1]) : Number.POSITIVE_INFINITY, text: raw.toLowerCase() };
};

const byOrder = (a: string, b: string) => {
  const ka = sortKey(a);
  const kb = sortKey(b);
  return ka.n - kb.n || ka.text.localeCompare(kb.text, undefined, { numeric: true });
};

export const displayName = (raw: string) =>
  raw
    .replace(/\.[^.]+$/, "")
    .replace(LEADING_NUMBER, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const build = (): CatalogueCategory[] => {
  const folders = new Map<string, { file: string; path: string }[]>();
  for (const path of Object.keys(thumbs)) {
    const [, , folder, file] = path.split("/");
    if (!folders.has(folder)) folders.set(folder, []);
    folders.get(folder)!.push({ file, path });
  }

  return [...folders.keys()].sort(byOrder).map((folder) => {
    const name = displayName(folder);
    const items = folders
      .get(folder)!
      .sort((a, b) => byOrder(a.file, b.file))
      .map(({ file, path }) => ({
        name: displayName(file),
        thumb: thumbs[path],
        full: fulls[path],
      }));
    return { name, slug: slugify(name), items };
  });
};

export const catalogue = build();
