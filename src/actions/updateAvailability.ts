//

import type { ActionFunctionArgs } from "react-router-dom";
import { updateAvailability } from "../services/ProductServices";

export async function action({ request }: ActionFunctionArgs) {
  const data = Object.fromEntries(await request.formData());

  await updateAvailability(+data.id);

  return {};
}
