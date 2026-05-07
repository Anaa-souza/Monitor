//Dupla: Ana Carolina e Gabrielly Carvalho
const axios = require("axios");
const cheerio = require("cheerio");
const sqlite3 = require("sqlite3").verbose();

// conexão com o banco de dados
const db = new sqlite3.Database("monitoramento.db");

// criando tabela 
db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS noticias (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titulo TEXT,
            url TEXT,
            data_acesso DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

});

// funçao principal 
async function monitorarNoticias() {

    try {

        
        const response = await axios.get("https://g1.globo.com/");

        // carregando html
        const $ = cheerio.load(response.data);

        // array para armazenar notícias
        const noticias = [];

        //puxando manchetes 
        $("a.feed-post-link").each((i, element) => {

            const titulo = $(element).text().trim();
            const url = $(element).attr("href");

            if (titulo && url) {

                noticias.push({
                    titulo,
                    url
                });

            }

        });

        console.log(`Total de manchetes encontradas: ${noticias.length}`);

        //colocando notícias no banco
        noticias.forEach((noticia) => {

            db.run(
                `INSERT INTO noticias (titulo, url) VALUES (?, ?)`,
                [noticia.titulo, noticia.url],
                (err) => {

                    if (err) {

                        console.log("Erro ao inserir notícia:", err.message);

                    }

                }
            );

        });

        console.log("Notícias salvas com sucesso!");

        // chamando read
        listarNoticias();

    } catch (error) {

        console.log("Erro na coleta:", error.message);

    }

}

// read - consultar notícias
function listarNoticias() {

    db.all(`SELECT * FROM noticias`, [], (err, rows) => {

        if (err) {

            throw err;

        }

        console.log("\n LISTA DE NOTÍCIAS:\n");

        rows.forEach((row) => {

            console.log(`
ID: ${row.id}
Título: ${row.titulo}
URL: ${row.url}
Data: ${row.data_acesso}

            `);

        });

        // chamando update
        atualizarNoticia();

    });

}

// atualizar noticia (update)
function atualizarNoticia() {

    db.run(
        `UPDATE noticias SET titulo = ? WHERE id = ?`,
        ["🛠 Manchete atualizada manualmente", 1],
        function(err) {

            if (err) {

                return console.log("Erro ao atualizar:", err.message);

            }

            console.log(` ${this.changes} notícia atualizada.`);

            // Chamando DELETE
            deletarNoticias();

        }
    );

}

// excluir noticia (delete)
function deletarNoticias() {

    db.run(
        `DELETE FROM noticias WHERE id > 10`,
        function(err) {

            if (err) {

                return console.log("Erro ao deletar:", err.message);

            }

            console.log(` ${this.changes} notícias removidas.`);

            console.log("\n Processo finalizado!");

            // Fechando banco
            db.close();

        }
    );

}

// executando sistema
monitorarNoticias();