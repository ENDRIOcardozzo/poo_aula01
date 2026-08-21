

class Pessoa {

    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        console.log(`Olá! Meu nome é ${this.nome} e tenho ${this.idade} anos.`);
    }
}



let pessoa1 = new Pessoa("Nikolas", 16);
let pessoa2 = new Pessoa("João", 17);



console.log("Pessoa 1:");
console.log(pessoa1);

console.log("Pessoa 2:");
console.log(pessoa2);




pessoa1.apresentar();
pessoa2.apresentar();



class Carro {

    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    mostrarInformacoes() {
        console.log(
            `Carro: ${this.marca} ${this.modelo} - Ano: ${this.ano}`
        );
    }

    acelerar() {
        console.log(`${this.modelo} está acelerando!`);
    }
}


// ------------------------------------------
// 6. CRIANDO OBJETOS DA CLASSE CARRO
// ------------------------------------------

let carro1 = new Carro("Toyota", "Corolla", 2024);
let carro2 = new Carro("Honda", "Civic", 2023);


// ------------------------------------------
// 7. MOSTRANDO INFORMAÇÕES
// ------------------------------------------

console.log("Carro 1:");
carro1.mostrarInformacoes();

console.log("Carro 2:");
carro2.mostrarInformacoes();


// ------------------------------------------
// 8. UTILIZANDO MÉTODOS
// ------------------------------------------

carro1.acelerar();
carro2.acelerar();


// ------------------------------------------
// 9. ALTERANDO UMA PROPRIEDADE
// ------------------------------------------

carro1.ano = 2025;

console.log("Depois da alteração:");
carro1.mostrarInformacoes();


// ------------------------------------------
// 10. EXEMPLO COM ALUNO
// ------------------------------------------

class Aluno {

    constructor(nome, nota) {
        this.nome = nome;
        this.nota = nota;
    }

    verificarSituacao() {

        if (this.nota >= 7) {
            console.log(`${this.nome} está aprovado!`);
        } else {
            console.log(`${this.nome} está reprovado!`);
        }
    }
}


let aluno1 = new Aluno("Carlos", 8.5);
let aluno2 = new Aluno("Pedro", 5.5);


console.log("Situação dos alunos:");

aluno1.verificarSituacao();
aluno2.verificarSituacao();