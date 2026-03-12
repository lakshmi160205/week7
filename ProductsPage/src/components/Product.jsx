import Products from "./Products";

function Product(props){
    let {productId,name,price,brand,description,image}=props.messages;

    return(
        <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300">
            <img 
                src={image} 
                alt="" 
                className="w-full h-48 object-cover rounded-lg mb-3"
            />

            <h4 className="text-lg font-semibold">{name}</h4>
            <p className="text-sm text-gray-500">{brand}</p>
            <p className="text-sm text-gray-600 mt-2">{description}</p>
            <p className="text-lg font-bold text-blue-600 mt-3">${price}</p>
        </div>
    )
}

export default Product;