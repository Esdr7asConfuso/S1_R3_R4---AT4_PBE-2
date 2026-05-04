export class Produto {
    #id;
    #idCategoria;
    #nome;
    #valor;
    #caminhoImagem;
    #dataCad;

    constructor(pIdCategoria, pNome, pValor, pCaminhoImagem, pId) {
        this.idCategoria = pIdCategoria;
        this.nome = pNome;
        this.valor = pValor;
        this.caminhoImagem = pCaminhoImagem;
        this.#id = pId;
    }

    get id() {
        return this.#id;
    }

    get idCategoria() {
        return this.#idCategoria;
    }

    set idCategoria(value) {
        this.#validarIdCategoria(value);
        this.#idCategoria = value;
    }

    get nome() {
        return this.#nome;
    }

    set nome(value) {
        this.#validarNome(value);
        this.#nome = value;
    }

    get valor() {
        return this.#valor;
    }

    set valor(value) {
        this.#validarValor(value);
        this.#valor = value;
    }

    get caminhoImagem() {
        return this.#caminhoImagem;
    }

    set caminhoImagem(value) {
        this.#validarPathImagem(value);
        this.#caminhoImagem = value;
    }

    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    // VALIDAÇÕES

    #validarIdCategoria(value) {
        if (!value || value <= 0) {
            throw new Error('O ID da categoria é obrigatório e deve ser válido');
        }
    }

    #validarNome(value) {
        if (!value || value.trim().length < 3 || value.trim().length > 45) {
            throw new Error('O nome é obrigatório e deve ter entre 3 e 45 caracteres');
        }
    }

    #validarValor(value) {
        if (value == null || value <= 0) {
            throw new Error('O valor deve ser maior que zero');
        }
    }

    #validarPathImagem(value) {
        if (value && value.trim().length > 255) {
            throw new Error('O caminho da imagem deve ter no máximo 255 caracteres');
        }
    }

    #validarId(value) {
        if (value && value <= 0) {
            throw new Error('O valor do ID não corresponde ao esperado');
        }
    }

    // FACTORY (igual Categoria)

    static criar(dados) {
        return new Produto(
            dados.idCategoria,
            dados.nome,
            dados.valor,
            dados.caminhoImagem
        );
    }

    static editar(dados, id) {
        return new Produto(
            dados.idCategoria,
            dados.nome,
            dados.valor,
            dados.caminhoImagem,
            id
        );
    }
}