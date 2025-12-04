// Menú del restaurante (puedes editarlo)

// script.js (parte superior)

const menuSections = {
  "entradas": {
    title: "Entradas",
    items: [
      {
        id: 1,
        name: " Chistorra a la Parrilla",
        price: 6,
        image: "images/logo_leñaycarbon.jpeg",
        description: "..."
      },
      {
        id: 2,
        name: "Patacones con Queso",
        price: 3.5,
        image: "images/logo_leñaycarbon.jpeg",
        description: "..."
      },
      {
        id: 3,
        name: "Papas fritas + salsas",
        price: 2.5,
        image: "images/logo_leñaycarbon.jpeg",
        description: "..."
      }
    ]
  },
  "fast-food": {
    title: "Fast Food",
    
    items: [
      {
        id: 4,
        name: "Hamburguesa Normal",
        price: 4.5,
        image: "images/logo_leñaycarbon.jpeg",
        description: "carne de res 200g, queso chedar, tocino, cebolla caramelizada, vegetales, papas frita y salsas"
      },
      {
        id: 5,
        name: "Hamburquesa de casa",
        price: 6,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Carne de res 200g, queso mozarella, queso chedar, tocino, chorizo paisa, piña asada, cebolla caramelizada, vegetales. paps frita y salsas"
      },
      {
        id: 6,
        name: "Salchipapas",
        price: 3.5,
        image: "images/logo_leñaycarbon.jpeg",
        description: "papas fritas y salsas"
      }
    ]
  },
  "niños": {
    title: "Menú para Niños",
     
    items: [
      {
        id: 7,
        name: "Nuggets de pollo + pulp + nucita",
        price: 6,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas o patacones y salsas."
      },
      {
        id: 8,
        name: "Nuggets de pollo + salchicha + pulp + nucita",
        price: 7,
        image: "images/logo_leñaycarbon.jpeg",
        description: "papas fritas o patacones y salsas "
      },
      
    ]
  },
  "costillas": {
    title: "Costillas de Cerdo al Barril",
    
    items: [
      {
        id: 10,
        name: "Costilla personal + chorizo paisa",
        price: 6,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Chorizo, papa frita, papa salteada, o patacones, piña caramelizada asada, ensalada y salsas."
      },
      {
        id: 11,
        name: "Costilla personal + arroz blanco y menestra",
        price: 6.5,
        image: "images/logo_leñaycarbon.jpeg",
        description: "chorizo, papa frita, para salteada o patacones, piña caramelizada asada, ensalada y salsas."
      },
      {
        id: 12,
        name: "Costilla personal en BBQ americano de casa",
        price: 7.5,
        image: "images/logo_leñaycarbon.jpeg",
        description: "chorizo, papa frita, para salteada o patacones, piña caramelizada asada, ensalada y salsas."
      },
      {
        id: 13,
        name: "Costilla personal + arroz moro",
        price: 8.5,
        image: "images/logo_leñaycarbon.jpeg",
        description: "chorizo, papa frita, para salteada o patacones, piña caramelizada asada, ensalada chimichurri y salsas."
      },
      {
        id: 14,
        name: "Costilla personal + Morochoclo",
        price: 9.5,
        image: "images/logo_leñaycarbon.jpeg",
        description: "chorizo, papa frita, para salteada o patacones, piña caramelizada asada, ensalada chimichurrri y salsas."
      },
      
    ]
  },
  "arroz-moro": {
    title: "Arroz Moro",
    
    items: [
      {
        id: 15,
        name: "lomo de res",
        price: 7,
        image: "images/logo_leñaycarbon.jpeg",
        description: "PApas fritas, papa salteada o patacones, ensalada y salsas."
      },
      {
        id: 16,
        name: "Chuleta",
        price: 7,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas, papa salteada o patacones, ensalada y salsas."
      },
      {
        id: 17,
        name: "Costillar de res",
        price: 7,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas, papa salteada o patacones, ensalada y salsas."
      },
      {
        id: 18,
        name: "Costillar de Cerdo",
        price: 7,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas, papa salteada o patacones, ensalada y salsas."
      },
      {
        id: 19,
        name: "Costlla ahumada",
        price: 7,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas, papa salteada o patacones, ensalada y salsas."
      },
      {
        id: 20,
        name: "Pechuga a la plancha",
        price: 7,
        image: "mages/logo_leñaycarbon.jpeg",
        description: "Papas fritas, papa salteada o patacones, ensalada y salsas."
      },
      {
        id: 21,
        name: "Pechuga a la plancha gratinada",
        price: 7,
        image: "mages/logo_leñaycarbon.jpeg",
        description: "Papas fritas, papa salteada o patacones, ensalada y salsas."
      },
    ]
  },
   "desayuno": {
    title: "Desayunos",
    
    items: [
      {
        id: 22,
        name: "Bolon de Queso",
        price: 3,
        image: "images/bolon_de_queso.png",
        description: "Seco de Carne, costilla ahumada, huevo frito, ensalada y cafe de pasar, jugo o agua aromatica/ cafe en leche o chocolate "
      },
      {
        id: 23,
        name: "Bolon de Chicharron",
        price: 3.5,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Seco de carne, costlla ahumada, huevo frito ensalada y cafe de pasar, jugo o agua aromatica / cafe en leche o chocolate."
      },
      {
        id: 24,
        name: "Bolon de Mixto",
        price: 4,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Seco de carne, costlla ahumada, huevo frito ensalada y cafe de pasar, jugo o agua aromatica / cafe en leche o chocolate."
      },
       {
        id: 25,
        name: "Bolon de Mixto Especial",
        price: 6.5,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Queso, chicharron, mani, camaron, arroz, huevo frito, ensalada y cafe de pasar, jugo o agua aromatica / cafe en leche o chocolate."
      },
      {
        id: 26,
        name: "Bolon de Camarón",
        price: 5,
        image: "images/logo_leñaycarbon.jpeg",
        description: "salsa de mani y cafe de pasar, jugo o agua aromatica / cafe en leche o chocolate."
      },
      {
        id: 27,
        name: "Tigrillo",
        price: 3.75,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Huevo frito y cafe de pasar, jugo o agua aromatica / cafe en leche o chocolate / seco de carne."
      },
      {
        id: 28,
        name: "Mote Pillo",
        price: 6.5,
        image: "images/logo_leñaycarbon.jpeg",
        description: " aguacate, maduro frito, y cafe de pasar, jugo o agua aromatica / cafe en leche o chocolate."
      },
      {
        id: 29,
        name: "Patacones con seco de carne",
        price: 6.5,
        image: "images/logo_leñaycarbon.jpeg",
        description: " 2 huevos fritos, queso y cafe de pasar, jugo o agua aromatica / cafe en leche o chocolate."
      },
      {
        id: 30,
        name: "Empanadas de viento + cafe",
        price: 1.25,
        image: "images/logo_leñaycarbon.jpeg",
        description: ""
      },
      {
        id: 31,
        name: "Tortilla de yuca",
        price: 2,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Huevo frito, ensalada y cafe de pasar, jugo o agua aromatica / cafe en leche o chocolate."
      },
      {
        id: 32,
        name: "Tortilla de Verde",
        price: 3,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Huevo frito, aguacate, seco de carne, ensalada y cafe de pasar, jugo o agua aromatica / cafe en leche o chocolate."
      },
      {
        id: 33,
        name: "Tortilla de trigo",
        price: 1.75,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Huevo frito y cafe de pasar, jugo o agua aromatica / cafe en leche o chocolate."
      },
      {
        id: 34,
        name: "Encocado de pescado picudo o camaron",
        price: 6,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Arroz, patacones y jugo."
      },
    ]
  },
  "alitas": {
    title: "Alitas",
    
    items: [
      {
        id: 35,
        name: "Alitas x6 BBQ",
        price: 6,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas, ensalada y salsas "
      },
      {
        id: 36,
        name: "Alitas x6 Maracuya",
        price: 6,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas, ensalada y salsas "
      },
      {
        id: 37,
        name: "Alitas x6 Miel y Mostaza",
        price: 6,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas, ensalada y salsas "
      },
      
    ]
  },
  "lomo": {
    title: "Lomito",
    
    items: [
      {
        id: 38,
        name: "Lomito de carne y pollo",
        price: 5,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas, ensalada y salsas "
      },
      
    ]
  },
  "ubre": {
    title: "Ubre",
    
    items: [
      {
        id: 39,
        name: "Ubre Asada",
        price: 7,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas, patacones, ensalada y salsas "
      },
      
    ]
  },
  "mariscos": {
    title: "Mariscos",
    
    items: [
      {
        id: 40,
        name: "Camaron reventado",
        price: 8,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas, patacones, ensalada, chimichurri y salsas "
      },
    ]
  },
  "carnes": {
    title: "Carnes de Cerdo",
    
    items: [
      {
        id: 41,
        name: "Mata Hambre al limon",
        price: 10,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas, papa salteada o patacones, ensalada, chimichurri y salsas "
      },
      {
        id: 42,
        name: "Mata Hambre a la pizza",
        price: 15,
        image: "images/logo_leñaycarbon.jpeg",
        description: "2 tipos de queso, piña hawaiana, papas fritas, papa salteada o patacones, ensalada, chimichurri y salsas "
      },
      {
        id: 43,
        name: "Panceta Reventada",
        price: 10,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Panceta 400gr, guacamole, papas fritas, papa salteada o patacones, piña acaramelizada asada, ensalada, chimichurri y salsas "
      },
      {
        id: 44,
        name: "Panceta Reventada + Costilla",
        price: 15,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Panceta 400gr + 300gr de costilla, guacamole, papas fritas, papa salteada o patacones, piña acaramelizada asada, ensalada, chimichurri y salsas "
      },
    ]
  },
  "cortes": {
    title: "Cortes Premium Angus Americana",
    
    items: [
      {
        id: 45,
        name: "Picaña Angus",
        price: 17,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Picaña angus 320gr, Papas fritas o papa salteada, piña asada, ensalada, chimichurri y salsa. "
      },
      {
        id: 46,
        name: "Lomo fino",
        price: 15,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Lomo fino 400gr, papas fritas o papa salteada, piña asada, ensalada, chimichurri y salsa"
      },
      {
        id: 47,
        name: "1/2 Lomo Fino",
        price: 10,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Lomo fino 225gr, papas fritas, papa salteada, piña asada, ensalada, chimichurri y salsas "
      },
      {
        id: 48,
        name: "Tomahwk steak angus",
        price: 20,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Tomahawk 500gr,papas fritas o papa salteada,piña asada, ensalada, chimichurri y salsa"
      },
      {
        id: 49,
        name: "Ribeye Angus",
        price: 16,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Ribeye 400gr, papas fritas o papa salteada, piña asada, ensalada, chimichurri y salsa."
      },
      {
        id: 48,
        name: "T Bone Angus",
        price: 16,
        image: "images/logo_leñaycarbon.jpeg",
        description: "T Bone 350gr, papas fritas o papa salteada, piña asada, ensalada, chimichurri y salsa"
      },
      {
        id: 49,
        name: "Nueva York Steak Angus",
        price: 17,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Nueva York steak 400gr,papas fritas o papa salteada, piña asada, ensalada, chimichurri y salsa"
      },
    ]
  },
  "parrilla": {
    title: "Parrilladas",
    
    items: [
      {
        id: 50,
        name: "Parrillada Personal",
        price: 12,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Lomo de res, chuleta, pechuga, chorizo, Papas fritas o papa salteada, piña asada, ensalada, chimichurri y salsa. "
      },
      {
        id: 51,
        name: "Parrillada para Dos",
        price: 25,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Lomo de res, chuleta, pechuga, chorizo, papas fritas o papa salteada o patacones, piña asada, ensalada, chimichurri y salsa"
      },
    ]
  },
  "especial": {
    title: "Especial a la Espada",
    
    items: [
      {
        id: 52,
        name: "Lomo Fino - Picaña - Ribeye - 850gr",
        price: 40,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Papas fritas o papa salteada o patacones, piña asada, ensalada, chimichurri y salsa. "
      },
      
    ]
  },
  "fin": {
    title: "Fin de Semana",
    
    items: [
      {
        id: 53,
        name: "Costilla ahumada americana texana",
        price: 12,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Chorizo, BBQ americano especial, piña caramelizada asada, papas fritas, papa salteada o patacones, ensalada, chimichurri y salsa. "
      },
      {
        id: 54,
        name: "Costilla ahumada americana texana + moro",
        price: 14,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Chorizo, BBQ americano especial, piña caramelizada asada, papas fritas, papa salteada o patacones, ensalada, chimichurri y salsa."
      },
    ]
  },
  "bebidas": {
    title: "Gaseosa y Bebidas",
    
    items: [
      {
        id: 54,
        name: "Cola Personal",
        price: 0.75,
        image: "images/logo_leñaycarbon.jpeg",
      },
      {
        id: 55,
        name: "Cola 1250ml",
        price: 1.75,
        image: "images/logo_leñaycarbon.jpeg",
      },
      {
        id: 56,
        name: "Cola 1350ml",
        price: 2,
        image: "images/logo_leñaycarbon.jpeg",
      },
      {
        id: 57,
        name: "Cola 3L",
        price: 4,
        image: "images/logo_leñaycarbon.jpeg",
      },
      {
        id: 58,
        name: "fuze tea 1L",
        price: 1.75,
        image: "images/logo_leñaycarbon.jpeg",
      },
      {
        id: 59,
        name: "Malta pequeña",
        price: 0.75,
        image: "images/logo_leñaycarbon.jpeg",
      },
      {
        id: 60,
        name: "Malta 1L",
        price: 1,
        image: "images/logo_leñaycarbon.jpeg",
      },
      {
        id: 61,
        name: "Agua personal",
        price: 0.75,
        image: "images/logo_leñaycarbon.jpeg",
      },
      {
        id: 62,
        name: "Cerveza club 550cm3",
        price: 2.75,
        image: "images/logo_leñaycarbon.jpeg",
      },
      {
        id: 63,
        name: "Cerveza corona 330cm3",
        price: 2.50,
        image: "images/logo_leñaycarbon.jpeg",
      },
      {
        id: 64,
        name: "Michelada de limon",
        price: 3.50,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Cerveza Light"
      },
      {
        id: 65,
        name: "Michelada de limon",
        price: 4,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Cerveza Club"
      },
      {
        id: 66,
        name: "Michelada de Maracuya",
        price: 3.50,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Cerveza Light"
      },
      {
        id: 67,
        name: "Michelada de limon",
        price: 4,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Cerveza Club"
      },{
        id: 64,
        name: "Michelada de Maracumango",
        price: 3.50,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Cerveza Light"
      },
      {
        id: 64,
        name: "Michelada de limon",
        price: 4,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Cerveza Club"
      },
       {
        id: 59,
        name: "Sangria Pequeña",
        price: 6,
        image: "images/logo_leñaycarbon.jpeg",
      },
       {
        id: 59,
        name: "Sangria grande",
        price: 12,
        image: "images/logo_leñaycarbon.jpeg",
      },
       {
        id: 59,
        name: "Copa de Vino",
        price: 3,
        image: "images/logo_leñaycarbon.jpeg",
      },
      
    ]
  },
  "parrilla": {
    title: "Parrilladas",
    
    items: [
      {
        id: 50,
        name: "Parrillada Personal",
        price: 12,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Lomo de res, chuleta, pechuga, chorizo, Papas fritas o papa salteada, piña asada, ensalada, chimichurri y salsa. "
      },
      {
        id: 51,
        name: "Parrillada para Dos",
        price: 25,
        image: "images/logo_leñaycarbon.jpeg",
        description: "Lomo de res, chuleta, pechuga, chorizo, papas fritas o papa salteada o patacones, piña asada, ensalada, chimichurri y salsa"
      },
    ]
  },
  // Puedes continuar con el mismo patrón para el resto de secciones...
  // (Te doy un ejemplo de cómo seguir abajo)
};

