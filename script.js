const products = [
  { id: 1, item: "Unga (2kg)", unitPrice: 190, category: "Flour", qty: 0 },
  { id: 2, item: "Milk (500ml)", unitPrice: 65, category: "Dairy", qty: 0 },
  { id: 3, item: "Sugar (1kg)", unitPrice: 180, category: "Pantry", qty: 0 },
  { id: 4, item: "Bread (400g)", unitPrice: 70, category: "Bakery", qty: 0 },
  { id: 5, item: "Eggs (tray)", unitPrice: 450, category: "Dairy", qty: 0 },
  { id: 6, item: "Cooking oil (1L)", unitPrice: 330, category: "Pantry", qty: 0 },
];


const VAT_RATE = 0.16;
const DISCOUNT_RATE = 0.10;
let discountApplied = false;

const $ = id => document.getElementById(id);
const fmt = n => n.toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function renderProducts() {
  $("products").innerHTML = products.map(p => `
    <div class="card">
      <h3>${p.item}</h3>
      <p class="cat">${p.category}</p>
      <p>KES ${fmt(p.unitPrice)}</p>
      <div class="qty">
        <button data-id="${p.id}" data-d="-1" ${p.qty === 0 ? "disabled" : ""}>-</button>
        <span>${p.qty}</span>
        <button data-id="${p.id}" data-d="1">+</button>
      </div>
      <p class="line">Line total: KES ${fmt(p.qty * p.unitPrice)}</p>
    </div>`).join("");
}

function updateSummary() {
  const count = products.reduce((s, p) => s + p.qty, 0);
  const subtotal = products.reduce((s, p) => s + p.qty * p.unitPrice, 0);
  const discount = discountApplied ? subtotal * DISCOUNT_RATE : 0;
  const taxable = subtotal - discount;
  const vat = taxable * VAT_RATE;
  $("count").textContent = count;
  $("subtotal").textContent = fmt(subtotal);
  $("discount").textContent = fmt(discount);
  $("discountRow").hidden = !discountApplied;
  $("vat").textContent = fmt(vat);
  $("grand").textContent = fmt(taxable + vat);
}

function refresh() { renderProducts(); updateSummary(); }

$("products").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const p = products.find(x => x.id === Number(btn.dataset.id));
  p.qty = Math.max(0, p.qty + Number(btn.dataset.d));
  refresh();
});

$("apply").addEventListener("click", () => {
  const code = $("code").value.trim();
  const msg = $("codeMsg");
  if (code === "MORINGA10") {
    discountApplied = true;
    msg.textContent = "Code applied: 10% off";
    msg.className = "ok";
  } else {
    discountApplied = false;
    msg.textContent = "Invalid code";
    msg.className = "err";
  }
  updateSummary();
});

refresh();
