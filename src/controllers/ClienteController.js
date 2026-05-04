import { Clientes } from "../models/Cliente.js";
import { Enderecos } from "../models/Enderecos.js";
import { Telefone } from "../models/Telefone.js";
import clienteRepository from "../respositories/clienteRepository.js";
import { limparNumero } from "../utils/limparNumero.js";
import { validarCPF } from "../utils/ValidarCpf.js";

const clienteController = {

     criar: async (req, res) => {
        try {
            const { nome, cpf, telefone, cep, numero, complemento } = req.body;

            
            if (!nome || !cpf || !telefone.numero || !cep || !numero) {
                return res.status(400).json({
                    message: "Dados obrigatórios não enviados"
                });
            }

            const cpfLimpo = limparNumero(cpf);
            const telefoneLimpo = limparNumero(telefone.numero);
            const cepLimpo = limparNumero(cep);

          
            if (!validarCPF(cpfLimpo)) {
                return res.status(400).json({
                    message: "CPF inválido"
                });
            }

            const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
            const enderecoApi = await response.json();

            if (enderecoApi.erro) {
                return res.status(400).json({
                    message: "CEP inválido"
                });
            }

            
            const cliente = Clientes.criar({
            nome,
            cpf: cpfLimpo
});

    const telefoneobj = Telefone.criar({
    numero : telefoneLimpo,
});

    const endereco = Enderecos.criar({
    cep: cepLimpo,
    logradouro: enderecoApi.logradouro,
    numero,
    complemento,
    bairro: enderecoApi.bairro,
    cidade: enderecoApi.localidade,
    uf: enderecoApi.uf
});

    const result = await clienteRepository.criar(
    cliente,
    telefoneobj,
    endereco
    // Esse const foi criado para ele receber as informações do cliente, telefone e do endereço ele utiliza as funções de cada um para retornar os objetos
);
            // criar  IMPLEMENTAÇÃO DA CLASSE TELEFONE E ENDEREÇO

    
            
            return res.status(201).json({
                message: "Cliente criado com sucesso",
                result
            });

        } catch (error) {
            console.error(error)
            return res.status(500).json({
                message: "Ocorreu um erro no servidor",
                errorMessage: error.message
            });
        }
    },


    atualizar: async (req, res) => {
        try {
            const id = Number(req.params.id);
            const { nome, cpf } = req.body;

            if (!id) {
                return res.status(400).json({
                    message: "ID inválido"
                });
            }

            const cpfLimpo = limparNumero(cpf);

            if (!validarCPF(cpfLimpo)) {
                return res.status(400).json({
                    message: "CPF inválido"
                });
            }

            const cliente = Clientes.editar({
                id,
                nome,
                cpf: cpfLimpo,
                numero: telefoneLimpo,
                cep: cepLimpo,
                logradouro: enderecoApi.logradouro,
                numero: numero,
                complemento: complemento,
                bairro: enderecoApi.bairro,
                cidade: enderecoApi.localidade,
                uf: enderecoApi.uf
                
            }, id);

            const result = await clienteRepository.editar(cliente);


            return res.status(200).json({
                message: "Cliente atualizado com sucesso",
                result
            });

        } catch (error) {
            return res.status(500).json({
                message: "Ocorreu um erro no servidor",
                errorMessage: error.message
            });
        }
    },

    deletar: async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!id) {
                return res.status(400).json({
                    message: "ID inválido"
                });
            }

            const result = await clienteRepository.deletar(id);

            return res.status(200).json({
                message: "Cliente deletado com sucesso",
                result
            });

        } catch (error) {
            return res.status(500).json({
                message: "Ocorreu um erro no servidor",
                errorMessage: error.message
            });
        }
    },

    selecionar: async (req, res) => {
        try {
            const result = await clienteRepository.selecionar();

            return res.status(200).json({
                message: "Clientes listados com sucesso",
                result
            });

        } catch (error) {
            return res.status(500).json({
                message: "Ocorreu um erro no servidor",
                errorMessage: error.message
            });
        }
    }
};

export default clienteController;


async function consultaCep(cep) {
    try {
        const respApi = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
        
        if (respApi.data.erro) {
            throw new Error("CEP não encontrado");
        }
        return respApi.data;
    } catch (error) {
        console.error(error)
        throw new Error("Erro ao buscar CEP", error.message);
        
    }
}