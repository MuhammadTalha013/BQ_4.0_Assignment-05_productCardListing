import { ProductCard } from "./components/ProductCard";

function App() {
  const items = [
   
    {
      id: 2,
      name: "Smart Fitness Band",
      price: 2499,
      quantity: 25,
      category: "Wearables",
      description: "Lightweight fitness band with step counter, sleep tracking, and notifications.",
      image: "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg"
    },
    {
      id: 3,
      name: "UltraBook Laptop",
      price: 74999,
      quantity: 12,
      category: "Computers",
      description: "Slim and powerful ultrabook with 512GB SSD and Intel i7 processor.",
      image: "https://images.pexels.com/photos/18105/pexels-photo.jpg"
    },
    {
      id: 4,
      name: "Leather Backpack",
      price: 1999,
      quantity: 55,
      category: "Bags",
      description: "Durable leather backpack with laptop compartment and multiple pockets.",
      image: "https://images.pexels.com/photos/322207/pexels-photo-322207.jpeg"
    },
    {
      id: 6,
      name: "Running Shoes",
      price: 2799,
      quantity: 80,
      category: "Footwear",
      description: "Lightweight running shoes with breathable mesh and cushioned sole.",
      image: "https://images.pexels.com/photos/19090/pexels-photo.jpg"
    },
    
    {
      id: 8,
      name: "Gaming Mouse",
      price: 1299,
      quantity: 100,
      category: "Computers",
      description: "High-precision gaming mouse with customizable RGB lighting.",
      image: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg"
    },
    {
      id: 9,
      name: "Coffee Maker",
      price: 3499,
      quantity: 35,
      category: "Kitchen",
      description: "Automatic drip coffee maker with timer and reusable filter.",
      image: "https://images.pexels.com/photos/1128257/pexels-photo-1128257.jpeg"
    },
    {
      id: 10,
      name: "Desk Organizer",
      price: 799,
      quantity: 200,
      category: "Office",
      description: "Multi-compartment wooden desk organizer for pens, notes, and accessories.",
      image: "https://images.pexels.com/photos/3826678/pexels-photo-3826678.jpeg"
    },
    {
      id: 11,
      name: "Yoga Mat",
      price: 999,
      quantity: 90,
      category: "Fitness",
      description: "Non-slip yoga mat with cushioning for comfortable workouts.",
      image: "https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-300">
      <h1 className="text-center bg-blue-900 text-white py-6 text-3xl font-bold shadow-md tracking-wide">
        Our Product Collection
      </h1>

      <div className="flex flex-wrap justify-center gap-6 p-6">
        {items.map((item) => (
          <ProductCard cardData={item} key={item.id} />
        ))}
      </div>
    </div>
  );
}

export default App;
