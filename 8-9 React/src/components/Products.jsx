import { useState } from "react";
// import shoes from "../assets/shoes.jpg";
import { Card } from "./Card";

export const Products = () => {
  const [products, setProducts] = useState([
    // Shoes
    {
      id: 1,
      category: "Shoes",
      title: "Running Shoes",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      price: 120,
      desc: "Lightweight running shoes for everyday training.",
    },
    {
      id: 2,
      category: "Shoes",
      title: "White Sneakers",
      rating: 4.2,
      image:
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500",
      price: 95,
      desc: "Classic white sneakers with premium comfort.",
    },

    // T-Shirts
    {
      id: 3,
      category: "T-Shirts",
      title: "Basic White T-Shirt",
      rating: 4.4,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
      price: 25,
      desc: "Comfortable cotton t-shirt for everyday wear.",
    },
    {
      id: 4,
      category: "T-Shirts",
      title: "Black Graphic Tee",
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500",
      price: 35,
      desc: "Stylish graphic tee with modern design.",
    },

    // Pants
    {
      id: 5,
      category: "Pants",
      title: "Slim Fit Jeans",
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
      price: 60,
      desc: "Premium slim-fit denim jeans.",
    },
    {
      id: 6,
      category: "Pants",
      title: "Jogger Pants",
      rating: 4.3,
      image:
        "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500",
      price: 50,
      desc: "Comfortable joggers for casual and active wear.",
    },

    // Accessories
    {
      id: 7,
      category: "Accessories",
      title: "Classic Wrist Watch",
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500",
      price: 180,
      desc: "Elegant wrist watch with leather strap.",
    },
    {
      id: 8,
      category: "Accessories",
      title: "Leather Backpack",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
      price: 90,
      desc: "Durable leather backpack for daily use.",
    },
  ]);


 


  const deleteProduct = (idToDelete) => {
    const updated = products.filter((item, index) => item.id !== idToDelete);
    setProducts(updated);
  };

  const [category, setCategory] = useState("All");

  const prodCat = ["All", ...new Set(products.map((item) => item.category))];
  // console.log(prodCat);

  const [showModal, setShowModal] = useState(false);

  const [titleValue, setTitleValue] = useState("");
  const [priceValue, setPriceValue] = useState("");
  const [categoryValue, setCategoryValue] = useState("");
  const [imageValue, setImageValue] = useState("");
  const [ratingValue, setRatingValue] = useState("");
  const [descValue, setDescValue] = useState("");

  const [editId, setEditId] = useState(null);

  // set le duplicate value hatauncha, new set le unique value ko array banaucha

  // const filterProducts = (category) => {
  //   const filtered = products.filter(
  //     (item, index) => item.category === category,
  //   );
  //   setProducts(filtered);
  // };

  const addProduct = () => {
    if (editId) {
      setProducts(
        products.map((item, index) =>
          item.id === editId
            ? {
                ...item,
                title: formData.title,
                price: priceValue,
                category: categoryValue,
                image: imageValue,
                rating: ratingValue,
                desc: descValue,
              }
            : item,
        ),
      );
    } else {
      const newProduct = formData
      setProducts([...products, newProduct]);
    }
   setFormData({
    title: "",
    category : "",


   })
    setEditId(null);
    setShowModal(false);
    // console.log(newProduct.id);
  };

  const editProduct = (product) => {
    setEditId(product.id);
    setTitleValue(product.title);
    setPriceValue(product.price);
    setCategoryValue(product.category);
    setImageValue(product.image);
    setRatingValue(product.rating);
    setDescValue(product.desc);
    setShowModal(true);
  };

  const newProducts =
    category === "All"
      ? products
      : products.filter((item, index) => item.category === category);

  const closeModal = () => {
    setShowModal(false);
    setEditId(null);
    setTitleValue("");
    setPriceValue("");
    setCategoryValue("");
    setImageValue("");
    setRatingValue("");
    setDescValue("");
  };

   const [formData,setFormData] = useState(
     {
        id: "",
        category: "",
        title: "",
        price: "",
        image: "",
        rating: "",
        desc: ""
     })
  const handleChange = (e)=> {
   const {name,value} = e.target

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));


 }

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      <h1 className="text-center font-bold text-4xl ">Products Listing</h1>
      <div className="flex gap-2 justify-center py-4">
        {prodCat.map((item, index) => (
          <button
            key={index}
            onClick={() => setCategory(item)}
            className={`border border-slate-400  py-2 px-6 rounded-lg ${category === item ? "bg-red-500 text-white font-bold" : ""}`}
          >
            {item.toUpperCase()}
          </button>
        ))}

      </div>
      <div className="flex justify-end w-full">
        <button
          onClick={() => setShowModal(true)}
          className=" bg-blue-500 text-white px-4 py-4 rounded-lg mr-4"
        >
          + Add product
        </button>
      </div>

      <div className="cards py-8 px-20 grid gap-4 grid-cols-3">
        {/* <Card product={product} /> */}
        {/* <Card product={product} /> */}
        {/* <Card product={product} /> */}

        {newProducts.map((item, index) => (
          <Card
            key={item.id}
            product={item}
            deleteProduct={deleteProduct}
            editProduct={editProduct}
          />
        ))}
      </div>
      <div
        className={`bg-white  ${
          showModal ? "flex" : "hidden"
        } text-black fixed h-[90vh] w-[45vw] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-2xl rounded-lg `}
      >
        <div className="flex flex-col w-full  justify-end p-4">
          <button
            onClick={() => closeModal()}
            className="absolute top-3 right-3 text-3xl font-bold"
          >
            ×
          </button>
          <h1 className=" text-xl font-bold text-center text-blue-500 mt-2">
            {editId ? "Edit Product" : "Add a new Product"}
          </h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addProduct();
            }}
            className="flex flex-col gap-4 w-full"
          >
            <label htmlFor="title" className="font-bold text-sm">
              Title:
            </label>
            <input
              type="text"
              placeholder="Title"
              name="title"
              value={formData.title}
              onChange={(e) => handleChange(e)}
              className="p-2 rounded-lg text-black border border-black"
            />
            <label htmlFor="category" className="font-bold text-sm">
              Category:
            </label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={(e) => handleChange(e)}
              placeholder="Category"
              className="p-2 rounded-lg text-black border border-black"
            />
            <label htmlFor="price" className="font-bold text-sm">
              Price:
            </label>
            <input
              type="number"
              placeholder="Price"
              title="category"
              name="price"


            value={formData.price}
              onChange={(e) => handleChange(e)}
              className="p-2 rounded-lg text-black border  border-black"
            />
            <label htmlFor="image" className="font-bold text-sm">
              Image URL:
            </label>
            <input
              type="text"
         
              name="image"

               value={formData.image}
              onChange={(e) => handleChange(e)}
              placeholder="Image URL"
              className="p-2 rounded-lg text-black border border-black"
            />
            <label htmlFor="rating" className="font-bold text-sm">
              Rating:
            </label>
            <input
              type="number"
              placeholder="Rating"
              name="rating"

              value={formData.rating}
              onChange={(e) => handleChange(e)}
              className="p-2 rounded-lg text-black border border-black"
            />
            <label htmlFor="desc" className="font-bold text-sm">
              Description:
            </label>
            <textarea
              placeholder="Description"
              name="desc"
                      value={formData.desc}
              onChange={(e) => handleChange(e)}

                      

              className="p-2 rounded-lg text-black border border-black resize-none h-20"
            />
            <button
              type="submit"
              disabled={
                !formData.title.trim() ||
                !formData.category.trim() 
             
              }
              className="bg-blue-500 text-white px-4 py-2 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {editId ? "Update Product" : "Add Product"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
