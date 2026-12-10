const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let colors = {background: "#6e9eeb", particles: "white"}

document.addEventListener("mousemove", (e) => {
    particles.forEach(particle => {
		const deltaX = particle.x - e.clientX;
		const deltaY = particle.y - e.clientY;
		const distance = Math.hypot(deltaX, deltaY);
		if (distance > 0 && distance < 50){
			particle.push(deltaX, deltaY, distance);
		}
	})
})

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Particle {
    constructor(x,y){
        this.x = x;
        this.y = y;
        this.xVel = Math.random() * 1 -0.5;
        this.yVel = Math.random() * 1 -0.5;
    }

    update(){
	if (Math.abs(this.xVel) > 0.5){this.xVel *= 0.95}
	if (Math.abs(this.yVel) > 0.5){this.yVel *= 0.95}

        this.x += this.xVel;
        this.y += this.yVel;

        if (this.x < 0 || this.x > canvas.width) {this.xVel *= -1}
        if (this.y < 0 || this.y > canvas.height) {this.yVel *= -1}
    }

    draw(){
        ctx.fillStyle = colors.particles;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 4, 0,Math.PI * 2);
        ctx.fill();
    }
	push(deltaX, deltaY, distance){
		this.xVel += (deltaX / distance) *2
		this.yVel += (deltaY / distance) *2
	}
}

function init() {
	const params = new URL(document.location).searchParams;
	colors.background = params.get("bg") ?? colors.background;
	colors.particles  = params.get("pc") ?? colors.particles;
	
	const balls = Number(params.get("p")) || Math.min(canvas.width, 2000);
    for (let i = 0; i < balls; i++) {
        particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height));
    }
}

function update(){
    ctx.fillStyle = colors.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    })

    requestAnimationFrame(update);
}
init()
update()
