
let tiposPermitidos = ['mago', 'guerreiro', 'monge', 'ninja']

class heroi{
	constructor(nome, idade, tipo){
        let tiposFormatados = tipo.toLowerCase()
        if(!tiposPermitidos.includes(tiposFormatados))
            {throw new Error(`Tipo inválido: ${tipo}. Use: ${tiposPermitidos}`)}

		this.nome = nome,
        this.idade = idade,
        this.tipo = tipo
    }
	
    
    tipoAtaque(tipo){
    	let formato = this.tipo.toLowerCase()
    	if(formato === 'mago'){
        	return 'magia'}
        else if(formato === 'guerreiro'){
        	return 'espada'}
        else if(formato === 'monge'){
        	return 'artes marciais'}
        else{return 'shuriken'}     
    }
    
	atacar(){
    	let ataque = this.tipoAtaque()
    	console.log(`O ${this.tipo} atacou usando ${ataque}`)
    }

}

let heroi1 =  new heroi('Henrique', 24, 'ninja')
heroi1.atacar()