// Carrito (sin cambios)
let cart = JSON.parse(localStorage.getItem('cart')) || [];



// Renderizar menú
// Dentro de renderMenu(), reemplaza el bloque del .dish
function renderMenu(section = null) {
  const menuDiv = document.getElementById('menu');
  
  if (section) {
    const sec = menuSections[section];
    if (!sec) return;
    menuDiv.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">${sec.title}</h2>
        <p class="section-description">${sec.description}</p>
      </div>
      <div class="menu-grid">
        ${sec.items.map(item => `
          <div class="dish">
            <img src="${item.image}" alt="${item.name}" class="dish-image" />
            <div class="dish-content">
              <h3>${item.name}</h3>
              <p class="dish-description">${item.description}</p>
              <p class="price">$${item.price.toFixed(2)}</p>
              <button onclick="addToCart(${item.id})">Agregar</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  } else {
    let html = '';
    for (const key in menuSections) {
      const sec = menuSections[key];
      html += `
        <div class="menu-section">
          <div class="section-header">
            <h2 class="section-title">${sec.title}</h2>
            <p class="section-description">${sec.description}</p>
          </div>
          <div class="menu-grid">
            ${sec.items.map(item => `
              <div class="dish">
                <img src="${item.image}" alt="${item.name}" class="dish-image" />
                <div class="dish-content">
                  <h3>${item.name}</h3>
                  <p class="dish-description">${item.description}</p>
                  <p class="price">$${item.price.toFixed(2)}</p>
                  <button onclick="addToCart(${item.id})">Agregar</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
    menuDiv.innerHTML = html;
  }
}
    
// Agregar al carrito
function addToCart(id) {
  const dish = menu.find(d => d.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...dish, quantity: 1 });
  }
  saveCart();
  updateCartDisplay();
}

// Guardar carrito
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Actualizar visualización del carrito
function updateCartDisplay() {
  const cartItems = document.getElementById('cart-items');
  const cartCount = document.getElementById('cart-count');
  const cartTotal = document.getElementById('cart-total');

  cartItems.innerHTML = cart.map(item => `
    <li>${item.name} x${item.quantity} <button onclick="removeItem(${item.id})">-</button></li>
  `).join('');

  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartTotal.textContent = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
}

// Eliminar 1 unidad
function removeItem(id) {
  const item = cart.find(i => i.id === id);
  if (item) {
    if (item.quantity > 1) {
      item.quantity--;
    } else {
      cart = cart.filter(i => i.id !== id);
    }
    saveCart();
    updateCartDisplay();
  }
}

// Enviar pedido
document.getElementById('checkout-btn').addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Tu carrito está vacío');
    return;
  }

  const order = {
    items: cart,
    total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    cliente: prompt("Numero de la mesa (obligatorio):") || "Anónimo",
    timestamp: new Date().toISOString()
  };

  // Guardar en "pedidos"
  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));

  // Limpiar carrito
  cart = [];
  saveCart();
  updateCartDisplay();

  alert('¡Pedido enviado! Pronto lo tendremos listo 🍳');
});

// Inicializar
renderMenu();
updateCartDisplay();