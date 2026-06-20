const element = document.querySelector(".fade-wrapper")

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.transform = "translateY(0)"
      entry.target.style.transition = "1s ease"
    }
  })
})

observer.observe(element)


const sectionHeader = document.querySelector(".section-header")
const nextSection = sectionHeader.nextElementSibling

window.addEventListener("scroll", () => {
    if (window.innerWidth < 1024) {
        nextSection.style.transform = "translateY(0)"
        return;
    }

    const scrollY = window.scrollY
    const headerTop = sectionHeader.offsetTop
    const headerHeight = sectionHeader.offsetHeight
    const sectionHeight = nextSection.offsetHeight

    // scroll relative to header
    const relativeScroll = scrollY - headerTop

    if (relativeScroll > 0) {

        const maxTranslate = sectionHeight - headerHeight
        const translateY = Math.min(relativeScroll * 0.8, maxTranslate)

        requestAnimationFrame(() => {
            nextSection.style.transform = `translateY(-${translateY}px)`
        })

    } else {
        nextSection.style.transform = "translateY(0)"
    }

})


// 
const reveals = document.querySelectorAll('.reveal')

const observer2 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const line = entry.target.querySelector('.first-line')
      const shadow = entry.target.querySelector('.shadow')

      line.classList.remove('translate-y-[0%]', 'opacity-0')
      line.classList.add('-translate-y-[30%]', 'opacity-100')

      shadow.classList.remove('translate-y-[120%]', 'opacity-100')
      shadow.classList.add('translate-y-0', 'opacity-0')
    }
  })
}, { threshold: 0.2 })

reveals.forEach(reveal => observer2.observe(reveal))


const slides = Array.from(document.querySelectorAll(".process"))
slides.sort((a, b) => parseInt(b.style.zIndex) - parseInt(a.style.zIndex))

slides.forEach((slide, index) => {
  slide.addEventListener("click", () => {
    slides.forEach((s, i) => {
      if (i > index) {
        s.classList.add("move-right")
      }else{
        s.classList.remove("move-right")
      }
    })
  })
})


const dropdownlist = document.querySelectorAll(".list-dropdown")

dropdownlist.forEach(item => {
  const plus_icon = item.querySelector(".plus")
 const dropdown=item.querySelector(".dropdown")
  item.addEventListener("click", () => {
    plus_icon.classList.toggle("rotate")
    item.classList.toggle("height-drop")
  })
})



const section = document.querySelector(".integration-wrapper")
const boxes = document.querySelectorAll(".background-Box")
const fadeContent = document.querySelector(".integration-fade")
const observer3 = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) {

    boxes.forEach((box, index) => {
      box.style.transitionDelay = `${index * 150}ms`
      box.classList.add("active")
    })
    fadeContent.classList.remove("opacity-0", "translate-y-[60px");
    fadeContent.classList.add("opacity-100", "translate-y-0");

  } else {

    boxes.forEach((box) => {
      box.style.transitionDelay = "0ms"
      box.classList.remove("active")
    })

    fadeContent.classList.remove("opacity-100", "translate-y-0")
    fadeContent.classList.add("opacity-0", "translate-y-[60px]")
  }

}, {
  threshold: 0.2
})

observer3.observe(section)


const tabs = document.querySelectorAll(".link-tab")

tabs.forEach((tab, index) => {
  const content = tab.querySelector(".content")
  if (index !== 0) {
    tab.classList.add("active")
    tab.classList.remove("w-[55%]", "xl:w-[45%]")
    content.classList.add("opacity-0", "w-0", "p-0")
  }
})

tabs.forEach(tab => {
  tab.addEventListener("click", function (e) {
    e.preventDefault()
    const content = this.querySelector(".content")
    if (!this.classList.contains("active")) {
      return
    }

    tabs.forEach(other => {
      if (other !== this) {
        const otherContent = other.querySelector(".content")
        other.classList.add("active")
        other.classList.remove("w-[55%]","xl:w-[45%]")
        otherContent.classList.add("opacity-0", "w-0", "p-0")
      }
    })
    this.classList.remove("active")
    this.classList.add("w-[55%]","xl:w-[45%]")

    setTimeout(() => {
      content.classList.add("opacity-0", "w-0", "p-0")
    }, 50)
  })
})


let lastscroll=0
const nav=document.querySelector("nav")
window.addEventListener("scroll",()=>{
  const currscroll=window.scrollY

  if(currscroll <=0){
    nav.style.transform="translateY(0)"
    return
  }

  if(currscroll > lastscroll){
    nav.style.transform="translateY(-150%)"
  }else{
    nav.style.transform="translateY(0)"
  }

  lastscroll=currscroll
})