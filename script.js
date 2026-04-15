// ==========================================
// OYUNMABEDI BİLGİ MARATONU - OYUN MOTORU
// ==========================================

// Soru Veritabanı (En az 40 Soru - 3 Farklı Tip - 4 Zorluk)
const Questions = [
    // --- LİTERATÜR & SANAT ---
    { type: 'fill_blank', difficulty: 'Kolay', question: '"Olmak ya da ..., işte bütün mesele bu." cümlesi hangi Shakespeare eserine aittir?', answer: 'olmamak', points: 10 },
    { type: 'multiple_choice', difficulty: 'Orta', question: 'Mona Lisa tablosu hangi müzede sergilenmektedir?', options: ['British Museum', 'Prado', 'Louvre', 'Metropolitan'], answer: 'Louvre', points: 20 },
    { type: 'classical_input', difficulty: 'Zor', question: 'İlahi Komedya adlı ölümsüz eserin yazarı kimdir?', answer: 'dante', points: 30 },
    { type: 'multiple_choice', difficulty: 'Uzman', question: 'Vincent van Gogh\'un ünlü eseri "Yıldızlı Gece", hangi akımın en bilinen örneklerindendir?', options: ['Sürrealizm', 'Post-Empresyonizm', 'Kübizm', 'Romantizm'], answer: 'Post-Empresyonizm', points: 50 },
    { type: 'fill_blank', difficulty: 'Orta', question: 'Türkiye’nin ilk Nobel Edebiyat Ödülü alan yazarı Orhan ...\'dur.', answer: 'pamuk', points: 20 },
    
    // --- TARİH ---
    { type: 'classical_input', difficulty: 'Kolay', question: 'Türkiye Cumhuriyetinin kurucusu kimdir? (Sadece soyadını veya tam adını yazın)', answer: 'atatürk', altAnswers: ['mustafa kemal atatürk', 'gazi mustafa kemal atatürk'], points: 10 },
    { type: 'multiple_choice', difficulty: 'Orta', question: 'İstanbul hangi yılda fethedilmiştir?', options: ['1451', '1453', '1514', '1526'], answer: '1453', points: 20 },
    { type: 'classical_input', difficulty: 'Zor', question: 'Amerika kıtasını 1492 yılında keşfeden denizci kimdir?', answer: 'kristof kolomb', altAnswers: ['kolomb'], points: 30 },
    { type: 'multiple_choice', difficulty: 'Uzman', question: 'Fransız İhtilali hangi yılda gerçekleşmiştir?', options: ['1789', '1848', '1776', '1688'], answer: '1789', points: 50 },
    { type: 'fill_blank', difficulty: 'Zor', question: 'Fatih Sultan Mehmet\'in İstanbul\'u fethiyle ... Çağ kapanmış, Yeni Çağ başlamıştır.', answer: 'orta', points: 30 },
    { type: 'multiple_choice', difficulty: 'Kolay', question: 'Birinci Dünya Savaşı hangi yıllar arasında olmuştur?', options: ['1914-1918', '1939-1945', '1912-1913', '1919-1922'], answer: '1914-1918', points: 10 },
    
    // --- BİLİM & TEKNOLOJİ ---
    { type: 'multiple_choice', difficulty: 'Kolay', question: 'Suyun kimyasal formülü nedir?', options: ['H2O', 'CO2', 'O2', 'NaCl'], answer: 'H2O', points: 10 },
    { type: 'classical_input', difficulty: 'Orta', question: 'Yerçekimini keşfeden ünlü İngiliz fizikçi kimdir?', answer: 'newton', altAnswers: ['isaac newton'], points: 20 },
    { type: 'fill_blank', difficulty: 'Kolay', question: 'Güneş sistemindeki en büyük gezegen ...\'dir.', answer: 'jüpiter', points: 10 },
    { type: 'multiple_choice', difficulty: 'Zor', question: 'DNA modelinin yapısını keşfeden bilim insanları kimlerdir?', options: ['Newton & Einstein', 'Watson & Crick', 'Curie & Pasteur', 'Tesla & Edison'], answer: 'Watson & Crick', points: 30 },
    { type: 'classical_input', difficulty: 'Uzman', question: 'Radyoaktiviteyi keşfederek iki kez Nobel Ödülü kazanan bilim insanı kimdir?', answer: 'marie curie', altAnswers: ['curie'], points: 50 },
    { type: 'multiple_choice', difficulty: 'Orta', question: 'Işık hızı saniyede yaklaşık kaç kilometredir?', options: ['300.000', '150.000', '1.000.000', '3.000'], answer: '300.000', points: 20 },
    { type: 'fill_blank', difficulty: 'Zor', question: 'Elektrik ampulünün icadı denilince akla gelen ilk isim Thomas ...\'dur.', answer: 'edison', points: 30 },
    { type: 'classical_input', difficulty: 'Orta', question: 'Bilgisayarların geçici belleğine ne ad verilir? (3 harfli kısaltma)', answer: 'ram', points: 20 },
    
    // --- COĞRAFYA ---
    { type: 'multiple_choice', difficulty: 'Kolay', question: 'Dünyanın en büyük okyanusu hangisidir?', options: ['Atlantik Okyanusu', 'Pasifik Okyanusu', 'Hint Okyanusu', 'Arktik Okyanusu'], answer: 'Pasifik Okyanusu', points: 10 },
    { type: 'classical_input', difficulty: 'Kolay', question: 'Türkiye\'nin başkenti neresidir?', answer: 'ankara', points: 10 },
    { type: 'fill_blank', difficulty: 'Orta', question: 'Dünyanın en yüksek dağı ... Dağı\'dır.', answer: 'everest', points: 20 },
    { type: 'multiple_choice', difficulty: 'Zor', question: 'Hangi ülke hem Asya hem de Avrupa kıtasında toprağa sahip değildir?', options: ['Türkiye', 'Rusya', 'Mısır', 'Kazakistan'], answer: 'Mısır', points: 30 },
    { type: 'classical_input', difficulty: 'Uzman', question: 'Dünyanın en uzun nehri olan Nil hangi kıtadadır?', answer: 'afrika', points: 50 },
    { type: 'fill_blank', difficulty: 'Orta', question: 'Asya ile Avrupa\'yı ayıran dağ silsilesine ... Dağları denir.', answer: 'ural', points: 20 },
    { type: 'multiple_choice', difficulty: 'Kolay', question: 'İtalya\'nın başkenti neresidir?', options: ['Milano', 'Roma', 'Venedik', 'Napoli'], answer: 'Roma', points: 10 },
    
    // --- GENEL KÜLTÜR & EĞLENCE ---
    { type: 'multiple_choice', difficulty: 'Kolay', question: 'Satranç oyununda piyon ilk hamlesinde en fazla kaç kare ileri gidebilir?', options: ['1', '2', '3', 'Sınır Yok'], answer: '2', points: 10 },
    { type: 'classical_input', difficulty: 'Orta', question: 'Matematikte dairenin çevresini çapına böldüğümüzde ortaya çıkan sabit sayıya ne denir?', answer: 'pi', altAnswers: ['pi sayısı'], points: 20 },
    { type: 'fill_blank', difficulty: 'Orta', question: 'Nobel Ödülleri her yıl İsveç\'in ... şehrinde verilir (Barış ödülü hariç).', answer: 'stokholm', altAnswers: ['stockholm'], points: 20 },
    { type: 'multiple_choice', difficulty: 'Zor', question: 'Müzikte 9. Senfoni hangi ünlü besteciye aittir?', options: ['Mozart', 'Beethoven', 'Bach', 'Chopin'], answer: 'Beethoven', points: 30 },
    { type: 'classical_input', difficulty: 'Uzman', question: 'Periyodik tabloda sembolü "Au" olan elementin adı nedir?', answer: 'altın', points: 50 },
    { type: 'multiple_choice', difficulty: 'Orta', question: 'Basketbolda saha içinde en uç çizgilerin arkasından atılan isabetli bir şut kaç puan değerindedir?', options: ['2', '3', '4', '1'], answer: '3', points: 20 },
    { type: 'fill_blank', difficulty: 'Zor', question: 'Mitolojide Tanrıların evi olarak bilinen dağın adı ... dağıdır.', answer: 'olimpos', altAnswers: ['olympos'], points: 30 },
    { type: 'classical_input', difficulty: 'Orta', question: 'Örümcek Adam (Spider-Man) karakterinin gerçek adı nedir?', answer: 'peter parker', altAnswers: ['peter'], points: 20 },
    
    // --- TÜRK MİTOLOJİSİ VE TARİHİ ---
    { type: 'multiple_choice', difficulty: 'Zor', question: 'Göktürk Yazıtları (Orhun Abideleri) hangi ülkede bulunmaktadır?', options: ['Moğolistan', 'Çin', 'Rusya', 'Kazakistan'], answer: 'Moğolistan', points: 30 },
    { type: 'fill_blank', difficulty: 'Uzman', question: 'Destanlara göre Türklerin demirden bir dağı eriterek çıktıkları vadinin adı ...\'dur.', answer: 'ergenekon', points: 50 },
    { type: 'classical_input', difficulty: 'Zor', question: 'İstiklal Marşı\'nın yazarı kimdir?', answer: 'mehmet akif ersoy', altAnswers: ['mehmet akif'], points: 30 },
    { type: 'multiple_choice', difficulty: 'KOLAY', question: 'Para birimi olarak Lira (TL) kullanan ülke hangisidir?', options: ['Türkiye', 'Yunanistan', 'Gürcistan', 'Mısır'], answer: 'Türkiye', points: 10 },
    { type: 'fill_blank', difficulty: 'Orta', question: 'Atatürk\'ün kabri olan Anıtkabir ... ilimizde yer almaktadır.', answer: 'ankara', points: 20 },
    { type: 'classical_input', difficulty: 'Zor', question: 'Dünyaya en yakın yıldıza ne ad verilir? (Güneş dışında düşünmeyin)', answer: 'güneş', points: 30 },
];

