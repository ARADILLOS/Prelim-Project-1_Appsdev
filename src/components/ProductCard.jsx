import "./objects";
import Button from "./button.jsx";

 function ProductCard({ product }){
 
   return (
     <div className="product-card">
       <img src={product.image} alt={product.name} />
       <h2>{product.name}</h2>
       <p>{product.description}</p>
       <span>${product.price.toFixed(2)}</span>
       <Button name={product.name}/>
     </div>
   );
 }

export default ProductCard;