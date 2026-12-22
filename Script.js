document.addEventListener("DOMContentLoaded", function () {

    // Create elegant floating gold particles
    const particleContainers = document.querySelectorAll(".gold-particles");

    particleContainers.forEach(function (container) {

        for (let i = 0; i < 35; i++) {

            const particle = document.createElement("span");

            particle.classList.add("particle");

            particle.style.left = Math.random() * 100 + "%";
            particle.style.top = Math.random() * 100 + "%";

            particle.style.animationDelay =
                Math.random() * 6 + "s";

            particle.style.animationDuration =
                (4 + Math.random() * 5) + "s";

            container.appendChild(particle);
        }

    });

});
