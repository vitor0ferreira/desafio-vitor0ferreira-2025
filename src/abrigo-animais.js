const ANIMAIS = [
    { nome: 'Rex', especie: 'cão', brinquedos: ['RATO', 'BOLA'] },
    { nome: 'Mimi', especie: 'gato', brinquedos: ['BOLA', 'LASER'] },
    { nome: 'Fofo', especie: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
    { nome: 'Zero', especie: 'gato', brinquedos: ['RATO', 'BOLA'] },
    { nome: 'Bola', especie: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
    { nome: 'Bebe', especie: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
    { nome: 'Loco', especie: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
];

const NOMES_ANIMAIS_VALIDOS = ANIMAIS.map((animal) => animal.nome);
const BRINQUEDOS_VALIDOS = [...new Set(ANIMAIS.flatMap(animal => animal.brinquedos))];  

class AbrigoAnimais {

  encontraPessoas(brinquedosP1Str, brinquedosP2Str, animaisStr) {

        // 1. Validação das entradas
        const brinquedosPessoa1 = brinquedosP1Str.split(',');
        const brinquedosPessoa2 = brinquedosP2Str.split(',');
        const ordemAnimais = animaisStr.split(',');

        // 2. Verifica animal inválido ou duplicado
        const temAnimalInvalido = ordemAnimais.some(nome => !NOMES_ANIMAIS_VALIDOS.includes(nome));
        const temAnimalDuplicado = new Set(ordemAnimais).size !== ordemAnimais.length;
        if (temAnimalInvalido || temAnimalDuplicado) {
            return { erro: 'Animal inválido' };
        }

        // 3. Verifica brinquedo inválido ou duplicado
        const todosOsBrinquedos = [...brinquedosPessoa1, ...brinquedosPessoa2];
        const temBrinquedoInvalido = todosOsBrinquedos.some(brinquedo => !BRINQUEDOS_VALIDOS.includes(brinquedo));
        const temBrinquedoDuplicadoP1 = new Set(brinquedosPessoa1).size !== brinquedosPessoa1.length;
        const temBrinquedoDuplicadoP2 = new Set(brinquedosPessoa2).size !== brinquedosPessoa2.length;
        if (temBrinquedoInvalido || temBrinquedoDuplicadoP1 || temBrinquedoDuplicadoP2) {
            return { erro: 'Brinquedo inválido' };
        }

        // 4. Inicializa os estados
        let adocoesP1 = [];
        let adocoesP2 = [];
        let brinquedosUsadosGatosP1 = [];
        let brinquedosUsadosGatosP2 = [];
        const resultadoFinal = [];

        // 5. Itera pela ordem de animais
        for (const nomeAnimal of ordemAnimais) {
            const animal = ANIMAIS.find(animal => animal.nome === nomeAnimal);

            // 6. Verifica a possibilidade de adoção para cada pessoa
            const pessoa1PodeAdotar = this.verificarAptidao(brinquedosPessoa1, animal, adocoesP1, brinquedosUsadosGatosP1);
            const pessoa2PodeAdotar = this.verificarAptidao(brinquedosPessoa2, animal, adocoesP2, brinquedosUsadosGatosP2);

            // 7. Aplica as regras e decide o destino
            if (pessoa1PodeAdotar && !pessoa2PodeAdotar) {
                // Pessoa 1 adota
                adocoesP1.push(animal.nome);

                if (animal.especie === 'gato')
                    brinquedosUsadosGatosP1.push(...animal.brinquedos);

                resultadoFinal.push(`${animal.nome} - pessoa 1`);

            } else if (!pessoa1PodeAdotar && pessoa2PodeAdotar) {
                // Pessoa 2 adota
                adocoesP2.push(animal.nome);

                if(animal.especie === 'gato')
                    brinquedosUsadosGatosP2.push(...animal.brinquedos);

                resultadoFinal.push(`${animal.nome} - pessoa 2`);

            } else {
                // Empate (ambos podem) ou ninguém pode, fica no abrigo
                resultadoFinal.push(`${animal.nome} - abrigo`);
            }
        }

        // 6. Formata e retorna a saída
        return { lista: resultadoFinal.sort() };
    }

    verificarAptidao(brinquedosPessoa, animal, adocoesAtuais, brinquedosUsadosGatos) {
        // Regra 5: Uma pessoa não pode levar mais de três animais.
        if (adocoesAtuais.length >= 3) {
            return false;
        }

        // Regra 6: Caso especial do Loco.
        if (animal.nome === 'Loco') {
            // Precisa de outro animal como companhia
            const temCompanhia = adocoesAtuais.length > 0;
            // A ordem não importa só tem que ter os brinquedos
            const temTodosOsBrinquedos = animal.brinquedos.every(b => brinquedosPessoa.includes(b));
            return temCompanhia && temTodosOsBrinquedos;
        }

        // Regra 3: Gatos não dividem seus brinquedos.
        // Filtra a lista de brinquedos removendo aqueles já usados por outros gatos.
        const brinquedosDisponiveis = brinquedosPessoa.filter(b => !brinquedosUsadosGatos.includes(b));

        // Regra 1 e 2: O animal vai para quem mostrar os brinquedos na ordem desejada, mesmo se estiver intercalando os pretendidos com outros.
        let indiceBrinquedoAnimal = 0;

        for (const brinquedo of brinquedosDisponiveis) {
            if (brinquedo === animal.brinquedos[indiceBrinquedoAnimal]) {
                indiceBrinquedoAnimal++;
            }
            // Se já encontramos todos os brinquedos do animal na ordem, a condição foi satisfeita e a pessoa pode adotar.
            if (indiceBrinquedoAnimal === animal.brinquedos.length) {
                return true;
            }
        }

        // Se o loop terminar e não encontrarmos todos os brinquedos na ordem, a pessoa não está apta.
        return false;
    }
    
}

export { AbrigoAnimais as AbrigoAnimais };
