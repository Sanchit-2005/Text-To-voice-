const btntxt=document.querySelector("#btnText");
const btn=document.querySelector("button");
const SelectVoice=document.querySelector("select");
const txt=document.querySelector("textarea");
let voices=[];
let isSpeaking = false;
const icon=document.querySelector("#xyz");
const speech = new SpeechSynthesisUtterance();//speechSynthesis ha global oject aahe jo convert karte text to speech 
speechSynthesis.onvoiceschanged=()=>{ //voice type change zhalyavr trigger hoto 
    voices=speechSynthesis.getVoices();//ha speechSythesis object kadun diifeent types che voice option gheu voices array mdhe store kato
    speech.voice=voices[0];//default  voice mdhe 1st walik store karto 
    voices.forEach((voice,i)=>{
        SelectVoice.options[i]=new Option(voice.name,i)
        SelectVoice.options[i].style.backgroundColor="#2FA084";
        SelectVoice.options[i].style.color="black";
        
         
        
    })
}
SelectVoice.addEventListener("change",()=>{
    speech.voice=voices[SelectVoice.value];
})
  speech.onend = () => {
    isSpeaking = false;
    btntxt.innerText = "Speak";
    icon.classList.remove("fa-stop");
    icon.classList.add("fa-circle-play");
};
btn.addEventListener("click",()=>{
    if(!isSpeaking){
        
       speech.text=txt.value;
       speechSynthesis.speak(speech);
       isSpeaking=true;
       btntxt.innerText="Stop";
       icon.classList.remove("fa-circle-play");
       icon.classList.add("fa-stop");
    }
    else{
        speechSynthesis.cancel();
        isSpeaking=false;
        btntxt.innerText="Speak"
        icon.classList.remove("fa-stop");
icon.classList.add("fa-circle-play");
    }

  
})