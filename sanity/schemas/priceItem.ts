export const priceItemSchema = {
  name: "priceItem",
  title: "Price Items",
  type: "document",
  fields: [
    {
      name: "category",
      title: "Category",
      type: "internationalizedArrayString",
    },
    {
      name: "name",
      title: "Service Name",
      type: "internationalizedArrayString",
    },
    {
      name: "price",
      title: "Price (number)",
      type: "number",
    },
    {
      name: "unit",
      title: "Unit (e.g. /Stunde, /m³)",
      type: "string",
    },
    {
      name: "note",
      title: "Note",
      type: "internationalizedArrayString",
    },
    {
      name: "order",
      title: "Order",
      type: "number",
    },
  ],
};
