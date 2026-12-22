const SITE_PASSWORD = "1610";

const reasons = [
 ["01","The way you make even my worst days feel lighter."],
 ["02","Your laugh — especially when I caused it."],
 ["03","The little details you remember about me."],
 ["04","How even silence feels comfortable with you."],
 ["05","The way you make me smile without trying."],
 ["06","All the versions of us that got us here."],
 ["07","Your silly jokes and perfectly timed nonsense."],
 ["08","The small things you do without noticing."],
 ["09","The memories that only we understand."],
 ["10","Because being myself around you feels easy."],
 ["11","The way you turn ordinary moments into memories."],
 ["12","Simply because you're you."],
 ["13","The way your presence makes everything feel better."],
 ["14","How you listen even when I have nothing important to say."],
 ["15","Your random thoughts that somehow make my day."],
 ["16","The way you look at me when you're happy."],
 ["17","How you never fail to make me laugh."],
 ["18","Your ability to make boring things interesting."],
 ["19","The comfort I find in talking to you."],
 ["20","How you make distance feel a little smaller."],
 ["21","The way you get excited about little things."]
];

const letters = [
 ["Open when you miss me","Even when we're doing our own things, I hope you remember that you're part of so many of my favourite thoughts. I wish I could be beside you right now, but until then, remember that you're always my happiness dii pattuma ."],
 ["Open when it's a hard day","You don't have to have everything figured out today. Take things one step at a time. I believe in you, and I'm always cheering for you. No matter how difficult today feels, I hope tomorrow is kinder to you. and one day life will be yours"],
 ["Open when you need a laugh","Remember how you lift me to the lake to wash my sticky hands  when we couldn't stop laughing? I hope this letter brings back a little of that happiness. Life is always better with a little bit of our nonsense."],
 ["Open when you can't sleep","I wish I could be there to talk to you until you fall asleep. For now, close your eyes, relax, and imagine me wishing you the sweetest dreams in which i will  come  . Sleep peacefully, okay?"],
 ["Open when you're feeling lonely","Even when I'm not beside you, please remember that someone cares about you deeply. You're never alone in this. I wish I could give you a warm hug and remind you that you matter."],
 ["Open when you're angry with me","We won't always agree on everything, and that's okay. But I never want our arguments to become bigger than our bond. Let's always choose understanding, honesty, and love over ego. end of the day just remember that i love you"],
 ["Open when you feel sad","It's okay not to be okay sometimes. You don't have to hide your feelings or pretend to be happy. I wish I could sit beside you, hold your hand, and make things a little easier."],
 ["Open when you need motivation","Don't give up on yourself. I know how capable you are, even when you don't believe in yourself. Keep working towards your dreams for us . I'll always be proud of your efforts."],
 ["Open when you feel insecure","I hope you see yourself the way I see you. You are special, beautiful in your own ways, and more than enough. You never have to change yourself to deserve love.neethanadi ennoda allagpulla "],
 ["Open when you are happy","I hope you enjoy every second of your happiness. I wish I could be there to celebrate with you. Your achievements, little victories, and happy moments mean something to me too."],
 ["Open when you're overthinking","Take a deep breath. Not every thought needs an answer, and not every situation needs to be worried about. Don't be too hard on yourself. Everything doesn't have to be perfect."],
 ["Open when you need reassurance","I don't expect you to be perfect. I just want us to keep understanding each other, learning from our mistakes, and growing together. You mean more to me than I can explain. "],
 ["Open when you feel like crying","If you need to cry, then cry. You don't have to be strong every minute. I wish I could be there to wipe your tears and remind you that you don't have to face everything alone."],
 ["Open when you think about our future","I don't know exactly what the future holds, but I hope it gives us more laughter, adventures, memories, and beautiful moments together. I hope we keep choosing each other through all the different stages of life."],
 ["Open when you doubt our bond"," had you ever doubted just rememnber you was the only man i choosed We may have misunderstandings, bad days, and difficult moments, but I hope we never stop trying to understand each other. What we share is important to me, and I never want us to take it for granted."],
 ["Open when you need to remember how special you are to me","You're not just another person in my life. You're someone who has become part of my everyday thoughts, favourite memories, and little moments of happiness. I may not say it every day, but I'm genuinely grateful to have you. ❤️"]
];


