import { Link, useParams } from "react-router";
import shoes from "../assets/shoes.jpg";
import { ProductsData } from "./Products";


export const Course = () => {
  const params = useParams()
 const product = ProductsData.find(
    (item) => item.id === Number(params.id)
  );
 return (
    // <Link to={${product.title}?category=${product.category}&rating=${product.rating}&price=${product.price}} className="card relative hover:scale-105 transition-all ease-in-out duration-300 w-100 flex flex-col gap-2 bg-white border-2 border-[#E6E6E6] shadow-xl ">
    <Link to={`${product.id}} className="card relative hover:scale-105 transition-all ease-in-out duration-300 w-100 flex flex-col gap-2 bg-white border-2 border-[#E6E6E6] shadow-xl `}>
      <div className="h-80 w-100 ">
        <img
          className="h-full w-full object-cover"
          src={product.image}
          alt=""
        />
      </div>
      {product.category && (
        <div className="absolute bg-amber-400 text-white rounded-2xl px-4 py-2 top-2 left-2 text-lg font-bold ">
          {product.category}
        </div>
      )}
      <div className="flex flex-col gap-2 p-4">
        <h1 className="font-bold text-xl">{product.title}</h1>
        <p>{product.desc}</p>
        <h3>Rating: {product.rating}</h3>

        <div className="flex justify-end">
          <h3 className="font-semibold text-lg text-red-400">
            Price : $ {product.price}
          </h3>
        </div>
        <button
          onClick={() => editProduct(product)}
          className="bg-green-500 text-white font-semibold px-3 py-2 rounded-lg"
        >
          Edit
        </button>
        <button
          onClick={() => deleteProduct(product.id)}
          className="bg-red-600 text-white rounded-lg font-semibold py-2"
        >
          Delete
        </button>
        <button className="bg-black text-white rounded-lg py-4 font-bold ">
          Add to cart
        </button>
      </div>
    </Link>
  );
};