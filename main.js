// Firebase Configuration (from user)
const firebaseConfig = {
  apiKey: "AIzaSyA7CdHAjHboDJCjslIPVIl9IG8S164mMbQ",
  authDomain: "quizmyamar.firebaseapp.com",
  projectId: "quizmyamar",
  storageBucket: "quizmyamar.firebasestorage.app",
  messagingSenderId: "1007206370793",
  appId: "1:1007206370793:web:8f9370dd2e1defe3c04f78",
  measurementId: "G-RKG1E53FP0"
};

// Unity Ads Configuration (from user)
const UNITY_PROJECT_ID = "e9abe34b-3219-4a8c-9200-f6174f8f04be";
const INTERSTITIAL_AD_UNIT_ID = "591595";
const REWARDED_AD_UNIT_ID = "591594";

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = app.firestore();
const analytics = firebase.analytics();

// Telegram Bot API Token
const TELEGRAM_BOT_TOKEN = "8203215193:AAFAFMwH_jnPK9uQ4_Uf_jkF-anF4oTnCFg";

// Quiz Data (AI-generated)
const quizData = {
    "level1": [
        { q: "လောကမှာ အကြီးဆုံးသမုဒ္ဒရာက ဘယ်ဟာလဲ။", options: ["အိန္ဒိယသမုဒ္ဒရာ", "ပစိဖိတ်သမုဒ္ဒရာ", "အတ္တလန္တိတ်သမုဒ္ဒရာ", "အာတိတ်သမုဒ္ဒရာ"], answer: "ပစိဖိတ်သမုဒ္ဒရာ" },
        { q: "ကမ္ဘာပေါ်မှာ အမြင့်ဆုံးတောင်က ဘယ်တောင်လဲ။", options: ["ဧဝရက်တောင်", "ကေတုမတ္တီတောင်", "ကေတုပလ္လင်တောင်", "မေရုတောင်"], answer: "ဧဝရက်တောင်" },
        { q: "နေအဖွဲ့အစည်းမှာ နေနဲ့အနီးဆုံးဂြိုလ်က ဘယ်ဂြိုလ်လဲ။", options: ["ဗီးနပ်စ်ဂြိုလ်", "ဗုဒ္ဓဟူးဂြိုလ်", "အင်္ဂါဂြိုလ်", "ကမ္ဘာ"], answer: "ဗုဒ္ဓဟူးဂြိုလ်" },
        { q: "လူ့ခန္ဓာကိုယ်မှာ အကြီးဆုံးအင်္ဂါက ဘာလဲ။", options: ["နှလုံး", "အသည်း", "အဆုတ်", "အရေပြား"], answer: "အရေပြား" },
        { q: "ရေအမှတ် ၁၀၀ ဒီဂရီစင်တီဂရိတ်မှာ ဘာဖြစ်သွားလဲ။", options: ["အေးခဲသွားတယ်", "ပွက်ပွက်ဆူလာတယ်", "ပူလာတယ်", "အရောင်ပြောင်းသွားတယ်"], answer: "ပွက်ပွက်ဆူလာတယ်" },
        { q: "ကမ္ဘာပေါ်မှာ လူဦးရေအများဆုံးနိုင်ငံက ဘယ်နိုင်ငံလဲ။", options: ["တရုတ်", "အိန္ဒိယ", "အမေရိကန်", "ရုရှား"], answer: "အိန္ဒိယ" },
        { q: "မြန်မာနိုင်ငံရဲ့မြို့တော်က ဘာလဲ။", options: ["ရန်ကုန်", "မန္တလေး", "နေပြည်တော်", "ပုဂံ"], answer: "နေပြည်တော်" },
        { q: "လခြမ်းဟာ ဘယ်လိုပေါ်လာတာလဲ။", options: ["ကမ္ဘာက လကို ကွယ်လိုက်လို့", "လရဲ့ အရိပ်ကွယ်လို့", "လက ရွေ့လျားသွားလို့", "လဟာ သေးသွားလို့"], answer: "ကမ္ဘာက လကို ကွယ်လိုက်လို့" },
        { q: "မီးသီးကို ဘယ်သူတီထွင်ခဲ့တာလဲ။", options: ["နယူတန်", "အိုင်းစတိုင်း", "အက်ဒီဆင်", "ဘီလ်ဂိတ်"], answer: "အက်ဒီဆင်" },
        { q: "အလင်းရဲ့အမြန်နှုန်းက ဘယ်လောက်လဲ။", options: ["၃ သိန်းကီလိုမီတာ/စက္ကန့်", "၃ သိန်းမိုင်/နာရီ", "၃ သိန်းမီတာ/စက္ကန့်", "၃ သိန်းကီလိုမီတာ/နာရီ"], answer: "၃ သိန်းကီလိုမီတာ/စက္ကန့်" }
    ],
    // More levels can be added here
};


