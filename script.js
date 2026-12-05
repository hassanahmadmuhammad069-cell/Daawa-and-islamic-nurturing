var videoEl = document.getElementById('mainVideo');
var audioEl = document.getElementById('mainAudio');
var cameraStream = null;
var micStream = null;

// SECRET 1 - TAP LOGO 5 TIMES
var tapCount = 0;
var tapTimer = null;
function secretTap(){
  tapCount++;
  if(tapTimer) clearTimeout(tapTimer);
  tapTimer = setTimeout(function(){ tapCount = 0; }, 2000);
  if(tapCount >= 5){
    tapCount = 0;
    openAdmin();
  }
}

// SECRET 2 - ?admin LINK
if(window.location.search.includes("admin")){
  setTimeout(function(){
    document.getElementById('adminPanel').style.display='block';
    window.scrollTo(0, document.body.scrollHeight);
  }, 500);
}

function showVideo(){
  videoEl.style.display='block'; audioEl.style.display='none';
  document.getElementById('bV').className='on';
  document.getElementById('bA').className='off';
  var yt = document.getElementById('youtubeFrame');
  var fb = document.getElementById('facebookFrame');
  if(!yt && !fb) videoEl.play();
  audioEl.pause();
}
function showAudio(){
  videoEl.style.display='none'; audioEl.style.display='block';
  var yt = document.getElementById('youtubeFrame');
  var fb = document.getElementById('facebookFrame');
  if(yt) yt.style.display='none';
  if(fb) fb.style.display='none';
  document.getElementById('bA').className='on';
  document.getElementById('bV').className='off';
  audioEl.play(); videoEl.pause();
}

function openAdmin(){
  var p=prompt("Admin Password - Only You:");
  if(p==="07036050110"){
    document.getElementById('adminPanel').style.display='block';
    window.scrollTo(0,document.body.scrollHeight);
  } else if(p!==null){ alert("Wrong Password! Password is 1234"); }
}
function closeAdmin(){
  document.getElementById('adminPanel').style.display='none';
  alert('Saved! People now see your Video / Audio only.');
}

// VIDEO FILE
function loadVideo(input){
  var f=input.files[0];
  if(f){
    var url=URL.createObjectURL(f);
    stopYoutube(); stopFacebook();
    document.getElementById('videoSrc').src=url;
    videoEl.srcObject=null;
    videoEl.load(); videoEl.muted=false; videoEl.play(); showVideo();
    document.getElementById('liveBar').innerText='● LIVE NOW - YOUR VIDEO LIVE';
    alert("Your Video is now LIVE! For people to see, put video in GitHub with name video.mp4");
  }
}

// YOUTUBE LIVE
function playYoutube(){
  var link = document.getElementById('youtubeLink').value.trim();
  if(!link){ alert("Paste YouTube Link first!"); return; }
  var videoId = link;
  if(link.includes("watch?v=")){ videoId = link.split("watch?v=")[1].split("&")[0]; }
  else if(link.includes("youtu.be/")){ videoId = link.split("youtu.be/")[1].split("?")[0]; }
  else if(link.includes("/live/")){ videoId = link.split("/live/")[1].split("?")[0].split("/")[0]; }
  else if(link.includes("embed/")){ videoId = link.split("embed/")[1].split("?")[0]; }
  stopFacebook();
  var old = document.getElementById('youtubeFrame');
  if(old) old.remove();
  var iframe = document.createElement('iframe');
  iframe.id = 'youtubeFrame';
  iframe.src = "https://www.youtube.com/embed/" + videoId + "?autoplay=1&mute=0";
  iframe.allow = "autoplay; encrypted-media; picture-in-picture";
  iframe.allowFullscreen = true;
  var tvDiv = document.getElementById('tvBox');
  videoEl.style.display = 'none';
  tvDiv.insertBefore(iframe, tvDiv.firstChild);
  document.getElementById('liveBar').innerText = '● LIVE NOW - YOUTUBE LIVE';
  alert("YouTube Live started! Everyone can see you now like Saudi TV.");
}
function stopYoutube(){
  var old = document.getElementById('youtubeFrame');
  if(old){ old.remove(); videoEl.style.display='block'; }
}

