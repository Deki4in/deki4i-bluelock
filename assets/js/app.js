const header = document.querySelector(".header");

const HEADER_SCROLL_OFFSET = 60;

if (header) {

    const updateHeader = () => {

        header.classList.toggle(
            "header-scrolled",
            window.scrollY > HEADER_SCROLL_OFFSET
        );

    };

    updateHeader();

    window.addEventListener(
        "scroll",
        updateHeader,
        {
            passive: true
        }
    );

}

/* ===================================
   Reveal Elements On Scroll
=================================== */

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

document
    .querySelectorAll(".hidden")
    .forEach(element => observer.observe(element));

    /* ===================================
   Back To Top
=================================== */

const backToTop = document.querySelector("#backToTop");

if (backToTop) {

    const toggleBackToTop = () => {

        backToTop.classList.toggle(
            "show",
            window.scrollY > 400
        );

    };

    toggleBackToTop();

    window.addEventListener(
        "scroll",
        toggleBackToTop,
        {
            passive: true
        }
    );

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/* ===================================
   Preloader
=================================== */

window.addEventListener("load", () => {

    const preloader = document.querySelector("#preloader");

    if (!preloader) return;

    preloader.classList.add("hide");

    setTimeout(() => {

        preloader.remove();

    }, 500);

});

/* ===================================
   Active Navigation
=================================== */

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-link").forEach(link => {

    const href = link.getAttribute("href");

    if (href === currentPage) {

        link.classList.add("active");

    }

});

const pages = [

/* ===========================
   MAIN PAGES
=========================== */

{
name:"Home",
url:"index.html",
icon:"🏠",
description:"Main page"
},

{
name:"News",
url:"news.html",
icon:"📰",
description:"Latest Blue Lock news"
},

{
name:"Characters",
url:"characters.html",
icon:"👤",
description:"Character database"
},

{
name:"Rivals",
url:"rivals.html",
icon:"⚽",
description:"Blue Lock Rivals Hub"
},

{
name:"Videos",
url:"videos.html",
icon:"🎥",
description:"Latest videos"
},

{
name:"Tier List",
url:"tier-list.html",
icon:"🏆",
description:"Current meta"
},

{
name:"Styles",
url:"styles.html",
icon:"🔥",
description:"All playable styles"
},

/* ===========================
   STYLE PAGES
=========================== */

{
name:"Kaiser",
url:"style-kaiser.html",
icon:"🔥",
description:"Legendary Style"
},

{
name:"Rin",
url:"style-rin.html",
icon:"🔥",
description:"Legendary Style"
},

{
name:"Shidou",
url:"style-shidou.html",
icon:"🔥",
description:"Legendary Style"
},

{
name:"Isagi",
url:"style-isagi.html",
icon:"🔥",
description:"Mythic Style"
},

{
name:"Nagi",
url:"style-nagi.html",
icon:"🔥",
description:"Mythic Style"
},

{
name:"Sae",
url:"style-sae.html",
icon:"🔥",
description:"Legendary Style"
},

{
name:"Bachira",
url:"style-bachira.html",
icon:"🔥",
description:"Epic Style"
},

{
name:"Chigiri",
url:"style-chigiri.html",
icon:"🔥",
description:"Epic Style"
},

{
name:"Reo",
url:"style-reo.html",
icon:"🔥",
description:"Rare Style"
},

{
name:"Loki",
url:"style-loki.html",
icon:"🔥",
description:"Common Style"
},

/* ===========================
   ARTICLES
=========================== */

{
name:"Codes",
url:"article-codes.html",
icon:"🎁",
description:"Working Codes"
},

{
name:"Updates",
url:"article-update.html",
icon:"🛠",
description:"Latest Updates"
}

];

const searchInput=document.getElementById("siteSearch");
const searchResults=document.getElementById("searchResults");

if(searchInput){

searchInput.addEventListener("input",()=>{

const value=searchInput.value.toLowerCase();

searchResults.innerHTML="";

if(value===""){

searchResults.style.display="none";
return;

}

const result = pages.filter(page =>

page.name.toLowerCase().includes(value)

||

page.description.toLowerCase().includes(value)

);

result.forEach(page => {

    const a = document.createElement("a");

    a.href = page.url;

    a.innerHTML = `

<div class="search-item">

    <div class="search-icon">
        ${page.icon}
    </div>

    <div>

        <div class="search-title">
            ${page.name}
        </div>

        <div class="search-desc">
            ${page.description}
        </div>

    </div>

</div>

`;

    a.addEventListener("click", () => {

        searchResults.style.display = "none";

    });

    searchResults.appendChild(a);

});

searchResults.style.display=result.length?"block":"none";

});

document.addEventListener("click", (e) => {

    if (
        !e.target.closest(".hero-search") &&
        !e.target.closest("#searchResults")
    ) {

        searchResults.style.display = "none";

    }

});

}