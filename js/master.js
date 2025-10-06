// *** Start Settings Box  ***

// 1- Check If There's Local Storage Color Option

let colors = document.querySelectorAll("[data-color]")

let color = localStorage.getItem("color")

if (color!==null) {
    document.documentElement.style.setProperty("--main-color",color );
    colors.forEach(function(element){        
        if(element.dataset.color === color) {
            // Remove Active Class From All Elements And Add Active Class To This Element
            addremoveActiveClass(colors, element)
        }
    })
}

// 2- Check If There's Local Storage Randoom Background Option

let randoomBackgrounds = document.querySelectorAll(".random-backgrounds span")
let backgroundOption = JSON.parse(localStorage.getItem("backgroundOption"))
let counter;
if (backgroundOption === null) {
    randomizeimgs()
} else { 
    if (backgroundOption === true) {
        randomizeimgs()
    } else{
        clearInterval(counter)
        randoomBackgrounds[1].classList.add("active")
        randoomBackgrounds[0].classList.remove("active")
    }
}

// 3- Check If There's Local Storage Show Bullets Option

let bullets = document.querySelectorAll(".bullet")

let links = document.querySelectorAll(".links a")

let bulletsOption = document.querySelectorAll(".bullet-option span")

let bulletOption = JSON.parse(localStorage.getItem("bulletOption"))

if (bulletOption === null) {
    for (let i=0; i < bullets.length; i++) {
        bullets[i].style.display = "block"
    }  
} else { 
    if (bulletOption === true) {    
        for (let i=0; i < bullets.length; i++) {
        bullets[i].style.display = "block"
    }
    } else{
        for (let i=0; i < bullets.length; i++) {
        bullets[i].style.display = "none"
    }
        bulletsOption[1].classList.add("active")
        bulletsOption[0].classList.remove("active")
    }
}

// 4- Display Settings Box

let SettingsBox = document.querySelector(".settings-box");
let settingsIcon = document.querySelector(".toggle-settings i");


// Toggle Spin Class on Icon
settingsIcon.onclick = function() {
    // Toggle Class Fa-spin For Rotation on Self
    this.classList.toggle("fa-spin")

    // Toggle Class Open On Main Settings Box
    SettingsBox.classList.toggle("open")
}

// 5- Change The Main Color

// Loop On All List Items
colors.forEach(function(element) {

    // Click On Every List Items
    element.addEventListener("click", function(e) {

        // Set Color On Root
        document.documentElement.style.setProperty("--main-color",e.target.dataset.color );
        
        // Set Color In Local Storage
        localStorage.setItem("color", e.target.dataset.color)

        //Set Color In color Variable
        color= localStorage.getItem("color")

         // Remove Active Class From All Elements And Add Active Class To This Element
        addremoveActiveClass(colors, this)

        // Change Image In About Us Section
        switchImageAboutUs ()                     
    })
})

// 6- Change Randoom Background Option

// Loop On All Random Backgrounds Items
randoomBackgrounds.forEach(function(span) {

    // Click On Every Span Items
    span.addEventListener("click", function(e) {

        // Remove Active Class From All Elements And Add Active Class To This Element
        addremoveActiveClass(randoomBackgrounds, this)

        if (this.getAttribute("dataBackground") === "yes") {
            backgroundOption = true
            randomizeimgs()
        } else { backgroundOption = false
            clearInterval(counter)
        }
        localStorage.setItem("backgroundOption", backgroundOption)                      
    })
})

// 7- Change Show Bullets Option

// Loop On All Bullets Option Items
bulletsOption.forEach(function(span) {

    // Click On Every Span Items
    span.addEventListener("click", function(e) {

        // Remove Active Class From All Elements And Add Active Class To This Element
        addremoveActiveClass(bulletsOption, this)

        if (this.getAttribute("dataDisplay") === "yes") {
            bulletOption = true
            for (let i=0; i < bullets.length; i++) {
            bullets[i].style.display = "block"
    }        
        } else { bulletOption = false
            for (let i=0; i < bullets.length; i++) {
                bullets[i].style.display = "none"
    }
        }
        localStorage.setItem("bulletOption", bulletOption)                      
    })
})

// *** Start Change Image Landing ***

// 1- Select Landing Page Element
let landingPage = document.querySelector(".landing-page");

// 2- Get Array Of Images
let imgsArray = ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"];

// 3- Randoom Background Option
// Function To Randomize Imgs
function randomizeimgs () {        
        counter = setInterval(() => {
            let randomNumber = Math.floor((Math.random()) * imgsArray.length);
            // Change Background Image URL
            landingPage.style.backgroundImage = `url("imgs/` + imgsArray[randomNumber] + `")`
        }, 10000);
}

 // *** Start Change Image In About Us Section *** //

 // 1- Select Image Box Element
 let imageBox = document.querySelector(".image-box img");

 // 2- Get Array Of Images
let imgsAboutUsArray = ["about-us1.png", "about-us2.jpeg", "about-us3.png", "about-us4.jpg", "about-us5.jpeg", "about-us6.jpg"];

// 3 Function To Change Image In About Us Section

