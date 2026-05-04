import { connection } from '../configs/Database.js';

const TelefoneRepository = {

    criar: async (telefone) => {
        const sql = `
            INSERT INTO telefone (id_cliente, numero)
            VALUES (?, ?)
        `;

        const values = [
            telefone.idCliente,
            telefone.numero
        ];

        const [result] = await connection.execute(sql, values);
        return result;
    },

    editar: async (telefone) => {
        const sql = `
            UPDATE telefone
            SET id_cliente=?, numero=?
            WHERE id=?
        `;

        const values = [
            telefone.idCliente, 
            telefone.numero,
            telefone.id
        ];

        const [result] = await connection.execute(sql, values);
        return result;
    },

    selecionar: async () => {
        const sql = 'SELECT * FROM telefone';
        const [rows] = await connection.execute(sql);
        return rows;
    },

    deletar: async (id) => {
        const sql = 'DELETE FROM telefone WHERE id=?';
        const [result] = await connection.execute(sql, [id]);
        return result;
    }
};

export default TelefoneRepository;