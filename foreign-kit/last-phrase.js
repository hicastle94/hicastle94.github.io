const phrases = document.querySelector("main");
let lastPhrase;

phrases.addEventListener("click", (event) => {
  const phrase = event.target.closest(".phrase");
  if (!phrase || phrase === lastPhrase) return;

  lastPhrase?.classList.remove("phrase-last-tapped");
  phrase.classList.add("phrase-last-tapped");
  lastPhrase = phrase;
});
