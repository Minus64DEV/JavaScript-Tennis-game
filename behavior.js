const surf = msurf;
const ctx = surf.getContext("2d");
//###############################################
//####               Variables               ####
//#region####################neww####################
        
//Controls
var right = 0;
var left = 0;
var up0 = 0;
var down0 = 0;
var up1 = 0;
var down1 = 0;
var gps = -1;

//Speeds & acceleration
var grav = 0; //pixel/square(frame)
var paddspeed = parseFloat(document.getElementById("diffchoose").value);

//Flags
var running = false;
var canplay = false;
var canpush = true;
var hidden = false;
var hiddenhtp = false;
var CPUPlayer0 = false
var CPUPlayer1 = false
var snapbg = true;

//Points
points_p1 = 0;
points_p2 = 0;

//Time handler
const tardel = 1000/60
var itter = 0;
var curdel = 0;
var lastim = 0;
var deltim = 0;

//Audiovisual effects
var stella = "ff"
var bgop = 1;
const txt_sq = new FontFace('txtsq', 'url(./Square.ttf)')
var currentaud = 0;
const hit_snd = [new Audio("hit1.wav"),new Audio("hit2.wav")]

var img = [new Image(),new Image()];
var bgw = [1,1];
var bgh = [1,1];
var bgposx = [320, 320];
var bglcolor = "#000000"
var bgrcolor = "#000000"
//#endregion

//###############################################
//####               Functions               ####
//#region########################################

function updatebgpos(){
    bgposx[0] = document.getElementById("bgposget").value  
    bgposx[1] = surf.width-bgposx[0];
}

function change_difficulty(){
    paddspeed = parseInt(document.getElementById("diffchoose").value);
}

function place_meeting(x, y, instances){
    var collided = false
    for (let i = 0; i < instances.length; i++){
        if (x+10 >= instances[i].x && x <= instances[i].x+instances[i].w &&
            y+10 >= instances[i].y && y <= instances[i].y+instances[i].h){
            collided = true
        }
    }
    return collided
}

function resetGame(){
    grav = 0;
    pl[0].x = pl[0].sx
    pl[0].y = pl[0].sy
    pl[0].hspp = pl[0].ihspp;
    pl[0].vspp = 0;
    pl[0].color = "#ffffff"


    ctx.fillStyle = "#ffffff"
    ctx.textAlign = "center"
    ctx.font = "40px squaretxt"
    ctx.fillText("Press Enter to\nstart", surf.width/2, surf.height/2,500)

    padds[0].y = surf.height/2-padds[0].h/2
    
    padds[1].y = surf.height/2-padds[1].h/2
    points_p1 = 0;
    points_p2 = 0;
    running = false;
    repaint()
}

function load_custom_image(urlval){
    try{
        img[0].src=urlval;
    }catch(error){
        img[0].src=""
    }
}

function load_custom_image2(urlval){
    try{
        img[1].src=urlval;
    }catch(error){
        img[1].src=""
    }
}

function repaint(){
    if (snapbg){
        if (bgposx[0]-bgw[0]/2 <= 0){
            bgposx[0] = bgw[0]/2;
        }
        if (bgposx[0] >= surf.width-bgw[0]/2){
            bgposx[0] = surf.width-bgw[0]/2;
        }

        if (bgposx[1]-bgw[1]/2 <= 1){
            bgposx[1] = bgw[1]/2;
        }
        if (bgposx[1] >= surf.width-bgw[1]/2){
            bgposx[1] = surf.width-bgw[1]/2;
        }
    }else{
        bgposx[0] = document.getElementById("bgposget").value
        bgposx[1] = surf.width-bgposx[0]
    }

    if (!running){  
        ctx.fillStyle = bglcolor
        ctx.fillRect(0, 0, surf.width/2, surf.height)
        ctx.fillStyle = bgrcolor
        ctx.fillRect(surf.width/2, 0, surf.width/2, surf.height)
    }else{
        ctx.fillStyle = bglcolor+stella
        ctx.fillRect(0, 0, surf.width/2, surf.height)
        ctx.fillStyle = bgrcolor+stella
        ctx.fillRect(surf.width/2, 0, surf.width/2, surf.height)
    }
    
    ctx.globalAlpha = bgop
    ctx.drawImage(img[1], bgposx[1]-bgw[1]/2, 0, bgw[1], bgh[1]);
    ctx.globalAlpha = 1

    ctx.globalAlpha = bgop
    ctx.drawImage(img[0], bgposx[0]-bgw[0]/2, 0, bgw[0], bgh[0]);
    ctx.globalAlpha = 1

    padds[0].draw_self();
    padds[1].draw_self();
    pl[0].draw_self();

    ctx.fillStyle = padds[0].color;
    ctx.textAlign = "right";
    ctx.font = "40px squaretxt"
    ctx.fillText(points_p1, surf.width/2-10, 40, 640)

    ctx.fillStyle = padds[1].color
    ctx.textAlign = "left"
    ctx.font = "40px squaretxt"
    ctx.fillText(points_p2, surf.width/2+10, 40, 640)
    
    
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(surf.width/2-1, 20, 2, surf.height-40)

    if (!running){
        ctx.textAlign = "center"
        ctx.font = "40px squaretxt"
        ctx.fillText("Press Enter to\nstart", surf.width/2, surf.height/2,500)
    }
}

