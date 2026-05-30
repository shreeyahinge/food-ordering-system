import React, { useState } from "react";

function App() {

  const foods = [
    { id: 1, name: "Pizza", price: 250, image: "🍕" },
    { id: 2, name: "Burger", price: 120, image: "🍔" },
    { id: 3, name: "Pasta", price: 180, image: "🍝" },
    { id: 4, name: "Sandwich", price: 100, image: "🥪" },
    { id: 5, name: "Fries", price: 90, image: "🍟" },
    { id: 6, name: "Cold Drink", price: 60, image: "🥤" }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (food) => {

    const existingItem = cart.find(
      (item) => item.id === food.id
    );

    if (existingItem) {

      setCart(
        cart.map((item) =>
          item.id === food.id
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item
        )
      );

    } else {

      setCart([
        ...cart,
        {
          ...food,
          quantity: 1
        }
      ]);

    }
  };

  const increaseQty = (id) => {

    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    );
  };

  const decreaseQty = (id) => {

    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalAmount = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const placeOrder = () => {

    if (cart.length === 0) {

      alert("Cart is Empty!");

    } else {

      alert("Order Placed Successfully!");

      setCart([]);
    }
  };

  return (
    <div>

      <header>
        <h1>Online Food Ordering System</h1>
        <p>Order Delicious Food Online</p>
      </header>

      <div className="container">

        <div className="menu">

          <h2>Food Menu</h2>

          <div className="food-list">

            {foods.map((food) => (

              <div
                className="food-card"
                key={food.id}
              >

                <div className="emoji">
                  {food.image}
                </div>

                <h3>{food.name}</h3>

                <p>₹{food.price}</p>

                <button
                  onClick={() =>
                    addToCart(food)
                  }
                >
                  Add To Cart
                </button>

              </div>

            ))}

          </div>

        </div>

        <div className="cart">

          <h2>Your Cart</h2>

          {cart.length === 0 ? (

            <p>No Items Added</p>

          ) : (

            <>
              {cart.map((item) => (

                <div
                  className="cart-item"
                  key={item.id}
                >

                  <span>{item.name}</span>

                  <span>₹{item.price}</span>

                  <div>

                    <button
                      onClick={() =>
                        decreaseQty(item.id)
                      }
                    >
                      -
                    </button>

                    <span className="qty">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQty(item.id)
                      }
                    >
                      +
                    </button>

                  </div>

                </div>

              ))}

              <h3>
                Total: ₹{totalAmount}
              </h3>

              <button
                className="order-btn"
                onClick={placeOrder}
              >
                Place Order
              </button>

            </>
          )}

        </div>

      </div>

    </div>
  );
}

export default App;