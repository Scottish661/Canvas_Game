class Player{
constructor(x,y,size,health,isAlive,grounded,color){
Object.assign(this,{x,y,size,health,isAlive,grounded,color})};
draw(){
this.isAlive ?
pen.fillStyle = this.color;
pen.fillReact(this.x,this.y,this.size,this.size)
: return

}