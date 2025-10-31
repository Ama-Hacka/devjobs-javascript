// const botones = document.querySelectorAll('.button-apply-job');

// botones.forEach(boton => {
//   boton.addEventListener('click', () => {
//     boton.textContent = 'Aplicado!';
//     boton.classList.toggle('is-applied');
//     boton.disabled = true;
//   });
// });
//My code
// const displayJobListings = (option, text) => {
//     // First, show all job cards
//     const allJobCards = document.querySelectorAll('.job-listing-card');
//     allJobCards.forEach(card => {
//         card.style.display = 'none'; // Hide all first
//     });
    
//     text.forEach((listing) => {
//         const locationText = listing.textContent.trim();
//         console.log('Filtrando por ubicación:', option);
        
//         // Handle empty search/filter
//         if (!option || option.trim() === '') {
//             listing.closest('.job-listing-card').style.display = 'block';
//             return;
//         }
        
//         const matches = locationText.toLowerCase().includes(option.toLowerCase());
//         console.log('Coincidencia encontrada:', matches);
        
//         if (matches) {
//             listing.closest('.job-listing-card').style.display = 'block';
//         }
//     });
// };  

// jobListingSection?.addEventListener('click', (event) => {
//   let element = event.target;
//   if (element.classList.contains('button-apply-job')) {
//     element.textContent = 'Aplicado!';
//     element.classList.add('is-applied');
//     element.disabled = true;
//   }

// });

// const filterTechnology = document.querySelector('#filter-technology');

// filterTechnology?.addEventListener('change', (event) => {
//     const experienceText = document.querySelectorAll('.job-listing-card div p');
//     const selectedTech = event.target.value;
//     console.log(selectedTech);
//     displayJobListings(selectedTech, experienceText)
// });

// const filterLocation = document.querySelector('#filter-location');

// filterLocation?.addEventListener('change', (event) => {
//     const locationsText = document.querySelectorAll('.job-listing-card div small');
//     const selectedLocation = event.target.value;
//     console.log(selectedLocation);
//     displayJobListings(selectedLocation, locationsText);

// });

// const filterExperience = document.querySelector('#filter-experience-level');

// filterExperience?.addEventListener('change', (event) => {
//     const experienceText = document.querySelectorAll('.job-listing-card div p');
//     const selectedExperience = event.target.value;
//     console.log(selectedExperience);
//     displayJobListings(selectedExperience, experienceText)
// });

// const searchInput = document.querySelector('#jobs-search-input');

// searchInput?.addEventListener('input', (event) => {
//     const searchText = document.querySelectorAll('.job-listing-card div h3');
//     const query = event.target.value;
//     console.log(query);
//     displayJobListings(query, searchText)
// });

//Midudev code

// filter.addEventListener('change', function () {
//   const jobs = document.querySelectorAll('.job-listing-card')

//   const selectedValue = filter.value

//   if (selectedValue) {
//     mensaje.textContent = `Has seleccionado: ${selectedValue}`
//   } else {
//     mensaje.textContent = ''
//   }

//   jobs.forEach(job => {
//     // const modalidad = job.dataset.modalidad
//     const modalidad = job.getAttribute('data-modalidad')
//     const isShown = selectedValue === '' || selectedValue === modalidad
//     job.classList.toggle('is-hidden', isShown === false)
//   })
// })
import './apply_button.js';
import './filters.js';
import './devjobs_avatar_elements.js';

const container = document.querySelector('.jobs-listings')

fetch("./jobs.json") /* fetch es asíncrono */
  .then((response) => {
    return response.json();
  })
  .then((jobs) => {
    jobs.forEach(job => {
      const article = document.createElement('article')
      article.className = 'job-listing-card'
      
      article.dataset.modalidad = job.data.modalidad
      article.dataset.nivel = job.data.nivel
      article.dataset.technology = job.data.technology  
      article.dataset.title = job.title.toLowerCase()
      

      article.innerHTML = `<div>
          <h3>${job.title}</h3>
          <small>${job.company} | ${job.ubicacion}</small>
          <p>${job.description}</p>
        </div>
        <button class="button-apply-job">Aplicar</button>`

      container.appendChild(article)
    })
  });