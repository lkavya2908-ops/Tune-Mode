const moods = [
    { id: 'happy', name: 'மகிழ்ச்சி', english: 'Happy', icon: '😊', color: '#ffd93d' },
    { id: 'sad', name: 'சோகம்', english: 'Sad', icon: '😢', color: '#6c63ff' },
    { id: 'energetic', name: 'உற்சாகம்', english: 'Energetic', icon: '🔥', color: '#ff6b35' },
    { id: 'calm', name: 'அமைதி', english: 'Calm', icon: '🌿', color: '#00b894' },
    { id: 'romantic', name: 'காதல்', english: 'Romantic', icon: '💕', color: '#fd79a8' }
];

const B = 'https://archive.org/download/tamil-melody-hits';
const B2 = 'https://archive.org/download/tamil_song_playlist_202401';

const songData = {
    happy: [
        { name: 'ஆகாய சூரியனை', src: `${B}/Aagaya-Suriyanai.mp3` },
        { name: 'ஆஹா என்பர்கள்', src: `${B}/Aaha-Enbargal.mp3` },
        { name: 'ஆஹா காதல் வந்து', src: `${B}/Aahaa-Kathal-Vandhu.mp3` },
        { name: 'ஏப்ரல் மாதத்தில்', src: `${B}/April-Madhathil-Oru.mp3` },
        { name: 'அடடா மழைதா', src: `${B}/Adada-Mazhaida.mp3` },
        { name: 'ஹே பேபி', src: `${B2}/Hey%20Baby%20_%20Raja%20Rani%20_%20Aarya%20_%20Jai%20_%20Nayanthara%20_%20Nazriya%20Nazim%20_%20G.V.%20Prakash.mp3` },
        { name: 'அலுங்குறேன் குலுங்குறேன்', src: `${B}/Alunguraen-Kulunguraen.mp3` },
        { name: 'பூக்கள் பூக்கும்', src: `${B2}/Pookkal%20Pookkum%20-%20Madharasapattinam%20-Aarya%2C%20Amy%20Jackson.mp3` },
        { name: 'சக்கரை நிலவே', src: `${B2}/Sakkarai%20Nilave%20_%20Youth%20_%20Vijay%20_%20Mani%20Sharma%20_%28MP3_128K%29.mp3` },
        { name: 'மயக்கமா கலக்கமா', src: `${B2}/Mayakkama%20Kalakkama%20-%20Thiruchitrambalam%20_%20Dhanush%20_%20Anirudh.mp3` },
        { name: 'பச்சை இலை', src: `${B2}/Love%20Today%20-%20Pacha%20Elai%20_Pradeep%20Ranganathan%20_%20Yuvan%20Shankar%20Raja%20_%20AGS.mp3` },
        { name: 'என் ஜன்னல் வந்த', src: `${B2}/En%20Jannal%20Vandha%20_%20Theeratha%20Vilayattu%20Pillai%20-%20Yuvanshankar%20Raja%20_%20Vishal.mp3` },
        { name: 'ஹே ராஜா', src: `${B2}/Hey%20Raja%20%28Oh%20Supernova%29.mp3` },
        { name: 'ஒன்னும் புரியல', src: `${B2}/Kumki%20-%20Onnum%20Puriyala%20Vikram%20Prabhu%2C%20Lakshmi%20Menon%20_%20D.%20Imman.mp3` },
        { name: 'குட்டி புலி கூட்டம்', src: `${B2}/Kutti%20Puli%20Kootam%20Tamil%20Song%20_%20Thuppakki%20_%20Thalapathy%20Vijay%20_%20Harris%20Jayaraj.mp3` },
        { name: 'நான் காளி', src: `${B2}/Naan%20Gaali%20_%20Good%20Night%20_%20Manikandan%2C%20Meetha%20Raghunath%20_%20Sean%20Roldan%20_%20Vinayak.mp3` },
        { name: 'எங்கேயும் காதல்', src: `${B2}/Engeyum%20Kaadhal%20-%20Lolita%20Jayam%20Ravi%2C%20Hansika%20_%20Harris.mp3` },
        { name: 'டமாக்கு டமாக்கு', src: `${B2}/Aadhavan%20-%20Damakku%20Damakku%20_%20Suriya.mp3` },
        { name: 'ஆதி கத்தி', src: `${B2}/Aathi%20_%20Kaththi%20_%20Vijay%2C%20Samantha%20Ruth%20Prabhu.mp3` },
        { name: 'ஒரு நாளில்', src: `${B2}/Oru%20Naalil%20Song%20%20Pudhupettai%20%20Dhanush%20%20Yuvan%20Shankar%20Raja%20%20Na%20Muthukumar%20%20Selvaraghavan.mp3` }
    ],
    sad: [
        { name: 'ஆருயிரே', src: `${B}/Aaruyire.mp3` },
        { name: 'அன்பே இது நிஜம்', src: `${B}/Anbae-Idhu-Nijam.mp3` },
        { name: 'அன்பே சிவம்', src: `${B}/Anbe-Sivam.mp3` },
        { name: 'அலை பாயும்', src: `${B}/Alai-Paayum.mp3` },
        { name: 'ஐயய்யோ நெஞ்சு', src: `${B}/Ayyayo-Nenju.mp3` },
        { name: 'ஜூன் பொனல்', src: `${B2}/June%20Ponal.mp3` },
        { name: 'காதல் என் காதல்', src: `${B2}/Kadhal%20En%20Kadhal%20_%20Mayakkam%20Enna%20_%20Dhanush%20_%20Selvaraghavan.mp3` },
        { name: 'நென்ஜே நென்ஜே', src: `${B2}/Nenje%20Nenje%20-%20Ayan%20_%20Suriya%20_%20Tamannaah%20_%20KV%20Anand%20_%20Harris%20Jayaraj.mp3` },
        { name: 'நெஞ்சுக்குள் பெய்திடும்', src: `${B2}/Nenjukkul%20Peidhidum%20-%20Vaaranam%20Aayiram%20-%20Harris%20Jayaraj%20_%20Suriya.mp3` },
        { name: 'பிறை தேடும் இரவிலே', src: `${B2}/Pirai%20Thedum%20Iravilae%20_%20Mayakkam%20Enna%20_%20G.V.%20Prakash%20_%20Dhanush%2C%20Richa.mp3` },
        { name: 'அம்மா', src: `${B2}/Amma%20%28Tamil%29%20Varisu%20_%20Thalapathy%20Vijay%20_%20Vamshi%20Paidipally%20_%20K.S.%20Chithra_Thaman%20S.mp3` },
        { name: 'மறக்கவில்லையே', src: `${B2}/Marakkavillayae%20_%20JERSEY%20_%20Nani%2C%20Shraddha%20Srinath%20_%20Anirudh.mp3` },
        { name: 'இராகை போலே', src: `${B2}/Iragai_Poley_Official_Video_Song_Naan_Mahaan_Alla_Karthi_Kajal_Aggarwal.mp3` },
        { name: 'ஆகாசம்', src: `${B2}/Aagasam_Soorarai_Pottru_Suriya_Aparna_GV_Prakash_Kumar_Thaikkudam.mp3` },
        { name: 'ஆசை ஒரு புல்வேலி', src: `${B2}/Atta_Kathi_Aasai_Oru_Pulveli_Song_Dinesh_Nandita_Santhosh_Narayanan.mp3` },
        { name: 'அயயய்யோ ஆனந்தமே', src: `${B}/Ayayayo-Aananthamey.mp3` },
        { name: 'அழகிய தேயே', src: `${B}/Azhagiya-Theeye.mp3` },
        { name: 'அன்பில் அவன்', src: `${B}/Anbil-Avan.mp3` },
        { name: 'ஆதங்கரா', src: `${B}/Aathangara-Orathil.mp3` },
        { name: 'ஆத்திச்சூடி', src: `${B}/Aathichudi.mp3` }
    ],
    energetic: [
        { name: 'ஆம்பளைக்கும் பொம்பளைக்கும்', src: `${B}/Aambalaikum-Pombalaikum.mp3` },
        { name: 'அதாரு அதாரு', src: `${B}/Adhaaru-Adhaaru.mp3` },
        { name: 'அஸ்கு லஸ்கா', src: `${B}/Asku-Laska-MassTamilan.fm.mp3` },
        { name: 'பிரேக் த ரூல்ஸ்', src: `${B}/Break-The-Rules.mp3` },
        { name: 'ஒத்த சொல்லால', src: `${B2}/Aadukalam_Otha_Sollaala_Tamil_Lyric_Video_Dhanush_G_V_Prakash_KumarMP3.mp3` },
        { name: 'அடடா அடடா', src: `${B2}/Adada%20Adada%20-%20_%20Santosh%20Subramaniam%20_%20Jayam%20Ravi%2C%20Genelia%20_%20Siddharth%20_%20DSP.mp3` },
        { name: 'ஆடி பொன ஆவணி', src: `${B2}/Aadi_Pona_Aavani_Atta_Kathi_Dinesh_Nandita_Santhosh_Narayanan_Pa.mp3` },
        { name: 'அரக்கியே', src: `${B2}/Anbarivu%20Songs%20_%20Arakkiyae%20Song%20_%20Hiphop%20Tamizha%20_%20Yuvan%20Shankar%20Raja%20_%20Sathya%20Jyothi%20Films.mp3` },
        { name: 'நான் புடிச்ச மொசக்குட்டியே', src: `${B2}/Eetti%20-%20Naan%20Pudicha%20Mosakuttiyae%20_%20Adharvaa%2C%20Sri%20Divya%20_%20G.V.%20Prakash%20Kumar.mp3` },
        { name: 'ஏய் சாண்டக்கார', src: `${B2}/Irudhi_Suttru_Video_Songs_Ey_Sandakaara_Full_Video_Song_R_Madhavan.mp3` },
        { name: 'உர்வசி உர்வசி', src: `${B2}/AR_Rahman_Hit_Songs_Urvasi_Urvasi_Song_Kadhalan_Tamil_Movie_Prabhudeva.mp3` },
        { name: 'காசு பணம்', src: `${B2}/Kasu%20Panam%20Extended%20Version%20_%20Soodhu%20Kavvum%20_%20Vijay%20Sethupathy%20_%20Santhosh%20Narayanan.mp3` },
        { name: 'கோதா ராஜா', src: `${B2}/King%20of%20Kotha%20-%20Kotha%20Raja_%20Feat.%20Asal%20Kolaar%2C%20Dabzee%2C%20Roll%20Rida%20%26%20Mu.%20Ri%20_%20Jakes%20Bejoy.mp3` },
        { name: 'காதலே காதலே', src: `${B2}/Kadhale%20Kadhale%20_%20Indru%20Netru%20Naalai%20_%20Vishnu%20Vishal%20_%20Mia%20George%20_%20Hiphop%20Tamizha.mp3` },
        { name: 'நானி கோணி', src: `${B2}/Maattrraan%20-%20Naani%20Koni%20_%20Suriya%2C%20Kajal%20Agarwal.mp3` },
        { name: 'மனசுல சூர காத்தே', src: `${B2}/Manasula%20Soora%20Kaathey_%20Cuckoo%20_%20Dinesh_%20Malavika.mp3` },
        { name: 'மச்சி ஓபன் த பாட்டில்', src: `${B2}/Mankatha%20-%20Machi%20Open%20the%20Bottle_%20Ajith%2C%20Trisha%20_%20Yuvan.mp3` },
        { name: 'நெருப்பே', src: `${B2}/Neruppe%20-Vettaiyaadu%20Vilaiyaadu%20_%20Kamal%20Hassan%20_%20GVM%20_%20Harris%20Jayaraj.mp3` },
        { name: 'ஆக்சிஜன்', src: `${B2}/Oxygen%20-%20Kavan%20_%20Hiphop%20Tamizha%20_%20K%20V%20Anand%20_%20Vijay%20Sethupathi%2C%20Madonna%20Sebastian.mp3` },
        { name: 'படிச்சி பார்த்தேன்', src: `${B2}/Polladhavan%20-%20Padichi%20Parthen%20_%20Dhanush%20_%20Vetrimaaran%20_%20GV%20Prakash%20_%20S%20Kathiresan.mp3` }
    ],
    calm: [
        { name: 'ஆராரிராரோ', src: `${B}/Aarariraro.mp3` },
        { name: 'ஆழ்வார்பேட்டை ஆளுடா', src: `${B}/Alwarpetai-Aaluda.mp3` },
        { name: 'அன்பே அன்பே', src: `${B}/Anbe-Anbe.mp3` },
        { name: 'அன்னக்கிளி', src: `${B}/Annakili.mp3` },
        { name: 'ஏஞ்சல் வந்தாளே', src: `${B}/Angel-Vandhaaley.mp3` },
        { name: 'அண்ணுள் மேலே', src: `${B}/Annul-Maelae-MassTamilan.com.mp3` },
        { name: 'அழகாய் பூக்குதே', src: `${B}/Azhagaai-Pookkuthey.mp3` },
        { name: 'பம்பர கண்ணு', src: `${B}/Bambara-Kannu.mp3` },
        { name: 'பூமி என்ன சுத்துதே', src: `${B}/Boomi-Enna-Suthudhe.mp3` },
        { name: 'மஞ்சள் வெயில்', src: `${B2}/Manjal%20Veyil%20-%20Vettaiyaadu%20Vilaiyaadu%20_%20%E0%AE%AE%E0%AE%9E%E0%AF%8D%E0%AE%9A%E0%AE%B3%E0%AF%8D%20%E0%AE%B5%E0%AF%86%E0%AE%AF%E0%AE%BF%E0%AE%B2%E0%AF%8D%20_%20Kamal%20_%20GVM%20_Harris%20Jayaraj.mp3.mp3` },
        { name: 'நீல நிலவே', src: `${B2}/Neela%20Nilave%20-%20RDX%20_%20Kapil%20Kapilan%20_%20Sam%20CS%20_%20Shane%20Nigam%2CAntony%20Varghese%2CNeeraj%20Madhav.mp3` },
        { name: 'நியூயார்க் சாங்', src: `${B2}/New%20York%20Song%20-%20Sillunu%20Oru%20Kadhal%20%20_%20Suriya%20_%20Jyothika%20_%20Bhumika%20_%20AR%20Rahman.mp3` },
        { name: 'எங்கேயும் எப்போதும்', src: `${B2}/Polladhavan%20-%20Engeyum%20Eppothum%20_%20Dhanush%20_%20Vetrimaaran%20_%20GV%20Prakash%20_%20S%20Kathiresan.mp3` },
        { name: 'அன்பு என் அன்பே', src: `${B2}/Anbe%20En%20Anbe%20-%20Dhaam%20Dhoom%20_%20Jayam%20Ravi%20_%20Kangana%20_%20Harris%20Jayaraj.mp3` },
        { name: 'ஒரு கல் ஒரு கண்ணாடி', src: `${B2}/Oru%20Kal%20Oru%20Kannadi%20-%20Siva%20Manasula%20Sakthi%20_%20Yuvan%20Shankar%20Raja%20_%20Jiiva%20_%20Sun%20Music.mp3` },
        { name: 'நிரா', src: `${B2}/Nira%20Video%20Song%20%28Extended%20Version%29%20_%20Takkar%20%28Tamil%29%20_%20Siddharth%20_%20Karthik%20G%20Krish%20_%20Nivas%20K%20Prasanna.mp3` },
        { name: 'வெண்ணிலவே', src: `${B}/Azhago-Azhagu.mp3` },
        { name: 'கண்மூடி திறக்கும்போது', src: `${B2}/2%20Kanmoodi%20ThirakumbothuSachien%20_%20Vijay%20_%20Genelia%20_%20DSP.mp3` },
        { name: 'பூங்காற்றே', src: `${B2}/1%20A%20Pala%20Palakkura.mp3` },
        { name: 'ஆத்தாடி மனசுதான்', src: `${B}/Aathadi-Manasudhan.mp3` }
    ],
    romantic: [
        { name: 'ஆரோமலே', src: `${B}/Aaoromale.mp3` },
        { name: 'அடியே அழகே', src: `${B}/Adiyae-Azhagae.mp3` },
        { name: 'அடியே கொல்லுதே', src: `${B}/Adiyae-Kolluthey-MassTamilan.com.mp3` },
        { name: 'அக நாகா', src: `${B}/Aga-Naga.mp3` },
        { name: 'அமலி துமலி', src: `${B}/Amali-Thumali.mp3` },
        { name: 'அடியே', src: `${B}/Adiye.mp3` },
        { name: 'அன்பீ அன்பீ எல்லாம்', src: `${B}/Anbee%20Anbee%20Ellam.mp3` },
        { name: 'அந்தகங்கா', src: `${B}/Andangkaka.mp3` },
        { name: 'அஞ்சலி அஞ்சலி', src: `${B}/Anjali-Anjali-MassTamilan.com.mp3` },
        { name: 'அண்டார்டிகா', src: `${B}/Antartica-MassTamilan.fm.mp3` },
        { name: 'அரபு நாடே', src: `${B}/Arabu-Naade.mp3` },
        { name: 'அரளி வேடயில்', src: `${B}/Arali-Vedayil.mp3` },
        { name: 'அர்ஜுனர் வில்லு', src: `${B}/Arjunar-Villu.mp3` },
        { name: 'அவ என்ன என்ன', src: `${B}/Ava-Enna-Enna-MassTamilan.com.mp3` },
        { name: 'அவள் வருவாளா', src: `${B}/Aval-Varuvala-MassTamilan.com.mp3` },
        { name: 'ஆயய்யோ பாத்திக்கிச்சு', src: `${B}/Ayyo-Pathikichu.mp3` },
        { name: 'அழகான ராட்சசியே', src: `${B}/Azhakana-Ratsasiye.mp3` },
        { name: 'பாரதிக்கு கண்ணம்மா', src: `${B}/Bharathikku-Kannamma-MassTamilan.com.mp3` },
        { name: 'பிட்டு பாடம் டி', src: `${B}/Bittu-Padam-Di.mp3` },
        { name: 'பூமிகு', src: `${B}/Bhoomiku.mp3` }
    ]
};

