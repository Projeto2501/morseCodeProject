//Morse Code Dictionary
//Dicionário de código morse
const morseCode = {
  A: ".-",
  B: "-...",
  C: "-.-.",
  D: "-..",
  E: ".",
  F: "..-.",
  G: "--.",
  H: "....",
  I: "..",
  J: ".---",
  K: "-.-",
  L: ".-..",
  M: "--",
  N: "-.",
  O: "---",
  P: ".--.",
  Q: "--.-",
  R: ".-.",
  S: "...",
  T: "-",
  U: "..-",
  V: "...-",
  W: ".--",
  X: "-..-",
  Y: "-.--",
  Z: "--..",
  0: "-----",
  1: ".----",
  2: "..---",
  3: "...--",
  4: "....-",
  5: ".....",
  6: "-....",
  7: "--...",
  8: "---..",
  9: "----.",
  ".": ".-.-.-",
  ",": "--..--",
  "?": "..--..",
  "'": ".----.",
  "!": "-.-.--",
  "/": "-..-.",
  "(": "-.--.",
  ")": "-.--.-",
  "&": ".-...",
  ":": "---...",
  ";": "-.-.-.",
  "=": "-...-",
  "+": ".-.-.",
  "-": "-....-",
  _: "..--.-",
  '"': ".-..-.",
  $: "...-..-",
  "@": ".--.-.",
  " ": "/",
};

//Reverse the morse code dictionary to get a lookup for morse code to letters and numbers.
//Inverta o dicionário de código Morse para obter uma tabela de consulta de código Morse para letras e números.


//Interessante, mas confuso. REVER
const reverserMorseCode = {};
for (const key in morseCode) {
    if (morseCode.hasOwnProperty(key)) {
        reverserMorseCode[morseCode[key]] = key;
    }
}

const inputField = document.getElementById('input');
const translateButton = document.getElementById('translate');
const outputField = document.getElementById('output');

translateButton.addEventListener('click', () => {
    const inputText = inputField.value.trim().toUpperCase();
    if(inputText === ''){
        outputField.textContent = 'Nada digitado';
        return;
    }

    if(inputText.includes(".")) {
        // Morse → Texto
        const morseWords = inputText.split("/");
        const translateWords = morseWords.map((morseWord) => {
            const morseChars = morseWord.trim().split(" ");
            return morseChars
                .map((morseChar) => reverserMorseCode[morseChar] || morseChar)
                .join("");
        });
        outputField.textContent = translateWords.join(" ");
    } else {
        // Texto → Morse
        const words = inputText.split(" ");
        const translateWords = words.map((word) => {
            const chars = word.split("");
            const morseChars = chars.map((char) => morseCode[char] || char);
            return morseChars.join(" ");
        });
        outputField.textContent = translateWords.join(" / ");
    }
});