// URL-Beispiele:
// 1 Person:      https://example.com/?n=Klaudia
// 2 Personen:    https://example.com/?n=Klaudia%20Peter
// Mehrere:       https://example.com/?n=Klaudia%20Peter%20Sam
//
// Mit anw=true erscheint der Text für Gäste, die dabei waren
// (inkl. Foto-Links). Ohne anw truerden stattdessen 4 Bilder angezeigt:
// https://example.com/?n=Klaudia%20Peter&anw=true

const params = new URLSearchParams(window.location.search);
const guestName = params.get("n")?.trim() || "";
const anwesend = params.get("anw")?.trim() || "";

const names = guestName.split(/\s+/).filter(Boolean);

const formattedNames =
  names.length > 1
    ? names.slice(0, -1).join(", ") + " und " + names[names.length - 1]
    : names[0] || "";

const isGroup = names.length > 1;
const isAnwesend = Boolean(anwesend && anwesend.toLowerCase() === "true");

const thanksText = document.querySelector<HTMLDivElement>(".thanks-text");

if (thanksText) {
  const greeting = formattedNames ? `Hallo ${formattedNames},` : "Hallo,";

  const greetingSpan = document.createElement("span");
  greetingSpan.className = "Anrede";
  greetingSpan.textContent = greeting;
  const andrede = isGroup ? "ihr" : "du";
  const haben = isGroup ? "habt" : "hast";
  const wart = isGroup ? "wart" : "warst";

  const message = isAnwesend
    ? `\nvielen Dank, dass ${andrede} da ${wart} und unseren Tag so einzigartig und bezaubernd gemacht ${haben} ♡ \nWir hätten es uns nicht schöner vorstellen können!`
    : `\nvielen Dank, dass ${andrede} an uns gedacht ${haben}. \nWir haben uns sehr gefreut!`;

  thanksText.replaceChildren(greetingSpan, document.createTextNode(message));
}

// Foto-Bereiche je nach Anwesenheit ein-/ausblenden
const photoText = document.querySelector<HTMLElement>("#photo-text");
const photoLinks = document.querySelector<HTMLElement>("#photo-links");
const imageGallery = document.querySelector<HTMLElement>("#image-gallery");

if (photoText) photoText.hidden = !isAnwesend;
if (photoLinks) photoLinks.hidden = !isAnwesend;
if (imageGallery) imageGallery.hidden = isAnwesend;
