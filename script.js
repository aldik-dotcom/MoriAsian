const dishes = [
  {name:"Филадельфия",category:"rolls",tag:"ХИТ ГОСТЕЙ",price:4490,description:"Лосось, сливочный сыр, огурец, рис и нори.",image:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80"},
  {name:"Калифорния",category:"rolls",tag:"РОЛЛЫ",price:3790,description:"Нежный ролл с авокадо, огурцом и тобико.",image:"https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=900&q=80"},
  {name:"Запечённый ролл",category:"rolls",tag:"РОЛЛЫ",price:3990,description:"Запечённый ролл с нежным соусом и кунжутом.",image:"https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=900&q=80"},
  {name:"Том Ям",category:"ramen",tag:"ОСТРОВАТЫЙ",price:4990,description:"Тайский суп с кокосовым молоком, грибами и креветками.",image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80"},
  {name:"Рамен с курицей",category:"ramen",tag:"РАМЕН",price:3990,description:"Ароматный бульон, лапша, курица и зелёный лук.",image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80"},
  {name:"Рамен с говядиной",category:"ramen",tag:"РАМЕН",price:4490,description:"Насыщенный бульон, говядина, яйцо и лапша.",image:"https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=900&q=80"},
  {name:"Вок с говядиной",category:"wok",tag:"ВОК",price:3790,description:"Лапша, говядина, овощи и фирменный соус.",image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80"},
  {name:"Вок с овощами",category:"wok",tag:"ВОК",price:2990,description:"Обжаренная лапша с сезонными овощами.",image:"https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80"},
  {name:"Гёдза",category:"snacks",tag:"ЗАКУСКИ",price:2490,description:"Японские пельмени с сочной начинкой и соусом.",image:"https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=80"},
  {name:"Эдамаме",category:"snacks",tag:"ЗАКУСКИ",price:1690,description:"Молодые соевые бобы с морской солью.",image:"https://images.unsplash.com/photo-1515543904379-3d75736e1e9b?auto=format&fit=crop&w=900&q=80"},
  {name:"Матча-латте",category:"drinks",tag:"НАПИТКИ",price:1790,description:"Нежный молочный напиток с японским чаем матча.",image:"https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80"},
  {name:"Лимонад юдзу",category:"drinks",tag:"НАПИТКИ",price:1490,description:"Освежающий цитрусовый напиток с юдзу.",image:"https://images.unsplash.com/photo-1513558161293-cана" .replace("cана","cana") + "?auto=format&fit=crop&w=900&q=80"}
];

const grid = document.querySelector("#menu-grid");
const search = document.querySelector("#menu-search");
const empty = document.querySelector("#empty-state");
let activeCategory = "all";
const money = value => new Intl.NumberFormat("ru-RU").format(value) + " ₸";

function renderMenu() {
  const query = search.value.trim().toLocaleLowerCase("ru");
  const filtered = dishes.filter(dish =>
    (activeCategory === "all" || dish.category === activeCategory) &&
    (dish.name.toLocaleLowerCase("ru").includes(query) || dish.description.toLocaleLowerCase("ru").includes(query))
  );
  grid.innerHTML = filtered.map(dish => `
    <article class="dish-card">
      <div class="dish-photo-wrap">
        <img class="dish-photo" src="${dish.image}" alt="${dish.name}" loading="lazy">
        <span class="dish-tag">${dish.tag}</span>
      </div>
      <div class="dish-info">
        <div class="dish-title-row"><h3 class="dish-title">${dish.name}</h3><span class="dish-price">${money(dish.price)}</span></div>
        <p class="dish-description">${dish.description}</p>
      </div>
    </article>`).join("");
  empty.hidden = filtered.length !== 0;
}
document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".category.active")?.classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderMenu();
  });
});
search.addEventListener("input", renderMenu);
document.querySelector("#year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
toggle.addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
renderMenu();