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

//

const img = document.querySelector('.img-smooth img');
const fourSection = document.querySelector('.img-smooth');
const sarc = img.getAttribute('src');
const divElement = document.querySelector('.img-smooth div');
console.log(sarc);

console.log(fourSection.children);
let functionVezes = 0;
function createElements() {
  functionVezes += 1;
  const foco = document.createElement('span');
  foco.innerText = 'Foco';
  foco.classList.add('fourAtive');
  const forca = document.createElement('span');
  forca.innerText = 'Força';
  forca.classList.add('fourAtive');
  const fe = document.createElement('span');
  fe.innerText = 'Fé';
  fe.classList.add('fourAtive');
  const cafe = document.createElement('span');
  cafe.innerText = 'Café';
  cafe.classList.add('fourAtive');
  fourSection.appendChild(foco);
  fourSection.appendChild(forca);
  fourSection.appendChild(fe);
  fourSection.appendChild(cafe);
  console.log(functionVezes);
}

divElement.addEventListener('click', priorityClick);

function priorityClick() {
  img.classList.toggle('img-ativa');
  divElement.classList.add('div-ativa');
  if (functionVezes < 1) {
    createElements();
  } else {
    img.classList.add('aparecer');
  }
}

//