const songs = [
 ["LIFE","","music1.mp3"],
 ["THE ONE THAT REMINDS ME","","music2.mp3"],
 ["A SONG FOR THE ROAD","","music3.mp3"]
];

const gate = document.getElementById('gate');
const backgroundMusic = document.getElementById('backgroundMusic');
const backgroundMusicToggle = document.getElementById('backgroundMusicToggle');
let siteUnlocked = false;
let backgroundMusicEnabled = true;

function updateBackgroundMusicButton() {
    backgroundMusicToggle.textContent = backgroundMusicEnabled ? 'MUSIC: ON' : 'MUSIC: OFF';
    backgroundMusicToggle.setAttribute('aria-pressed', String(backgroundMusicEnabled));
    backgroundMusicToggle.setAttribute(
        'aria-label',
        backgroundMusicEnabled ? 'Turn background music off' : 'Turn background music on'
    );
}

function startBackgroundMusic() {
    // Background music runs only after the password gate is unlocked,
    // when the toggle is ON, and when no soundtrack song is playing.
    if (!siteUnlocked || !backgroundMusicEnabled || !audioPlayer.paused) return;

    backgroundMusic.volume = 0.10;

    if (backgroundMusic.paused) {
        backgroundMusic.play().catch((error) => {
            console.warn(
                "Background music could not start. Check that background.mp3 exists:",
                error
            );
        });
    }
}

backgroundMusicToggle.addEventListener('click', () => {
    backgroundMusicEnabled = !backgroundMusicEnabled;
    updateBackgroundMusicButton();

    if (!backgroundMusicEnabled) {
        backgroundMusic.pause();
    } else {
        startBackgroundMusic();
    }
});

document.getElementById('gateForm').addEventListener('submit', e => {
    e.preventDefault();

    if (document.getElementById('passcode').value === SITE_PASSWORD) {
        gate.style.display = 'none';
        document.body.classList.remove('locked');
        siteUnlocked = true;
        startBackgroundMusic();
    } else {
        document.getElementById('gateError').textContent =
            'That is not quite right. Try again.';
    }
});

updateBackgroundMusicButton();
const modal=document.getElementById('modal');
function showModal(title,text){document.getElementById('modalTitle').textContent=title;document.getElementById('modalText').textContent=text;modal.classList.add('open')}
function closeModal(){modal.classList.remove('open')}
const audioPlayer = document.getElementById('audioPlayer');
const record = document.querySelector('.record');

function playSong(index) {
    const songUrl = songs[index][2];
    const selectedTrack = document.querySelectorAll('.track')[index];

    if (!selectedTrack) return;

    // Clicking the currently playing track pauses it and returns to background music.
    if (audioPlayer.dataset.song === songUrl && !audioPlayer.paused) {
        audioPlayer.pause();
        return;
    }

    // The background song and soundtrack playlist never play over each other.
    backgroundMusic.pause();

    if (audioPlayer.dataset.song !== songUrl) {
        audioPlayer.src = songUrl;
        audioPlayer.dataset.song = songUrl;
    }

    document.querySelectorAll('.track').forEach(track => {
        track.classList.remove('is-playing');
        const link = track.querySelector('a');
        if (link) link.textContent = 'PLAY';
    });

    audioPlayer.play().then(() => {
        selectedTrack.classList.add('is-playing');
        selectedTrack.querySelector('a').textContent = 'PAUSE';
    }).catch(error => {
        console.error('Unable to play this song. Check the file name:', error);
        selectedTrack.querySelector('a').textContent = 'TRY AGAIN';
        startBackgroundMusic();
    });
}

audioPlayer.addEventListener('play', () => {
    backgroundMusic.pause();
    record.classList.add('spinning');
});

audioPlayer.addEventListener('pause', () => {
    record.classList.remove('spinning');
    document.querySelectorAll('.track').forEach((track) => {
        track.classList.remove('is-playing');
        const link = track.querySelector('a');
        if (link) link.textContent = 'PLAY';
    });

    // Resume the ambient track after a soundtrack song is paused.
    startBackgroundMusic();
});

