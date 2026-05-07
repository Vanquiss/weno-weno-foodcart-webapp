import { useContext } from "react"
import { CarritoContext } from "../../store"

function ProductItem({id, title, price, description, image}){

    const {addItem} = useContext(CarritoContext)

    
    return <div>
        {title} - ${price} <button onClick={ ()=>{ addItem({title, price}) } } > add Item </button>
        
    </div>
}

export default ProductItem