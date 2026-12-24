const scene = document.getElementById('scene');
const soundBtn = document.getElementById('sound');
const field = scene.querySelector('.field');
const track = scene.querySelector('.track');

const FIELD_SPEED = 213; // px per second (slow, far away)
const ROAD_SPEED = 640;  // px per second (fast, close)

// Month (0-11) -> season. Nov-Feb winter, Mar-Apr spring, May-Aug summer, Sep-Oct autumn
const SEASON_BY_MONTH = [
    'winter', 'winter', 'spring', 'spring', 'summer', 'summer',
    'summer', 'summer', 'autumn', 'autumn', 'winter', 'winter'
];

// Night 19:00-04:59, morning 05-10, day 11-15, evening 16-18
function timeOfDay(hour) {
    if (hour >= 19 || hour < 5) return 'night';
    if (hour < 11) return 'morning';
    if (hour < 16) return 'day';
    return 'evening';
}

// Fill a strip with tiles: enough to cover the screen plus one extra pair.
// CSS mirrors every second tile; the strip slides exactly one pair, then repeats.
function fillStrip(strip, speed) {
    strip.replaceChildren();
    const first = document.createElement('div');
    first.className = 'tile';
    strip.append(first);

    const width = Math.round(first.getBoundingClientRect().width);
    if (!width) return;
    first.style.width = width + 'px';

    const pairs = Math.ceil(window.innerWidth / (2 * width)) + 1;
    for (let i = 1; i < pairs * 2; i++) strip.append(first.cloneNode());

    strip.style.setProperty('--shift', 2 * width + 'px');
    strip.style.animationDuration = (2 * width) / speed + 's';
}

function fillStrips() {
    fillStrip(field, FIELD_SPEED);
    fillStrip(track, ROAD_SPEED);
}

// Demo override for interviews: index.html?time=night&season=winter
const params = new URLSearchParams(location.search);
const TIMES = ['morning', 'day', 'evening', 'night'];
const SEASONS = ['winter', 'spring', 'summer', 'autumn'];

function applyScene() {
    const now = new Date();
    const time = TIMES.includes(params.get('time')) ? params.get('time') : timeOfDay(now.getHours());
    const season = SEASONS.includes(params.get('season')) ? params.get('season') : SEASON_BY_MONTH[now.getMonth()];
    const seasonChanged = scene.dataset.season !== season;
    scene.dataset.time = time;
    scene.dataset.season = season;
    if (seasonChanged) fillStrips(); // tile width depends on the season's image shape
}

fillStrips();
applyScene();
fillStrips();
setInterval(applyScene, 60 * 1000);
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) applyScene();
});

let resizeQueued = false;
window.addEventListener('resize', () => {
    if (resizeQueued) return;
    resizeQueued = true;
    requestAnimationFrame(() => { resizeQueued = false; fillStrips(); });
});

// Sound is opt-in: browsers block autoplay
const audio = new Audio('sound.wav');
audio.loop = true;

soundBtn.addEventListener('click', async () => {
    const turningOn = audio.paused;
    try {
        if (turningOn) await audio.play();
        else audio.pause();
    } catch (err) {
        return; // playback blocked or file missing
    }
    soundBtn.setAttribute('aria-pressed', turningOn);
    soundBtn.textContent = turningOn ? 'Sound on' : 'Sound off';
});