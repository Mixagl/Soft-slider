const imgElArr = [...document.querySelectorAll('.slider-element')]
imgElArr.forEach(el => {
  el.addEventListener('click', function () {
    const activeImg = document.querySelector('.slider-element.active')
    console.log(this)
    activeImg.classList.remove('active')
    this.classList.add('active')
  })
})