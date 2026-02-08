const images = document.querySelectorAll(".slides img");
let currentIndex = 0;

function updateSlides() {
  images.forEach((img, index) => {
    img.className = "";

    if (index === currentIndex) {
      img.classList.add("active");
    } else if (index === (currentIndex - 1 + images.length) % images.length) {
      img.classList.add("left");
    } else if (index === (currentIndex + 1) % images.length) {
      img.classList.add("right");
    }
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % images.length;
  updateSlides();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateSlides();
}

updateSlides();


const noButton = document.querySelectorAll(".dugmad")[1];

noButton.style.position = "absolute";

let x = noButton.offsetLeft;
let y = noButton.offsetTop;

function moveButton() {
    const moveRange = 220;

    let deltaX = (Math.random() - 0.5) * moveRange;
    let deltaY = (Math.random() - 0.5) * moveRange;

    let newX = x + deltaX;
    let newY = y + deltaY;

    const minX = 10;
    const minY = 10;
    const maxX = window.innerWidth - noButton.offsetWidth - 10;
    const maxY = window.innerHeight - noButton.offsetHeight - 10;

    newX = Math.max(minX, Math.min(maxX, newX));
    newY = Math.max(minY, Math.min(maxY, newY));

    noButton.style.left = newX + "px";
    noButton.style.top = newY + "px";

    x = newX;
    y = newY;
}

noButton.addEventListener("mouseenter", moveButton);
noButton.addEventListener("mousemove", moveButton);

const yesBtn = document.getElementById("yesBtn");
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

yesBtn.addEventListener("click", () => {
    alert("ZNAOOO SAM!!! ❤️\n VOLIM TE SRCKE!!!! 💖");
    launchFireworks();
});

let particles = [];

function launchFireworks() {
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            explode(
                Math.random() * canvas.width,
                Math.random() * canvas.height * 0.7
            );
        }, i * 300);
    }
    animate();
}

function explode(x, y) {
    for (let i = 0; i < 180; i++) {
        particles.push({
            x,
            y,
            radius: Math.random() * 3 + 1,
            color: `hsl(${Math.random() * 360}, 100%, 60%)`,
            vx: (Math.random() - 0.5) * 12,
            vy: (Math.random() - 0.5) * 12,
            gravity: 0.08,
            life: 120
        });
    }
}

function animate() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.life--;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    });

    if (particles.length > 0) {
        requestAnimationFrame(animate);
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}