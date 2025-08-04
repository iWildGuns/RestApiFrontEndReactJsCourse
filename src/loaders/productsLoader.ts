//

import { getProducts } from "../services/ProductServices";

export async function loader() {
  const products = await getProducts();

  return products;
}
