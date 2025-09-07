function reveal() {
    const canvas = document.getElementById("overlay");
    const ctx = canvas.getContext("2d");

    const encoded = "ZmxhZ3t3ZWJfcGFnZV9yZXN0b3JhdGlvbn0=";
    const decoded = atob(encoded);

    ctx.font = "bold 36px Arial";
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.fillText(decoded, 150, 100);
}
