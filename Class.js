class Player {
constructor(x,y,size,vy,health,isAlive,color){Object.assign(this,(
{x,y,size,vy,health,isAlive,color}
))}; 
draw(){
pen.fillStyle = this.color;
pen.fillRect(this.x,this.y,this.size,this.size)};
gravity(){
    this.vy++
    this.y += this.vy
    }
};
const player = [
new Player(20,20,20,0,1,true,"red")
    
    ]
function play(item){
    item.gravity()
    item.draw()
    }
function GameLoop(){
pen.clearRect(0,0,CS,CS)
player.forEach(play)
requestAnimationFrame(GameLoop)}
GameLoop()