const canvas = document.getElementById("gameCanvas");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;

canvas.height = window.innerHeight;


// APPLICATION STAGE
// Defining objects, appearance, and behavior

const player = {
    x: 100,
    y: 500,
    width: 60,
    height: 60,
    color: "blue",
    speed: 7
};

// Multiple enemies
const enemies = [];

for(let i = 0; i < 5; i++){

    enemies.push({

        x: Math.random() * canvas.width,

        y: Math.random() * -canvas.height,

        radius: 30,

        color: "red",

        speed: 2 + Math.random() * 3
    });
}

let score = 0;


// PLAYER MOVEMENT
// GEOMETRY STAGE
// Transforming object positions

window.addEventListener("keydown", function(e){

    if(e.key === "ArrowRight"){

        player.x += player.speed;
    }

    if(e.key === "ArrowLeft"){

        player.x -= player.speed;
    }

    if(e.key === "ArrowUp"){

        player.y -= player.speed;
    }

    if(e.key === "ArrowDown"){

        player.y += player.speed;
    }

});

// DRAW PLAYER

function drawPlayer(){

    ctx.fillStyle = player.color;

    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );
}


// DRAW ENEMY

function drawEnemies(){

    enemies.forEach(function(enemy){

        ctx.beginPath();

        ctx.arc(
            enemy.x,
            enemy.y,
            enemy.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = enemy.color;

        ctx.fill();
    });
}


// DRAW SCORE

function drawScore(){

    ctx.fillStyle = "black";

    ctx.font = "30px Arial";

    ctx.fillText("Score: " + score, 20, 40);
}


// COLLISION DETECTION

function checkCollision(){

    enemies.forEach(function(enemy){

        let dx = player.x + player.width/2 - enemy.x;

        let dy = player.y + player.height/2 - enemy.y;

        let distance = Math.sqrt(dx * dx + dy * dy);

        if(distance < enemy.radius + player.width/2){

            hitSound.play();

            alert("Game Over! Final Score: " + score);

            document.location.reload();
        }
    });
}


// MAIN ANIMATION LOOP

function animate(){

    // RASTERIZATION STAGE
    // Rendering pixels to screen

    ctx.clearRect(0, 0, canvas.width, canvas.height);


    // Background gradient
    let gradient = ctx.createLinearGradient(
        0,
        0,
        0,
        canvas.height
    );

    gradient.addColorStop(0, "#87CEEB");

    gradient.addColorStop(1, "#FFFFFF");

    ctx.fillStyle = gradient;

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // Shadow effect
    ctx.shadowColor = "black";

    ctx.shadowBlur = 10;


    // Draw objects
    drawPlayer();

    drawEnemies();

    drawScore();


    // GEOMETRY STAGE
    // Enemy movement transformation

    // Move enemies
    enemies.forEach(function(enemy){

       // GEOMETRY STAGE:
       // Enemy position transformations

       enemy.y += enemy.speed;

       // Reset enemy
        if(enemy.y > canvas.height){

            enemy.y = -50;

            enemy.x = Math.random() * canvas.width;

            score++;

            enemy.speed += 0.1;
        }
    });


    // Collision
    checkCollision();


    // Keep animation running
    requestAnimationFrame(animate);
}


// Start game
animate();