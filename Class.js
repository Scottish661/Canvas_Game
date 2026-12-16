class Player{
constructor(x,y,size,health,isAlive,grounded,color){
Object.assign(this,{x,y,size,health,isAlive,grounded,color})};
draw(){
pen.fillStyle = this.color;
pen.fillRect(this.x,this.y,this.size,this.size);
}
}
const player = new Player(10.10.10.10,true,false,"red")
player.draw()