let audioCtx = null;
let masterGain = null;
let genTimer = null;
let isPlaying = false;
let isLoading = false;
let currentMoodId = null;
let currentIdx = -1;
let audioEl = null;
let genStartTime = 0;

const artists = ['இளையராஜா','ஏ.ஆர்.ரஹ்மான்','ஹாரிஸ் ஜெயராஜ்','யுவன் ஷங்கர் ராஜா','ஜி.வி.பிரகாஷ்','வித்யாசாகர்','தேவா','சந்தோஷ் நாராயணன்','அனிருத்'];

function getArtist(i) { return artists[i % artists.length]; }

function fmt(sec) {
    if (!sec || isNaN(sec)) return '0:00';
    return `${Math.floor(sec/60)}:${String(Math.floor(sec%60)).padStart(2,'0')}`;
}

async function initAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') await audioCtx.resume();
    if (!masterGain) {
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.5;
        masterGain.connect(audioCtx.destination);
    }
}

function stopAll() {
    if (genTimer) { clearInterval(genTimer); genTimer = null; }
    if (audioEl) {
        audioEl.pause(); audioEl.src = ''; audioEl.load(); audioEl = null;
    }
    if (masterGain) {
        try { masterGain.disconnect(); } catch(e) {}
        masterGain = null;
    }
    isLoading = false;
}

