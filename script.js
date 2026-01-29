const wordsList = [
  "lorem",
  "ipsum",
  "dolor",
  "sit",
  "amet",
  "consectetur",
  "adipiscing",
  "elit",
  "sed",
  "do",
];

document.getElementById("paragraphs").oninput = function () {
  document.getElementById("paragraphs-val").innerHTML = this.value;
};

document.getElementById("words").oninput = function () {
  document.getElementById("words-val").innerHTML = this.value;
};

document.getElementById("generate-btn").onclick = function () {
  const count = document.getElementById("paragraphs").value;
  const wordsPerPara = document.getElementById("words").value;
  const tag = document.getElementById("tag").value;
  const useHtml = document.getElementById("include-html").value === "yes";

  let result = "";

  for (let i = 0; i < count; i++) {
    let sentence = "";

    for (let j = 0; j < wordsPerPara; j++) {
      let randomWord = wordsList[Math.floor(Math.random() * wordsList.length)];

      if (j === 0) {
        randomWord = randomWord.charAt(0).toUpperCase() + randomWord.slice(1);
      }

      sentence += randomWord + " ";
    }

    sentence = sentence.trim() + ".";

    if (useHtml) {
      let closeTag = tag.replace("<", "</");
      result += tag + sentence + closeTag + "\n\n";
    } else {
      result += sentence + "\n\n";
    }
  }

  document.getElementById("output").value = result;
};
