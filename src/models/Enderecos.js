export class Enderecos {
    #id;
    #idCliente;
    #cep;
    #logradouro;
    #numero;
    #complemento;
    #bairro;
    #cidade;
    #uf;
    #dataCad;

    constructor(pIdCliente, pCep, pLogradouro, pNumero, pComplemento, pBairro, pCidade, pUf, pId) {
        this.idCliente = pIdCliente;
        this.cep = pCep;
        this.logradouro = pLogradouro;
        this.numero = pNumero;
        this.complemento = pComplemento;
        this.bairro = pBairro;
        this.cidade = pCidade;
        this.uf = pUf;
        this.#id = pId;
    }

    get id() { return this.#id; }
    set id(value) { this.#validarId(value); this.#id = value; }

    //get idCliente() { return this.#idCliente; }
    //set idCliente(value) { this.#validarIdCliente(value); this.#idCliente = value; }

    get cep() { return this.#cep; }
    set cep(value) { this.#validarCep(value); this.#cep = value; }

    get logradouro() { return this.#logradouro; }
    set logradouro(value) { this.#validarLogradouro(value); this.#logradouro = value; }

    get numero() { return this.#numero; }
    set numero(value) { this.#validarNumero(value); this.#numero = value; }

    get complemento() { return this.#complemento; }
    set complemento(value) { this.#complemento = value; }

    get bairro() { return this.#bairro; }
    set bairro(value) { this.#validarBairro(value); this.#bairro = value; }

    get cidade() { return this.#cidade; }
    set cidade(value) { this.#validarCidade(value); this.#cidade = value; }

    get uf() { return this.#uf; }
    set uf(value) { this.#validarUf(value); this.#uf = value; }

    // VALIDAÇÕES

   // #validarIdCliente(value) {
       // if (!value || value <= 0) throw new Error('ID do cliente inválido');
    //}

    #validarCep(value) {
        if (!value || value.trim().length < 8) throw new Error('CEP inválido');
    }

    #validarLogradouro(value) {
        if (!value || value.trim().length < 3) throw new Error('Logradouro inválido');
    }

    #validarNumero(value) {
        if (!value || value <= 0) throw new Error('Número inválido');
    }

    #validarBairro(value) {
        if (!value) throw new Error('Bairro obrigatório');
    }

    #validarCidade(value) {
        if (!value) throw new Error('Cidade obrigatória');
    }

    #validarUf(value) {
        if (!value || value.length !== 2) throw new Error('UF inválido');
    }

    #validarId(value) {
        if (value && value <= 0) throw new Error('ID inválido');
    }

    // FACTORY

    static criar(dados) {
        return new Enderecos(
            dados.idCliente,
            dados.cep,
            dados.logradouro,
            dados.numero,
            dados.complemento,
            dados.bairro,
            dados.cidade,
            dados.uf
        );
    }

    static editar(dados, id) {
        return new Enderecos(
            dados.idCliente,
            dados.cep,
            dados.logradouro,
            dados.numero,
            dados.complemento,
            dados.bairro,
            dados.cidade,
            dados.uf,
            id
        );
    }
}