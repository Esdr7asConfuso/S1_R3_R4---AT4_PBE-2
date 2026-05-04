import { connection } from '../configs/Database.js'

const clienteRepository = {
    criar: async (cliente,telefone,endereco) => {
       
        const conn = await connection.getConnection();
        try {
            conn.beginTransaction();

                const sqlCli = `INSERT INTO clientes (Nome, cpf)VALUES (?, ?)`;
                const valuesCli = [cliente.nome, cliente.cpf];
                const [rowsCli] = await conn.execute(sqlCli, valuesCli);
                

                const sqlTel = `INSERT INTO telefone (id_cliente, numero )VALUES (?, ?);`;
                const valuesTel = [rowsCli.insertId, telefone.numero];
                const [rowsTel] = await conn.execute(sqlTel, valuesTel);
                console.log(rowsCli.insertId, endereco.cep, endereco.logradouro, endereco.numero, endereco.complemento, endereco.bairro, endereco.cidade, endereco.uf);
                
                const sqlEnd = `INSERT INTO enderecos (id_cliente, cep, logradouro, numero, complemento, bairro, cidade, uf )VALUES (?, ?, ?, ?, ?, ?, ?, ?);`;
                const valuesEnd = [rowsCli.insertId, endereco.cep, endereco.logradouro, endereco.numero, endereco.complemento, endereco.bairro, endereco.cidade, endereco.uf];
                const [rowsEnd] = await conn.execute(sqlEnd, valuesEnd);
                
        conn.commit();
            return {rowsCli, rowsTel, rowsEnd};

       } catch (error) {
        conn.rollback();
        throw new Error(error)
        }

        finally{
            conn.release();
        }
    },

    editar: async (cliente) => {

                const sqlCli = `UPDATE clientes SET nome=?, cpf=? WHERE id=?`;
                const valuesCli = [cliente.nome, cliente.cpf, cliente.id];
                const [rowsCli] = await conn.execute(sqlCli, valuesCli);
                

                const sqlTel = `UPDATE telefone SET numero=? WHERE id_cliente=?`;
                const valuesTel = [telefone.numero, rowsCli.insertId];
                const [rowsTel] = await conn.execute(sqlTel, valuesTel);
            
                
                const sqlEnd = `UPDATE enderecos SET cep=?, logradouro=?, numero=?, complemento=?, bairro=?, cidade=?, uf=? WHERE id_cliente=?`;
                const valuesEnd = [rowsCli.insertId, endereco.cep, endereco.logradouro, endereco.numero, endereco.complemento, endereco.bairro, endereco.cidade, endereco.uf];
                const [rowsEnd] = await conn.execute(sqlEnd, valuesEnd);
    },

    selecionar: async () => {
        const sql = 'SELECT * FROM clientes AS c INNER JOIN Telefone AS t ON c.id = t.id_cliente INNER JOIN enderecos AS e ON c.id = e.id_cliente';
        const [rows] = await connection.execute(sql);
        return rows;
    },

    deletar: async (id) => {
        const sql = 'DELETE FROM clientes WHERE id=?';
        const [rows] = await connection.execute(sql, [id]);
        return rows;
    }
};

export default clienteRepository;