// --- DURUM YÖNETİMİ (STATE) ---
let currentQuestions = [];
let currentQuestionIndex = 0;
let sessionScore = 0;
let sessionCorrectCount = 0;
let consecutiveCorrects = 0;

// LocalStorage Verisi
let totalScore = 0;
let totalSolved = 0;
let totalJokers = 0;
const STORAGE_KEY = 'oyunmabedi_knowledge_data';

// --- DOM ELEMENTLERİ ---
const elProfileScore = document.getElementById('total-score-display');
const elProfileSolved = document.getElementById('total-solved-display');
const elProfileJoker = document.getElementById('total-joker-display');

const screenOpening = document.getElementById('opening-screen');
const screenGame = document.getElementById('game-screen');
const screenGameOver = document.getElementById('game-over-screen');

const btnStart = document.getElementById('btn-start');
const btnWalkAway = document.getElementById('btn-walk-away');
const btnUseJoker = document.getElementById('btn-use-joker');
const btnRestart = document.getElementById('btn-restart');
const btnSubmitAnswer = document.getElementById('btn-submit-answer');

const elQuestionText = document.getElementById('question-text');
const elCurrentScore = document.getElementById('current-score');
const elDifficultyCapsule = document.getElementById('difficulty-capsule');
const elOptionsContainer = document.getElementById('options-container');
const elInputContainer = document.getElementById('input-container');
const elAnswerInput = document.getElementById('answer-input');
const elFeedback = document.getElementById('feedback-message');
const elCurrentJokerCount = document.getElementById('current-joker-count');