const scales = {
    happy:     { notes: [262,294,330,392,440,524,588,660], bpm: 110, wave: 'triangle' },
    sad:       { notes: [220,247,277,330,370,440,494,554], bpm: 70,  wave: 'sine' },
    energetic: { notes: [294,330,370,440,494,588,660,740], bpm: 140, wave: 'square' },
    calm:      { notes: [220,247,294,330,370,440,494,554], bpm: 60,  wave: 'sine' },
    romantic:  { notes: [262,294,349,392,440,524,588,698], bpm: 85,  wave: 'triangle' }
};

function startGen(moodId, idx) {
    if (genTimer) { clearInterval(genTimer); genTimer = null; }
    const sc = scales[moodId];
    if (!sc || !audioCtx || !masterGain) return;
    genStartTime = audioCtx.currentTime;
    let noteIdx = 0;
    let nextT = audioCtx.currentTime + 0.05;
    const droneG = audioCtx.createGain();
    droneG.gain.value = 0.04;
    droneG.connect(masterGain);
    const drone = audioCtx.createOscillator();
    drone.type = 'sine';
    drone.frequency.value = sc.notes[idx % sc.notes.length] / 2;
    drone.connect(droneG);
    drone.start();
    const d2G = audioCtx.createGain();
    d2G.gain.value = 0.025;
    d2G.connect(masterGain);
    const d2 = audioCtx.createOscillator();
    d2.type = 'sine';
    d2.frequency.value = sc.notes[(idx+3) % sc.notes.length] / 3;
    d2.connect(d2G);
    d2.start();
    function sched() {
        if (!audioCtx || !masterGain) { clearInterval(genTimer); genTimer = null; return; }
        const now = audioCtx.currentTime;
        if (nextT < now) nextT = now + 0.03;
        for (let i = 0; i < 3; i++) {
            const ni = (idx*3 + noteIdx*7 + Math.floor(noteIdx/2)*2) % sc.notes.length;
            const f = sc.notes[ni];
            const t = nextT;
            const dur = 60 / sc.bpm;
            const o = audioCtx.createOscillator();
            const og = audioCtx.createGain();
            o.type = sc.wave;
            o.frequency.value = f;
            og.gain.setValueAtTime(0.07, t);
            og.gain.exponentialRampToValueAtTime(0.001, t + dur*1.5);
            o.connect(og); og.connect(masterGain);
            o.start(t); o.stop(t + dur*2);
            if (noteIdx % 3 === 0) {
                const o2 = audioCtx.createOscillator();
                const og2 = audioCtx.createGain();
                o2.type = 'sine';
                o2.frequency.value = f * 1.5;
                og2.gain.setValueAtTime(0.025, t);
                og2.gain.exponentialRampToValueAtTime(0.001, t + dur);
                o2.connect(og2); og2.connect(masterGain);
                o2.start(t); o2.stop(t + dur);
            }
            nextT += dur * 2;
            noteIdx++;
        }
    }
    sched();
    genTimer = setInterval(sched, 120);
}

