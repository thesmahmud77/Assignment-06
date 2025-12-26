const loadCategory = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((json) => displayCategory(json.categories));
};

const displayCategory = (categorys) => {
  const categoryName = document.getElementById("plants-categories");
  // categoryName.innerHTML = "";

  for (let category of categorys) {
    btnCategory = document.createElement("div");
    console.log(category);
    btnCategory.innerHTML = `<button id="Plants-btn-${category.id}" onclick="loadAllPlants(${category.id})" class="btn btn-outline text-black w-[200px] border-none all-plant-btn">${category.category_name}</button>`;
    categoryName.append(btnCategory);
  }
};

const removeActive = () => {
  const lessonButton = document.querySelectorAll(".all-plant-btn");
  lessonButton.forEach((btn) => btn.classList.remove("active-btn"));
};

const loadAllPlants = (id) => {
  const url = `https://openapi.programming-hero.com/api/category/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((JsonPlants) => {
      removeActive();
      const ClickBtn = document.getElementById(`Plants-btn-${id}`);
      ClickBtn.classList.add("active-btn");
      diplayAllPlants(JsonPlants.plants);
    });
};

const diplayAllPlants = (displayPlants) => {
  const displayAllCatagoriesPlant =
    document.getElementById("display-all-plants");
  displayAllCatagoriesPlant.innerHTML = "";
  displayPlants.forEach((plantsCard) => {
    // console.log(plantsCard);

    const CreatedPlantsCard = document.createElement("div");
    CreatedPlantsCard.innerHTML = `  <div
              class="plant-card-container bg-white shadow-xl p-5 m-5 item-start h-500px w-full rounded-2xl"
            >
              <img onclick="LoadPlantDetails(${plantsCard.id})"
                class="h-[200px] w-full rounded-xl m-2 rounded-xl"
                src="${plantsCard.image}"
                alt="" 
              />
              <h2 class="font-semibold text-xl mt-5 text-[#1F2937]">${plantsCard.name}</h2>
              <p class="font-normal text-gray-500 mt-5 text-[#1F2937]">${plantsCard.description}</p>
              <div class="flex justify-between items-center mt-5">
                <button class="btn btn-xs text-[#15803D] p-5 bg-green-100 text-sm rounded-full">${plantsCard.category}</button>
                <p class="btn btn-xs text-black p-5 text-sm rounded-full ">${plantsCard.price}</p>
              </div>
              <button onclick="loadPlantsDetails(${plantsCard.id})"  class="bg-[#15803D] w-full p-6 rounded-full mt-10 text-white font-semibold btn btn-xs text-xs">
               Add to Cart
              </button>
            </div>`;
    displayAllCatagoriesPlant.append(CreatedPlantsCard);
  });
};

const LoadPlantDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  const res = await fetch(url);
  const detailsPlant = await res.json();
  displayPlantDetails(detailsPlant.plants);
};

// {
//     "id": 9,
//     "image": "https://i.ibb.co.com/svQdDjS8/rain-min.jpg",
//     "name": "Rain Tree",
//     "description": "A fast-growing tree with umbrella-like canopy and soft pink flowers. Perfect for roadside planting to provide cool shade.",
//     "category": "Shade Tree",
//     "price": 900
// }

// Modal Displaying
const displayPlantDetails = (IndiPlant) => {
  console.log(IndiPlant);
  const plantsBox = document.getElementById("plant-details-container");
  plantsBox.innerHTML = ` <h1 class="font-bold text-2xl">${IndiPlant.name}</h1>
              <img width="full" height="300px" class="mt-5" src=${IndiPlant.image} alt="" />
              <p class="mt-5">
                <span class="font-extrabold">Category : </span>${IndiPlant.category}
              </p>
              <p class="mt-2">
                <span class="font-extrabold">Price : </span>$${IndiPlant.price}
              </p>
              <p class="mt-2">
                <span class="font-extrabold">Description</span>${IndiPlant.description}
              </p>`;
  document.getElementById("my_modal_1").showModal();
};

const loadPlantsDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  const res = await fetch(url);
  const plantDetails = await res.json();
  const PlantCard = plantDetails.plants;
  console.log(PlantCard);
  // Card Container
  const displayCart = document.getElementById("Cart-Container");
  const CreateCart = document.createElement("div");
  CreateCart.innerHTML = `<div
              class="flex justify-between items-center bg-green-50 py-2 px-5 rounded-xl mt-3"
            >
              <div class="cardContent text-black">
                <h1>${PlantCard.name}</h1>
                <p> <span>${PlantCard.price}</span> ✕ 1</p>
              </div>
              <div class="cardContent text-black">✕</div>
            </div>`;

  displayCart.append(CreateCart);
};
loadCategory();
