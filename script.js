let audio = document.getElementById("audio");
let speed = document.getElementById("speed");
let volume = document.getElementById("volume");
let seekBar = document.getElementById("seekBar");

let songs = [
{ name:"Blinding Lights", url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", img:"https://picsum.photos/200?1"},
{ name:"Shape of You", url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", img:"https://picsum.photos/200?2"},
{ name:"Levitating", url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", img:"https://picsum.photos/200?3"},
{ name:"Stay", url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", img:"https://picsum.photos/200?4"},
{ name:"Peaches", url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", img:"https://picsum.photos/200?5"}
];

let index=0;
let favorites=[], recents=[], playlists=[];

/* LOGIN */
function register(){
localStorage.setItem("user",user.value);
localStorage.setItem("pass",pass.value);
alert("Registered");
}
function login(){
if(user.value===localStorage.getItem("user") && pass.value===localStorage.getItem("pass")){
loginPage.style.display="none"; app.style.display="block"; loadHome();
}else alert("Wrong");
}

/* LOAD HOME */
function loadHome(){
let home=document.getElementById("home");
home.innerHTML="";
songs.forEach((s,i)=>{
let card=document.createElement("div");
card.className="card";
card.innerHTML=`<img src="${s.img}">
<h4>${s.name}</h4>
<button onclick="event.stopPropagation(); addFavorite(${i})">❤️</button>
<button onclick="event.stopPropagation(); addToPlaylist(${i})">➕</button>`;
card.onclick=()=>playSong(i);
home.appendChild(card);
});
}

/* PLAY */
function playSong(i){
index=i;
audio.src=songs[i].url;
audio.play();
nowPlaying.innerText=songs[i].name;

if(!recents.includes(i)) recents.push(i);
}

/* CONTROLS */
function playPause(){ audio.paused?audio.play():audio.pause();}
function nextSong(){ playSong((index+1)%songs.length);}
function prevSong(){ playSong((index-1+songs.length)%songs.length);}

/* SPEED + VOLUME FIX */
speed.oninput=()=> audio.playbackRate = speed.value;
volume.oninput=()=> audio.volume = volume.value;

/* SEEK */
audio.ontimeupdate=()=>{
seekBar.max=audio.duration||0;
seekBar.value=audio.currentTime;
};
seekBar.oninput=()=> audio.currentTime=seekBar.value;

/* FAVORITES */
function addFavorite(i){
if(!favorites.includes(i)) favorites.push(i);
showFavorites();
}
function showFavorites(){
let div=document.getElementById("favorites");
div.innerHTML="";
favorites.forEach(i=>{
let c=document.createElement("div");
c.className="card";
c.innerHTML=`<img src="${songs[i].img}"><h4>${songs[i].name}</h4>`;
c.onclick=()=>playSong(i);
div.appendChild(c);
});
}

/* RECENTS */
function showRecents(){
let div=document.getElementById("recents");
div.innerHTML="";
recents.forEach((i,idx)=>{
let c=document.createElement("div");
c.className="card";
c.innerHTML=`${songs[i].name} <button onclick="removeRecent(${idx})">❌</button>`;
c.onclick=()=>playSong(i);
div.appendChild(c);
});
}
function removeRecent(i){ recents.splice(i,1); showRecents();}

/* PLAYLIST */
function createPlaylist(){
let name=prompt("Playlist name:");
if(!name)return;
playlists.push({name,songs:[]});
showPlaylists();
}
function addToPlaylist(i){
let name=prompt("Playlist name:");
let p=playlists.find(x=>x.name===name);
if(p) p.songs.push(i);
}
function showPlaylists(){
let div=document.getElementById("playlists");
div.innerHTML="";
playlists.forEach(p=>{
let d=document.createElement("div");
d.innerText=p.name;
d.onclick=()=>{
div.innerHTML=`<h3>${p.name}</h3>`;
p.songs.forEach(i=>{
let c=document.createElement("div");
c.innerText=songs[i].name;
c.onclick=()=>playSong(i);
div.appendChild(c);
});
};
div.appendChild(d);
});
}

/* SEARCH */
function searchSongs(){
let val=searchBar.value.toLowerCase();
let home=document.getElementById("home");
home.innerHTML="";
songs.forEach((s,i)=>{
if(s.name.toLowerCase().includes(val)){
let c=document.createElement("div");
c.className="card";
c.innerText=s.name;
c.onclick=()=>playSong(i);
home.appendChild(c);
}
});
}

/* SECTIONS */
function showSection(n){
document.querySelectorAll(".grid,#playlists").forEach(x=>x.style.display="none");
document.getElementById(n).style.display="block";

if(n==="favorites")showFavorites();
if(n==="recents")showRecents();
if(n==="playlists")showPlaylists();
}

/* MODES */
function studyMode(){ document.body.className="study"; }
function gamingMode(){ document.body.className="gaming"; }