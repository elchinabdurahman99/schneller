export const serviceSchema = {
  name: "service",
  title: "Services",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "internationalizedArrayString",
    },
    {
      name: "description",
      title: "Description",
      type: "internationalizedArrayText",
    },
    {
      name: "icon",
      title: "Icon Name",
      type: "string",
      description: "Phosphor icon name e.g. Wrench, Pipe, Flame",
    },
    {
      name: "order",
      title: "Order",
      type: "number",
    },
  ],
};
