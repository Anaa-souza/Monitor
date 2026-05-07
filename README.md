<p align="center">
  <img 
    src="https://media.tenor.com/DimzPZMypFcAAAAd/laptop.gif" 
    width="300"
  >
</p>

<h1 align="center">
📰 Monitor de Notícias em Tempo Real
</h1>

<p align="center">
Projeto desenvolvido com <strong>Node.js</strong>, <strong>Web Scraping</strong> e <strong>SQLite</strong> para monitoramento automatizado de manchetes em portais de notícias.
</p>

---

# 📌 Sobre o Projeto

Este projeto foi desenvolvido com o objetivo de automatizar a coleta de manchetes de notícias do portal G1, armazenando as informações em um banco de dados local SQLite.

Além da coleta automática, o sistema também realiza operações completas de CRUD no banco de dados:

✔ Create  
✔ Read  
✔ Update  
✔ Delete  

---

# 🚀 Funcionalidades

✅ Coleta automática de manchetes do G1  
✅ Armazenamento das notícias em banco SQLite  
✅ Listagem das notícias salvas  
✅ Atualização de registros no banco  
✅ Exclusão de registros automaticamente  
✅ Uso de Web Scraping com Cheerio  
✅ Requisições HTTP utilizando Axios  
✅ Manipulação de banco de dados com SQLite3  

---

# 🛠 Tecnologias Utilizadas

<div align="center">

| Tecnologia | Função |
|---|---|
| Node.js | Ambiente de execução |
| Axios | Requisições HTTP |
| Cheerio | Web Scraping |
| SQLite3 | Banco de dados local |
| JavaScript | Linguagem principal |

</div>

---

# 📂 Estrutura do Projeto

```bash
📁 monitor-de-noticias
│
├── 📄 index.js
├── 📄 monitoramento.db
├── 📄 package.json
└── 📄 README.md
```





## 📦 Instalar dependências

```bash
npm install
```

ou

```bash
npm install axios cheerio sqlite3
```

---

# ▶️ Executando o Projeto

```bash
node index.js
```

---

# 💻 Exemplo de Saída

```bash
Total de manchetes encontradas: 15

Notícias salvas com sucesso!

LISTA DE NOTÍCIAS:

ID: 1
Título: Exemplo de manchete
URL: https://g1.globo.com/
Data: 2026-05-07

✏ 1 notícia atualizada.

🗑 5 notícias removidas.

Processo finalizado!
```

---

# 🧠 Conceitos Aplicados

Este projeto utiliza diversos conceitos importantes do desenvolvimento backend:

- Programação Assíncrona
- Async/Await
- Tratamento de Erros
- Web Scraping
- Banco de Dados Relacional
- CRUD
- Manipulação de Arrays
- Manipulação do DOM HTML
- Modularização
- Node.js

---

# 🔄 Fluxo do Sistema

```mermaid
flowchart TD

A[Início do Sistema] --> B[Requisição HTTP para o G1]
B --> C[Captura do HTML]
C --> D[Extração das Manchetes]
D --> E[Armazenamento no SQLite]
E --> F[Listagem das Notícias]
F --> G[Atualização de Registro]
G --> H[Exclusão de Registros]
H --> I[Fim do Processo]
```

---

# 📸 Banco de Dados

O sistema cria automaticamente um banco SQLite chamado:

```bash
monitoramento.db
```

Tabela criada:

```sql
CREATE TABLE noticias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT,
    url TEXT,
    data_acesso DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

# 📚 Aprendizados

Durante o desenvolvimento deste projeto foram praticados conhecimentos fundamentais como:

✨ Consumo de APIs e páginas web  
✨ Automação de tarefas  
✨ Persistência de dados  
✨ Manipulação de HTML  
✨ Estruturação de projetos Node.js  
✨ Operações CRUD completas  

---

# 👩‍💻 Desenvolvedoras

<div align="center">

### Ana Carolina  
### Gabrielly Carvalho

</div>

---

# 🌟 Resultado Final

Este projeto demonstra como utilizar Node.js para desenvolver aplicações reais de automação e monitoramento de dados utilizando Web Scraping e banco de dados local.

---

<p align="center">
⭐ Projeto acadêmico desenvolvido para fins educacionais ⭐
</p>
