// Меню пиццерии: пиццы нарисованы кодом, корзина хранится на устройстве
const MENU = [
  ["Маргарита", "Томаты, моцарелла, базилик", 55000, ["#fff4d6", "#d93a2b", "#3f8f3a"]],
  ["Пепперони", "Пепперони и много сыра", 65000, ["#b8301f", "#b8301f", "#b8301f"]],
  ["Грибная", "Шампиньоны, сыр, зелень", 62000, ["#d9b98a", "#d9b98a", "#4c8c3f"]],
  ["Овощная", "Перец, оливки, лук, томаты", 58000, ["#2f7d32", "#2b2320", "#e8772e"]],
  ["Четыре сыра", "Моцарелла, чеддер, пармезан, дорблю", 72000, ["#fff6d8", "#f4a83a", "#8aa7b8"]],
  ["Острая", "Перец чили, говядина, лук", 68000, ["#c4161c", "#7a3b22", "#9b59b6"]],
];
const SIZES = [["25 см", 1], ["30 см", 1.3], ["35 см", 1.6]];
const $ = (id) => document.getElementById(id), som = (n) => n.toLocaleString("ru-RU") + " сум";
function pizza(colors, seed) {
  let s = seed, r = () => ((s = (s * 16807) % 2147483647) / 2147483647), bits = "";
  for (let i = 0; i < 34; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 70; bits += `<circle cx="${100 + Math.cos(a) * d}" cy="${100 + Math.sin(a) * d}" r="${4 + r() * 8}" fill="${colors[i % 3]}" opacity=".95"/>`; }
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#c98a3e"/><circle cx="100" cy="100" r="86" fill="#c8402a"/><circle cx="100" cy="100" r="81" fill="#f6cf63"/>${bits}<path d="M100 4V196M4 100H196M32 32L168 168M168 32L32 168" stroke="#7a4a1c" stroke-width="1" opacity=".35"/></svg>`;
}
let cart = [];
try { cart = JSON.parse(localStorage.getItem("pechCart") || "[]"); } catch {}
function save() {
  try { localStorage.setItem("pechCart", JSON.stringify(cart)); } catch {}
  $("count").textContent = cart.length; $("lines").innerHTML = "";
  cart.forEach((c, i) => { const li = document.createElement("li"), b = document.createElement("button"); li.textContent = `${c.name}, ${c.size} — ${som(c.price)}`; b.type = "button"; b.textContent = "✕"; b.onclick = () => { cart.splice(i, 1); save(); }; li.append(b); $("lines").append(li); });
  $("sum").textContent = cart.length ? "Итого " + som(cart.reduce((a, c) => a + c.price, 0)) : "Пока пусто";
  $("buy").disabled = !cart.length;
}
$("big").innerHTML = pizza(MENU[0][3], 7);
MENU.forEach(([name, text, base, colors], n) => {
  const card = document.createElement("article"); let k = 1;
  card.innerHTML = `${pizza(colors, n * 97 + 11)}<h3>${name}</h3><p>${text}</p><div class="sizes"></div><div class="buy"><b></b><button type="button">В корзину</button></div>`;
  const price = () => Math.round(base * SIZES[k][1] / 1000) * 1000, sizes = card.querySelector(".sizes");
  const paint = () => { card.querySelector("b").textContent = som(price()); [...sizes.children].forEach((b, i) => b.classList.toggle("on", i === k)); };
  SIZES.forEach(([label], i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = label; b.onclick = () => { k = i; paint(); }; sizes.append(b); });
  card.querySelector(".buy button").onclick = () => { cart.push({ name, size: SIZES[k][0], price: price() }); save(); };
  paint(); $("menu").append(card);
});
$("open").onclick = () => $("cart").showModal(); $("close").onclick = () => $("cart").close();
$("buy").onclick = () => { cart = []; save(); $("sum").textContent = "Готово! Это демо, пиццу никто не повезёт."; };
save();
