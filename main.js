function playSound(event)
 {
    const audio = document.querySelector('audio[data-key="${event.keyCode}"]');
    const key = document.querySelector('div[data-key="${event.keyCode}"]');
    
    if (!audio) return;
    
    audio.play();
    console.log(audio, key, event);
};

window.addEventListener("keydown",playSound(e));