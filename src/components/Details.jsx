import React from "react";
import Cards from "./Cards";

export default function Details() {
  return (
    <>
      <section className="py-12">
        <div className="container flex justify-between mx-auto px-4">
          <div>
            <h2 className="text-3xl font-bold mb-4">Details</h2>
            <p className="text-lg text-gray-700 mb-8">
              This is a simple details section containing relevant information
              about the product or service.
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <img
              className="w-full md:flex-1 object-cover h-96 rounded-lg"
              src="https://www.goeinswilliams.com/new/wp-content/uploads/2026/09/Entreprenuerial-Blog-1024x682.jpg"
              alt="Business handshake over contract"
            />
          </div>
          <div></div>
        </div>
      </section>

      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <Cards
        image={
          "https://www.goeinswilliams.com/new/wp-content/uploads/2026/09/Entreprenuerial-Blog-1024x682.jpg"
        }
        alt={"title"}
        title={"Business Growth"}
        description={
          "We provide strategies and solutions to help your business grow and succeed in a competitive market."
        }
      />

      <Cards
        image={
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw6UwuL3aDQ6R_4fUlL5DHu_hpMKKXNNmvKADxhv8qbQ&s=10"
        }
        alt={"title"}
        title={"Innovation"}
        description={
          "We foster innovation and creativity to help your business stay ahead of the curve and adapt to changing market trends."
        }
      />

      <Cards
        image={
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0Dh612UuUQQLwQZBxHxoKhGBEYnhBm7gkvFIBxx1dx_k1E7rv7rJrdKPE&s=10"
        }
        alt={"title"}
        title={"Uplifting"}
        description={
          "We empower individuals and communities to reach their full potential and create positive change."
        }
      />

      <Cards 
      image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaLYx7fay3ZXi6OPJotXcRUN1nkodWZRLbX8CvV-Grjg&s=10"}
      alt={"title"}
      title={"Collaboration"}
      description={
        "We believe in the power of collaboration to drive meaningful impact and create lasting change."
      }
      />
      </div>
    </>
  );
}