function renderMoods() {
    const g = document.getElementById('moodGrid');
    g.innerHTML = '';
    moods.forEach((m,i) => {
        const c = document.createElement('div');
        c.className = `mood-card mood-${m.id}`;
        c.style.animationDelay = `${i*0.1}s`;
        c.innerHTML = `<span class="mood-icon">${m.icon}</span>
            <div class="mood-name">${m.name}</div>
            <div class="mood-english">${m.english}</div>`;
        c.addEventListener('click', ()=>{ initAudio(); selectMood(m.id); });
        g.appendChild(c);
    });
}

function selectMood(moodId) {
    const m = moods.find(x=>x.id===moodId);
    if (!m) return;
    currentMoodId = moodId;
    document.getElementById('moodSection').style.display='none';
    document.getElementById('songsSection').style.display='block';
    document.getElementById('currentMoodTitle').textContent = `${m.icon} ${m.name} பாடல்கள்`;
    const songs = songData[moodId]||[];
    const list = document.getElementById('songsList');
    list.innerHTML = '';
    songs.forEach((s,i)=>{
        const it = document.createElement('div');
        it.className = 'song-item';
        it.style.animationDelay = `${i*0.05}s`;
        it.innerHTML = `<div class="song-number">${i+1}</div>
            <div class="song-info">
                <div class="song-name">${s.name}</div>
                <div class="song-artist">${getArtist(i)}</div>
            </div>
            <div class="song-duration">${fmt(180+i*7)}</div>
            <div class="song-play-icon">▶</div>`;
        it.addEventListener('click', ()=>playSong(moodId,i));
        it.dataset.index = i;
        list.appendChild(it);
    });
    createParticles(moodId);
    window.scrollTo({top:0,behavior:'smooth'});
}

