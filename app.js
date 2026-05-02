const list = document.getElementById('myList');
const fragment = document.createDocumentFragment();

for (let i = 0; i < 100; i++) {
  const li = document.createElement('li');
  li.textContent = `Element ${i}`;
  fragment.appendChild(li); // Elementlarni xotirada yig'amiz
}

list.appendChild(fragment); // DOM'ga faqat bir marta o'zgartirish kiritiladi
