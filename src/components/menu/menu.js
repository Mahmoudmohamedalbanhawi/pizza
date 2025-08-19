import React from 'react';
import '../../index.css';
import Items from '../items/items';

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function Menu() {
   const pizza = pizzaData;
   return (
      <React.Fragment>
         <h3 className="mt-10 mb-10 font-weight-medium border-t border-b border-black p-10 text-center">
  OUR MENU
</h3>

{pizza.length > 0 ? (
  <ul className="flex flex-row flex-wrap w-80  ">
    {pizza.map((pizzaItem, index) => (
      <Items
        key={index}
        name={pizzaItem.name}
        ingredients={pizzaItem.ingredients}
        price={pizzaItem.price}
        photoName={pizzaItem.photoName}
        soldOut={pizzaItem.soldOut}
      />
    ))}
  </ul>
) : (
  <p className="text-center text-gray-500 mt-10">hello koko</p>
)}


      </React.Fragment>
   );
}


export default Menu;
