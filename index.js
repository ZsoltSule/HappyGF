document.addEventListener("DOMContentLoaded", () => {

  const noBtn = document.getElementById("noBtn");
  const yesBtn = document.getElementById("yesBtn");
  const buttons = document.getElementById("buttons");
  const question = document.getElementById("question");
  const progressFill = document.getElementById("progressFill");

  const choicesContainer = document.getElementById("choicesContainer");
  const choices1 = document.getElementById("choices1");
  const choices2 = document.getElementById("choices2");
  const result1 = document.getElementById("result1");
  const result2 = document.getElementById("result2");

  let happiness = 0;

  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 200;
    const y = Math.random() * 150;
    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  });

  yesBtn.addEventListener("click", () => {
    buttons.style.display = "none";
    question.style.display = "none";
    choicesContainer.style.display = "block";
    choices1.style.display = "block";
  });

  document.querySelectorAll(".choice-img").forEach(img => {
    img.addEventListener("click", () => {
      result1.innerHTML = "";
      const h1 = document.createElement("h1");

      if (img.dataset.choice === "bad") {
        h1.textContent = "Bad choice 😢";
        h1.style.color = "red";
      } else {
        h1.textContent = "Great choice 😄💖";
        h1.style.color = "green";
      }

      result1.appendChild(h1);

      document.querySelectorAll(".choice-img").forEach(i => {
        i.style.pointerEvents = "none";
        i.style.opacity = i === img ? 1 : 0.5;
      });

      happiness += 50;
      if (happiness > 100) happiness = 100;
      progressFill.style.width = happiness + "%";

      setTimeout(() => {
        choices1.style.display = "none";
        choices2.style.display = "block";
      }, 1000);
    });
  });

  document.querySelectorAll(".choice2-img").forEach(img => {
    img.addEventListener("click", () => {
      result2.innerHTML = "";
      const h1 = document.createElement("h1");
      h1.textContent = "Great choice 😄💖";
      h1.style.color = "green";
      result2.appendChild(h1);

      document.querySelectorAll(".choice2-img").forEach(i => {
        i.style.pointerEvents = "none";
        i.style.opacity = i === img ? 1 : 0.5;
      });

      happiness = 100;
      progressFill.style.width = happiness + "%";

    setTimeout(() => {
    choicesContainer.style.display = "none";
    document.querySelector(".center-wrapper").innerHTML = `<img src="pics/beba6.jpg" height="300">`;
    question.textContent = "Beba is super happy! 😄💖";

    const finalText = document.createElement("h2");
    finalText.textContent = "Sad Beba is now very happy Beba 😄💖";
    finalText.style.textAlign = "center";
    finalText.style.marginTop = "20px";
    document.body.appendChild(finalText);
    }, 1000);
    });
  });

});
