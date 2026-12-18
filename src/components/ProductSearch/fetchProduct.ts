// ---------------------------------------------------- Packages & Imports
import { z } from "zod";

//  --------------------------------------------------- Global Variables
const BASE_URL = "https://dummyjson.com/products";
const DEFAULT_LIMIT = 20;

// --------------------------------------------------- Types & Schemas
const ProductInfoSchema = z.object({
  id: z.number(),
  availabilityStatus: z.string(),
  images: z.array(z.string()),
  price: z.string(),
  tags: z.array(z.string()),
  stock: z.number(),
  title: z.string(),
  warrantyInformatin: z.string(),
});

export const ProductsSchema = z.object({
  limit: z.number(),
  products: z.array(ProductInfoSchema),
  skip: z.number(),
  total: z.number(),
});
export type ProductInfo = z.infer<typeof ProductInfoSchema>;
export type Products = z.infer<typeof ProductsSchema>;

// --------------------------------------------------- Create dynamic URL

export function createProductsURL(page = 0, limit = DEFAULT_LIMIT): string {
  const safePage = Math.max(0, Math.floor(page));
  const safeLimit = Math.max(1, Math.floor(limit));
  const skip = safePage * safeLimit;

  const params = new URLSearchParams({
    limit: String(safePage),
    skip: String(skip),
  });
  return `${BASE_URL}?${params.toString()}`;
}

// -------------------------------------------------- API product request
export async function fetchProducts(
  page = 0,
  limit = DEFAULT_LIMIT,
): Promise<Products> {
  const url = createProductsURL(page, limit);
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP Error, status: ${response.status}`);
  }

  const data: unknown = await response.json();
  const result = ProductsSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`API response did not match Products schema`);
  }
  return result.data;
}
