import Image from "next/image";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="card overflow-hidden">
      <div className="relative h-48 w-full">
        <Image src={product.image} alt={product.title} fill className="object-cover" />
      </div>
      <div className="p-6">
        <span className="tag mb-2">{product.category}</span>
        <h3 className="display mt-2 mb-2 text-lg font-semibold">{product.title}</h3>
        <p className="mb-5 text-sm leading-relaxed opacity-70">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-semibold text-deep-green">{product.price}</span>
          <a
            href={product.buyUrl}
            target="_blank"
            rel="noopener"
            className="btn-primary !py-2 !px-4 text-sm"
          >
            Buy now
          </a>
        </div>
      </div>
    </div>
  );
}
