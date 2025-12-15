document.addEventListener('DOMContentLoaded',function(){
    const box =document.querySelector('.container')
    const btn = document.getElementById('change-color-btn')

    function getRandomColor() {
        const red = parseInt(Math.random() * 256)
        const blue = parseInt(Math.random() * 256)
        const green = parseInt(Math.random() * 256)
        return 'rgb('+red +','+blue + ',' +green + ')'
    }
    btn.addEventListener('click',function(){
        box.style.backgroundColor = getRandomColor()
    })
})