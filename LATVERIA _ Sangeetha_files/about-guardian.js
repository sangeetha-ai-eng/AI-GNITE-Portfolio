(() => {
    const guardian = document.getElementById("aboutGuardian");
    if (!guardian) return;
    const face = guardian.querySelector(".guardian-face");
    guardian.addEventListener("pointermove", (event) => {
        const rect = guardian.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        face.style.transform = `translateY(-5px) rotateY(${x * 16}deg) rotateX(${-y * 12}deg) scale(1.035)`;
        guardian.style.background = `radial-gradient(ellipse at ${50 + x * 30}% ${50 + y * 30}%, rgba(0,255,156,.2), transparent 68%)`;
    });
    guardian.addEventListener("pointerleave", () => {
        face.style.transform = "";
        guardian.style.background = "";
    });
})();
