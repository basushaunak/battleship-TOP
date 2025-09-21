// Carrier 	5
// Battleship 	4
// Cruiser 	3
// Submarine 	3
// Destroyer 	2


class Gameboard {
  constructor() {
    carrier = new Ship(5);
    battleship = new Ship(4);
    cruiser = new Ship(3);
    submarine = new Ship(3);
    destroyer = new Ship(2);
    board = [];
    tracker = [];
  }
  receiveAttack(){
    
  }
}
