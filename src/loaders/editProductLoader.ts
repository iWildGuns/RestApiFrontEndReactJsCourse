//

import { redirect, type LoaderFunctionArgs } from "react-router-dom";
import { getProductsById } from "../services/ProductServices";

export async function loader({ params }: LoaderFunctionArgs) {
  if (params.id !== undefined) {
    const product = await getProductsById(+params.id);
    if (!product) {
      //   throw new Response("", { status: 404, statusText: "No Encontrado" });
      return redirect("/");
    }
    return product;
  }
}
