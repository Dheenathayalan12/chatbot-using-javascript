var data= {
    chatinit:{
        title: ["Hii, I am AIBot <span class='emoji'> &#128075;</span>","How can I Assist you?"],
        options: ["Movies <span class='emoji'> &#127916;</span>","Media<span class='emoji'> &#128241;</span>","Shopping <span class='emoji'> &#128722;</span>","Music <span class='emoji'> &#127925;</span>","More"],

    },
    movies: {
        title:["Please select category"],
        options:['Anime','Cartoon','Hollywood','Web Series',],
        url : {
            
        }
    },
    
    shopping: {
        title:["Thanks for your response","Welcome to shopping zone <span class='emoji'> &#128090;</span>","Please select one of the below options to proceed further"],
        options:['Amazon','Flipkart','Meeso','Zudio'],
        url : {  
            link: ["https://www.amazon.in","https://www.flipkart.com","https://www.meesho.com","https://www.zudio.com"]
            
        }
    },
     media: {
        title: [
            "Thanks for your response","Welcome to social🌐","Please select one of the below options to proceed further"],
        options: ["Wikipedia", "Google", "Facebook", "Instagram"],
        url: {
            link: [
            "https://www.wikipedia.org",   // Wikipedia
            "https://www.google.com",      // Google
            "https://www.facebook.com",    // Facebook
            "https://www.instagram.com"    // Instagram
            ]
        }
        },
    music: {
        title:["These are some latest songs <span class='emoji'> &#127925;</span>"],
         options: ['melody', 'Rock','peppy', 'Classical', 'vibe', 'love'],  // ✅ song types
        url: {
                more: "https://open.spotify.com/", // Spotify homepage
                    link: [
                    "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO", // Melody playlist
                    "https://open.spotify.com/playlist/37i9dQZF1DWXRqgorJj26U", // Rock playlist
                    "https://open.spotify.com/playlist/37i9dQZF1DXdxcBWuJkbcy", // Peppy / Party playlist
                    "https://open.spotify.com/playlist/37i9dQZF1DWWEJlAGA9gs0", // Classical playlist
                    "https://open.spotify.com/playlist/37i9dQZF1DXdPec7aLTmlC", // Chill / Vibe playlist
                    "https://open.spotify.com/playlist/37i9dQZF1DXdPec7aLTmlC"  // Love songs playlist
                    ]
                }
    },
    cartoon: {
        title: ["Thanks for your response","Here are some genre based movies"],
        options: ["Comedy","Horror","Romance","Action"],
        url: {
            more: "https://www.disneyplus.com/brand/cartoons", // Disney+ cartoons
            link: [
            "https://www.disneyplus.com/search/comedy",   // Comedy cartoons
            "https://www.disneyplus.com/search/horror",   // Horror cartoons
            "https://www.disneyplus.com/search/romance",  // Romance cartoons
            "https://www.disneyplus.com/search/action"    // Action cartoons
            ]
        }
    },
    hollywood: {
        title: ["Thanks for your response","Here are some genre based movies"],
        options: ["Comedy","Horror","Sci-Fi","Romance","Action"],
        url: {
               more: "https://www.netflix.com/browse/genre/34399", // Hollywood category
                link: [
                "https://www.netflix.com/search?q=comedy",
                "https://www.netflix.com/search?q=horror",
                "https://www.netflix.com/search?q=sci-fi",
                "https://www.netflix.com/search?q=romance",
                "https://www.netflix.com/search?q=action"
                ]
            }
            },

     anime: {
            title: ["Thanks for your response", "Here are some genre based anime"],
            options: ["Comedy", "Horror", "Sci-Fi", "Romance", "Action"],
            url: {
                more: "https://www.crunchyroll.com/", // Anime homepage
                link: [
                "https://www.crunchyroll.com/search?from=search&q=comedy",
                "https://www.crunchyroll.com/search?from=search&q=horror",
                "https://www.crunchyroll.com/search?from=search&q=sci-fi",
                "https://www.crunchyroll.com/search?from=search&q=romance",
                "https://www.crunchyroll.com/search?from=search&q=action"
                ]
            }
            },

    web: {
        title: ["Thanks for your response","Here are some genre based web series"],
        options: ["Disney+","Prime","Netflix","Apple TV+"],
        url: {
            link: [
            "https://www.disneyplus.com",   // Disney+
            "https://www.primevideo.com",   // Amazon Prime Video
            "https://www.netflix.com",      // Netflix
            "https://tv.apple.com"          // Apple TV+
            ]
        }
    },
  
        more: {
        title: ["you can get similar coding to train your knowledge"],
        options:['code'],
        url: {
            more: "https://github.com/Dheenathayalan12", 
            link:["https://github.com/Dheenathayalan12/chatbot-using-javascript"],
        }
    }
}


