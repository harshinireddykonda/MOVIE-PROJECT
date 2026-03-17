/* =====================================================
   MOVIE WEBSITE MAIN JAVASCRIPT
   Login + Popup + Trailer System
===================================================== */


/* ================= LOGIN SYSTEM ================= */

function login(){

    const user = document.getElementById("user");
    const pass = document.getElementById("pass");

    if(!user || !pass) return;

    if(user.value.trim() !== "" && pass.value.trim() !== ""){

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("homePage").style.display = "block";

        localStorage.setItem("loggedIn","true");

    } else {
        alert("Please enter username and password");
    }
}

function logout(){
    localStorage.removeItem("loggedIn");
    location.reload();
}


/* ===== KEEP USER LOGGED AFTER REFRESH ===== */

window.addEventListener("load", () => {

    const loginPage = document.getElementById("loginPage");
    const homePage = document.getElementById("homePage");

    if(localStorage.getItem("loggedIn") === "true"){
        if(loginPage && homePage){
            loginPage.style.display = "none";
            homePage.style.display = "block";
        }
    }
});


/* ================= MOVIE POPUP SYSTEM ================= */

let currentVideo = "";

/* OPEN POPUP */
function showInfo(title, desc, year, lang, videoId){

    document.getElementById("popupTitle").innerText = title;
    document.getElementById("popupDesc").innerText = desc;
    document.getElementById("popupYear").innerText = year;
    document.getElementById("popupLang").innerText = lang;

    currentVideo = videoId;

    // remove previous video
    const videoBox = document.getElementById("videoContainer");
    if(videoBox) videoBox.innerHTML = "";

    document.getElementById("moviePopup").style.display = "flex";
}


/* PLAY BUTTON (ONLY WHEN CLICKED) */

function playVideo(){

    if(!currentVideo) return;

    document.getElementById("videoContainer").innerHTML = `
        <iframe
            width="100%"
            height="320"
            src="https://www.youtube.com/embed/${currentVideo}?autoplay=1"
            frameborder="0"
            allow="autoplay; encrypted-media"
            allowfullscreen>
        </iframe>
    `;
}


/* CLOSE POPUP */

function closePopup(){

    const popup = document.getElementById("moviePopup");

    if(popup) popup.style.display = "none";

    // stop video
    const videoBox = document.getElementById("videoContainer");
    if(videoBox) videoBox.innerHTML = "";
}


/* CLOSE WHEN CLICKING OUTSIDE POPUP */

window.addEventListener("click", function(event){

    const popup = document.getElementById("moviePopup");

    if(event.target === popup){
        closePopup();
    }
});
/* ================= MOVIE SLIDER ================= */

function slideLeft(id){
    const slider = document.getElementById(id);
    slider.scrollLeft -= 300;
}

function slideRight(id){
    const slider = document.getElementById(id);
    slider.scrollLeft += 300;
}

