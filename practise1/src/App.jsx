import { useState } from "react"
import ProductList from "./components/productList"
import Basket from "./components/basket"
import "./App.css"
export default function App() {
  const [products] = useState([
    { id: 101, title: "Psychology", price: 28, photo: "https://m.media-amazon.com/images/I/81-1oTYr4sL._AC_UF1000,1000_QL80_.jpg"},
    { id: 102, title: "Philosophy", price: 42, photo: "https://gutterbookshop.com/wp-content/uploads/2024/01/dk-philosophy.jpg"},
    { id: 103, title: "Biology", price: 35, photo: "https://dk.com/cdn/shop/files/getfile_047b7a4f-d19d-4cad-a78e-147f2955f0b2.jpg?v=1759829664&width=1024"},
    { id: 104, title: "History", price: 25, photo: "https://m.media-amazon.com/images/I/81tndPuXhSL._AC_UF1000,1000_QL80_.jpg"},
    { id: 105, title: "Math", price: 32, photo: "https://booksandyou.in/cdn/shop/files/TheMathBook_1.webp?v=1732795361"},
  ])

  const [basket, setBasket] = useState([])

  const moveToCart = (product) => {
    const exists = basket.find((item) => item.id === product.id)

    if (exists) {
      setBasket(
        basket.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )
    } else {
      setBasket([...basket, { ...product, quantity: 1 }])
    }
  }

  const increase = (id) => {
    setBasket(
      basket.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }

  const decrease = (id) => {
    setBasket(
      basket
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity - 1) }
            : item
        )
    )
  }

  const remove = (id) => {
    setBasket(basket.filter((item) => item.id !== id))
  }

  return (
    <div>
      <h2 color="white">Shop</h2>

      <ProductList products={products} moveToCart={moveToCart} />

      <Basket
        basket={basket}
        increase={increase}
        decrease={decrease}
        remove={remove}
      />
    </div>
  )
}
