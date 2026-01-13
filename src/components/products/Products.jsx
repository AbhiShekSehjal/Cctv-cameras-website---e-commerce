import { useState } from "react";
import products from "./ProductsData";

function Products() {
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedPrice, setSelectedPrice] = useState("");

    const categories = ["Clothing", "Footwear", "Accessories"];
    const prices = ["Under 30", "30 to 60", "Above 60"];

    const filteredProducts = products.filter((product) => {
        let categoryMatch = selectedCategory ? product.category === selectedCategory : true;
        let priceMatch = true;

        if (selectedPrice === "Under 30") {
            priceMatch = product.price < 30;
        } else if (selectedPrice === "30 to 60") {
            priceMatch = product.price >= 30 && product.price <= 60;
        } else if (selectedPrice === "Above 60") {
            priceMatch = product.price > 60;
        }

        return categoryMatch && priceMatch;
    });

    const resetFilters = () => {
        setSelectedCategory("");
        setSelectedPrice("");
    };

    return (
        <div className="container-fluid mt-3 p-4">
            <h1 className="text-center otherText">Our Products</h1>

            <div className="row">
                {/* Filters - Left */}
                <div className="col-md-3 border-end mb-4 mb-md-0">
                    <h4>Filter by</h4>

                    <div className="mb-3" >
                        <label className="form-label fw-bold">Category</label>
                        <select
                            className="select-filter"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="">All Categories</option>
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-bold">Price</label>
                        <select
                            className="select-filter"
                            value={selectedPrice}
                            onChange={(e) => setSelectedPrice(e.target.value)}
                        >
                            <option value="">All Prices</option>
                            {prices.map((price) => (
                                <option key={price} value={price}>
                                    {price}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button className="button3 mt-3 w-100" onClick={resetFilters}>
                        Clear All
                    </button>
                </div>

                {/* Products - Right */}
                <div className="col-md-9">
                    <h4>Products</h4>
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3">
                        {filteredProducts.map((product) => (
                            <div key={product.id} className="mb-4">
                                <div className="card rounded-0 h-100">
                                    <div className="card-body d-flex flex-column">
                                        <img
                                            src="images/mainImg1.jpg"
                                            alt={product.name}
                                            className="img-fluid mb-3"
                                        />
                                        <h5 className="card-title">{product.name}</h5>
                                        <p className="card-text">Category: {product.category}</p>
                                        <p className="card-text">Price: ${product.price}</p>
                                        <button className="button3 mt-auto">Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {filteredProducts.length === 0 && <p>No products found.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Products;