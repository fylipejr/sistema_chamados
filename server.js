import Fastify from 'fastify'
import { Pool } from 'pg'

const sql = new Pool({
    user: "postgres",
    password: "senai",
    host: "localhost",
    port: 5432,
    database: "sistema_chamados"
})

const servidor = Fastify();

servidor.get('/chamado', async () => {
    const resultado = await sql.query('select * from chamado')
    return resultado.rows
})

servidor.post('/chamado', async (request, reply) => {
    const body = request.body

    if (!body || !body.nome_responsavel || !body.email || !body.senha || !body.criado_em || !body.titulo || !body.descricao) {
        {
            return reply.status(400).send({ message: "nome do responsavel, email, senha, titulo, descrição são obrigatorio" })
        }
    }

    
    await sql.query('insert into  chamado(nome_responsavel, email, senha, criado_em, titulo, descrição) values ($1, $2, $3, $4, $5, $6)', [body.nome_responsavel, body.email, body.senha, body.criado_em, body.titulo, body.descricao])
    return reply.status(201).send({ message: 'chamado criada' })
})

servidor.put('/chamado/:id', async (request, reply) => {
    const body = request.body
    const id = request.params.id

    if (!body || !body.titulo || !body.genero || !body.ano_lancamento || !body.diretor) {
        return reply.status(400).send({ message: "titulo, genêro, ano de lancamento e diretor são obrigatórios" })
    }

    else if (!id) {
        return reply.status(400).send({
            message: "id obrigatório"
        })
    }

    const filme = await sql.query('SELECT * FROM filmes WHERE id = $1', [id])
    if (filme.rows.length === 0) {
        return reply.status(404).send({
            message: "filme não encontrado"
        })
    }
    const resultado = await sql.query('UPDATE filmes SET titulo = $1, genero = $2, ano_lancamento = $3, diretor = $4 WHERE id = $5', [body.titulo, body.genero, body.ano_lancamento, body.diretor, id])

    reply.status(200).send({ message: 'FILME ATUALIZADO' })
})

servidor.delete('/filmes/:id', async (request, reply) => {
    const id = request.params.id

    if (!id) {
        return reply.status(400).send({ message: "id obrigatório" })
    }

    const resultado = await sql.query('DELETE FROM filmes WHERE id = $1', [id])
    console.log(resultado);

    reply.status(200).send({ message: 'FILME DELETADO' })
})

servidor.listen({ port: 3000 })