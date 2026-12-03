export const site = {
  name: "Kola Rabbit Farm",
  description: "Quality rabbit farming, livestock opportunities and practical guidance.",
  phone: "[Phone number to be added]",
  whatsapp: "", // Digits only, e.g. 2348012345678
  email: "[Email address to be added]",
  address: "[Farm address to be added]",
  hours: "[Business hours to be added]",
} as const;

export function inquiryHref(subject = "General inquiry") { return `/contact?subject=${encodeURIComponent(subject)}`; }
export function whatsappHref(message = "Hello Kola Rabbit Farm, I would like to make an inquiry.") {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : inquiryHref(message);
}