// Game Variables
let currentLevel = 1;
let currentQuestionIndex = 0;
let score = 0;
let timer;
let userCoins = 0;
let telegramUserId;

// HTML Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const adScreen = document.getElementById('ad-screen');
const withdrawScreen = document.getElementById('withdraw-screen');
const startBtn = document.getElementById('start-btn');
const nextLevelBtn = document.getElementById('next-level-btn');
const restartBtn = document.getElementById('restart-btn');
const withdrawBtn = document.getElementById('withdraw-btn');
const backToMenuBtn = document.getElementById('back-to-menu-btn');
const questionEl = document.getElementById('question');
const answerButtonsEl = document.getElementById('answer-buttons');
const timerDisplay = document.getElementById('timer-display');
const scoreDisplay = document.getElementById('score-display');
const levelDisplay = document.getElementById('level-display');
const resultTextEl = document.getElementById('result-text');
const resultDetailsEl = document.getElementById('result-details');
const currentCoinsEl = document.getElementById('current-coins');
const withdrawCoinsEl = document.getElementById('withdraw-coins');
const withdrawInfoEl = document.getElementById('withdraw-info');
const withdrawForm = document.getElementById('withdraw-form');

// Firebase Functions
const saveUserData = async () => {
    if (telegramUserId) {
        await db.collection('users').doc(telegramUserId).set({
            coins: userCoins,
            lastPlayed: new Date(),
            currentLevel: currentLevel
        }, { merge: true });
    }
};

const loadUserData = async () => {
    if (telegramUserId) {
        const userRef = db.collection('users').doc(telegramUserId);
        const doc = await userRef.get();
        if (doc.exists) {
            const data = doc.data();
            userCoins = data.coins || 0;
            currentLevel = data.currentLevel || 1;
        }
    }
};

// Unity Ads Functions
const initializeUnityAds = () => {
    unityAds.initialize(UNITY_PROJECT_ID, true, (isInitialized) => {
        if (isInitialized) {
            console.log("Unity Ads initialized successfully!");
        } else {
            console.error("Unity Ads initialization failed.");
        }
    });
};

const showInterstitialAd = (onAdFinished) => {
    if (unityAds.isReady(INTERSTITIAL_AD_UNIT_ID)) {
        unityAds.show(INTERSTITIAL_AD_UNIT_ID, () => {
            console.log("Interstitial ad shown successfully!");
            if (onAdFinished) onAdFinished();
        });
    } else {
        console.warn("Interstitial ad not ready.");
        if (onAdFinished) onAdFinished();
    }
};

// Game Logic
const startGame = async () => {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    
    // Get Telegram User ID
    if (window.Telegram.WebApp && window.Telegram.WebApp.initDataUnsafe) {
        telegramUserId = window.Telegram.WebApp.initDataUnsafe.user.id;
        await loadUserData();
    } else {
        // For testing without Telegram
        telegramUserId = "test_user_" + Math.random().toString(36).substring(7);
        console.warn("Telegram Web App not found. Using a test user ID.");
    }
    
    levelDisplay.innerText = currentLevel;
    startQuiz();
};

const startQuiz = () => {
    score = 0;
    currentQuestionIndex = 0;
    scoreDisplay.innerText = score;
    showQuestion();
    startTimer();
};

const showQuestion = () => {
    resetState();
    const currentQuestion = quizData[`level${currentLevel}`][currentQuestionIndex];
    questionEl.innerText = currentQuestion.q;
    
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('answer-btn');
        if (option === currentQuestion.answer) {
            button.dataset.correct = true;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsEl.appendChild(button);
    });
};

const resetState = () => {
    while(answerButtonsEl.firstChild) {
        answerButtonsEl.removeChild(answerButtonsEl.firstChild);
    }
};

