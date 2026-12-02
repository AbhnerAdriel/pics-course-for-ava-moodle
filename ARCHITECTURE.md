# Arquitetura

## Nove projetos e um sistema visual

Home, Introdução, Boas-Vindas, Unidades 1 a 4, Conclusão e Biblioteca têm seus próprios `index.html` e `project.js`. As unidades carregam seu próprio conteúdo. A navegação entre projetos usa links de documento; a paginação dentro de uma unidade continua por fragmento (`#/unidade/<slug>/pagina/<n>`), sem regras de reescrita no servidor.

```text
course-connections.js          # destinos dos recursos e das atividades
index.html                     # encaminhamento local e compatibilidade de URLs antigas
projects/
├── home/                      # entrada da Página Inicial
├── introducao/                # entrada e conteúdo da Introdução
├── boas-vindas/                # entrada e conteúdo de Boas-Vindas
├── unidade-1/                 # entrada e conteúdo da Unidade 1
├── unidade-2/                 # conteúdo, ferramentas e estilos próprios
├── unidade-3/                 # conteúdo, ferramentas e estilos próprios
├── unidade-4/                 # conteúdo, ferramentas e estilos próprios
├── conclusao/                 # entrada e conteúdo da Conclusão
└── biblioteca/                # entrada do acervo
assets/
├── css/                       # identidade visual e componentes comuns
├── js/
│   ├── app.js                 # ciclo de vida compartilhado
│   ├── config.js              # adaptação das conexões e documentos locais
│   ├── core/                  # rotas locais, destinos e persistência
│   ├── components/            # menu, acessibilidade e interações comuns
│   ├── data/                  # catálogo, acervo e metadados
│   ├── services/              # contrato opcional com Moodle
│   └── views/                 # renderização comum
├── documents/                 # materiais locais usados nas aulas e no acervo
├── images/                    # imagens e miniaturas
└── ...                        # flipbook, vídeo, linha do tempo e pilares
scripts/build-projects.mjs      # seleção das dependências e geração dos ZIPs
dist/
├── home/, introducao/, ...     # projetos estáticos com index.html próprio
├── unidade-01/ ... unidade-04/ # nomes finais das unidades com dois dígitos
└── packages/                  # exatamente nove ZIPs de publicação
```

As pastas-fonte reutilizam arquivos comuns do repositório para que mudanças visuais sejam feitas em um único lugar. **A independência de publicação é garantida pelo build**: cada pasta de `dist/` contém o necessário para abrir seu `index.html` sem acessar as pastas de outros projetos. Não há um servidor de aplicação ou uma Home que precise estar carregada para uma unidade funcionar.

## Conteúdo e dependências

Cada unidade define suas páginas em `projects/<slug>/content.js`. As Unidades 3 e 4 separam os blocos didáticos em `source-content.js` e dados interativos em `interactions.js`; as Unidades 2 a 4 mantêm `tools.js` e `styles.css` locais. A Unidade 2 também mantém a transcrição `plantas-uso-seguro.js`. Os estilos de práticas usados pelas três unidades ficam em `assets/css/practice-content.css`; o `styles.css` da Unidade 2 é um ponto para ajustes específicos.

`assets/js/data/catalog.js` descreve o curso e os cards, sem importar o conteúdo completo das unidades. `assets/js/data/course.js` é um agregador de compatibilidade para os testes e ferramentas que precisam consultar todas as unidades; ele não é a entrada dos projetos publicados.

Os componentes comuns preservam banner, menu, rodapé, paginação, foco, anúncios acessíveis e redução de movimento. O [sistema editorial](docs/design-system-conteudo.md) continua limitado ao artigo com `data-content-design="editorial"`. Páginas com `<pics-flipbook>` preservam a composição própria.

## Conexões entre projetos

`course-connections.js` é a fonte de manutenção de `connections`, `activities` e `settings`. O resolvedor em `assets/js/core/project-links.js` distingue três casos:

1. Página da própria unidade: fragmento local, mantendo a leitura no mesmo recurso.
2. Outro projeto com URL configurada: link para o recurso correspondente, incluindo a página quando aplicável.
3. Outro projeto sem URL: endereço local no desenvolvimento; link desativado no pacote de publicação.

