/**
 * Shared sub-navigation links used in the header bar across pages.
 */
export const navItems = [
  { name: "Ventes Flash", path: "/" },
  { name: "Service Client", path: "/services" },
  { name: "Cartes cadeaux", path: "/services" },
  { name: "Vendre", path: "/dashboard" },
];

/**
 * Extended nav items used on the Services page.
 */
export const navItemsExtended = [
  ...navItems,
  { name: "Goobol Basics", path: "/produit" },
  { name: "Cuisine et Maison", path: "/" },
  { name: "Informatique", path: "/" },
];