function hideOptMenu(){
    const opt = document.getElementById("options");
    hidden = !hidden

    if (hidden){
        opt.style.height = "35px"
        document.getElementById("opthide").innerHTML = "Show settings"
    }else{
        opt.style.height = "5cm"
        document.getElementById("opthide").innerHTML = "Hide settings"
    }
}

function hidehtp(){
    const gm = document.getElementById("game_manage");
    hiddenhtp = !hiddenhtp

    if (hiddenhtp){
        gm.style.height = "60px"
        document.getElementById("htphide").innerHTML = "Show how to play"
    }else{
        gm.style.height = "initial"
        document.getElementById("htphide").innerHTML = "hide how to play"
    }
}

/*function change_stella(){
    stella = ((15-document.getElementById('stellaget').value<10)
    ?(String(15-document.getElementById('stellaget').value)):
    ('abcdef'.charAt(5-document.getElementById('stellaget').value)))
    +((15-document.getElementById('stellaget').value<10)
    ?(String(15-document.getElementById('stellaget').value)):
    ('abcdef'.charAt(5-document.getElementById('stellaget').value)))
}//*/

function change_bgop(){
    bgop = document.getElementById('bgopget').value
    repaint();
}

function draw_circle(px, py, rad, quality){
    ctx.beginPath()
    ang = 0; //degrees
    ctx.strokeStyle = "#ffffff"
    ctx.moveTo(px+(rad)+rad*Math.cos(Math.PI/180*90),py+(rad/2)+rad*Math.sin(Math.PI/180*90))
    for (let i = 0; i <= quality; i++){
        var degrad = Math.PI/180*ang
        ctx.lineTo(px+(rad)+rad*Math.cos(degrad),py+(rad/2)+rad*Math.sin(degrad))
        ang += 360/quality;
    }
    ctx.fill()
}

ctx.fillStyle = "#000000"
ctx.fillRect(0, 0, surf.width, surf.height)
//#endregion

//###################################################
//####               Event handler               ####
//#region############################################
window.addEventListener("keydown", (e) => {
    if (e.key == "ArrowLeft") {
        left = 1;
    }
    if (e.key == "ArrowRight") {
        right = 1;
    }
    if (e.key == "ArrowDown") {
        down1 = 1;
    }
    if (e.key == "ArrowUp") {
        up1 = 1;
    }

    if (e.key.toLowerCase() == 's') {
        down0 = 1;
    }
    if (e.key.toLowerCase() == 'w') {
        up0 = 1;
    }

    if (e.key == "z") {
        vspp = -4;
    }

    if (e.key == "Enter") {
        if (!canplay){
            canplay = true;
        }
        if (canpush){
            canpush = false;
            running = !running;

            if (running){
                document.getElementById('WinnerTag').innerHTML = "";
            }
        }
    }
})

window.addEventListener("keyup", (e) => {
    if (e.key == "ArrowLeft") {
        left = 0;
    }
    if (e.key == "ArrowRight") {
        right = 0;
    }
    if (e.key == "ArrowDown") {
        down1 = 0;
    }
    if (e.key == "ArrowUp") {
        up1 = 0;
    }

    if (e.key.toUpperCase() == "S") {
        down0 = 0;
    }
    if (e.key.toUpperCase() == "W") {
        up0 = 0;
    }

    if (e.key == "Enter") {
        canpush = true
    }
})

window.addEventListener("gamepadconnected", (e) => {
    gps = e.gamepad.index
    console.log(gps)
})

img[0].addEventListener("load", () => {
    var getw = img[0].width
    var geth = img[0].height
    var aspect = getw/geth

    bgh[0] =  surf.height;
    bgw[0] = bgh[0]*aspect;
    repaint();
});

img[1].addEventListener("load", () => {
    var getw = img[1].width
    var geth = img[1].height
    var aspect = getw/geth

    bgh[1] =  surf.height;
    bgw[1] = bgh[1]*aspect;
    repaint();
});
//#endregion