const elGameOverTitle = document.getElementById('game-over-title');
const elGameOverMsg = document.getElementById('game-over-message');
const elSessionScore = document.getElementById('session-score');
const elSessionSolved = document.getElementById('session-solved');

// --- İLK YÜKLEME ---
function init() {
    loadProfileData();
    // Animasyonu göstermek için fade in yapabiliriz ama CSS hallediyor (opacity:1)
}

function loadProfileData() {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || { score: 0, solved: 0, jokers: 1 };
    totalScore = data.score;
    totalSolved = data.solved;
    totalJokers = data.jokers;
    
    updateProfileUI();
}

function saveProfileData() {
    const data = {
        score: totalScore,
        solved: totalSolved,
        jokers: totalJokers
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    updateProfileUI();
}

function updateProfileUI() {
    elProfileScore.textContent = totalScore;
    elProfileSolved.textContent = totalSolved;
    elProfileJoker.textContent = totalJokers;
    elCurrentJokerCount.textContent = totalJokers;

    btnUseJoker.disabled = totalJokers <= 0;
    if (totalJokers <= 0) {
        btnUseJoker.style.opacity = '0.5';
        btnUseJoker.style.cursor = 'not-allowed';
    } else {
        btnUseJoker.style.opacity = '1';
        btnUseJoker.style.cursor = 'pointer';
    }
}

// --- OYUN AKIŞI ---
function shuffleArray(array) {
    let newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
}

function startGame() {
    sessionScore = 0;
    sessionCorrectCount = 0;
    consecutiveCorrects = 0;
    
    // Karışık 20 soru seç
    let shuffledDB = shuffleArray(Questions);
    currentQuestions = shuffledDB.slice(0, 20); // Maratonda 20 soru sorulur (veya bitene kadar)
    currentQuestionIndex = 0;
    
    updateSessionUI();
    switchScreen('game');
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= currentQuestions.length) {
        finishGame(true, "Tebrikler! Tüm Bilgi Maratonunu tamamladınız!");
        return;
    }

    const q = currentQuestions[currentQuestionIndex];
    elQuestionText.innerHTML = q.question;
    renderDifficulty(q.difficulty);
    
    // Reset inputs & feedback
    elOptionsContainer.innerHTML = '';
    elAnswerInput.value = '';
    hideFeedback();

    if (q.type === 'multiple_choice') {
        elOptionsContainer.classList.remove('hidden');
        elInputContainer.classList.add('hidden');
        
        let mixedOptions = shuffleArray(q.options);
        mixedOptions.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.onclick = () => submitMultipleChoice(opt, btn);
            elOptionsContainer.appendChild(btn);
        });
    } else {
        // classical_input or fill_blank
        elOptionsContainer.classList.add('hidden');
        elInputContainer.classList.remove('hidden');
        elAnswerInput.focus();
    }
}

