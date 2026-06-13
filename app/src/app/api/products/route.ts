import Product from "@/server/models/Product";
import errorHandler from "@/server/helpers/errorHandler";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 8;

    const { products } = await Product.getProducts(search, page, limit);

    return Response.json(products, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}
