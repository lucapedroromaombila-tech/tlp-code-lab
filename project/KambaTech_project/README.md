# KambaTech — Assistência Informática

Aplicação Web estática desenvolvida no âmbito da disciplina de **TLP**, utilizando HTML5, CSS3 e JavaScript. A plataforma destina-se à apresentação de serviços de assistência técnica informática em Benfica, Luanda, Angola.

## 1. Stack Tecnológica

- **HTML5:** estruturação semântica dos documentos.
- **CSS3:** estilização e layout responsivo.
- **JavaScript (ES6+):** manipulação do DOM e gestão de eventos.
- **Git:** controlo de versões.
- **GitHub:** hospedagem do código-fonte.

## 2. Arquitetura

A aplicação segue uma arquitetura *Front-End Client-Side*, com separação entre estrutura, apresentação e comportamento.

- **HTML:** estrutura semântica e organização das páginas.
- **CSS:** centralização das regras visuais em `css/style.css`.
- **JavaScript:** implementação das funcionalidades interativas.

### Módulos JavaScript

| Ficheiro | Responsabilidade |
|---|---|
| `js/scriptBot.js` | Gestão de eventos e interação do widget KambaBot. |
| `js/script.js` | Validação e tratamento do formulário de contacto. |

## 3. Estrutura do Repositório

```text
KambaTech_project/
├── README.md
├── index.html
├── servicos.html
├── sobre.html
├── contactos.html
├── css/
│   └── style.css
├── js/
│   ├── scriptBot.js
│   └── script.js
├── docs/
└── images/
    ├── log/
    ├── content/
    ├── icon/
    └── equipa/
```

## 4. Execução Local

**Clonar o repositório:**

```bash
git clone https://github.com/lucapedroromaombila-tech/tlp-code-lab.git
```

**Aceder ao projeto:**

```bash
cd tlp-code-lab/project/KambaTech_project
```

**Executar:** abrir `index.html` no navegador ou iniciar o Live Server através do VS Code.

Não são necessárias dependências externas ou ferramentas de compilação.

## 5. Contribuição

O projeto utiliza o fluxo de colaboração *Fork & Pull Request*.

**1. Clonar o Fork:**

```bash
git clone https://github.com/SEU-USUARIO/tlp-code-lab.git
cd tlp-code-lab/project/KambaTech_project
```

**2. Criar uma branch:**

```bash
git checkout -b feat/descricao-da-melhoria
```

**3. Registar alterações:**

```bash
git add .
git commit -m "feat: descricao da melhoria"
```

**4. Publicar a branch:**

```bash
git push origin feat/descricao-da-melhoria
```

**5. Submeter um Pull Request** para o repositório original.

### Diretrizes

- Preservar a consistência dos seletores CSS e identificadores DOM.
- Manter a integridade dos caminhos relativos.
- Garantir atributos `alt` nas imagens.
- Respeitar a separação de responsabilidades dos módulos.

## 6. Limitações Técnicas

- Sem implementação de backend próprio.
- Sem persistência de dados em base de dados.
- Sem API própria.
- Processamento das funcionalidades no ambiente do navegador.

---

**Âmbito:** Desenvolvimento Front-End | Projeto académico de TLP.
