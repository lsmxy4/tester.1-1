const bgItems = document.querySelectorAll('.bg-wrap > div')

bgItems[0].classList.add('active')



var swiper = new Swiper(".callback-slider", {
    loop: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    on: {
        activeIndexChange: function () {
            const i = this.realIndex

            console.log(`현제 인덱스 ${i}`)
            bgItems.forEach((bg) => bg.classList.remove('active'))
            bgItems[i].classList.add('active')
        }
        // init() {
        //     bgItems[0].classList.add('active')
        // },

        // slideChange() {
        //     bgItems.forEach(bg => bg.classList.remove('active'))
        //     bgItems[this.realIndex].classList.add('active')
        // }
    }
});

