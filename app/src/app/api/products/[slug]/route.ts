import Product from "@/server/models/Product";
import errorHandler from "@/server/helpers/errorHandler";

interface ICtx {
  params: Promise<{ slug: string }>;
}

export async function GET(req: Request, ctx: ICtx) {
  try {
    const { slug } = await ctx.params;
    const product = await Product.getProductBySlug(slug);

    if (!product) throw { message: "Product not found", status: 404 };

    return Response.json(product, { status: 200 });
  } catch (err) {
    return errorHandler(err);
  }
}
