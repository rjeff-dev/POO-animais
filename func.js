function Animal(nome){
    this.nome = nome;
    this.latir = function() {
        console.log(this.nome + " Au Au");
    }   
}

function Cachorro(nome, brincar, idade){
    Animal.call(this, nome);
    this.brincar = brincar,
    this.idade = idade,

    this.brincarCom = function() {
        console.log(this.nome + " está brincando de correr com a bolinha");
    }    
}

function Gato(nome, cor, idade){
    Animal.call(this, nome);
    this.cor = cor,
    this.idade = idade;

    this.miar = function() {
        console.log(this.nome + ' está miando')
    }
}

const dog = new Cachorro("Charllot", "correr", 7);
const yubel = new Gato("Yubel", "preto", 4);
const jubileu = new Gato('Jubileu', "laranja", 2);

dog.latir();
dog.brincarCom();
yubel.miar();
console.log(dog);
console.log(yubel);