const products = [
  { sku: "E-100", name: "Mouse",     category: "electronics", price: 29.99, inventory: 8 },
  { sku: "A-200", name: "Tee",       category: "apparel",     price: 18.50, inventory: 12 },
  { sku: "G-300", name: "Oats",      category: "groceries",   price: 5.99,  inventory: 5 },
  { sku: "H-400", name: "Towels",    category: "household",   price: 12.99, inventory: 4 },
  { sku: "E-500", name: "Charger",   category: "electronics", price: 24.00, inventory: 2 },
];

// Step 3: Apply category-based dynamic discount via for...of + switch
for (const product of products) {
  let discount = 0;
  switch (product.category) {
    case "electronics":
      discount = 0.20;
      break;
    case "apparel":
      discount = 0.15;
      break;
    case "groceries":
    case "household":
      discount = 0.10;
      break;
    default:
      discount = 0.0;
  }
  product.promoPrice = +(product.price * (1 - discount)).toFixed(2); // store discounted unit price
}
console.log("Step 3 → Products with promoPrice applied:", JSON.parse(JSON.stringify(products)));

// Step 4: Additional customer-type discount (if...else if chain)
function applyCustomerDiscount(total, customerType) {
  if (customerType === "student") {
    return +(total * 0.95).toFixed(2); // 5% off
  } else if (customerType === "senior") {
    return +(total * 0.93).toFixed(2); // 7% off
  } else {
    return +total.toFixed(2); // no extra discount
  }
}

// Helper: find product by SKU
function getProductBySKU(sku) {
  return products.find(p => p.sku === sku);
}
// Step 5: Simulate checkout for 3 customers (mixing for + while loops)
// Define three customers with types and simple carts (sku + qty)
const customers = [
  { customerType: "regular", cart: [{ sku: "E-100", qty: 2 }, { sku: "G-300", qty: 1 }] },
  { customerType: "student", cart: [{ sku: "A-200", qty: 3 }, { sku: "H-400", qty: 1 }] },
  { customerType: "senior",  cart: [{ sku: "E-500", qty: 2 }, { sku: "G-300", qty: 2 }] },
];

for (let i = 0; i < customers.length; i++) {
  const { customerType, cart } = customers[i];
  let subtotal = 0;

  // Scan each cart line
  for (const line of cart) {
    const product = getProductBySKU(line.sku);
    if (!product) continue;

    // Use a while loop to simulate scanning each unit and reducing inventory
    let remaining = line.qty;
    while (remaining > 0 && product.inventory > 0) {
      subtotal += product.promoPrice;
      product.inventory -= 1; // reduce stock as item is purchased
      remaining -= 1;
    }

    // If requested qty exceeded inventory, we simply sell what we had
    if (remaining > 0) {
      console.warn(
        `Customer ${i + 1}: Only partial fill for ${product.name}. Requested more than inventory.`
      );
    }
  }

  const total = applyCustomerDiscount(subtotal, customerType);
  console.log(
    `Step 5 → Customer ${i + 1} (${customerType}) total: $${total.toFixed(2)}`
  );
}

// Step 6: for...in to log each key/value pair for a single product after discounts
const sampleProduct = products[0]; // e.g., first product
console.log("Step 6 → Key/Value pairs for a single product after discounts:");
for (const key in sampleProduct) {
  console.log(`${key}: ${sampleProduct[key]}`);
}

// Step 7: Object.entries() + destructuring to log all products after inventory updates
console.log("Step 7 → All products (after inventory updates):");
for (const product of products) {
  // Object.entries returns [key, value] pairs
  const entries = Object.entries(product);
  // Pretty print each product using destructuring from entries
  const objView = {};
  for (const [k, v] of entries) {
    objView[k] = v;
  }
  console.log(objView);
}