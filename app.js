fetch("https://localhost:7286/weather")
    .then((res) => res.json())
    .then((data) => {
        const slides = document.querySelectorAll(".carousel-item");
        slides.forEach((slide, i) => {
            const heading4 = slide.querySelector("h4");
            const h6 = slide.querySelector("h6");

            heading4.innerText = `Weather in ${data[i].city}`;

            h6.innerHTML = `Temperature: ${data[i].temperature} <br>Humidity: ${data[i].humidity} <br>Windspeed: ${data[i].windspeed}`;
        });
    })
    .catch((err) => console.error(err));
