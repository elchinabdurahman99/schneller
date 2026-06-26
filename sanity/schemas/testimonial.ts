export const testimonialSchema = {
  name: "testimonial",
  title: "Testimonials",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Name",
      type: "string",
    },
    {
      name: "role",
      title: "Role / Occupation",
      type: "string",
    },
    {
      name: "rating",
      title: "Rating (1-5)",
      type: "number",
      validation: (Rule: any) => Rule.min(1).max(5),
    },
    {
      name: "text",
      title: "Review Text",
      type: "internationalizedArrayText",
    },
    {
      name: "approved",
      title: "Approved",
      type: "boolean",
      initialValue: false,
    },
  ],
};
