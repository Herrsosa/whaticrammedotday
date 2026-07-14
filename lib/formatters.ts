const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(value: string) {
  return dateFormatter.format(new Date(`${value}T00:00:00Z`));
}

export function articleSectionId(value: string) {
  return value
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function articleTopic(category: string) {
  if (category.toLowerCase().includes("ai")) return "AI";
  if (category.toLowerCase().includes("macro")) return "Macro";
  if (category.toLowerCase().includes("crypto")) return "Crypto";
  return "Other";
}
