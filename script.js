const movies = [

{
title:"Yüzüklerin Efendisi",
image:"https://m.media-amazon.com/images/I/81EBp0vOZZL._AC_UF1000,1000_QL80_.jpg",
year:"2001",
time:"2 Saat 58 Dakika",
stars:"★★★★★",
actors:"Elijah Wood, Ian McKellen, Viggo Mortensen",
description:"Orta Dünya'da yüzüğü yok etmek için verilen destansı mücadele.",
link:"https://www.imdb.com/title/tt0120737/"
},

{
title:"Coco",
image:"https://image.tmdb.org/t/p/original/q3ZlHNis5RHOVvj4iztQlDwoCzN.jpg",
year:"2017",
time:"1 Saat 45 Dakika",
stars:"★★★★★",
actors:"Anthony Gonzalez, Gael Garcia Bernal",
description:"Müzik tutkunu Miguel'in büyülü macerası.",
link:"https://www.imdb.com/title/tt2380307/"
},

{
title:"Wonder",
image:"https://www.ottawalife.com/wp-content/uploads/2023/01/wonder-poster.jpg",
year:"2017",
time:"1 Saat 53 Dakika",
stars:"★★★★☆",
actors:"Jacob Tremblay, Julia Roberts",
description:"Yüz farklılığı olan bir çocuğun etkileyici hikayesi.",
link:"https://www.imdb.com/title/tt2543472/"
},

{
title:"Avatar",
image:"https://m.media-amazon.com/images/S/pv-target-images/ae4816cade1a5b7f29787d0b89610132c72c7747041481c6619b9cc3302c0101.jpg",
year:"2009",
time:"2 Saat 42 Dakika",
stars:"★★★★★",
actors:"Sam Worthington, Zoe Saldana",
description:"Pandora gezegenindeki sıra dışı yaşam mücadelesi.",
link:"https://www.imdb.com/title/tt0499549/"
},

{
title:"Monk",
image:"https://m.media-amazon.com/images/M/MV5BODE3MzM5NTUtZGE2My00OTkyLTg2ZjQtMzI1NjUyM2RlZjFjXkEyXkFqcGc@._V1_.jpg",
year:"2002",
time:"Dizi",
stars:"★★★★☆",
actors:"Tony Shalhoub",
description:"Takıntılı ama çok zeki bir dedektifin suç çözme hikayesi.",
link:"https://www.imdb.com/title/tt0312172/"
},

{
title:"Sherlock",
image:"https://m.media-amazon.com/images/M/MV5BNTQzNGZjNDEtOTMwYi00MzFjLWE2ZTYtYzYxYzMwMjZkZDc5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
year:"2010",
time:"Dizi",
stars:"★★★★★",
actors:"Benedict Cumberbatch, Martin Freeman",
description:"Sherlock Holmes'un modern uyarlaması.",
link:"https://www.imdb.com/title/tt1475582/"
},

{
title:"Doctor Who",
image:"https://m.media-amazon.com/images/M/MV5BNjUyOTM5YmQtZTE2YS00NzI0LTljYWUtMzA1ZjRmODkzZTM0XkEyXkFqcGc@._V1_.jpg",
year:"2005",
time:"Dizi",
stars:"★★★★★",
actors:"David Tennant, Matt Smith",
description:"Zamanda yolculuk yapan Doktor'un maceraları.",
link:"https://www.imdb.com/title/tt0436992/"
},

{
title:"Psych",
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjJAwbRdbbPzxkaUwoPbpdbQOA4ghiFZKT_A&s",
year:"2006",
time:"Dizi",
stars:"★★★★☆",
actors:"James Roday Rodriguez",
description:"Sahte medyum Shawn'ın eğlenceli suç hikayeleri.",
link:"https://www.imdb.com/title/tt0491738/"
},

{
title:"Interstellar",
image:"https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_.jpg",
year:"2014",
time:"2 Saat 49 Dakika",
stars:"★★★★★",
actors:"Matthew McConaughey, Anne Hathaway",
description:"İnsanlığın geleceği için yapılan uzay yolculuğu.",
link:"https://www.imdb.com/title/tt0816692/"
},

{
title:"The Pursuit of Happyness",
image:"https://cocuklasinema.com/assets/admin/images/movie/cl2rthe_pursuit_of_happyness.jpg",
year:"2006",
time:"1 Saat 57 Dakika",
stars:"★★★★★",
actors:"Will Smith",
description:"Hayatta kalma ve başarı mücadelesini anlatan etkileyici hikaye.",
link:"https://www.imdb.com/title/tt0454921/"
},

{
title:"Arrival",
image:"https://m.media-amazon.com/images/M/MV5BMTExMzU0ODcxNDheQTJeQWpwZ15BbWU4MDE1OTI4MzAy._V1_FMjpg_UX1000_.jpg",
year:"2016",
time:"1 Saat 56 Dakika",
stars:"★★★★★",
actors:"Amy Adams, Jeremy Renner",
description:"Dünyaya gelen uzaylılarla iletişim kurma hikayesi.",
link:"https://www.imdb.com/title/tt2543164/"
},

{
title:"Hugo",
image:"https://m.media-amazon.com/images/S/pv-target-images/9193f09e04f85da007639de334f6233e251dce5ee1227658c2620fc89efc23d7.jpg",
year:"2011",
time:"2 Saat 6 Dakika",
stars:"★★★★☆",
actors:"Asa Butterfield",
description:"Paris tren istasyonunda geçen gizemli macera.",
link:"https://www.imdb.com/title/tt0970179/"
},

{
title:"Ayla",
image:"https://m.media-amazon.com/images/M/MV5BMDRhYTNiMjMtY2U1OC00NWIwLTk0MTEtMDY1NTMxZDExYjBmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
year:"2017",
time:"2 Saat 5 Dakika",
stars:"★★★★★",
actors:"İsmail Hacıoğlu",
description:"Kore Savaşı sırasında yaşanan gerçek hikaye.",
link:"https://www.imdb.com/title/tt6316138/"
},

{
title:"Devrim Arabaları",
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpl-o-8QtMfFPenJvAWh9VvQPAixe0VyoKHJ8zQ1DT-oWSqxqw576QtqLT6E9AHCkn37_L&s=10",
year:"2008",
time:"1 Saat 55 Dakika",
stars:"★★★★☆",
actors:"Taner Birsel",
description:"Türkiye'nin ilk yerli otomobil üretim hikayesi.",
link:"https://www.imdb.com/title/tt1327612/"
},

{
title:"Uzun Hikaye",
image:"https://upload.wikimedia.org/wikipedia/tr/0/03/Uzun_hikaye_2012_film_afis.jpg",
year:"2012",
time:"1 Saat 57 Dakika",
stars:"★★★★☆",
actors:"Kenan İmirzalıoğlu",
description:"Aşk ve hayat üzerine etkileyici bir yol hikayesi.",
link:"https://www.imdb.com/title/tt2332655/"
},

{
title:"Mucize",
image:"https://cdn.sinemalar.com/images/movie/221999/poster/mucize-1660923462.jpg",
year:"2015",
time:"2 Saat 16 Dakika",
stars:"★★★★★",
actors:"Talat Bulut",
description:"Doğu köyünde öğretmenin umut dolu hikayesi.",
link:"https://www.imdb.com/title/tt4088588/"
},

{
title:"Buğday",
image:"https://tr.web.img4.acsta.net/pictures/17/11/17/11/27/5542956.jpg",
year:"2017",
time:"2 Saat 7 Dakika",
stars:"★★★★☆",
actors:"Jean-Marc Barr",
description:"Bilimkurgu ve felsefeyi birleştiren etkileyici yapım.",
link:"https://www.imdb.com/title/tt6500908/"
},

{
title:"Hababam Sınıfı",
image:"https://play-lh.googleusercontent.com/k4RUf2iP28QyArOHdJzQL1qks6z-5_ip4Da_GsLrDmuQI2UQtZe7MYMRH6uNXgVIye-8u0ExNDCcSFDpjw",
year:"1975",
time:"1 Saat 27 Dakika",
stars:"★★★★★",
actors:"Kemal Sunal, Münir Özkul",
description:"Türk sinemasının unutulmaz okul komedisi.",
link:"https://www.imdb.com/title/tt0252487/"
},



{
title:"Çakallarla Dans",
image:"https://upload.wikimedia.org/wikipedia/tr/thumb/f/ff/5537_cakallarla-dans_1.jpg/250px-5537_cakallarla-dans_1.jpg",
year:"2010",
time:"1 Saat 39 Dakika",
stars:"★★★★☆",
actors:"Şevket Çoruh, İlker Ayrık, Timur Acar",
description:"Mahalle arkadaşlarının komedi dolu maceralarını anlatan eğlenceli film.",
link:"https://www.imdb.com/title/tt1783413/"
},
{
title:"Çakallarla Dans 2",
image:"https://m.media-amazon.com/images/M/MV5BNGRlODUxOTItMDdmNi00YWUxLWIyYWEtYTk1YzhlMTIyNDA1XkEyXkFqcGc@._V1_.jpg",
year:"2012",
time:"1 Saat 41 Dakika",
stars:"★★★★☆",
actors:"Şevket Çoruh, İlker Ayrık, Timur Acar",
description:"Hapishaneden çıkan arkadaş grubunun komedi dolu yeni maceraları.",
link:"https://www.imdb.com/title/tt2555962/"
},

];

const movieContainer = document.getElementById("movieContainer");
const searchInput = document.getElementById("searchInput");

function showMovies(movieList){

    movieContainer.innerHTML = "";

    movieList.forEach(movie => {

        movieContainer.innerHTML += `

        <div class="movie-card">

            <img src="${movie.image}" alt="${movie.title}">

            <div class="movie-info">

                <h2>${movie.title}</h2>

                <a href="${movie.link}" target="_blank">
                    Filme Git
                </a>

            </div>

            <div class="details">

                <h3>${movie.title}</h3>

                <p class="star">${movie.stars}</p>

                <p><b>Yıl:</b> ${movie.year}</p>

                <p><b>Süre:</b> ${movie.time}</p>

                <p><b>Oyuncular:</b> ${movie.actors}</p>

                <p><b>Konu:</b> ${movie.description}</p>

            </div>

        </div>

        `;
    });
}

showMovies(movies);

searchInput.addEventListener("keyup", () => {

    const searchText = searchInput.value.toLowerCase();

    const filteredMovies = movies.filter(movie =>
        movie.title.toLowerCase().includes(searchText)
    );

    showMovies(filteredMovies);

});