Essa regra evita supor que diferentes recursos Arquivo do Moodle compartilhem pastas. O build identifica a saída como independente e inclui uma cópia da configuração. Uma alteração central só chega aos recursos publicados depois da geração e substituição dos respectivos pacotes.

Na fonte, `<base href="../../">` permite reutilizar as referências `./assets/...` do conteúdo. A saída remove essa base: seu `index.html` fica na raiz e os acessos permanecem dentro do pacote. Os caminhos dos imports JavaScript são resolvidos a partir de cada módulo.

## Geração e atualização

`npm run build` gera os nove projetos; `npm run build -- --project unidade-2` gera `dist/unidade-02/` e `dist/packages/unidade-02.zip`. O nome de distribuição é derivado do identificador do projeto, mantendo os slugs e favoritos existentes. As dependências JavaScript e os recursos locais necessários são incluídos na saída correspondente. Arquivos de conteúdo das outras unidades não precisam acompanhar uma unidade publicada. A Biblioteca inclui os materiais do acervo para disponibilizar seus downloads de forma independente.

Para atualizar um texto, altere a unidade e publique seu novo ZIP. Se o mesmo material também aparece na Biblioteca, atualize o pacote da Biblioteca. Para ajustar o design comum ou os destinos, regenere os pacotes que utilizam a mudança.

Os nove resultados são `home.zip`, `introducao.zip`, `boas-vindas.zip`, `unidade-01.zip`, `unidade-02.zip`, `unidade-03.zip`, `unidade-04.zip`, `conclusao.zip` e `biblioteca.zip`. As pastas `projects/` da fonte não devem ser compactadas diretamente: suas dependências compartilhadas são incorporadas pelo build.

## Home incorporada na seção Geral

O iframe e o script de ajuste de altura pertencem ao HTML da seção do Moodle, inserido manualmente pelo responsável. O projeto não injeta conteúdo na página do curso e não cria uma segunda forma de incorporação.

O ciclo de vida identifica se a página está em um frame e sinaliza esse contexto com `is-embedded` no elemento raiz. Nesse contexto, `body`, `#app` e a tela usam a altura natural do conteúdo, sem um piso baseado na altura atual do iframe. Isso permite que a medição externa de `body.scrollHeight` diminua após uma mudança de largura ou de conteúdo, além de crescer quando necessário. A Home conserva seu layout responsivo.

Os cards já abrem as unidades e a Biblioteca em nova aba. No contexto incorporado, os links correspondentes do menu também abrem em nova aba, mantendo a Home no iframe da seção. A paginação de cada unidade continua no seu próprio documento.

O modo **Abrir** do recurso Home é recomendado para que `mod/resource/view.php` entregue o documento principal, sem uma moldura de apresentação adicional. O redimensionador fornecido depende de acesso de mesma origem ao documento do iframe; restrições do editor, dos cabeçalhos HTTP e da implantação não podem ser removidas pelo pacote estático. O [guia Moodle](MOODLE-INTEGRATION.md) distingue esses requisitos do ambiente e lista a conferência após a publicação.

## Progresso e Moodle

`ProgressStore` salva páginas visitadas no armazenamento local e tolera indisponibilidade desse armazenamento. Por padrão, o caminho do recurso separa os estados; `settings.instanceId` permite definir um escopo explícito. Dados locais continuam sujeitos ao navegador e à origem em que o recurso é aberto.

`MoodleBridge` dispara `pics:progresschange` e chama opcionalmente `window.PICSMoodleAdapter.saveProgress`. Os ZIPs estáticos não implementam persistência de notas, conclusão ou relatórios no servidor. Uma integração de atividade Moodle pode aproveitar esse contrato sem alterar os conteúdos.

Os testes verificam conteúdo, componentes, navegação e empacotamento. O teste de incorporação executa a Home em iframe local com a rotina externa de 500 ms e endereços simulados de recurso e `pluginfile.php`. O [relatório de revisão](docs/relatorio-arquitetura-moodle.md) registra os resultados e as limitações. O fluxo de publicação está em [MOODLE-INTEGRATION.md](MOODLE-INTEGRATION.md).
