import Product from "@/server/models/Product";
import errorHandler from "@/server/helpers/errorHandler";

export async function GET() {
  try {
    const { products } = await Product.getProducts();

    return Response.json(products, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}
