import React, { useEffect,  } from 'react'
import Navbar from './Navbar';
import {useDispatch, useSelector} from 'react-redux';
import { fetchProducts } from '../features/Shopcart/productSlice';
import { addToCart } from '../features/Shopcart/cartSlice';

function ProductList() {
    // const [products,setProducts]=useState([]);
const {items:products,status}=useSelector((state)=>state.products);
const dispatch=useDispatch();
    useEffect(()=>{
// const fetchProducts=async()=>{
//    const response= await fetch('https://fakestoreapi.com/products')
//    const data=await response.json();
// //    console.log(data);
//    setProducts(data)
// }
// fetchProducts()
if(status==='idle'){
    dispatch(fetchProducts())
}
    },[status]);

    if(status==='loading')return <p>Loading Products..</p>
    if(status==='failed') return <p>Failed to load Products.Please try again</p>
  return (
    <>
    <Navbar/>
    <div className="product-list">
{ products.map(product=>(
<div className="product-card" key={product.id}>
    <img src={product.image} alt={product.title}/>
    <h2>{product.title.length>20?`${product.title.slice(0,20)}...`:product.title}</h2>
    <p>Price: ${product.price}</p>
    <button onClick={()=>dispatch(addToCart(product))}>ADD to cart</button>
</div>
)) }
    </div>
    </>
  )
}

export default ProductList