function renderDifficulty(diff) {
    diff = diff.toUpperCase();
    let text = "Zorluk: Kolay (🟢)";
    if (diff === 'KOLAY') text = "Zorluk: Kolay (🟢)";
    if (diff === 'ORTA') text = "Zorluk: Orta (🟡)";
    if (diff === 'ZOR') text = "Zorluk: Zor (🟠)";
    if (diff === 'UZMAN') text = "Zorluk: Uzman (🔴)";
    elDifficultyCapsule.textContent = text;
}

// --- CEVAP KONTROLÜ ---
function checkAnswerMatch(userInput, q) {
    // Tolerans Düzeltmeleri: trim ve toLowerCase (Türkçe uyumlu replace yapılabilir)
    const normalize = (str) => {
        return str.trim()
            .toLocaleLowerCase('tr-TR')
            .replace(/i/g, 'i')
            .replace(/ı/g, 'i');
    };

    let uInp = normalize(userInput);
    let mainAns = normalize(q.answer);
    
    if (uInp === mainAns) return true;
    
    if (q.altAnswers && Array.isArray(q.altAnswers)) {
        for (let alt of q.altAnswers) {
            if (uInp === normalize(alt)) return true;
        }
    }
    return false;
}

function processResult(isCorrect, selectedBtn = null, jokerUsed = false) {
    const q = currentQuestions[currentQuestionIndex];
    if (isCorrect) {
        // Doğru cevap
        sessionScore += q.points;
        sessionCorrectCount++;
        totalSolved++;
        consecutiveCorrects++;
        updateSessionUI();

        if (selectedBtn) {
            selectedBtn.classList.add('correct');
        }

        if (jokerUsed) {
            showFeedback('Joker kullanıldı: Doğru Cevap!', 'success');
        } else {
            showFeedback('Doğru Cevap! +' + q.points + ' Puan', 'success');
        }

        // Joker kazanma mekaniği: Her 5 doğruda 1 Joker
        if (consecutiveCorrects % 5 === 0) {
            totalJokers++;
            updateProfileUI();
            alert("🔥 Harika! Arka arkaya 5 doğru cevap verdin. \n1 Adet Pas Geçme / Joker Hakkı Kazandın!");
        }

        // Sonraki soruya geç (biraz gecikme ile)
        setTimeout(() => {
            currentQuestionIndex++;
            loadQuestion();
        }, 1500);

    } else {
        // Yanlış cevap -> OYUN BİTER RİSKİ
        if (selectedBtn) {
            selectedBtn.classList.add('wrong');
        }
        showFeedback('Yanlış Cevap! Puanın sıfırlandı.', 'error');
        // Puanı sıfırla çünkü risk aldı.
        sessionScore = 0; 
        setTimeout(() => {
            finishGame(false, "Yanlış Cevap Verdin, Puanlar Sıfırlandı!");
        }, 1500);
    }
}

