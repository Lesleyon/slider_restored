(function () {
  const slides = [
    {
      city: 'Rostov-on-Don LCD admiral',
      area: '81 m2',
      time: '3.5 months',
      cost: 'Upon request',
      image: 'images/slider-1.jpg',
      alt: 'Rostov-on-Don Admiral'
    },
    {
      city: 'Sochi Thieves',
      area: '105 m2',
      time: '4 months',
      cost: 'Upon request',
      image: 'images/slider-2.jpg',
      alt: 'Sochi Thieves'
    },
    {
      city: 'Rostov-on-Don Patriotic',
      area: '93 m2',
      time: '3 months',
      cost: 'Upon request',
      image: 'images/slider-3.jpg',
      alt: 'Rostov-on-Don Patriotic'
    }
  ];

  const root    = document.querySelector('.slider');
  const links   = root.querySelectorAll('.slider_link');
  const dots    = root.querySelectorAll('.slider_dot');
  const prevBtn = root.querySelector('.slider_arrow--prev');
  const nextBtn = root.querySelector('.slider_arrow--next');
  const cityEl  = root.querySelector('.slider_city');
  const areaEl  = root.querySelector('.slider_area');
  const timeEl  = root.querySelector('.slider_time');
  const costEl  = root.querySelector('.slider_cost');
  const imgEl   = root.querySelector('.slider_img');

  let current = 0;

  function render(index) {
    const n = slides.length;
    current = ((index % n) + n) % n; 
    const data = slides[current];

    cityEl.textContent = data.city;
    areaEl.textContent = data.area;
    timeEl.textContent = data.time;
    costEl.textContent = data.cost;
    imgEl.src = data.image;
    imgEl.alt = data.alt;

    links.forEach((el, i) => el.classList.toggle('is-active', i === current));
    dots.forEach((el, i) => el.classList.toggle('is-active', i === current));
  }

  prevBtn.addEventListener('click', () => render(current - 1));
  nextBtn.addEventListener('click', () => render(current + 1));

  dots.forEach(dot => {
    dot.addEventListener('click', () => render(+dot.dataset.index));
  });

  links.forEach(link => {
    link.addEventListener('click', () => render(+link.dataset.index));
  });

  render(0);
})();