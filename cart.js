let items = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 25000,
    oldPrice: 32000,
    discount: "22% OFF",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 32000,
    oldPrice: 40000,
    discount: "20% OFF",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Laptop Bag",
    price: 18000,
    oldPrice: 23000,
    discount: "22% OFF",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1667411424598-96b5e5f3139b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGFwdG9wJTIwYmFja3BhY2t8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 4,
    name: "Sneakers",
    price: 27000,
    oldPrice: 35000,
    discount: "23% OFF",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: 22000,
    oldPrice: 28000,
    discount: "21% OFF",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Office Chair",
    price: 45000,
    oldPrice: 58000,
    discount: "22% OFF",
    category: "Furniture",
    image:
      "https://images.unsplash.com/photo-1688578735427-994ecdea3ea4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b2ZmaWNlJTIwY2hhaXJ8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 7,
    name: "Table Lamp",
    price: 12000,
    oldPrice: 15000,
    discount: "20% OFF",
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    name: "Coffee Mug",
    price: 5000,
    oldPrice: 6500,
    discount: "23% OFF",
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1616241673347-67fb5dfa3167?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y29mZmVlJTIwbXVnfGVufDB8fDB8fHww",
  },
  {
    id: 9,
    name: "Phone Stand",
    price: 4000,
    oldPrice: 5000,
    discount: "20% OFF",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10,
    name: "Gaming Mouse",
    price: 15000,
    oldPrice: 19000,
    discount: "21% OFF",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 11,
    name: "Mechanical Keyboard",
    price: 28000,
    oldPrice: 35000,
    discount: "20% OFF",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 12,
    name: "Sunglasses",
    price: 9000,
    oldPrice: 11500,
    discount: "22% OFF",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 13,
    name: "Travel Bag",
    price: 23000,
    oldPrice: 29000,
    discount: "21% OFF",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 14,
    name: "Wall Clock",
    price: 11000,
    oldPrice: 14000,
    discount: "21% OFF",
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 15,
    name: "Water Bottle",
    price: 6000,
    oldPrice: 8000,
    discount: "25% OFF",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 16,
    name: "Desk Organizer",
    price: 8000,
    category: "Office",
    image:
      "https://images.unsplash.com/photo-1644463589256-02679b9c0767?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGVzayUyMG9yZ2FuaXplcnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 17,
    name: "Power Bank",
    price: 17000,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 18,
    name: "Perfume",
    price: 14000,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 19,
    name: "Handbag",
    price: 26000,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 20,
    name: "Hair Dryer",
    price: 19500,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1727364438136-6edc10ef0a52?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpciUyMGRyeWVyfGVufDB8fDB8fHww",
  },
  {
    id: 21,
    name: "LED Strip Light",
    price: 13000,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1774005371075-7e2cb5efca48?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bGVkJTIwc3RyaXAlMjBsaWdodHxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 22,
    name: "Mini Fan",
    price: 7000,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1718815416565-c65944a5ec14?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWluaSUyMGZhbnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 23,
    name: "Notebook Set",
    price: 4500,
    category: "Office",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 24,
    name: "Digital Camera",
    price: 250000,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 25,
    name: "Tripod Stand",
    price: 16000,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1762592818554-2414a125580e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dHJpcG9kJTIwc3RhbmR8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 26,
    name: "Face Cream",
    price: 9500,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZmFjZSUyMGNyZWFtfGVufDB8fDB8fHww",
  },
  {
    id: 27,
    name: "Dining Plate Set",
    price: 21000,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1758810741861-d206a70a539a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZGluaW5nJTIwcGxhdGUlMjBzZXR8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 28,
    name: "Classic Wristwatch",
    price: 30000,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 29,
    name: "Wireless Earbuds",
    price: 24000,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 30,
    name: "Reading Glasses",
    price: 7500,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1647825281567-29559d044761?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHJlYWRpbmclMjBnbGFzc2VzfGVufDB8fDB8fHww",
  },
];

let box = document.querySelector("#box");
let form = document.querySelector("#searchForm");
let inputBox = document.querySelector("#inputBox");

function getItems(arr) {
  return arr
    .map(function (value) {
      let oldPriceText = "";
      let discountBadge = "";
      let priceText = "";

      if (value.oldPrice) {
        oldPriceText = `<span class="text-xs sm:text-sm text-slate-400 line-through">₦${value.oldPrice.toLocaleString()}</span>`;

        discountBadge = `<div class="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">${value.discount}</div>`;

        priceText = `
    <div class="flex items-center gap-2 sm:gap-3 mt-2 sm:mt-4">
      <span class="text-base sm:text-lg font-bold text-slate-900">
        ₦${value.price.toLocaleString()}
      </span>
      ${oldPriceText}
    </div>
  `;
      } else {
        priceText = `
    <div class="mt-2 sm:mt-4">
      <span class="text-base sm:text-lg font-bold text-slate-900">
        ₦${value.price.toLocaleString()}
      </span>
    </div>
  `;
      }

     return `
  <div class="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition border border-slate-200 relative">
    ${discountBadge}
    <img src="${value.image}" alt="${value.name}" class="w-full h-36 sm:h-56 object-cover">

    <div class="p-3 sm:p-5">
      <p class="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-blue-600 mb-1 sm:mb-2">
        ${value.category}
      </p>

      <h3 class="text-base sm:text-xl font-bold text-slate-900 mb-2 leading-snug truncate sm:whitespace-normal sm:overflow-visible sm:text-clip">
        ${value.name}
      </h3>

      ${priceText}

      <button class="mt-3 sm:mt-4 w-full px-3 py-2 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-700 transition duration-200">
        Add to Cart
      </button>
    </div>
  </div>
`;
    })
    .join("");
}

box.innerHTML = getItems(items);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let val = inputBox.value.toLowerCase().trim();

  let newArr = items.filter(function (value) {
    return value.name.toLowerCase().includes(val);
  });

  box.innerHTML = getItems(newArr);
});
