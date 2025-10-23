const jokes = [
  "Why do programmers prefer dark mode? Because light attracts bugs.",
  "Why did the math book look sad? Because it had too many problems.",
  "I would tell you a joke about UDP, but you might not get it.",
  "Why don’t skeletons fight each other? They don’t have the guts.",
  "Why did the scarecrow win an award? Because he was outstanding in his field."
];

const generateBtn = document.getElementById('generate');
const jokeEl = document.getElementById('joke');

generateBtn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * jokes.length);
  jokeEl.textContent = jokes[randomIndex];
});
