let password = "";
let showRamsay = false;
let wrongAttempts = 0;
let hasMustard = false;
let appliedMustard = false;

const Ramsaydialogue = [
  "FINALLY! You stupid donkey! What took you so long?!",
  "I've been waiting here for ages! Now, where's my burger?",
  "I swear, if you've managed to mess up a simple burger...",
  "Oh, whatever. Let's see what you've got.",
  "Hmm... The presentation is actually not terrible.",
  "Well, well... Maybe you're not completely useless after all.",
  "Wait a second...",
  "WHAT THE HELL IS THAT TASTE?!",
  "OH MY GOD! IS THAT MUSTARD?!",
];

const dialogue = [
  "I need to find the mustard...",
  "Ramsay said he keeps it somewhere in his closet.",
  "Apparently, it's locked inside a safe and has a 4 digit code. Of course it is.",
  "The code is supposed to be backwards. Whatever that means.",
  "I need to figure out the combination and get that mustard.",
];
const noMustard = ["I need to apply the mustard onto the burger!"];
let dialogueIndex = 0;
let curDialogue;
curDialogue = dialogue;

function showCalenderModal() {
  document.getElementById("CalenderModal").style.display = "flex";
}

function hideCalenderModal() {
  document.getElementById("CalenderModal").style.display = "none";
}

function showOpenSafemodal() {
  document.getElementById("SafeopenModal").style.display = "flex";
}
function CollectMustard() {
  hideOpenSafemodal();
  hasMustard = true;
}
function hideOpenSafemodal() {
  document.getElementById("SafeopenModal").style.display = "none";
  showRamsay = true;
}

function SwitchtoCloset() {
  document.body.style.backgroundImage = "url('Images/Closet.jpg')";
  ToggleImages();

  const sound = new Audio("Sounds/DoorOpening.mp3");
  sound.play();
}

function safePin() {
  document.getElementById("safeModal").style.display = "flex";
}

function hideSafeModal() {
  document.getElementById("safeModal").style.display = "none";
}

function ToggleImages() {
  document.getElementById("calender").classList.toggle("hidden");
  document.getElementById("door").classList.toggle("hidden");
  document.getElementById("safe").classList.toggle("hidden");
  document.getElementById("arrow").classList.toggle("hidden");
}

function SwitchtoKitchen() {
  if (hasMustard && !appliedMustard) {
    dialogueIndex = 0;
    curDialogue = noMustard;

    document.querySelector(".bottom").style.display = "flex";

    document.getElementById("dialogue-name").textContent = "You";

    document.getElementById("dialogue-text").textContent = curDialogue[0];
    return;
  }
  document.body.style.backgroundImage = "url('Images/Kitchen.jpeg')";

  if (showRamsay) {
    document.getElementById("ramsay").classList.remove("hidden");
  }

  ToggleImages();
}
function burgerClick() {
  if (hasMustard) {
    appliedMustard = true;
    document.getElementById("BurgsMustard").src = "Images/burgswithMustard.png";
  }
}
function buttonClick(input) {
  const sound = new Audio("Sounds/Click.mp3");
  sound.play();

  password += input.toString();

  if (password.length >= 4) {
    if (password.slice(-4) == "0350") {
      const sound2 = new Audio("Sounds/open.mp3");
      sound2.play();

      hideSafeModal();
      showOpenSafemodal();
    } else {
      const sound2 = new Audio("Sounds/wrong.mp3");
      wrongAttempts++;
      sound2.play();
      password = "";
    }
  }

  if (wrongAttempts == 2) {
    document.getElementById("jumpscare").style.display = "flex";

    setTimeout(function () {
      const url = new URL(window.location.href);
      url.searchParams.set("reload", Date.now());
      window.location.replace(url.toString());
    }, 2000);
  }
}

function ProgressDialogue() {
  dialogueIndex++;

  if (dialogueIndex < curDialogue.length) {
    document.getElementById("dialogue-text").textContent =
      curDialogue[dialogueIndex];
  } else {
    if (curDialogue == Ramsaydialogue) {
      document.getElementById("ramsayimage").src = "Images/Dead.png";

      setTimeout(function () {
        document.getElementById("Endgame").style.display = "flex";
      }, 2000);
    }

    document.querySelector(".bottom").style.display = "none";
  }

  if (curDialogue == Ramsaydialogue) {
    document.getElementById("dialogue-name").textContent = "Gordon Ramsay";
  } else {
    document.getElementById("dialogue-name").textContent = "You";
  }
}

function RamsayDialogue() {
  dialogueIndex = 0;
  curDialogue = Ramsaydialogue;

  document.querySelector(".bottom").style.display = "flex";

  document.getElementById("dialogue-name").textContent = "Gordon Ramsay";

  document.getElementById("dialogue-text").textContent = curDialogue[0];
  document.getElementById("BurgsMustard").classList.add("hidden");
}
