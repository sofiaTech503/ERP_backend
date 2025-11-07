const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');
const { Pool } = require('pg');

// Ajuste para o caminho do seu arquivo CSV
const CSV_FILE_PATH = path.join(__dirname, 'dados_atualizados.csv'); 

function readCsvFile() {
    return new Promise((resolve, reject) => {
        const results = [];
        
        fs.createReadStream(CSV_FILE_PATH)
          .pipe(csv()) // Transforma as linhas do CSV em objetos JS
          .on('data', (data) => results.push(data))
          .on('end', () => {
              console.log(`Leitura do CSV concluída. ${results.length} registros encontrados.`);
              resolve(results);
          })
          .on('error', (error) => {
              console.error("Erro ao ler o arquivo CSV:", error);
              reject(error);
          });
    });
}

// Configurações do seu banco de dados
const pool = new Pool({
    user: 'seu_usuario',
    host: 'seu_host',
    database: 'seu_banco',
    password: 'sua_senha',
    port: 5432,
});

async function updatePostgres(dataArray) {
    const client = await pool.connect();
    
    try {
        await client.query('BEGIN'); // Inicia uma transação

        for (const row of dataArray) {
            // Suponha que suas colunas no CSV e na tabela sejam 'id', 'nome', 'valor'
            
            // 1. Mapeie os dados da linha do CSV
            const id = row.id;
            const nome = row.nome;
            const valor = parseFloat(row.valor.replace(',', '.')); // Lida com vírgula como separador decimal
            
            // 2. Use o comando INSERT...ON CONFLICT (UPSERT)
            // Isso insere se o ID for novo, e atualiza se o ID já existir
            const query = `
                INSERT INTO sua_tabela (id, nome, valor)
                VALUES ($1, $2, $3)
                ON CONFLICT (id) DO UPDATE 
                SET nome = EXCLUDED.nome, valor = EXCLUDED.valor;
            `;
            
            await client.query(query, [id, nome, valor]);
        }
        
        await client.query('COMMIT'); // Confirma as alterações
        console.log('Todas as atualizações do banco de dados foram concluídas com sucesso!');
        
    } catch (e) {
        await client.query('ROLLBACK'); // Desfaz tudo se houver erro
        console.error('Erro durante a sincronização:', e);
        throw e;
    } finally {
        client.release(); // Libera o cliente de volta para o pool
    }
}

async function runSync() {
    try {
        const dataFromCsv = await readCsvFile();
        if (dataFromCsv.length > 0) {
            await updatePostgres(dataFromCsv);
        } else {
            console.log('Nenhum dado para atualizar.');
        }
    } catch (error) {
        console.error('Falha na execução completa da sincronização.');
    } finally {
        await pool.end(); // Fecha o pool de conexões (opcional, dependendo de como você roda o script)
    }
}

runSync();