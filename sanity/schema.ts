import { serviceSchema } from "./schemas/service";
import { testimonialSchema } from "./schemas/testimonial";
import { priceItemSchema } from "./schemas/priceItem";
import { heroImageSchema } from "./schemas/heroImage";

export const schema = {
  types: [serviceSchema, testimonialSchema, priceItemSchema, heroImageSchema],
};
