const cats = document.querySelectorAll('#categories .item');

console.log(`Number of categories: ${cats.length}`);

cats.forEach(cat => {
  console.log(`Category: ${cat.querySelector('h2').textContent}`);

  console.log(`Elements: ${cat.querySelectorAll('li').length}`);
});
