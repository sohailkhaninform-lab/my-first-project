 function createCard(title, text, imageUrl) {
 // Create the card container
 let card = document.createElement("div");
 card.className = "card";
 // Create the card image
 let cardImage = document.createElement("img");
 cardImage.src = imageUrl;
 cardImage.alt = title;
 // Create the card content container
 let cardContent = document.createElement("div");
 cardContent.className = "card-content";
 // Create the card title
 let cardTitle = document.createElement("h2");
 cardTitle.className = "card-title";
 cardTitle.textContent = title;
 // Create the card text
 let cardText = document.createElement("p");
 cardText.className = "card-text";
 cardText.textContent = text;
 // Append the title and text to the content container
 cardContent.appendChild(cardTitle);
 cardContent.appendChild(cardText);
 // Append the image and content to the card container
 card.appendChild(cardImage);
 card.appendChild(cardContent);
return card;
}


function addCards() {
    const cardContainer = document.getElementById("card-container");
   const cardData = [
     {
      title: "Card 1",
      text: "This is the first card.",
      imageUrl:"ELearna-images/HeroWomenimg.webp"
     },
     {
      title: "Card 2",
      text: "This is the second card.",
      imageUrl: "https://via.placeholder.com/300x150",
     },
     {
      title: "Card 3",
      text: "This is the third card.",
      imageUrl: "https://via.placeholder.com/300x150",
     },
     {
      title: "Card 4",
      text: "This is the fourth card.",
      imageUrl: "https://via.placeholder.com/300x150",
     },
    ];
   cardData.forEach((data) => {
     const card = createCard(data.title, data.text, data.imageUrl);
     cardContainer.appendChild(card);
    });
   }
   // Add cards to the page
   addCards();




