// Load menu dynamically
async function getMenu() {
  const res = await fetch("menu.json");
  const data = await res.json();
  displayMenu(data);
}

function displayMenu(menu) {
  const container = document.getElementById("menu");
  container.innerHTML = "";
  menu.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <img src="${item.imgSrc}" alt="${item.name}">
      <h4>${item.name}</h4>
      <p>$${item.price.toFixed(2)}</p>
    `;
    container.appendChild(div);
  });
}

function takeOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const items = ["Burger", "Pizza", "Tacos"];
      const order = { items };
      resolve(order);
    }, 2500);
  });
}

function orderPrep() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: false });
    }, 1500);
  });
}

function payOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: true });
    }, 1000);
  });
}

function thankyouFnc() {
  alert("🎉Thank you for your order! Enjoy your meal!");
  window.location.href = "order.html";
}

document.getElementById("startOrderBtn").addEventListener("click", () => {
  takeOrder()
    .then(orderPrep)
    .then(payOrder)
    .then((res) => {
      if (res.paid) thankyouFnc();
    })
    .catch((err) => console.error(err));
});

getMenu();
