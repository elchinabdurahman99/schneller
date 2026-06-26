export const heroImageSchema = {
  name: "heroImage",
  title: "Hero Images",
  type: "document",
  fields: [
    {
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "alt",
      title: "Alt Text",
      type: "internationalizedArrayString",
    },
    {
      name: "order",
      title: "Order",
      type: "number",
    },
  ],
};
