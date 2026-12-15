// Haberleri üretmek için aşağıdaki newsData objesini kullanacağız. Önce inceleyin.
import { newsData } from "./../../resources.js";

const sampleNewsItem = {
  baslik: "örnek başlık",
  tarih: "11 Kasım 2026",
  ilkParagraf: "Örnek paragraf 1",
  ikinciParagraf: "Örnek paragraf 2",
  ucuncuParagraf: "Örnek paragraf 3",
};

/*
Adım 1: NewsBuilder component fonksiyonu yazmak
Yazacağınız NewsBuilder fonksiyonu, yukarıdaki sampleNewsItem yapısındaki bir objeyi parametre olarak almalı ve alttaki yapıya sahip bir içerik oluşturup return etmeli:

<div class="article">
  <h2>{haber başlığı}</h2>
  <p class="date">{haber tarihi}</p>

  {üç ayrı paragraf elementi}

  <button class="expandButton">+</button>
</div>


Adım 2:
Oluşturulan expandButton classına sahip elemana tıklandığında, içinde bulunduğu article classına sahip elemanda isOpen classı yoksa eklemeli, varsa çıkarmalı.


Adım 3:
newsData, sampleNewsItem yapısına benzeyen objelerden oluşan bir array ve sayfada göstermek istediğimiz haberleri içeriyor.
newsData'nın her bir elemanını NewsBuilder ile kullanmak için bir döngü yazın. Döngü her çalıştığında:
- o anki eleman ve NewsBuilder kullanılarak içerik hazırlanmalı,
- hazırlanan içerik, index.html'de bulunan articleList classına sahip elemanın içine yerleştirilmeli.


Not 1: İlk 2 adım NewsBuilder içinde yapılmalı.
Not 2: NewsBuilder fonksiyonunda oluşturduklarınızı return etmeyi unutmayın.
*/

function NewsBuilder(newsData) {
  const article = document.createElement("div");
  article.classList.add("article");
  const h2Baslik = document.createElement("h2");
  h2Baslik.textContent = newsData.baslik;
  article.appendChild(h2Baslik);
  const dateP = document.createElement("p");
  dateP.classList.add("date");
  dateP.textContent = newsData.tarih;
  article.appendChild(dateP);
  const paragraf1 = document.createElement("p");
  const paragraf2 = document.createElement("p");
  const paragraf3 = document.createElement("p");
  paragraf1.textContent = newsData.ilkParagraf;
  article.appendChild(paragraf1);
  paragraf2.textContent = newsData.ikinciParagraf;
  article.appendChild(paragraf2);
  paragraf3.textContent = newsData.ucuncuParagraf;
  article.appendChild(paragraf3);
  const expandButton = document.createElement("button");
  expandButton.classList.add("expandButton");
  expandButton.textContent = "+";
  article.appendChild(expandButton);
  expandButton.addEventListener("click", () => {
    article.classList.toggle("isOpen");
  });
  return article;
}

const articleList = document.querySelector(".articleList");

newsData.forEach((newData) => {
  const article = NewsBuilder(newData);
  articleList.appendChild(article);
});
