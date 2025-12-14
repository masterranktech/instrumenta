// change theme
function themeChanger() {
    mainBody.classList.toggle('body-l')
    header[0].classList.toggle('header-box-l')
    header[1].classList.toggle('header-box-l')
    image[0].classList.toggle('image-l')
    image[1].classList.toggle('image-l')
    image[2].classList.toggle('image-l')
    wwuBtn[0].classList.toggle('wwu-btn-l')
    wwuBtn[1].classList.toggle('wwu-btn-l')
    shirtBox.classList.toggle('shirt-box-l')
    parAnimation[0].classList.toggle('light-strip-l')
    footer.classList.toggle('footer-l')
    if (light == true) {
        btnImg.classList.add('fa-sun')
        btnImg.classList.remove('fa-moon')
        light = false
    }
    else {
        btnImg.classList.add('fa-moon')
        btnImg.classList.remove('fa-sun')
        light = true
    }
}
// ----------------------
// hover section
function handleMouseHover() {
    if (light == false) {
        this.classList.add('header-parts-l')
    }
    else {
        this.classList.remove('header-parts-l')
    }
}
function handleMouseOut() {
    this.classList.remove('header-parts-l')
}
let headerBtns = document.querySelectorAll('.header-parts')
let btn = document.querySelector('.btn')
for (let i = 0; i < headerBtns.length; i++) {
    headerBtns[i].addEventListener('mouseover', handleMouseHover)
    headerBtns[i].addEventListener('mouseout', handleMouseOut)
    btn.addEventListener('mouseover', handleMouseHover)
    btn.addEventListener('mouseout', handleMouseOut)
}
// --------------------------
let light = true
let btnImg = document.querySelector('.btn i')
btn.addEventListener('click', themeChanger)
let mainBody = document.querySelector('body')
let header = document.querySelectorAll('.header-box > div')
let wwuBtn = document.querySelectorAll('.wwu-btn')
let shirtBox = document.querySelector('#shirt-box')
let image = document.querySelectorAll('.image')
let parAnimation = document.querySelectorAll('.light-strip')
let footer = document.querySelector('.footer')
let time = document.getElementsByClassName('time')

// header scroll
document.addEventListener('scroll', function() {
    const header = document.querySelector('.header-box');
    if (window.scrollY > 100) {
        header.style.opacity = '30%';
    } else {
        header.style.opacity = '100';
    }
});

// Create a new Date object
let now = new Date();

// Get the current hour and minutes
let hours = now.getHours();
let minutes = now.getMinutes();
time[0].textContent = hours + ":" + minutes

if (hours >= 6 && hours < 12) {
    // Morning: 6 AM to 12 PM
    time[0].style.background = '#2b6aff'
} else if (hours >= 12 && hours < 18) {
    // Afternoon: 12 PM to 6 PM
    time[0].style.background = '#ce5730'
} else {
    // Night: 6 PM to 6 AM
    time[0].style.background = '#30063f'
}