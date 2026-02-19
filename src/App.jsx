import { useState, useEffect } from "react"
import "./App.css"

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error(err))
  }, [])

  return (
    <div>
      <h2>Products List 😎🔥</h2>

      <table border="2">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Category</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Return Policy</th>
            <th>Shipping Info</th>
            <th>Thumbnail</th>
          </tr>
        </thead>

        <tbody>
          {products
            .filter((prod) => prod.price >= 10)
            .map((prod) => (
              <tr key={prod.id}>
                <td>{prod.id}</td>
                <td>{prod.title}</td>
                <td>{prod.category}</td>

                {/* Brand fallback */}
                <td>{prod.brand || "No Brand"}</td>

                <td>${prod.price}</td>
                <td>{prod.rating}</td>

                {/* Dummy info (API doesn't provide these) */}
                <td>7 Days Return</td>
                <td>Free Shipping</td>

                {/* Clickable thumbnail */}
                <td>
                  <a
                    href={prod.thumbnail}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={prod.thumbnail}
                      alt={prod.title}
                      width="50"
                    />
                  </a>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