// start chat button
document.getElementById("init").addEventListener("click",showChatBot);
// Close button
document.querySelector(".closeBtn").addEventListener("click", closeChat);
var cbot= document.getElementById("chat-box");

var len1= data.chatinit.title.length;
var historyStack = []; // keep track of visited sections



var cbot = document.getElementById("chat-box");
var len1 = data.chatinit.title.length;

function showChatBot() {
  console.log(this.innerText);
  if (this.innerText === 'START CHAT') {
    document.getElementById('test').style.display = 'block';
    initChat();
  } else {
    // if user clicks the main button again, hide chat
    document.getElementById('test').style.display = 'none';
    document.getElementById('init').innerText = 'START CHAT';
  }
}

// Function for close button (X in header)
function closeChat() {
  document.getElementById('test').style.display = 'none';
  document.getElementById('init').innerText = 'START CHAT';
}

function initChat(){
    j=0;
    cbot.innerHTML='';
    for(var i=0;i<len1;i++){
        setTimeout(handleChat,(i*500));
    }
    setTimeout(function(){
        showOptions(data.chatinit.options)
    },((len1+1)*500))
}

var j=0;
function handleChat(){
    console.log(j);
    var elm= document.createElement("p");
    elm.innerHTML= data.chatinit.title[j];
    elm.setAttribute("class","msg");
    cbot.appendChild(elm);
    j++;
    handleScroll();
}

function showOptions(options){
    for(var i=0;i<options.length;i++){
        var opt= document.createElement("span");
        var inp= '<div>'+options[i]+'</div>';
        opt.innerHTML=inp;
        opt.setAttribute("class","opt");
        opt.addEventListener("click", handleOpt);
        cbot.appendChild(opt);
        handleScroll();
    }
}
function handleOpt(){
    var str = this.innerText;
    var textArr = str.split(" ");
    var findText = textArr[0].toLowerCase();

    document.querySelectorAll(".opt").forEach(el => {
        el.remove();
    });

    var elm = document.createElement("p");
    elm.setAttribute("class","test");
    var sp = '<span class="rep">'+this.innerText+'</span>';
    elm.innerHTML = sp;
    cbot.appendChild(elm);

    // ✅ push to history
    historyStack.push(findText);

    var tempObj = data[findText];
    handleResults(tempObj.title, tempObj.options, tempObj.url);
}

function handleDelay(title){
    var elm= document.createElement("p");
        elm.innerHTML= title;
        elm.setAttribute("class","msg");
        cbot.appendChild(elm);
}

function handleResults(title, options, url){
    for(let i=0;i<title.length;i++){
        setTimeout(function(){
            handleDelay(title[i]);
        }, i*500);
    }

    const isObjectEmpty = (url) => {
        return JSON.stringify(url) === "{}";
    };

    if(isObjectEmpty(url)){
        setTimeout(function(){
            showOptions(options);
            addBackButton(); // ✅ add back here
        }, title.length*500);
    } else {
        setTimeout(function(){
            handleOptions(options, url);
            addBackButton(); // ✅ add back here
        }, title.length*500);
    }
}
function addBackButton(){
    if(historyStack.length > 0){
        var backOpt = document.createElement("span");
        backOpt.innerHTML = "<div>⬅️ Back</div>";
        backOpt.setAttribute("class","opt back");
        backOpt.addEventListener("click", function(){
            // remove current section
            historyStack.pop();

            // find previous section
            if(historyStack.length === 0){
                // back to main menu
                cbot.innerHTML = "";
                initChat();
            } else {
                var prevSection = historyStack[historyStack.length - 1];
                var tempObj = data[prevSection];
                cbot.innerHTML = "";
                handleResults(tempObj.title, tempObj.options, tempObj.url);
            }
        });
        cbot.appendChild(backOpt);
        handleScroll();
    }
}

function handleOptions(options, url){
    for(var i=0;i<options.length;i++){
        var opt = document.createElement("span");
        var inp = '<a class="m-link" href="'+url.link[i]+'" target="_blank">'+options[i]+'</a>';
        opt.innerHTML = inp;
        opt.setAttribute("class","opt");
        cbot.appendChild(opt);
    }

    // ❌ Removed "See more" creation

    handleScroll();
}


function handleScroll(){
    var elem= document.getElementById('chat-box');
    elem.scrollTop= elem.scrollHeight;
}