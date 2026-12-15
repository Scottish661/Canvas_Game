class Player {
constructor(x,y,size,vy,health,isAlive,grounded,color){Object.assign(this,(
{x,y,size,vy,health,isAlive,grounded,color}
))}; 
draw(){
pen.fillStyle = this.color;
pen.fillRect(this.x,this.y,this.size,this.size)};
 death(){
    if(this.health === 0){
        this.isAlive = false
    }
    }
 ground(){
    if(this.y >= CS - this.size){
        this.grounded = true
        this.y = CS - this.size 
        this.health--
        this.vy = 0
        this.y = 0
    }
    if(this.y < CS - this.size){
        this.grounded = false
        }
    }
gravity(){
    if(!this.grounded){
    this.vy++
    this.y += this.vy
    }
    }
};
const players = [
new Player(20,20,20,0,2,true,false,"red")
    
    ];
function update(N){
if( N.isAlive){
N.gravity();
N.ground();
N.draw();
N.death();
    }
    }
function GameLoop(){
pen.clearRect(0,0,CS,CS)
if(players.some(N => N.isAlive)){
pen.clearRect(0,0,CS,CS)
players.forEach(update)
requestAnimationFrame(GameLoop)}};
GameLoop()