audioPlayer.addEventListener('ended', () => {
    record.classList.remove('spinning');
    document.querySelectorAll('.track').forEach((track) => {
        track.classList.remove('is-playing');
        const link = track.querySelector('a');
        if (link) link.textContent = 'PLAY';
    });
    startBackgroundMusic();
});

document.getElementById('closeModal').onclick=closeModal;
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

document.getElementById('reasonGrid').innerHTML=reasons.map(([n,t])=>`<button class="reason" data-title="REASON ${n}" data-text="${t.replaceAll('"','&quot;')}"><b>${n}</b><span> A LITTLE REASON ↗</span></button>`).join('');
document.querySelectorAll('.reason').forEach(b=>b.addEventListener('click',()=>showModal(b.dataset.title,b.dataset.text)));
document.getElementById('letterGrid').innerHTML=letters.map(([t,m],i)=>`<article class="letter"><div><h3>${t}</h3></div><button data-letter="${i}">OPEN LETTER ↗</button></article>`).join('');
document.querySelectorAll('[data-letter]').forEach(b=>b.addEventListener('click',()=>{const [t,m]=letters[+b.dataset.letter];showModal(t,m)}));
document.getElementById('trackList').innerHTML = songs.map(([t,a,u],i) => `
    <div class="track">
        <span class="track-info">
            0${i+1} &nbsp; ${t}
            <small>${a}</small>
        </span>
        <a href="#" onclick="playSong(${i}); return false;" aria-label="Play ${t}">
            PLAY
        </a>
    </div>
`).join('');

// TELEPATHY: replace YOUR_FORM_ID with the ID from your Formspree form.
// Your receiving email is configured privately in Formspree; no From/To fields appear here.
const TELEPATHY_ENDPOINT = "https://formspree.io/f/xeakeyzp";
const telepathyForm = document.getElementById("telepathyForm");
const telepathyStatus = document.getElementById("telepathyStatus");
const telepathySend = document.getElementById("telepathySend");

telepathyForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = document.getElementById("telepathyMessage").value.trim();
  if (!message) {
    telepathyStatus.textContent = "Leave a little thought before sending. ♡";
    telepathyStatus.classList.add("error");
    return;
  }
  if (TELEPATHY_ENDPOINT.includes("YOUR_FORM_ID")) {
    telepathyStatus.textContent = "Connect your Formspree form ID in the script to activate telepathy. ♡";
    telepathyStatus.classList.add("error");
    return;
  }
  telepathySend.disabled = true;
  telepathySend.innerHTML = "TRANSMITTING ✧";
  telepathyStatus.classList.remove("error");
  telepathyStatus.textContent = "Sending your thought...";
  try {
    const response = await fetch(TELEPATHY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ message })
    });
    if (!response.ok) throw new Error("Message could not be sent");
    telepathyForm.reset();
    telepathyStatus.textContent = "✧ Your thought has reached me. Thank you. ♡";
  } catch (error) {
    telepathyStatus.textContent = "The connection missed its way. Please try again. ♡";
    telepathyStatus.classList.add("error");
  } finally {
    telepathySend.disabled = false;
    telepathySend.innerHTML = "<span>✧</span> SEND AS TELEPATHY <span>↗</span>";
  }
});

// Mark broken archive images clearly instead of leaving an empty frame.
document.querySelectorAll(".photo-gallery .photo img").forEach((img) => {
  const markImageState = () => {
    const frame = img.closest(".photo");
    if (img.complete && img.naturalWidth > 0) {
      frame.classList.remove("is-broken");
    } else if (img.complete) {
      frame.classList.add("is-broken");
    }
  };
  img.addEventListener("error", () => img.closest(".photo").classList.add("is-broken"));
  img.addEventListener("load", markImageState);
  markImageState();
});

document.getElementById('finalBtn').onclick=()=>{document.getElementById('finalMessage').style.display='block';document.getElementById('finalBtn').textContent='KEEP THIS PAGE ↗'};
document.getElementById('menuBtn').onclick=()=>{
  const nav=document.getElementById('nav');
  const isOpen=nav.classList.toggle('open');
  document.getElementById('menuBtn').setAttribute('aria-expanded',String(isOpen));
};
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{
  document.getElementById('nav').classList.remove('open');
  document.getElementById('menuBtn').setAttribute('aria-expanded','false');
}));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
