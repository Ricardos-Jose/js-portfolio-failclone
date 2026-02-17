const textButton = document.querySelectorAll('.button-text');
const sections = document.querySelectorAll('.js');

activeClass(0);
function activeClass(index) {
  sections.forEach((section) => {
    section.classList.remove('ativo');
  });
  sections[index].classList.add('ativo');
}

textButton.forEach((itemActive, index) => {
  itemActive.addEventListener('click', () => {
    activeClass(index);
  });
});

//

const produtoButton = document.querySelector('.js-mais');
const elementosProdutos = document.querySelectorAll('p.null');
let i = 0;
showNull(0);

function showNull() {
  if (i !== 4) {
    elementosProdutos.forEach((item) => {
      item.classList.remove('ativo');
    });
    elementosProdutos[i].classList.add('ativo');
  } else {
    i = 0;
  }
}

produtoButton.addEventListener('click', () => {
  showNull(i++);
});

const dtIntList = document.querySelectorAll('dt');
const ddList = document.querySelectorAll('dd');
activeDd(0);
console.log(dtIntList);
console.log(ddList);

function activeDd(index) {
  dtIntList[index].classList.toggle('ativo');
  ddList[index].classList.toggle('ativo');
}

dtIntList.forEach((dtElement, index) => {
  dtElement.addEventListener('click', () => {
    activeDd(index);
  });
});