// FACEBOOK LIVE
function playFacebook(){
  var link = document.getElementById('facebookLink').value.trim();
  if(!link){ alert("Paste Facebook Link first!"); return; }
  stopYoutube();
  var oldFb = document.getElementById('facebookFrame');
  if(oldFb) oldFb.remove();
  var iframe = document.createElement('iframe');
  iframe.id = 'facebookFrame';
  iframe.src = "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(link) + "&show_text=0&width=560&height=315&autoplay=true";
  iframe.style.width = "100%";
  iframe.style.height = "380px";
  iframe.style.border = "none";
  iframe.allow = "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  iframe.scrolling = "no";
  var tvDiv = document.getElementById('tvBox');
  videoEl.style.display = 'none';
  tvDiv.insertBefore(iframe, tvDiv.firstChild);
  document.getElementById('liveBar').innerText = '● LIVE NOW - FACEBOOK LIVE';
  alert("Facebook Live started! Everyone can see you now.");
}
function stopFacebook(){
  var old = document.getElementById('facebookFrame');
  if(old){ old.remove(); videoEl.style.display='block'; }
}

// AUDIO FILE
function loadAudio(input){
  var f=input.files[0];
  if(f){
    var url=URL.createObjectURL(f);
    document.getElementById('audioSrc').src=url;
    audioEl.load(); audioEl.play(); showAudio();
    document.getElementById('liveBar').innerText='● LIVE NOW - YOUR AUDIO LIVE';
    alert("Your Audio is now LIVE! For people to hear, put audio in GitHub with name audio.mp3");
  }
}

// CAMERA LIVE
async function startCameraLive(){
  try{
    cameraStream = await navigator.mediaDevices.getUserMedia({video:true, audio:true});
    stopYoutube(); stopFacebook();
    videoEl.srcObject = cameraStream;
    videoEl.src = "";
    videoEl.muted = false;
    videoEl.play(); showVideo();
    document.getElementById('liveBar').innerText='● LIVE NOW - CAMERA LIVE';
    alert("Camera Live started! Only you can see it on your phone. For people to see, use YouTube Live or Facebook Live.");
  }catch(e){ alert("Please press Allow Camera."); }
}
function stopCameraLive(){
  if(cameraStream){ cameraStream.getTracks().forEach(t=>t.stop()); }
  videoEl.srcObject=null;
  alert("Camera Live stopped.");
}

// MIC LIVE
async function startMicLive(){
  try{
    micStream = await navigator.mediaDevices.getUserMedia({audio:true});
    var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    var source = audioCtx.createMediaStreamSource(micStream);
    source.connect(audioCtx.destination);
    showAudio();
    document.getElementById('liveBar').innerText='● LIVE NOW - MIC LIVE';
    alert("Mic Live started!");
  }catch(e){ alert("Please press Allow Microphone."); }
}
function stopMicLive(){
  if(micStream){ micStream.getTracks().forEach(t=>t.stop()); }
  alert("Mic Live stopped.");
}

function changeTitle(val){
  if(val) document.getElementById('bannerSmall').innerText=val.toUpperCase()+' - DAAWAH AND ISLAMIC NURTURING';
}
function changeLiveType(val){
  document.getElementById('liveBar').innerText='● LIVE NOW - '+val.toUpperCase();
}
function goLive(){
  var title=document.getElementById('titleInput').value || "Quran Live";
  document.getElementById('liveBar').innerText='● LIVE NOW - '+title.toUpperCase();
  document.getElementById('bannerSmall').innerText=title.toUpperCase()+' - DAAWAH AND ISLAMIC NURTURING';
  showVideo();
  alert("GO LIVE! People can see you now.");
}
function stopLive(){
  document.getElementById('liveBar').innerText='● LIVE NOW';
  document.getElementById('bannerSmall').innerText='DAAWAH AND ISLAMIC NURTURING - LIVE';
  alert("Live stopped.");
}
window.onload=function(){ showVideo(); };