const selectAnswer = (e) => {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    
    if (isCorrect) {
        score++;
        scoreDisplay.innerText = score;
        selectedBtn.classList.add('correct');
    } else {
        selectedBtn.classList.add('wrong');
    }
    
    Array.from(answerButtonsEl.children).forEach(button => {
        button.disabled = true;
        if (button.dataset.correct === "true") {
            button.classList.add('correct');
        }
    });

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData[`level${currentLevel}`].length) {
            showQuestion();
        } else {
            endQuiz();
        }
    }, 1000);
};

const startTimer = () => {
    let timeLeft = 60;
    timerDisplay.innerText = timeLeft;
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            endQuiz();
        }
    }, 1000);
};

const endQuiz = async () => {
    clearInterval(timer);
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    if (score >= 6) {
        resultTextEl.innerText = "ဂုဏ်ယူပါတယ်! သင်အောင်မြင်ပါပြီ။";
        resultTextEl.style.color = 'green';
        resultDetailsEl.innerText = `အမှတ် ${score} မှတ်ရရှိခဲ့ပြီး ${currentLevel} ကိုအောင်မြင်ခဲ့ပါတယ်။`;
        
        // Reward coin for passing the level
        userCoins += 10;
        currentCoinsEl.innerText = `လက်ရှိ Coin: ${userCoins}`;
        currentLevel++;
        nextLevelBtn.classList.remove('hidden');
        
    } else {
        resultTextEl.innerText = "ကြိုးစားပါဦး! သင်ရှုံးနိမ့်ခဲ့ပါတယ်။";
        resultTextEl.style.color = 'red';
        resultDetailsEl.innerText = `အမှတ် ${score} မှတ်သာရရှိခဲ့ပါတယ်။ နောက်တစ်ခေါက် ထပ်ကြိုးစားကြည့်ပါ။`;
        restartBtn.classList.remove('hidden');
    }
    
    await saveUserData();
    showInterstitialAd();
};

const restartGame = () => {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    restartBtn.classList.add('hidden');
};

const nextLevel = () => {
    resultScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    levelDisplay.innerText = currentLevel;
    nextLevelBtn.classList.add('hidden');
    startQuiz();
};

const showWithdrawScreen = () => {
    resultScreen.classList.add('hidden');
    withdrawScreen.classList.remove('hidden');
    withdrawCoinsEl.innerText = userCoins;
    if (userCoins >= 1000) { // Set minimum coin to withdraw
        withdrawInfoEl.innerText = "ငွေထုတ်ယူရန် အဆင်သင့်ဖြစ်ပါပြီ။";
        withdrawForm.style.display = 'block';
    } else {
        withdrawInfoEl.innerText = "ငွေထုတ်ယူရန် Coin ၁၀၀၀ လိုအပ်ပါသေးသည်။";
        withdrawForm.style.display = 'none';
    }
};

const handleWithdraw = async (e) => {
    e.preventDefault();
    const phoneNumber = document.getElementById('phone-number').value;
    
    // Send withdrawal request to the bot
    const message = `ငွေထုတ်ယူရန်တောင်းဆိုချက်: User ID - ${telegramUserId}, Phone/Bank Info - ${phoneNumber}, Coins - ${userCoins}`;
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage?chat_id=${telegramUserId}&text=${encodeURIComponent(message)}`;
    
    try {
        await fetch(url);
        alert("ငွေထုတ်ယူရန် တောင်းဆိုမှုအောင်မြင်ပါပြီ။ Admin မှ ဆက်သွယ်ပါလိမ့်မည်။");
        userCoins = 0; // Deduct coins after request
        await saveUserData();
        withdrawScreen.classList.add('hidden');
        startScreen.classList.remove('hidden');
    } catch (error) {
        console.error("Error sending message to bot:", error);
        alert("ငွေထုတ်ယူရန်တောင်းဆိုရာတွင် အမှားတစ်ခုခုဖြစ်ပေါ်ခဲ့ပါသည်။");
    }
};

// Event Listeners
startBtn.addEventListener('click', startGame);
nextLevelBtn.addEventListener('click', nextLevel);
restartBtn.addEventListener('click', restartGame);
withdrawBtn.addEventListener('click', showWithdrawScreen);
backToMenuBtn.addEventListener('click', () => {
    withdrawScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
});
withdrawForm.addEventListener('submit', handleWithdraw);


// Initialize Unity Ads on app start
initializeUnityAds();

