import { Pedido } from '../models/Pedido.js';
import { ItensPedido } from '../models/itensPedidos.js';
import pedidoRepository from '../respositories/pedidoRepository.js';
import {statusPedido} from '../enum/statusPedido.js';

const pedidoController = {

    criar: async (req, res) => {        
        try {
            let { clienteId, itens } = req.body;

            const itensPedido = itens.map(item =>
                 ItensPedido.criar({
                    produtoId: item.produtoId,
                    quantidade: item.quantidade,
                    valorItem: item.valorItem
                })
            )

            const SubTotalItens = ItensPedido.calcularSubTotal(itensPedido); // => Criar método para calcular o valor dos itens
            const pedido = Pedido.criar({clienteId, subTotal: SubTotalItens, status: statusPedido.ABERTO});

            const result = await pedidoRepository.criar(
                pedido,
                itensPedido
            );

            res.status(201).json({
                sucesso: true,
                mensagem: 'Cliente criado com endereço via ViaCEP',
                dados: result
            });

        } catch (error) {
            // throw error
            console.log(error);
            
            res.status(500).json({
                sucesso: false,
                mensagem: error.message
            });
        }
    },

    editar: async (req, res) => {
        try {
            const { id } = req.params;
            const { produtoId, quantidade, valorItem } = req.body;

            const itemBanco = await pedidoRepository.buscarItemPorId(id);

            await pedidoRepository.atualizarItem({
                id,
                produtoId,
                quantidade,
                valorItem
            });

            const itens = await pedidoRepository.buscarItensPeloPedido(itemBanco.idPedido);
            const subtotal = ItensPedido.calcularSubTotal(itens);

            await pedidoRepository.atualizarSubtotal(itemBanco.idPedido, subtotal);

            res.json({
                message: "Item atualizado com sucesso",
                subtotal
            });

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

   
    excluirItem: async (req, res) => {
        try {
            const { id } = req.params;

            const itemBanco = await pedidoRepository.buscarItemPeloId(id);

            await pedidoRepository.excluirItem(id);

            const itens = await pedidoRepository.buscarItensPeloPedido(itemBanco.idPedido);
            const subtotal = ItensPedido.calcularSubTotal(itens);

            await pedidoRepository.editarSubtotal(itemBanco.idPedido, subtotal);

            res.json({
                message: "Item excluído com sucesso",
                subtotal
            });

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

   
    editarStatus: async (req, res) => {
        try {
            const { pedidoId } = req.params;
            const { status } = req.body;

            if (!status) {
                return res.status(400).json({ error: "Status é obrigatório" });
            }

            await pedidoRepository.editarStatus(pedidoId, status);

            res.json({ message: "Status atualizado com sucesso" });

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

   
    buscarItens: async (req, res) => {
        try {
            const { pedidoId } = req.params;

            const itens = await pedidoRepository.buscarItensPorPedido(pedidoId);

            res.json(itens);

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    
    buscarItemPorId: async (req, res) => {
        try {
            const { id } = req.params;

            const item = await pedidoRepository.buscarItemPorId(id);

            res.json(item);

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    listar: async (req, res) => {
        try {
            const resultado = await pedidoRepository.selecionar();

            res.status(200).json({
                sucesso: true,
                dados: resultado
            });

        } catch (error) {
            res.status(500).json({
                sucesso: false,
                mensagem: error.message
            });
        }
    },


    deletar: async (req, res) => {
        try {
            const { id } = req.params;

            const resultado = await pedidoRepository.deletar(id);

            res.status(200).json({
                sucesso: true,
                mensagem: 'Pedido deletado com sucesso',
                dados: resultado
            });

        } catch (error) {
            res.status(500).json({
                sucesso: false,
                mensagem: error.message
            });
        }
    }

};

 async function consultaCep(cep){
        try {
            const resApi = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);

            if (resApi.data.erro) {
                throw new Error('CEP não encontrado');
            }

            return resApi.data;

        } catch (error) {
            throw new Error(error.message || "Erro ao buscar o CEP");  
        }
    };


export default pedidoController;