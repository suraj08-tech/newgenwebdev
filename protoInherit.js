
function City(name) {
    this.name = name;
}

City.prototype.getCapital = function() {
    console.log(`Capital of India is ${this.name}`);
};

let Delhi = new City("Delhi");
Delhi.getCapital();
