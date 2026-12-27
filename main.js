console.log("JavaScript подключен")
console.log("Проверяем работу файла main.js")


const projectTitle = "Geometry Dash";
const projectTopic = "Games";
let authorName = "XXX_Burmalda_XXX";
const sectionsCount = 5;
const isAdaptive = true;


console.log(projectTitle)
console.log(projectTopic)
console.log(authorName)
console.log(sectionsCount)
console.log(isAdaptive)


function showProjectStart() {
  console.log("Проект загружен");
  console.log("JavaScript готов к работе");
}

showProjectStart();

function getNextSectionsCount(count) {
  return count + 1;
}

console.log(getNextSectionsCount(sectionsCount));

const aboutDescription = document.querySelector("#about-description");
const changeAboutButton1 = document.querySelector("#about-description1");
const changeAboutButton2 = document.querySelector("#about-description2");

console.log(aboutDescription);
console.log(changeAboutButton1);
console.log(changeAboutButton2);


function showAboutDescriptionOne() {
  aboutDescription.textContent = "Geometry Dash  — это ритм платформер: игрок управляет персонажем (чаще всего кубом) и преодолевает полосу препятствий, синхронизируя движения с музыкой.";
}

changeAboutButton1.addEventListener("click", showAboutDescriptionOne);

function showAboutDescriptionTwo() {
  aboutDescription.textContent = "Данная игра была создана Робертом Топалой в 2013 году.";
}

changeAboutButton2.addEventListener("click", showAboutDescriptionTwo);

const page = document.querySelector('body')


const changeBackgroundButton = document.querySelector('#change-background-button')


function changeBackground() {
  page.classList.add('changed-background');
}
changeBackgroundButton.addEventListener('click', changeBackground);


const resetBackgroundButton = document.querySelector('#reset-background-button')


function resetBackground() {
  page.classList.remove('changed-background');
}
resetBackgroundButton.addEventListener('click', resetBackground);


const messageInput = document.querySelector('#user-message')
const messagePreview = document.querySelector('message-preview')


function showMessagePreview() {
  const messageText = messageInput.value.trim();
  messagePreview.textContent = messageText;
}

messageInput.addEventListener("input", showMessagePreview);

const feedbackForm = document.querySelector("#feedback-form");

function handFeedbackSubmit(event) {
  event.preventDefault();

  console.log("Форма Отправлена");
}

feedbackForm.addEventListener("submit", handFeedbackSubmit);

const ratingInput = document.querySelector("#rating-input");
const resultRating = document.querySelector("#result-rating");

function handFeedbackSubmit(event) {
  event.preventDefault();

  const rating = Number(ratingInput.value);
  console.log(rating);

if (rating >= 4) {
  resultRating.src = "img/good.png";
} else if (rating >= 3) {
  resultRating.src = "img/normal.png";
} else {
  resultRating.src = "img/bad.png";
}

}

const galleryImages = [
  "gallery-1.jpg",
  "gallery-2.jpg",
  "gallery-3.jpg",
  "gallery-4.jpg"
];

const galleryMainImage = document.querySelector("#gallery-main-image");
const galleryCurrentImageName = document.querySelector("#gallery-current-image-name");
const nextGalleryImageButton = document.querySelector("#next-gallery-image-button");
const previousGalleryImageButton = document.querySelector("#previous-gallery-image-button");
let currentGalleryIndex = 0;

function showCurrentGalleryImage() {
  galleryMainImage.src = "img/" + galleryImages[currentGalleryIndex];
  galleryCurrentImageName.innerHTML =
    "Текущее изображение: <strong>" +
    galleryImages[currentGalleryIndex] +
    "</strong>";
}

function showNextGalleryImage() {
  currentGalleryIndex++;
  if (currentGalleryIndex >= galleryImages.length) {
    currentGalleryIndex = 0;
  }
  showCurrentGalleryImage();
}
showCurrentGalleryImage();
nextGalleryImageButton.addEventListener("click", showNextGalleryImage);



function showPreviousGalleryImage() {
  currentGalleryIndex--;
  if (currentGalleryIndex < 0) {
    currentGalleryIndex = galleryImages.length - 1;
  }
  showCurrentGalleryImage();
}
showCurrentGalleryImage();
nextGalleryImageButton.addEventListener("click", showNextGalleryImage);
previousGalleryImageButton.addEventListener("click", showPreviousGalleryImage);




const masFacts = [
  "Geometry Dash создана на основе другой игры — The Impossible Game.",
  "Категория сложности Demon появилась в игре не с самого начала. Её добавили в обновлении 1.3, а полноценные уровни этой сложности — в 1.5.",
  "В качестве музыки в уровнях используются треки известных электронных музыкантов, таких как Waterflame, DJ-Nate, F-777.",
  "Сам RobTop был одним из первых 16 игроков, создавших аккаунт в игре.",
  "На каждом официальном уровне спрятано по три золотые монеты. Их сбор открывает доступ к особым уровням сложности Demon и другим секретным зонам."
];
const factsList = document.querySelector("#facts-list");
function renderFactsList() {
  factsList.innerHTML = "";
  for (let index = 0; index < masFacts.length; index++) {
    const factItem = document.createElement("li");
    factItem.textContent = index + " - " + masFacts[index];
    factsList.append(factItem);
  }
}
renderFactsList();

const newFactInput = document.querySelector("#new-fact-input");
const addFactButton = document.querySelector("#add-fact-button");
const factStatus = document.querySelector("#fact-status");
function addFact() {
  const newFact = newFactInput.value.trim();
  if (newFact === "") {
    factStatus.textContent = "Введите факт";
    return;
  }
  if (masFacts.indexOf(newFact) >= 0) {
    factStatus.textContent = "Этот факт уже есть!";
    return;
  }
  masFacts.push(newFact)
  renderFactsList();
  newFactInput.value = "";
  factStatus.textContent = "Факт добавлен";
}
addFactButton.addEventListener("click", addFact);

const comments = [
  {
    author: "Саша",
    text: "Мне понравилась галерея"
  },
  {
    author: "Максик",
    text: "Интересный и понятный сайт"
  }
];

console.log(comments[0]);
console.log(comments[0].author);
console.log(comments[0].text);

const commentsList = document.querySelector("#comments-list");

function renderComments() {
  commentsList.innerHTML = "";
  for (let i = 0; i < comments.length; i++){
      const element = comments[i];

      const card = document.createElement("article");
      const author = document.createElement("h3");
      const text = document.createElement("p");

      author.textContent = element.author;
      text.textContent = element.text;

      card.append(author);
      card.append(text);

      commentsList.append(card);
  }
}

renderComments();

const userNameInput = document.querySelector("#user-name");
const addCommentButton = document.querySelector("#add-comment-button");
const messageInput_1 = document.querySelector("#user-message");

function addComment() {
  const commentAuthor = userNameInput.value.trim();
  const commentText = messageInput_1.value.trim();
  const newComment = {
    author: commentAuthor,
    text: commentText
  };
  comments.push(newComment);
  renderComments();
}
addCommentButton.addEventListener("click", addComment);









































