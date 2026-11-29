
tiposPermitidos = ('mago', 'guerreiro', 'monge', 'ninja')

class heroi:

    def __init__(self, nome, idade, tipo):
        tipoFormatado = tipo.lower()
        if tipoFormatado not in tiposPermitidos:
            raise ValueError(f"Tipo inválido: '{tipo}'. Use: {tiposPermitidos}")

        self.nome =  nome
        self.idade = idade
        self.tipo = tipo

    def tipoAtaque(self):
        formato = self.tipo.lower()
        if formato == 'mago':
            return 'magia'
        elif formato == 'guerreiro':
            return 'espada'
        elif formato == 'monge':
            return 'artes marciais'
        else: return 'shuriken'

    def atacar(self):
        ataque = self.tipoAtaque()
        print(f'O {self.tipo} atacou usando {ataque}')

heroi1 = heroi('Ana', 24, 'ninja')
heroi1.atacar()
    