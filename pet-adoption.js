// 1. Data: Array of animal objects
const pets = [
{
name: "Buddy",
type: "Dog",
breed: "Golden Retriever",
age: "2 years",
image: "https://images.unsplash.com/photo-1558788353-f76d92427f16?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZG9nfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=500&q=60"
},
{
name: "Luna",
type: "Cat",
breed: "Siamese",
age: "1 year",
image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2F0fGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=500&q=60"
},
{
name: "Max",
type: "Dog",
breed: "Beagle",
age: "3 years",
image: "https://unsplash.com/photos/adorable-beagle-puppy-solo-portrait-DxcVTXBDX2E"
},
{
name: "Bella",
type: "Dog",
breed: "Labrador Retriever",
age: "4 years",
image: "https://unsplash.com/photos/a-golden-retriever-sitting-on-a-sandy-beach-FTbC150wV8Q"
},
{
name: "Charlie",
type: "Dog",
breed: "Poodle",
age: "2 years",
image: "https://unsplash.com/photos/a-small-brown-dog-sitting-on-top-of-a-table-kjec_A8LGZY"
},
{
name: "Milo",
type: "Cat",
breed: "Maine Coon",
age: "3 years",
image: "https://unsplash.com/photos/a-large-gray-cat-sitting-on-a-window-sill-8J0g1Z5F6kE"
}
];

let currentIndex = 0;

// Select DOM elements
const petImage = document.getElementById("pet-image");
const petName = document.getElementById("pet-name");
const petInfo = document.getElementById("pet-info");
const likeBtn = document.getElementById("like-btn");
const dislikeBtn = document.getElementById("dislike-btn");

// 2. Function with a return value: returns the next animal object
function getNextPet() {
if (currentIndex >= pets.length) {
return null; // No more pets available
}
const pet = pets[currentIndex];
currentIndex++;
return pet;
}

// 3. Function without a return value: updates the DOM
function displayNextPet() {
const pet = getNextPet();

if (pet) {
petImage.src = pet.image;
petName.textContent = pet.name;
petInfo.textContent = `${pet.type} - ${pet.breed} - ${pet.age}`;
} else {
// Message when all cards have been swiped
petImage.style.display = "none";
petName.textContent = "No more pets available!";
petInfo.textContent = "Check back later for more adorable pets.";
likeBtn.disabled = true;
dislikeBtn.disabled = true;
}
}

// 4. Interactivity: Event listeners for buttons
likeBtn.addEventListener("click", () => {
console.log("Liked!");
displayNextPet();
});

dislikeBtn.addEventListener("click", () => {
console.log("Disliked!");
displayNextPet();
});

// Initial display of the first pet
displayNextPet();
