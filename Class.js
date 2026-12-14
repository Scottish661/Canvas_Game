class Player {
constructor(x,y,size,color){Object.assign(this,(
{x,y,size,color}
))}; 
draw(){
pen.fillStyle = this.color;
pen.fillRect(this.x,this.y,this.size,this.size);
    };
};
const player = [
new Player(20,20,20,"red")
    
    ]
function play(item){
    item.draw()
    }
function GameLoop(){
player.forEach(play)
requestAnimationFrame(GameLoop)
}
GameLoop()