function switchImageAboutUs() {
    switch (color) {
        case "#4CAF50" : 
            imageBox.setAttribute("src", `imgs/` + imgsAboutUsArray[0])
            break;
        case "#00cec8" : 
            imageBox.setAttribute("src", `imgs/` + imgsAboutUsArray[1])
            break;
        case "#ffb5c0" : 
            imageBox.setAttribute("src", `imgs/` + imgsAboutUsArray[2])
            break;
        case "#9966CC" : 
            imageBox.setAttribute("src", `imgs/` + imgsAboutUsArray[3])
            break;
        case "#FF7518" : 
            imageBox.setAttribute("src", `imgs/` + imgsAboutUsArray[4])
            break;
        case "#0F52BA" : 
            imageBox.setAttribute("src", `imgs/` + imgsAboutUsArray[5])
            break;
        default :
            imageBox.setAttribute("src", `imgs/` + imgsAboutUsArray[0])
    }
}
switchImageAboutUs ()

// *** Start Animate Skills When Reaching The Section ***/
// Select Our Skills Selector
let skills = document.querySelector(".our-skills");
// Select All Span Of Skill Progress
let progress = document.querySelectorAll(".our-skills span")

window.onscroll = function () {

  // Skills Offset Top
  let skillsOffsetTop = skills.offsetTop;

  // Skills Outer Height
  let skillsOuterHeight = skills.offsetHeight;

  // Window Height
  let windowHeight = this.innerHeight;

  // Window ScrollTop
  let windowScrollTop = this.pageYOffset;

  if (windowScrollTop > (skillsOffsetTop + skillsOuterHeight - windowHeight)) {        
        progress.forEach( skill => {            
            skill.style.width = skill.getAttribute("data-progress");
        })
     }
}

// *** Start Create Popup With The Image ***/
let ourGallery = document.querySelectorAll(".gallery img");

ourGallery.forEach(img => {
    img.addEventListener("click", e => {
        
        // create Overllay Element
        let overllay = document.createElement("div")
        overllay.className = "popup-overllay"
        
        // Append Overllay To THe Body
        document.body.appendChild(overllay)

        // Create The Popup Box Element
        let popupBox = document.createElement("div")

        // Add Class To The Popup Box Element
        popupBox.className = "popup-box"

        if (img.alt !== null) {
            
            // Create The Title Of Current Image
            let titlePopupImage = document.createElement("h3")
            let textTitlePopupImage = document.createTextNode(img.alt)
        
            // Add Title To The Popup Box
            titlePopupImage.appendChild(textTitlePopupImage)
            popupBox.appendChild(titlePopupImage)
        } 

        // Create The Close Button
        let closeButton = document.createElement("span")
        let textCloseButton = document.createTextNode("X") 
        
        // Add Class Name To The Close Button
        closeButton.className = "close-button"

        // Add Close Button To The Popup Box
        closeButton.appendChild(textCloseButton)
        popupBox.appendChild(closeButton)

        // Create The Image
        let popupImage = document.createElement("img")

        // Set Image Source
        popupImage.src = img.src

        // Add Image To The Popup Box
        popupBox.appendChild(popupImage)

        // Add popup Box To The Body
        document.body.appendChild(popupBox)        
    } )
})

// Close Popup
document.addEventListener("click", function (e) {

  if (e.target.className === 'close-button') {  

    // Remove The Current Popup
    e.target.parentElement.remove();

    // Remove Overlay
    document.querySelector(".popup-overllay").remove();

  }
});

// Navigation Bullets

function scrollToSomeWhere (elements) {

    elements.forEach(element => {

    element.addEventListener("click", e => {

        e.preventDefault()

        switch (e.target.getAttribute("data-section")) {
        case "about-us" : 
            document.querySelector(".about-us").scrollIntoView({ behavior: "smooth"});
            break;
        case "our-skills" : 
            document.querySelector(".our-skills").scrollIntoView({ behavior: "smooth"});
            break;
        case "gallery" : 
            document.querySelector(".gallery").scrollIntoView({ behavior: "smooth"});
            break;
        case "timeline" : 
           document.querySelector(".timeline").scrollIntoView({ behavior: "smooth"});
            break;
        case "feature" : 
           document.querySelector(".our-features").scrollIntoView({ behavior: "smooth"});
            break;
        case "testimonial" : 
           document.querySelector(".testimonials").scrollIntoView({ behavior: "smooth"});
            break;
        }   
    })
})
}

scrollToSomeWhere (bullets)
scrollToSomeWhere (links)

// Add/Remove Active Class Function
function addremoveActiveClass (elements,eleactive) {
    // Remove Active Class From All Elements
        elements.forEach(function(element) {
            element.classList.remove("active")
        }) 
         // Add Active Class To This Element
        eleactive.classList.add("active");
}

document.querySelector(".reset-option").addEventListener("click", () => {

    localStorage.clear()
    
    // Reload Window
    window.location.reload()
})

// Toggle Menu
let toggleMenu = document.querySelector(".toggle-menu")
let ulElement = document.querySelector(".links")

toggleMenu.onclick= function (e) {
    // Stop Propagation
    e.stopPropagation()

    // Toggle Class "menu-active" On Button
    this.classList.toggle("menu-active")

    // Toggle Class "open" On Links
    ulElement.classList.toggle("open")
}

// Stop Propagation On Menu
ulElement.onclick= function (e) {
    e.stopPropagation()
}

// Click Anywhere Outside Menu And Toggle Button
document.addEventListener("click", function(e) {

  if (e.target !== toggleMenu && e.target !== ulElement) {

    // Check If Menu Is Open
    if (ulElement.classList.contains("open")){

        // Toggle Class "menu-active" On Button
        toggleMenu.classList.remove("menu-active")

        // Toggle Class "open" On Links
        ulElement.classList.remove("open")
    } 
  }
})

