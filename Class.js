class Player {
constructor(x,y,size,vy,health,isAlive,grounded,color){Object.assign(this,(
{x,y,size,vy,health,isAlive,grounded,color}
))}; 
draw(){
pen.fillStyle = this.color;
pen.fillRect(this.x,this.y,this.size,this.size)};
function death(){
    if(this.health === 0){
        this.isAlive = false
    }
function ground(){
    if(this.y >= CS - this.size){
        this.grounded = true
        this.y = CS - this.size 
        this.health--
        this.vy = 0
        this.y = 0
    }
gravity(){
    if(!this.grounded){
    this.vy++
    this.y += this.vy
    }
    }
};
const player = [
new Player(20,20,20,0,10,true,false,"red")
    
    ];
function update(N){
if( player[N].isAlive){
player[N].gravity();
player[N].ground();
player[N].death();
player[N].draw();
    }
    }
function GameLoop(){
if(player[N].isAlive){
pen.clearRect(0,0,CS,CS)
player.forEach(update(N))
requestAnimationFrame(GameLoop)}};
GameLoop()