// Handler: Multiple Choice
function submitMultipleChoice(selectedText, btnNode) {
    const q = currentQuestions[currentQuestionIndex];
    // Butonları kilitle
    Array.from(elOptionsContainer.children).forEach(b => {
        b.disabled = true;
        b.style.pointerEvents = 'none';
        if (checkAnswerMatch(b.textContent, q)) {
            b.style.borderColor = "var(--accent-green)"; // Doğruyu göster
        }
    });

    const isCorrect = checkAnswerMatch(selectedText, q);
    processResult(isCorrect, btnNode);
}

// Handler: Input Form
btnSubmitAnswer.addEventListener('click', () => {
    let text = elAnswerInput.value;
    if (!text.trim()) return;
    
    elAnswerInput.disabled = true;
    btnSubmitAnswer.disabled = true;

    const q = currentQuestions[currentQuestionIndex];
    const isCorrect = checkAnswerMatch(text, q);
    
    if(!isCorrect) {
       elAnswerInput.value = "Doğru cevap: " + q.answer.toUpperCase();
       elAnswerInput.style.color = "#fca5a5";
    }

    processResult(isCorrect, null);

    setTimeout(() => {
        elAnswerInput.disabled = false;
        btnSubmitAnswer.disabled = false;
        elAnswerInput.style.color = "var(--text-main)";
    }, 1500);
});

// Çekil Butonu (Walk Away)
btnWalkAway.addEventListener('click', () => {
    finishGame(true, "Masanızdan Kazançla Ayrıldınız!");
});

// Joker Kullan Butonu
btnUseJoker.addEventListener('click', () => {
    if (totalJokers <= 0) return;
    const confirmJoker = confirm("Joker kullanmak istiyor musunuz? Bu soruyu doğru cevaplanmış sayacak.");
    if (confirmJoker) {
        totalJokers--;
        updateProfileUI(); // LocalStorage'a save processResult/finishGame içinde olur
        
        const q = currentQuestions[currentQuestionIndex];
        // Şıkları kilitle
        if(q.type === 'multiple_choice') {
            Array.from(elOptionsContainer.children).forEach(b => { b.disabled = true; });
        } else {
            elAnswerInput.value = q.answer.toUpperCase();
        }

        processResult(true, null, true);
    }
});


// Add Enter key support for inputs
elAnswerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        btnSubmitAnswer.click();
    }
});

// --- OYUN BİTİRME & MENÜLER ---
function finishGame(didWin, msg) {
    // Toplam puana sessionScore ekle (eğer yandıysa zaten 0 oldu)
    totalScore += sessionScore;
    saveProfileData(); // Verileri kalıcı kaydet

    elGameOverTitle.textContent = didWin ? "Tebrikler!" : "Oyun Bitti!";
    elGameOverTitle.style.color = didWin ? "var(--accent-gold)" : "var(--accent-red)";
    elGameOverMsg.textContent = msg;
    
    elSessionScore.textContent = sessionScore;
    elSessionSolved.textContent = sessionCorrectCount;

    switchScreen('game-over');
}

function updateSessionUI() {
    elCurrentScore.textContent = sessionScore;
}

function showFeedback(msg, type) {
    elFeedback.textContent = msg;
    elFeedback.className = `feedback ${type}`;
}

function hideFeedback() {
    elFeedback.className = `feedback hidden`;
}

function switchScreen(screenName) {
    screenOpening.classList.remove('active');
    screenGame.classList.remove('active');
    screenGameOver.classList.remove('active');

    screenOpening.classList.add('hidden');
    screenGame.classList.add('hidden');
    screenGameOver.classList.add('hidden');

    if (screenName === 'opening') {
        screenOpening.classList.remove('hidden');
        setTimeout(() => screenOpening.classList.add('active'), 50);
    } else if (screenName === 'game') {
        screenGame.classList.remove('hidden');
        setTimeout(() => screenGame.classList.add('active'), 50);
    } else if (screenName === 'game-over') {
        screenGameOver.classList.remove('hidden');
        setTimeout(() => screenGameOver.classList.add('active'), 50);
    }
}

// Start Listeners
btnStart.addEventListener('click', startGame);
btnRestart.addEventListener('click', () => {
    switchScreen('opening');
});

// Başlat 
init();
