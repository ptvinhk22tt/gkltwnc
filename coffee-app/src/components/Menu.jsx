export default function Menu() {
  const leftMenu = [
    { name: "Cà phê sữa", price: "25k" },
    { name: "Cà phê muối", price: "25k" },
    { name: "Cà phê sữa dừa", price: "25k" },
    { name: "Cà phê sữa Sài Gòn", price: "25k" },
    { name: "Cà phê đen", price: "20k" },
  ];

  const rightMenu = [
    { name: "Cà phê Espresso", price: "35k" },
    { name: "Cà phê Mocha", price: "35k" },
    { name: "Cà phê Cappuccino", price: "35k" },
    { name: "Cà phê Latte", price: "35k" },
    { name: "Cà phê Ice Cream Latte", price: "40k" },
  ];

  return (
    <section className="bg-[#f5f0ea] py-16 px-6 text-center">

      
      <h2
        className="text-6xl mb-12 text-[#5c3b2e]"
        style={{ fontFamily: "Dancing Script, cursive" }}
      >
        Menu
      </h2>

      
      <div className="max-w-4xl mx-auto grid grid-cols-2 gap-10 text-left">

        
        <div className="space-y-4">
          {leftMenu.map((item, index) => (
            <div key={index} className="flex items-center text-lg text-[#4a2c2a]">
              <span>{item.name}</span>
              <span className="flex-1 border-b border-dotted border-gray-400 mx-2"></span>
              <span className="font-semibold">{item.price}</span>
            </div>
          ))}
        </div>

        
        <div className="space-y-4">
          {rightMenu.map((item, index) => (
            <div key={index} className="flex items-center text-lg text-[#4a2c2a]">
              <span>{item.name}</span>
              <span className="flex-1 border-b border-dotted border-gray-400 mx-2"></span>
              <span className="font-semibold">{item.price}</span>
            </div>
          ))}
        </div>
      </div>

      
      <div className="mt-12">
        <button className="bg-[#b9743a] text-white px-8 py-3 rounded-full text-lg shadow-md hover:bg-[#a8642f] transition">
          Xem thêm Menu
        </button>
      </div>
    </section>
  );
}