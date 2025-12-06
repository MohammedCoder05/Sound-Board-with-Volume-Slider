const ctx = new AudioContext();

//Creating a gain node for volume control
const gainNode = ctx.createGain();
gainNode.connect(ctx.destination);
gainNode.gain.value = 0.5;
const sounds = {};

const container = document.querySelector('.container');
const volumeSlider = document.getElementById('volume');

//Loading a file and decoding it 
async function loadSound (name) {
    const res = await fetch(`sounds/${name}.mp3`);
    const arr = await res.arrayBuffer();
    const audioBuffer = await ctx.decodeAudioData(arr);
    sounds[name] = audioBuffer;
    console.log(sounds);
}

//To play the sound
function playSound(name){
    const source = ctx.createBufferSource();
    source.buffer = sounds[name];
    source.connect(gainNode);
    source.start();
}

//loading all the sounds 
function init(){
    loadSound('blow');
    loadSound('clap');
    loadSound('kick');
    loadSound('laugh');
    loadSound('pop');
    loadSound('snare');
}
init();

//Adding the Click Event Listener to the container

container.addEventListener('click',function(e){
    if(e.target.matches('button')){
        const soundName = e.target.dataset.sound;
        playSound(soundName);
    }
})

//connecting the volume slider to the gainNode to adjust the volume
volumeSlider.addEventListener('input',function(e){
    gainNode.gain.value = e.target.value;
})



