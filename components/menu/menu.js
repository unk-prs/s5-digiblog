import { menuElemanlari } from "./../../resources.js";

/*
Adım 1: MenuBuilder component fonksiyonu yazmak
Stringlerden oluşan bir arrayden, bir menü oluşturmak için MenuBuilder adında bir component (fonksiyon) yazın.

MenuBuilder aşağıdaki yapıya sahip bir içerik oluşturmalı ve return etmeli:

<div class="menu">
  <ul>
    {... Adım 2 ...}
  </ul>
</div>


Adım 2: Menü ögelerini oluşturmak
MenuBuilder fonksiyonu, parametre olarak aldığı arrayin her bir elemanı için <li> oluşturmalı ve bunları yukarıdaki <ul> içine eklemeli.


Adım 3: Menüyü açıp kapatmak
index.html içindeki menu-button classına sahip elemana tıklandığında, MenuBuilder içinde oluşturduğunuz menu classına sahip elemanda 'isOpen' classı varsa çıkarmalı, yoksa eklemeli. (Yani isOpen classını toggle etmeli)


Adım 4: MenuBuilder'ı kullanmak
MenuBuilder fonksiyonu ve resouces.js dosyasından gelen menuElemanlari arrayini kullanarak oluşturduğunuz menüyü, header classına sahip elemana ekleyin.


Not 1: İlk 3 adım MenuBuilder içinde yapılmalı.
Not 2: MenuBuilder fonksiyonunda oluşturduklarınızı return etmeyi unutmayın.
*/
function MenuBuilder(menuElemanlari) {
  const menuDiv = document.createElement("div");
  const menuUl = document.createElement("ul");
  menuDiv.classList.add("menu");
  menuElemanlari.forEach(eleman => {
    const menuLi = document.createElement("li");
    menuLi.textContent = eleman;
    menuUl.appendChild(menuLi);
  });
  menuDiv.appendChild(menuUl);
  return menuDiv;
}

const menu = MenuBuilder(menuElemanlari);
const header = document.querySelector(".header");
header.appendChild(menu);
const menuButton = document.querySelector(".menu-button");
menuButton.addEventListener("click", () => {
  menu.classList.toggle("isOpen");
});
