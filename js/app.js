const testimonialsSlider = new Swiper('.testimonials__swiper', {
    pagination: {
        el: '.testimonials__pagination',
    },

});

const blogsSlider = new Swiper('.blogs__slider', {
    pagination: {
        el: '.blogs__pag',
    },
    
    slidesPerView: 1, //scoko pokazivaem//
    spaceBetween: 60, //otstupi//
    slidesPerGroup: 1, //po skolko scrollim//

    breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 60,
          slidesPerGroup: 2, //po skolko scrollim//
        },
     },
});

const nav = document.querySelector('.header__nav')
const menuBtn = document.querySelector('.header__toggle')

menuBtn.addEventListener('click', () => {
    nav.classList.toggle('active')
})

window.addEventListener('scroll', () => {
    const header = document.querySelector('.header')

    if (window.scrollY > 400) {
        header.classList.add('fixed')
    } else {
        header.classList.remove('fixed')
    }
})