function back() {
    stopAll(); isPlaying=false; isLoading=false;
    currentMoodId=null; currentIdx=-1;
    document.getElementById('moodSection').style.display='block';
    document.getElementById('songsSection').style.display='none';
    document.getElementById('playerBar').style.display='none';
    document.getElementById('playBtn').textContent='▶';
    document.getElementById('statusMsg').textContent='';
    removeParticles();
}

async function playSong(moodId, idx) {
    const songs = songData[moodId];
    if (!songs||idx<0||idx>=songs.length) return;
    stopAll();
    isPlaying=true; isLoading=true;
    currentMoodId=moodId; currentIdx=idx;
    const song = songs[idx];
    document.getElementById('playerBar').style.display='block';
    document.getElementById('playerSongName').textContent=song.name;
    document.getElementById('playerArtistName').textContent=getArtist(idx);
    document.getElementById('playBtn').textContent='⏸';
    document.getElementById('progressFill').style.width='0%';
    document.getElementById('currentTime').textContent='0:00';
    document.getElementById('totalTime').textContent='தயாராகிறது...';
    document.getElementById('statusMsg').textContent='⏳ இசை ஏற்றப்படுகிறது...';
    document.querySelectorAll('.song-item').forEach(el=>{el.classList.remove('active');
        const eq=el.querySelector('.equalizer-bars'); if(eq)eq.remove(); });
    const items=document.querySelectorAll('.song-item');
    if(items[idx]){
        items[idx].classList.add('active');
        const d=document.createElement('div'); d.className='equalizer-bars';
        for(let b=0;b<5;b++){const bar=document.createElement('div');bar.className='equalizer-bar';d.appendChild(bar);}
        items[idx].querySelector('.song-info').appendChild(d);
    }
    await initAudio();

    if(!song.src){
        isLoading=false;
        document.getElementById('statusMsg').textContent='';
        startGen(moodId, idx);
        genProgress();
        return;
    }

    return new Promise(resolve=>{
        const el = new Audio();
        el.preload = 'auto';
        el.src = song.src;
        el.volume = 0.7;
        el.load();

        const fallback = ()=>{
            if(el){el.pause();el.src='';el.load();}
            audioEl=null; isLoading=false;
            document.getElementById('statusMsg').textContent='';
            startGen(moodId, idx);
            genProgress();
            resolve();
        };

        const timeout = setTimeout(fallback, 8000);

        el.addEventListener('canplaythrough', ()=>{
            clearTimeout(timeout);
            el.play().then(()=>{
                document.getElementById('statusMsg').textContent='';
                document.getElementById('totalTime').textContent=fmt(el.duration);
                isLoading=false; audioEl=el;
                el.addEventListener('timeupdate', ()=>{
                    if(!audioEl||!audioEl.duration)return;
                    document.getElementById('progressFill').style.width=`${(audioEl.currentTime/audioEl.duration)*100}%`;
                    document.getElementById('currentTime').textContent=fmt(audioEl.currentTime);
                });
                el.addEventListener('ended', ()=>next());
                resolve();
            }).catch(fallback);
        }, {once:true});

        el.addEventListener('error', ()=>{clearTimeout(timeout);fallback();}, {once:true});
    });
}

