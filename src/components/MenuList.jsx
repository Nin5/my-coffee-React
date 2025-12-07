function MenuList() {
  const menus = [
    {
      name: "Latte",
      price: "55 บาท",
      img: "/a2.png"
    },
    {
      name: "Cappuccino",
      price: "50 บาท",
      img: "/a1.png"
    },
    {
      name: "Americano",
      price: "45 บาท",
      img: "/a4.png"
    },
    {
      name: "Mocha",
      price: "60 บาท",
      img: "/a3.png"
    },
  ];

  return (
    <section className="py-16 bg-amber-100">
      <h2 className="text-5xl font-serif font-bold text-center text-brown-700 tracking-wide drop-shadow mb-10">
        เมนูของร้าน
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto px-4">
        {menus.map((item, index) => (
          <div
            key={index}
            className="bg-white border border-amber-200 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition shadow-brown-200 duration-300"
          >
            <img
              src={item.img}
              alt={item.name}
              className="rounded-xl h-52 w-full object-contain mx-auto mb-4 bg-amber-50 p-3"
            />

            <h3 className="text-2xl font-semibold text-brown-700 text-center mt-2">
              {item.name}
            </h3>

            <p className="text-lg text-brown-600 text-center mb-1">
              {item.price}
            </p>

            <div className="text-center mt-3">
              <button className="bg-amber-700 text-white px-5 py-2 rounded-lg hover:bg-amber-800 transition">
                สั่งเลย
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MenuList;
