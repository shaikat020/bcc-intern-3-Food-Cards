
let container = document.querySelector(".container");
let country_input = document.querySelector(".countryinput");
let button = document.querySelector(".btn");

async function food(country){
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`);
    let object = await response.json();
    let meals = object.meals;

    container.innerHTML= "";

    if (!meals) {
        container.innerHTML="<p>No meal found</p>";
        return;
    }
    
    for(let meal of meals){
        let div = document.createElement("div");
        div.className = ("card")
        

        let h2 = document.createElement("h2");
        h2.textContent = meal.strMeal;
        

        let img = document.createElement("img");
        img.src= meal.strMealThumb;
        img.className = "image";

        div.appendChild(img);
        div.appendChild(h2);
        container.appendChild(div);


    }
}

button.addEventListener("click", ()=>{
    let country = country_input.value.trim();
    if (country) {
        food(country);
    }
});


country_input.addEventListener("keypress", (e)=>{
    let country = country_input.value.trim();
    if (e.key === "Enter" && country){
        food(country);
    }
});