function genProgress() {
    if(!audioCtx||!genTimer)return;
    const el=audioCtx.currentTime-genStartTime;
    const p=Math.min((el/30)*100,100);
    document.getElementById('progressFill').style.width=`${p}%`;
    document.getElementById('currentTime').textContent=fmt(el%30);
    if(isPlaying) requestAnimationFrame(genProgress);
}

function togglePlay() {
    if(currentIdx<0||!currentMoodId)return;
    if(audioEl){
        if(isPlaying) audioEl.pause();
        else audioEl.play().catch(()=>{});
        isPlaying=!isPlaying;
        document.getElementById('playBtn').textContent=isPlaying?'⏸':'▶';
        return;
    }
    if(genTimer&&audioCtx){
        if(isPlaying){
            if(genTimer){clearInterval(genTimer);genTimer=null;}
            if(masterGain)masterGain.gain.value=0;
        }else{
            if(audioCtx.state==='suspended')audioCtx.resume();
            if(masterGain)masterGain.gain.value=0.5;
            if(!genTimer)startGen(currentMoodId,currentIdx);
            genProgress();
        }
        isPlaying=!isPlaying;
        document.getElementById('playBtn').textContent=isPlaying?'⏸':'▶';
    }
}

function next() {
    if(!currentMoodId)return;
    playSong(currentMoodId,(currentIdx+1)%songData[currentMoodId].length);
}

