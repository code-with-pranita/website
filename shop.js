// Select the <img> inside each category card
const vegImg = document.querySelector(".card1 img");
const fruitImg = document.querySelector(".card2 img");
const juiceImg = document.querySelector(".card3 img");

// Navigate to the corresponding page when the image is clicked
// vegImg.addEventListener("click", function () {
//   window.location.href = "vegetables.html";
// });

// fruitImg.addEventListener("click", function () {
//   window.location.href = "fruits.html";
// });

// juiceImg.addEventListener("click", function () {
//   window.location.href = "juices.html";
// });
if (typeof vegImg !== "undefined" && vegImg) {
    vegImg.addEventListener("click", () => {
      window.location.href = "vegetables.html";
    });
  }
  
  if (typeof fruitImg !== "undefined" && fruitImg) {
    fruitImg.addEventListener("click", () => {
      window.location.href = "fruits.html";
    });
  }
  
  if (typeof juiceImg !== "undefined" && juiceImg) {
    juiceImg.addEventListener("click", () => {
      window.location.href = "juices.html";
    });
  }

const WHATSAPP_NUMBER = "918356925595"; // Replace with the shop's 91 + 10-digit WhatsApp number

const orderBtn = document.querySelector(".but");
const itemCards = document.querySelectorAll(".Images .item");

// function buildOrderSummary() {
//   const lines = [];
//   let grandTotal = 0;

//   itemCards.forEach((card) => {
//     const checkbox = card.querySelector('input[type="checkbox"]');
//     if (!checkbox || !checkbox.checked) return;

//     const select = card.querySelector("select");
//     const qty = select ? parseFloat(select.value) || 1 : 1;

//     // Uses data-name and data-price if set, or falls back to reading the label text
//     const rowText = card.querySelector(".item-row")?.textContent || "";
//     const parsedPrice = rowText.match(/(\d+(?:\.\d+)?)\s*rs/i);
//     const price = parseFloat(checkbox.dataset.price) || (parsedPrice ? parseFloat(parsedPrice[1]) : 0);

//     const parsedName = rowText.split(":")[0]?.trim();
//     const name = checkbox.dataset.name || parsedName || "Item";

//     const subtotal = price * qty;
//     grandTotal += subtotal;
//     lines.push(`• ${name}: ${qty} kg = ₹${subtotal}`);
//   });

//   return { lines, grandTotal };
// }
function buildOrderSummary() {
    const lines = [];
    let grandTotal = 0;
  
    itemCards.forEach((card) => {
      const checkbox = card.querySelector('input[type="checkbox"]');
      if (!checkbox || !checkbox.checked) return;
  
      const select = card.querySelector("select");
      const qty = select ? parseFloat(select.value) || 0 : 1;
  
      const rowText = card.querySelector(".item-row")?.textContent || card.textContent || "";
      const parsedPrice = rowText.match(/(\d+(?:\.\d+)?)\s*rs/i);
      const price = parsedPrice ? parseFloat(parsedPrice[1]) : (parseFloat(checkbox.dataset.price) || 0);
  
      const parsedName = rowText.split(":")[0]?.trim();
      const name = parsedName || checkbox.dataset.name || "Item";
  
      const subtotal = Math.round(price * qty * 100) / 100;
      grandTotal = Math.round((grandTotal + subtotal) * 100) / 100;
  
      lines.push(`• ${name}: ${qty} kg = ₹${subtotal}`);
    });
  
    return { lines, grandTotal };
  }
if (orderBtn) {
  orderBtn.addEventListener("click", () => {
    const { lines, grandTotal } = buildOrderSummary();

    if (lines.length === 0) {
      alert("Please select at least one item checkbox before ordering.");
      return;
    }


    
    const message = [
      "Hello Chaitanya Fresh Vegetables & Fruits, I would like to order:",
      ...lines,
      `Total: ₹${Number.isInteger(grandTotal) ? grandTotal : grandTotal.toFixed(2)}`
    ].join("\n");

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    // window.open(waUrl, "_blank", "noopener,noreferrer");
    window.location.assign(waUrl);
  });
}