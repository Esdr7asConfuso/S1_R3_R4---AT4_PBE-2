export class Telefone {
    #id;
    #idCliente;
    #numero;

    constructor( pNumero, pIdCliente) {
        this.idCliente = pIdCliente;
        this.numero = pNumero;
    }

    get id() {
        return this.#id;
    }

    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    get idCliente() {
        return this.#idCliente;
    }

    set idCliente(value) {
        // this.#validarIdCliente(value);
        this.#idCliente = value;
    }

    get numero() {
        return this.#numero;
    }

    set numero(value) {
        this.#validarNumero(value);
        this.#numero = value;
    }

    // VALIDAÇÕES

//    #validarIdCliente(value) {
//         if (!value || value <= 0) {
//             throw new Error('O ID do cliente é obrigatório e deve ser válido');
//         }
//     }

    #validarNumero(value) {
        if (!value || value.trim().length < 1 || value.trim().length > 11) {
            throw new Error('O número é obrigatório e deve ter entre 8 e 15 caracteres');
        }
    }

    #validarId(value) {
        if (value && value <= 0) {
            throw new Error('O ID deve ser válido');
        }
    }

    // FACTORY

    static criar(dados) {
        return new Telefone(
            dados.numero, null
        );
    }

    static editar(dados, id) {
        return new Telefone(
            dados.idCliente,
            dados.numero,
            id
        );
    }
}