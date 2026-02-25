let nav = document.querySelector('header')
let body = document.body

body.addEventListener('wheel',(e)=>{
    if(e.deltaY > 0){
        nav.style.transform = 'translateY(-100%)'
    }
    if(e.deltaY < 0){
        nav.style.transform = 'translateY(0%)'
    } 
})

// friend feature
let suggesions = document.querySelectorAll('.friend-container')

suggesions.forEach((element)=>{
    // console.log(element);
    let isSent = false
    element.childNodes[5].addEventListener('click',(e)=>{
        if(!isSent){
        
            element.childNodes[3].textContent = 'Request Sent'
            element.childNodes[5].textContent = 'Remove Friend'
            element.childNodes[5].style.backgroundColor = 'gray'
            isSent = true
        }
        else{
             element.childNodes[3].textContent = 'Recommended'
            element.childNodes[5].textContent = 'Add Friend'
            element.childNodes[5].style.backgroundColor = 'royalblue'
            isSent = false
        }
    })
})

let illusion = document.querySelectorAll('.illusion-container')
illusion.forEach((elem)=>{
    elem.childNodes[1].style.animationPlayState = 'paused'
    let isClicked = false
    elem.addEventListener('click',(e) =>{
        if(!isClicked){

            elem.childNodes[1].style.animationPlayState = 'running'
            isClicked = true
        }
        else{
               elem.childNodes[1].style.animationPlayState = 'paused'
            isClicked = false
        }
    })
})