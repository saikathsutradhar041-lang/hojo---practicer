
function showMessage() {

    let excuses = [
        "My WiFi suddenly disappeared!",
        "My dog ate my assignment!",
        "My laptop needed emotional support!",
        "I was fighting with mathematics!"
    ];

    let randomIndex = Math.floor(
        Math.random() * excuses.length
    );

    document.getElementById("message").innerText =
        excuses[randomIndex];
}
