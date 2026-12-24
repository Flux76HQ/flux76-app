// Zero Alibi page: messages that keep arriving on the locked phone, and the
// voicemail player. Without JavaScript all messages and the full text just show.
(() => {
  const phone = document.querySelector(".za-phone");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (phone && !reduced) {
    const date = phone.querySelector(".za-phone-date");
    const time = phone.querySelector(".za-phone-time");
    // The newest message is on top in the page, so the oldest arrives first.
    const notes = [...phone.querySelectorAll(".za-notes li")].reverse();
    notes.forEach((note) => { note.hidden = true; });
    date.textContent = notes[0].dataset.date;
    time.textContent = notes[0].querySelector("time").textContent;

    const show = (index) => {
      const note = notes[index];
      if (!note) {
        return;
      }
      note.hidden = false;
      note.classList.add("is-new");
      time.textContent = note.querySelector("time").textContent;
      date.textContent = note.dataset.date;
      phone.classList.add("is-buzzing");
      setTimeout(() => phone.classList.remove("is-buzzing"), 450);
      setTimeout(() => show(index + 1), 1700);
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        setTimeout(() => show(0), 700);
      }
    }, { threshold: 0.25 });
    observer.observe(phone);
  }

  const voicemail = document.querySelector("[data-voicemail]");
  if (!voicemail) {
    return;
  }

  const audio = voicemail.querySelector("audio");
  const button = voicemail.querySelector(".za-play");
  const output = voicemail.querySelector("output");
  const bars = [...voicemail.querySelectorAll(".za-wave i")];
  const lines = [...voicemail.querySelectorAll("[data-start]")];
  const duration = Number(voicemail.dataset.voicemail);
  const clock = (seconds) => `0:${String(Math.floor(seconds)).padStart(2, "0")}`;
  let frame = 0;

  const paint = () => {
    const now = audio.currentTime;
    bars.forEach((bar, index) => bar.classList.toggle("is-played", now > 0 && index / bars.length <= now / duration));
    lines.forEach((line) => line.classList.toggle("is-spoken", now >= Number(line.dataset.start)));
    output.textContent = clock(now > 0 ? now : duration);
  };
  const loop = () => {
    paint();
    frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    button.setAttribute("aria-pressed", "false");
  };

  button.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(stop);
    } else {
      audio.pause();
    }
  });
  audio.addEventListener("play", () => {
    button.setAttribute("aria-pressed", "true");
    voicemail.classList.add("is-playing");
    cancelAnimationFrame(frame);
    loop();
  });
  audio.addEventListener("pause", stop);
  audio.addEventListener("ended", () => {
    stop();
    audio.currentTime = 0;
    voicemail.classList.remove("is-playing");
    paint();
  });
})();
