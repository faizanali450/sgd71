"use client";
import React from "react";


const HomePage = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 text-center">
      <h1 className="text-5xl font-extrabold text-red-700 mb-6">
        🍔 Welcome to FastBite 🍕
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-10">
        Burgers, fries, pizzas, and more! FastBite brings your favorite fast food 
        straight to your taste buds — fresh, hot, and always delicious.
      </p>

      
      <div className="relative w-full max-w-3xl h-80 mx-auto rounded-2xl overflow-hidden shadow-xl border border-red-300">
        <img
          src="fast.jpg"
          alt="Fast Food Combo"
          
          className="object-cover"
        />
      </div>

      
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <button className="bg-red-600 px-6 py-3 rounded-full text-white font-semibold hover:bg-red-700 transition">
          Order Now
        </button>
        <button className="border border-red-600 px-6 py-3 rounded-full text-red-600 hover:bg-red-100 transition">
          View Menu
        </button>
      </div>
    </section>
  );
};

export default HomePage;
