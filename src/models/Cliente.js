export class Clientes{
   #id;
    #nome;
    #cpf;
    #dataCad;

    constructor(pNome, pcpf, pId) {
        this.nome = pNome;
        this.cpf = pcpf;
        this.#id = pId;
    }

    get id() {
        return this.#id;
    }
    get nome() {
        return this.#nome
    }

    set nome(value) {
        this.#validarNome(value);
        this.#nome = value;
    }

    get cpf() {
        return this.#cpf;
    }

    set cpf(value) {
        this.#validarcpf(value);
        this.#cpf = value;
    }


    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    #validarNome(value) {
        if (!value || value.trim().lenght < 3 || value.trim().lenght > 45)
            throw new Error('O campo nome é obrigatório e deve ter entre 3 e 45 caracteres')
    }

    #validarcpf(value) {
        if (value && (value.trim().lenght < 14 || value.trim().lenght > 14)) {
            throw new Error('O campo cpf é obrigatório e deve ter 14 caracteres')
        }
    }

    #validarId(value) {
        if (value && value <= 0) {
            throw new Error('O valor do ID não corresponde ao esperado')
        }
    }

    // Desing Patern: Factory
    static criar(dados) {
        return new Clientes(dados.nome, dados.cpf);
    }

    static editar(dados, id) {
        return new Clientes(dados.nome, dados.cpf, id)
    }
}  
