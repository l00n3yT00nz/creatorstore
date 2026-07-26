import Link from "next/link";

type ProductCardProps = {
  category: string;
  title: string;
  description: string;
  price: string;
  image: string;
  paypalLink: string;
};

export default function ProductCard({
  category,
  title,
  description,
  price,
  image,
  paypalLink,
}: ProductCardProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <img
        src={image}
        alt={title}
        className="h-52 w-full object-cover"
      />
      <div className="p-6">
        <p className="text-sm font-semibold text-indigo-600">
          {category}
        </p>

        <h4 className="mt-2 text-xl font-bold">
          {title}
        </h4>

        <p className="mt-3 text-gray-600">
          {description}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-2xl font-bold">
            {price}
          </span>

          
            href={paypalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700"
          >
            Buy Now
          </a>
        </div>
      </div>
    </div>
  );
}