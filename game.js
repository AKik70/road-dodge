let left = false;
let right = false;

let body;
let wheel1;
let wheel2;
let wheel3;
let wheel4;

let hole;
let hole2;
let hole3;
let coin;
let sco;

let po = 0;
let dx = 0;
let max = 5;
let speedprog = 0;

let hArr = [];
let roArr = [];
let tArr = [];

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let gameOver = false;

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function main() {
    home();

    document.addEventListener("keydown", push);
    document.addEventListener("keyup", release);

    setInterval(updSc, 100);

    console.log("CONTROLS:");
    console.log("Left and Right Arrow Keys to Move");
    console.log("SPACEBAR while moving to dash");

    requestAnimationFrame(gameLoop);
}

function home() {
    initTick();
    initShip();
    potHoles();
    coins();
}

function initShip() {
    body = {
        x: canvas.width / 2 - 12,
        y: canvas.height - 40,
        width: 22,
        height: 30,
        color: "#dd6f30"
    };

    wheel1 = {
        x: canvas.width / 2 - 21,
        y: canvas.height - 19,
        width: 9,
        height: 15,
        color: "gray"
    };

    wheel2 = {
        x: canvas.width / 2 + 10,
        y: canvas.height - 19,
        width: 9,
        height: 15,
        color: "gray"
    };

    wheel3 = {
        x: canvas.width / 2 - 21,
        y: canvas.height - 47.5,
        width: 9,
        height: 15,
        color: "gray"
    };

    wheel4 = {
        x: canvas.width / 2 + 10,
        y: canvas.height - 47.5,
        width: 9,
        height: 15,
        color: "gray"
    };

    roArr.push(body);
    roArr.push(wheel1);
    roArr.push(wheel2);
    roArr.push(wheel3);
    roArr.push(wheel4);
}

function initTick() {
    for (let i = 0; i < 8; i++) {
        let tick = {
            x: canvas.width / 2 - 7.5,
            y: i * 64,
            width: 15,
            height: 32,
            color: "yellow"
        };

        tArr.push(tick);
    }
}

function potHoles() {
    hole = {
        x: randomInt(50, 150),
        y: -50,
        radius: 50,
        color: "#333232"
    };

    hole2 = {
        x: randomInt(250, 350),
        y: randomInt(-190, -165),
        radius: 50,
        color: "#333232"
    };

    hole3 = {
        x: randomInt(150, 250),
        y: randomInt(-350, -250),
        radius: 50,
        color: "#333232"
    };

    hArr.push(hole);
    hArr.push(hole2);
    hArr.push(hole3);
}

function coins() {
    coin = {
        x: randomInt(0, canvas.width),
        y: -100,
        radius: 10,
        color: "#cf4242"
    };
}

function run() {
    if (left && !right) {
        dx -= 1;

        if (dx < -max) {
            dx = -max;
        }

    } else if (right && !left) {
        dx += 1;

        if (dx > max) {
            dx = max;
        }

    } else {
        if (dx > 0) {
            dx = Math.max(0, dx - 1);
        } else if (dx < 0) {
            dx = Math.min(0, dx + 1);
        }
    }

    for (let i = 0; i < roArr.length; i++) {
        roArr[i].x += dx;
    }

    hole.y += 5 + speedprog;
    hole2.y += 5 + speedprog;
    hole3.y += 5 + speedprog;

    if (hole.y - hole.radius > canvas.height) {
        hole.x = randomInt(50, 150);
        hole.y = -50;
    }

    if (hole2.y - hole2.radius > canvas.height) {
        hole2.x = randomInt(250, 350);
        hole2.y = -50;
    }

    if (hole3.y - hole3.radius > canvas.height) {
        hole3.x = randomInt(150, 250);
        hole3.y = -50;
    }

    coin.y += 5 + speedprog;

    if (coin.y - coin.radius > canvas.height) {
        coin.x = randomInt(0, canvas.width);
        coin.y = -10;
    }

    coll();

    speedprog += 0.005;
}

