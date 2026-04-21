// Add this inside your renderShops function to keep the text white
function renderShops(data) {
  const grid = document.getElementById("shop-grid");
  grid.innerHTML = data
    .map(
      (shop) => `
        <div class="shop-card rounded-2xl overflow-hidden shadow-2xl">
            <img src="${shop.img}" class="w-full h-48 object-cover">
            <div class="p-5">
                <div class="flex justify-between items-center mb-2">
                    <h4 class="font-bold text-lg text-white">${shop.name}</h4>
                    <span class="text-blue-400 font-bold">KSh ${shop.price}</span>
                </div>
                <p class="text-gray-400 text-sm mb-4">
                    <i class="fa-solid fa-location-dot mr-1"></i>${shop.location}
                </p>
                <button onclick="bookShop('${shop.name}')" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition">
                    Book Now
                </button>
            </div>
        </div>
    `,
    )
    .join("");
}
