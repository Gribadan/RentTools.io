export const founder = {
  "@type": "Person",
  "@id": "https://asminkin.com/#person",
  name: "Ilya Asminkin",
  url: "https://asminkin.com/",
};

export function supportUrl(value?: string) {
  return value && /^https:\/\/www\.paypal\.com\/qrcodes\/p2pqrc\/[a-zA-Z0-9_-]+$/.test(value)
    ? value : null;
}
