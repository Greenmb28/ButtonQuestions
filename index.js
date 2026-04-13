let musicName = [
  "Yes, blinding lights was the numnber 1 spot on the 2020 billboards that year!",
  "No, that waws the number 4th stop",
  "No, that was the number 6th stop",
  "No, that was the number 11th spot",
];
let musicNumber = 0;

document.querySelectorAll(".which_music").forEach((e) => {
  addEventListener("click", (e) => {
    let musicNumber = e.target.attributes.choice.value;
    document.querySelector("#music").textContent = musicName[musicNumber];
  });
});

document.querySelector("#billie_songs").addEventListener("click", (e) => {
  console.log("check buttons");
  let check_buttons = document.querySelectorAll(".billie");
  let correct_buttons = document.querySelectorAll("[correct]");
  let checked_buttons = document.querySelectorAll(
    "input[type=checkbox]:checked"
  );
  if (checked_buttons.length > 3) {
    document.querySelector("#correct_billie_songs").textContent =
      "Hey, you can only pick 3!";
    return false;
  }

  console.log("checked buttons", checked_buttons);
  let score = 0;
  for (let i = 0; i < correct_buttons.length; i++) {
    for (let j = 0; j < checked_buttons.length; j++)
      if (correct_buttons[i] === checked_buttons[j]) score += 1;
  }
  document.querySelector(
    "#correct_billie_songs"
  ).textContent = `Correct ${score}/3. The songs Lovely, Chihiro, and Blue are all Billie Eilish songs!`;
});


document.querySelector("#which_artist").addEventListener("click", (e) => {
  let selectedartist = document.querySelector("input[type=radio]:checked");
  if (selectedartist.id === "taylor")
    document.querySelector("#correct_artists").textContent =
      "Yes, Taylor Swift was the number 1 performer in 2025";
  else {
    let artName =
      selectedartist.id[0].toUpperCase() + selectedartist.id.substring(1);
    document.querySelector(
      "#correct_artists"
    ).textContent = `No, ${artName} was a runner up, Taylor Swift was the number 1 performer`;
  }
});