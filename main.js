const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

canvas.maxHeight = canvas.height;

const start = performance.now();

let config = {
	numBalls: Math.min(canvas.width, 2000),
	background: "#6e9eeb",
	particles: "white",
	xmas: false
};

const params = new URL(document.location).searchParams;
config.numBalls   = Number(params.get("p")) || config.numBalls;
config.background = params.get("bg")		?? config.background;
config.particles  = params.get("pc")		?? config.particles;

if (new Date().getMonth() === 11 && !params.has("xmas")) {
	params.set("xmas", "true");
	window.history.replaceState({}, "", `?${params}`);
}

config.xmas = params.get("xmas") == "true";
if (config.xmas) {
	config.background = "#C8102E"
	const style = document.createElement("style");
	style.textContent = `
	    a {
	        color: #2e8b57;
	        font-weight: bold;
	    }

	    a:visited {
	        color: #1b5e20;
	    }

	    a:hover {
	        color: #66bb6a;
	    }

	    a:active {
	        color: #a5d6a7;
	    }
	`;
	document.head.appendChild(style);
}

let particles = [];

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
    canvas.maxHeight = Math.max(canvas.maxHeight, window.innerHeight);
});

class Particle {
    constructor(x,y){
        this.x = x;
        this.y = y;
        this.xVel = Math.random() * 1 -0.5;
        this.yVel = Math.random() * 1 -0.5;
        this.phase = Math.random() * Math.PI * 2;
        this.radius = 4;
        if (config.xmas) {this.radius = Math.random() * 3 + 2;}
    }

    update(time) {
    	if (config.xmas) {this.updateXmas(time); return;}
    	
		if (Math.abs(this.xVel) > 0.5){this.xVel *= 0.95}
		if (Math.abs(this.yVel) > 0.5){this.yVel *= 0.95}

        this.x += this.xVel;
        this.y += this.yVel;

        if (this.x < 0 || this.x > canvas.width) {this.xVel *= -1}
        if (this.y < 0 || this.y > canvas.height) {this.yVel *= -1}
    }

	updateXmas(time) {
		// if (Math.abs(this.xVel) > 0.2){this.xVel *= 0.95}
		// if (Math.abs(this.yVel) > 0.5){this.yVel *= 0.95}
		
		this.x += Math.sin(time + this.phase) // + this.xVel;

        // this.x += this.xVel;
        this.yVel = 0.5;
        this.y += this.yVel;

        if (this.y > canvas.maxHeight + this.radius) {
        	this.y = -5
        }
	}

    draw(){
        ctx.fillStyle = config.particles;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0,Math.PI * 2);
        ctx.fill();
    }
    
	push(deltaX, deltaY, distance){
		this.xVel += (deltaX / distance) *2
		this.yVel += (deltaY / distance) *2
	}
}

function init() {
	

    for (let i = 0; i < config.numBalls; i++) {
        particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height));
    }
}

function update(){
	const time = (performance.now() - start) / 1000;
    ctx.fillStyle = config.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    particles.forEach(particle => {
        particle.update(time);
        particle.draw();
    })

    requestAnimationFrame(update);
}
init();
update();
