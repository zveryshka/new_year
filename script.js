async function getMovies() {
    let response = await fetch("https://www.omdbapi.com/?s=christmas&apikey=e732bf41");
    let data = await response.json();
    console.log(data);

    draw(data);
}

getMovies();

function draw(data){
   let container = document.querySelector(".container")
   data.Search.forEach((m)=>{
    container.innerHTML += `
    <div class="movie">
        <h2>${m.Title}</h2>
        <img src="${m.Poster}" >
        <p>${m.Year}</p>
    </div>
    `
   })
}