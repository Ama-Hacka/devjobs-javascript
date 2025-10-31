const RESULTS_PER_PAGE = 3

const filter = document.querySelector('#filter-location')
const mensaje = document.querySelector('#filter-selected-value')

filter.addEventListener('change', function () {
  const jobs = document.querySelectorAll('.job-listing-card')

  const selectedValue = filter.value

  if (selectedValue) {
    mensaje.textContent = `Has seleccionado: ${selectedValue}`
  } else {
    mensaje.textContent = ''
  }

  jobs.forEach(job => {
    // const modalidad = job.dataset.modalidad
    const modalidad = job.getAttribute('data-modalidad')
    const isShown = selectedValue === '' || selectedValue === modalidad
    job.classList.toggle('is-hidden', isShown === false)
  })
})

const technologyFilter = document.querySelector('#filter-technology')

technologyFilter?.addEventListener('change', function () {
  const jobs = document.querySelectorAll('.job-listing-card')
  const selectedTech = technologyFilter.value.toLowerCase()

  jobs.forEach(job => {
    const jobTech = job.getAttribute('data-technology').toLowerCase()
    const isShown = selectedTech === '' || jobTech.includes(selectedTech)
    job.classList.toggle('is-hidden', isShown === false)
  })
})

const experienceFilter = document.querySelector('#filter-experience-level')

experienceFilter?.addEventListener('change', function () {
  const jobs = document.querySelectorAll('.job-listing-card')
  const selectedNivel = experienceFilter.value.toLowerCase()

  jobs.forEach(job => {
    const jobNivel = job.getAttribute('data-nivel').toLowerCase()
    const isShown = selectedNivel === '' || jobNivel.includes(selectedNivel)
    job.classList.toggle('is-hidden', isShown === false)
  })
})

const searchInput = document.querySelector('#jobs-search-input')
searchInput?.addEventListener('input', function () {
  const jobs = document.querySelectorAll('.job-listing-card')
  const query = searchInput.value.toLowerCase()
  console.log(query)

  jobs.forEach(job => {
    const jobTitle = job.getAttribute('data-title').toLowerCase()
    const isShown = query === '' || jobTitle.includes(query)
    job.classList.toggle('is-hidden', isShown === false)
  })
})