//#############################################
//####               Classes               ####
//#region######################################
class ball{
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.sx = x;
        this.sy = y;
        this.hspp = 5
        this.ihspp = this.hspp
        this.vspp = 0;
        this.color = "#ffffff"
    }

    step() {
        this.x += this.hspp //(right-left)*3;

        if (this.x+10 < 0){
            points_p2 ++;
            this.x = this.sx
            this.y = this.sy
            this.hspp = this.ihspp*-Math.sign(this.hspp)
            this.vspp = 0;
            grav = 0;
        }

        if (this.x > surf.width){
            points_p1 ++;
            grav = 0
            this.x = this.sx
            this.y = this.sy
            this.hspp = this.ihspp*-Math.sign(this.hspp)
            this.vspp = 0;
        }

        if (place_meeting(this.x+this.hspp, this.y, padds)){
            while (!place_meeting(this.x+Math.sign(this.hspp), this.y, padds)){
                this.x += Math.sign(this.hspp)
            }
            hit_snd[currentaud].currentTime = 0;
            hit_snd[currentaud].play()

            currentaud++;
            if (currentaud > 1){
                currentaud = 0
                }
            
            if (grav == 0){
                grav = 0.1
            }
            this.hspp *= -1.02
        }
        if (Math.sign(this.hspp) > 0){
            this.color = padds[0].color
        }else{
            this.color = padds[1].color
        }

        this.vspp += grav
        this.y += this.vspp;

        if (this.y > surf.height-10) {
            var r = ((Math.random() * (9 - 5)) + 5)
            this.vspp = -r
            this.y = surf.height-10
            hit_snd[currentaud].currentTime = 0;
            hit_snd[currentaud].play()

            currentaud++;
            if (currentaud > 1){
                currentaud = 0
            }
        }
    }

    draw_self(){
        ctx.fillStyle = this.color
        draw_circle(this.x, this.y, 5, 16)
        //ctx.fillRect(this.x, this.y, 10, 10)
    }
}

class Padd {
    constructor(x, y, w, h, id) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.id = id
        this.color = "#ffffff"
    }

    step() {
        if (gps != -1) {
            right = Math.max(0, navigator.getGamepads()[0].axes[0])
            left = Math.abs(Math.min(0, navigator.getGamepads()[0].axes[0]))
            down1 = Math.max(0, navigator.getGamepads()[0].axes[1])
            up1 = Math.abs(Math.min(0, navigator.getGamepads()[0].axes[1]))
            jump = navigator.getGamepads()[0].buttons[0].pressed
        }

        if (this.id == 0){
            if (!CPUPlayer0){
                    this.y += (down0 - up0)*6
            }else{
                if (pl[0].x < surf.width-50){
                    if (this.y+this.h/4 < pl[0].y){
                        this.y += paddspeed;
                    }
                    if (this.y+this.h/2+this.h/4 > pl[0].y){
                        this.y -= paddspeed;
                    }
                }
            }
        }else{
            if (!CPUPlayer1){
                if (Math.abs(down1-up1) >= 0.3){
                    this.y += (down1 - up1)*6
                }
            }else{
                if (pl[0].x > 50){
                    if (this.y+this.h/4 < pl[0].y){
                        this.y += paddspeed
                    }
                    if (this.y+this.h/2+this.h/4 > pl[0].y){
                        this.y -= paddspeed
                    }
                }
            }
        }//*/
        
        if (this.y > surf.height-this.h){
            this.y = surf.height-this.h
        }

        if (this.y < 0){
            this.y = 0
        }//*/
    }

    draw_self() {
        ctx.fillStyle = this.color
        ctx.fillRect(this.x, this.y, this.w, this.h)
    }

}

//#endregion

//##########################################
//####               Misc               ####
//#region###################################
const pl = [new ball(surf.width/2-5, surf.height/2-5)]

txt_sq.load().then(()=>{
    document.fonts.add(txt_sq)
}).then(()=>{
    repaint()
})

const padds = [new Padd(10, surf.height/2-40, 10, 80,0), new Padd(surf.width-20, surf.height/2-40, 10, 80, 1)]

function gl(dt) {

    curdel = dt-lastim
    deltim = curdel/tardel

    if (gps != -1){
        if (navigator.getGamepads()[0].buttons[9].pressed && canpush){
            running = !running
            canpush = false
            if (running){
                document.getElementById('WinnerTag').innerHTML = "";
            }
        }
        if (!navigator.getGamepads()[0].buttons[9].pressed){
            canpush = true
        }
    }

    if (running){
        itter += deltim
        while (itter >= 1){


            repaint()
            pl[0].step()
            padds[0].step()
            padds[1].step()

            if (points_p1 >= points_p2+2){
                document.getElementById('WinnerTag').innerHTML = "Player 1 won!"
                resetGame()
            }
            if (points_p2 >= points_p1+2){
                document.getElementById('WinnerTag').innerHTML = "Player 2 won!"
                resetGame()
            }
            itter--;
        }
    }
    requestAnimationFrame(gl)
    lastim = dt
}

gl(0)
//#endregion###################################