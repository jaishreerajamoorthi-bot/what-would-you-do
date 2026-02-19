window.addEventListener("DOMContentLoaded", function () {

  const bgm = document.getElementById("bgm");
  const clickSound = document.getElementById("clickSound");
  const correctSound = document.getElementById("correctSound");
  const wrongSound = document.getElementById("wrongSound");

  // ===============================
  // CONTINUE BGM IF STARTED
  // ===============================
  if (localStorage.getItem("bgmPlaying") === "true") {
    if (bgm) {
      bgm.volume = 0.3;
      bgm.play().catch(err => console.log("BGM blocked:", err));
    }
  }

  // ===============================
  // START BUTTON HANDLER
  // ===============================
  const startBtn = document.getElementById("startBtn");

  if (startBtn) {
    startBtn.addEventListener("click", function () {

      if (clickSound) {
        clickSound.currentTime = 0;
        clickSound.play();
      }

      localStorage.setItem("bgmPlaying", "true");

      if (bgm) {
        bgm.volume = 0.3;
        bgm.play();
      }

      setTimeout(() => {
        window.location.href = "page2 instadm.html";
      }, 300);

    });
  }

  // ===============================
  // CLICK SOUND FOR OTHER BUTTONS
  // ===============================
  document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function () {

      if (clickSound) {
        clickSound.currentTime = 0;
        clickSound.play();
      }

      if (button.dataset.correct !== undefined) {

        document.querySelectorAll(".btn").forEach(btn => btn.disabled = true);

        if (button.dataset.correct === "true") {
          button.classList.add("correct");
          if (correctSound) correctSound.play();
        } else {
          button.classList.add("wrong");
          if (wrongSound) wrongSound.play();

          document.querySelectorAll(".btn").forEach(btn => {
            if (btn.dataset.correct === "true") {
              btn.classList.add("correct");
            }
          });
        }
      }

    });

  });

});
