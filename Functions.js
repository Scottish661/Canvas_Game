function update(N){
N.draw();
};
function GameLoop(){
clearRect(0,0,CS,CS)
if(this.isAlive){
forEach( update())
}
requestAnimationFrame(GameLoop)
};