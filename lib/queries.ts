import { client } from "./sanity";

export async function getServices(lang: string = "de") {
  return client.fetch(
    `*[_type == "service"] | order(order asc) {
      _id,
      "title": title[lang == $lang][0].value,
      "description": description[lang == $lang][0].value,
      icon,
      order
    }`,
    { lang }
  );
}

export async function getTestimonials() {
  return client.fetch(
    `*[_type == "testimonial"] | order(_createdAt desc) {
      _id,
      name,
      role,
      rating,
      "textDe": text[lang == "de"][0].value,
      "textEn": text[lang == "en"][0].value,
      approved
    }[approved == true]`
  );
}

export async function getPriceItems(lang: string = "de") {
  return client.fetch(
    `*[_type == "priceItem"] | order(order asc) {
      _id,
      "category": category[lang == $lang][0].value,
      "name": name[lang == $lang][0].value,
      price,
      unit,
      "note": note[lang == $lang][0].value,
      order
    }`,
    { lang }
  );
}

export async function getHeroImages() {
  return client.fetch(
    `*[_type == "heroImage"] | order(order asc) {
      _id,
      image,
      "altDe": alt[lang == "de"][0].value,
      "altEn": alt[lang == "en"][0].value,
      order
    }`
  );
}
