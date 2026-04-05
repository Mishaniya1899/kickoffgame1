const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Словарик Лосяша
const validWords = ["фижма", "хорда", "антимония", "эрудит", "феномен", "раритет", "зигзаг", "пудинг"];

const bots = [
    { name: "Лосяш", vocabulary: ["фижма", "хорда", "антимония"], reaction: "Феноменально!" },
    { name: "Карыч", vocabulary: ["эрудит", "пудинг"], reaction: "Ну, это классика..." }
];

let playerScore = 0;

console.log("--- СМЕШАРИКИ: ЭРУДИТ (JS EDITION) ---");
console.log("Правила: Вводи слова. Боты будут ходить после тебя.");

function gameLoop() {
    rl.question("\nТвое слово: ", (word) => {
        word = word.toLowerCase().trim();

        if (word === "выход") {
            console.log(`Игра окончена! Твой счет: ${playerScore}`);
            process.exit();
        }

        // Твой ход
        if (validWords.includes(word)) {
            playerScore += word.length * 2;
            console.log(`✅ Ты: ${word.toUpperCase()} (+${word.length * 2} очков)`);
        } else {
            console.log(`❌ КАРЫЧ: "КАКАЯ ЕЩЁ ${word.upperCase()}?! ХВАТИТ ВЫДУМЫВАТЬ!"`);
        }

        // Ход ботов
        bots.forEach(bot => {
            const botWord = bot.vocabulary[Math.floor(Math.random() * bot.vocabulary.length)];
            console.log(`🤖 ${bot.name}: ${botWord.toUpperCase()}. ${bot.reaction}`);
        });

        console.log(`--- ТЕКУЩИЙ СЧЕТ: ${playerScore} ---`);
        gameLoop(); // Рекурсия для бесконечного цикла
    });
}

gameLoop();
// Огромная база слов (можно расширять бесконечно)
const vocabulary = ["фижма", "хорда", "антимония", "эрудит", "феномен", "раритет", "зигзаг", "пудинг", "синхрофазотрон", "интеграл", "дифференциал", "аксиома", "гипотенуза", "катет"];
let score = 0;

function addMsg(sender, text, type) {
    const chat = document.getElementById('chat');
    const div = document.createElement('div');
    div.className = `msg ${type}`;
    div.innerHTML = `<b>${sender}:</b> ${text}`;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

function playTurn() {
    const input = document.getElementById('wordInput');
    const word = input.value.toLowerCase().trim();
    if (!word) return;

    // Логика проверки слова игрока
    if (vocabulary.includes(word)) {
        // Рандомный шанс, что Карыч всё равно будет недоволен (30%)
        if (Math.random() < 0.3) {
            addMsg("Карыч", `Хоть слово "${word}" и существует, я глубоко возмущен вашим тоном!`, "bot-msg");
        }
        score += word.length * 10;
        document.getElementById('scoreVal').innerText = score;
        addMsg("Ты", word.toUpperCase(), "user-msg");
    } else {
        addMsg("Карыч", `КАКАЯ ЕЩЁ "${word.toUpperCase()}"?! МОЙ МОЗГ ТАКОГО НЕ ПРИНИМАЕТ!`, "bot-msg");
    }

    input.value = "";


    setTimeout(botLogic, 1000);
}

function botLogic() {
  
    const losyashWord = vocabulary.sort((a, b) => b.length - a.length)[Math.floor(Math.random() * 3)];
    addMsg("Лосяш", `Хм... Пожалуй, отвечу вам: <b>${losyashWord.toUpperCase()}</b>. Это из раздела высшей лингвистики!`, "bot-msg");

    // 2. Стратегия Карыча: отвечает через 1.5 сек коротким классическим словом
    setTimeout(() => {
        const shortWords = vocabulary.filter(w => w.length <= 6);
        const karychWord = shortWords[Math.floor(Math.random() * shortWords.length)];
        addMsg("Карыч", `А я попроще... <b>${karychWord.toUpperCase()}</b>. И не спорьте!`, "bot-msg");
    }, 1500);
}