function moveTick() {
    for (let i = 0; i < tArr.length; i++) {
        tArr[i].y += 5 + speedprog;

        if (tArr[i].y > canvas.height) {
            tArr[i].y = -40;
        }
    }
}

function push(e) {
    if (e.key === "ArrowLeft") {
        left = true;
        e.preventDefault();

    } else if (e.key === "ArrowRight") {
        right = true;
        e.preventDefault();

    } else if (e.code === "Space") {
        e.preventDefault();

        if (left && !right) {
            for (let i = 0; i < roArr.length; i++) {
                roArr[i].x -= 75;
            }

        } else if (right && !left) {
            for (let i = 0; i < roArr.length; i++) {
                roArr[i].x += 75;
            }
        }
    }
}

function release(e) {
    if (e.key === "ArrowLeft") {
        left = false;

    } else if (e.key === "ArrowRight") {
        right = false;
    }
}

function coll() {
    for (let i = 0; i < hArr.length; i++) {
        let pole = hArr[i];

        let x1 = pole.x;
        let y1 = pole.y;
        let rad = pole.radius;

        for (let p = 0; p < roArr.length; p++) {
            let comp = roArr[p];

            let cx = Math.max(
                comp.x,
                Math.min(x1, comp.x + comp.width)
            );

            let cy = Math.max(
                comp.y,
                Math.min(y1, comp.y + comp.height)
            );

            let xd = x1 - cx;
            let yd = y1 - cy;

            let d = Math.sqrt(xd * xd + yd * yd);

            if (d < rad) {
                endGame();
                return;
            }
        }
    }

    let x2 = coin.x;
    let y2 = coin.y;
    let rad2 = coin.radius;

    for (let p = 0; p < roArr.length; p++) {
        let comp = roArr[p];

        let cx2 = Math.max(
            comp.x,
            Math.min(x2, comp.x + comp.width)
        );

        let cy2 = Math.max(
            comp.y,
            Math.min(y2, comp.y + comp.height)
        );

        let xd2 = x2 - cx2;
        let yd2 = y2 - cy2;

        let d2 = Math.sqrt(xd2 * xd2 + yd2 * yd2);

        if (d2 < rad2) {
            po += 100;

            coin.x = randomInt(0, canvas.width);
            coin.y = -100;

            return;
        }
    }
}

function updSc() {
    if (!gameOver) {
        po++;
    }
}

function drawRect(obj) {
    ctx.fillStyle = obj.color;

    ctx.fillRect(
        obj.x,
        obj.y,
        obj.width,
        obj.height
    );
}

function drawCircle(obj) {
    ctx.fillStyle = obj.color;

    ctx.beginPath();

    ctx.arc(
        obj.x,
        obj.y,
        obj.radius,
        0,
        Math.PI * 2
    );

    ctx.fill();
}

function draw() {
    ctx.fillStyle = "#A9A9A9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < tArr.length; i++) {
        drawRect(tArr[i]);
    }

    for (let i = 0; i < roArr.length; i++) {
        drawRect(roArr[i]);
    }

    for (let i = 0; i < hArr.length; i++) {
        drawCircle(hArr[i]);
    }

    drawCircle(coin);

    ctx.fillStyle = "black";
    ctx.font = "17px Arial";
    ctx.textAlign = "left";

    ctx.fillText(
        po,
        5,
        canvas.height - 5
    );

    if (gameOver) {
        ctx.fillStyle = "red";
        ctx.font = "30px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "You lost!",
            canvas.width / 2,
            canvas.height / 2
        );

        ctx.textAlign = "left";
    }
}

function endGame() {
    gameOver = true;
}

function gameLoop() {
    if (!gameOver) {
        run();
        moveTick();
    }

    draw();

    if (!gameOver) {
        requestAnimationFrame(gameLoop);
    }
}

main();