function prev() {
    if(!currentMoodId)return;
    playSong(currentMoodId,(currentIdx-1+songData[currentMoodId].length)%songData[currentMoodId].length);
}

function seekProg(e) {
    const bar=document.getElementById('progressBar');
    const pos=(e.clientX-bar.getBoundingClientRect().left)/bar.offsetWidth;
    if(audioEl&&audioEl.duration) audioEl.currentTime=pos*audioEl.duration;
}

function createParticles(moodId) {
    removeParticles();
    const c=document.getElementById('particleContainer');
    const clr={happy:['#ffd93d','#ffec8b','#fff3c4'],sad:['#6c63ff','#9d97ff','#c4c1ff'],energetic:['#ff6b35','#ff9a6c','#ffc4a0'],calm:['#00b894','#55efc4','#81ecec'],romantic:['#fd79a8','#fdcb6e','#fab1a0']};
    const pal=clr[moodId]||clr.happy;
    for(let i=0;i<25;i++){
        const p=document.createElement('div');p.className='particle';
        const s=4+Math.random()*12;
        p.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;background:${pal[i%pal.length]};animation-duration:${15+Math.random()*20}s;animation-delay:${Math.random()*10}s;`;
        c.appendChild(p);
    }
}

function removeParticles(){document.getElementById('particleContainer').innerHTML='';}

document.addEventListener('DOMContentLoaded',()=>{
    renderMoods();
    document.getElementById('backBtn').addEventListener('click',back);
    document.getElementById('playBtn').addEventListener('click',togglePlay);
    document.getElementById('nextBtn').addEventListener('click',next);
    document.getElementById('prevBtn').addEventListener('click',prev);
    document.getElementById('progressBar').addEventListener('click',seekProg);
    document.addEventListener('keydown',e=>{
        if(e.code==='Space'){e.preventDefault();togglePlay();}
        if(e.code==='ArrowRight')next();
        if(e.code==='ArrowLeft')prev();
    });
});
