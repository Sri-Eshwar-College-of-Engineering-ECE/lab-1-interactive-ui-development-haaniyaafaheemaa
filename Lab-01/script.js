const container = document.getElementById("places");

function fetchPlaces() {
    return new Promise((resolve) => {

        setTimeout(() => {

            const places = [
                {
                    name: "Bali",
                    country: "Indonesia",
                    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
                    desc: "A tropical paradise known for its stunning beaches, vibrant culture, and ancient temples surrounded by lush greenery."
                },
                {
                    name: "Paris",
                    country: "France",
                    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
                    desc: "The romantic capital of the world, famous for the Eiffel Tower, art museums, charming streets, and rich history."
                },
                {
                    name: "Tokyo",
                    country: "Japan",
                    image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c",
                    desc: "A vibrant city blending modern technology with traditional culture, offering neon lights, temples, and unique cuisine."
                },
                {
                    name: "Dubai",
                    country: "UAE",
                    image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade",
                    desc: "A luxurious city known for its skyscrapers, desert adventures, shopping malls, and futuristic architecture."
                },
                {
                    name: "Maldives",
                    country: "Indian Ocean",
                    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
                    desc: "A group of beautiful islands famous for crystal-clear waters, white sandy beaches, and overwater villas."
                },
                {
                    name: "Switzerland",
                    country: "Europe",
                    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
                    desc: "A scenic destination with snow-capped mountains, peaceful lakes, and charming villages perfect for relaxation."
                },

                // 🔥 NEW PLACE 1
                {
                    name: "New York",
                    country: "USA",
                    image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59",
                    desc: "A bustling city known as the Big Apple, famous for Times Square, skyscrapers, Central Park, and vibrant nightlife."
                },

                // 🔥 NEW PLACE 2
                {
                    name: "Rome",
                    country: "Italy",
                    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5",
                    desc: "A historic city filled with ancient architecture, including the Colosseum, Roman Forum, and rich cultural heritage."
}
            ];

            resolve(places);

        }, 1000);
    });
}

function getRandomPlaces(data, count) {
    return data.sort(() => 0.5 - Math.random()).slice(0, count);
}

function displayPlaces(places) {

    container.innerHTML = "";

    places.forEach(place => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${place.image}" alt="${place.name}">
            <div class="card-content">
                <h3>${place.name}</h3>
                <p><b>${place.country}</b></p>
                <p>${place.desc}</p>
            </div>
        `;

        container.appendChild(card);
    });
}

container.innerHTML = "<h2 style='text-align:center'>Loading...</h2>";

fetchPlaces().then(data => {
    const random = getRandomPlaces(data, 5); // now shows 5 places
    displayPlaces(random);
});