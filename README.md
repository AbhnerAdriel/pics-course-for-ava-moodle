# PICS — Módulo 01 (SPA para Moodle)

Esta versão reorganiza o projeto original como uma **Single Page Application sem dependências externas de JavaScript**. A navegação é feita por rotas com `#`, evitando a necessidade de regras de reescrita no servidor e mantendo compatibilidade com arquivos servidos pelo `pluginfile.php` do Moodle.

## Principais melhorias

- uma única página HTML e navegação sem recarregamento completo;
- rotas compartilháveis e compatíveis com voltar/avançar do navegador;
- cards de unidades disponíveis abertos em nova aba, sempre a partir da primeira página;
- indicador da página atual junto à paginação, sem progresso agregado na página principal;
- camada opcional para sincronização com um plugin Moodle;
- foco gerenciado, menu com bloqueio de foco, `aria-live`, skip-link e suporte a `prefers-reduced-motion`;
- imagens otimizadas em WebP e nomes de arquivos portáveis;
- JavaScript modular, sem jQuery, sem código inline e sem etapa obrigatória de build;
- testes automatizados do roteador, das visualizações e do registro de páginas visitadas.
- [sistema de design do conteúdo das unidades](docs/design-system-conteudo.md), com badges, divisórias, composições de imagem e caixas de destaque; páginas de flipbook preservam seu layout próprio.

## Executar localmente

```bash
npm start
```

Abra `http://localhost:8080`.

Para validar o pacote:

```bash
npm run check
```

## Gerar os PDFs dos slides

```bash
npm run export:slides
```

O exportador atualiza os três PDFs de slides das Unidades 1 e 2 em `assets/documents`.
Cada arquivo começa com uma capa com o título e a unidade, usando o fundo, as cores
e as fontes dos slides. As páginas seguintes contêm um slide por página.
É necessário Node.js 22 ou superior e Chrome/Edge instalado; `BROWSER_BIN` permite
indicar outro executável Chromium.

## Atualizar as imagens da biblioteca

```bash
python -m pip install -r scripts/requirements-previews.txt
npm run export:library
```

O comando renderiza a primeira página de cada PDF local em WebP e gera as
ilustrações de identificação dos vídeos e links, seguindo a paleta do projeto.
Todas as imagens publicadas usam WebP, inclusive as ilustrações e as imagens
genéricas por tipo, para manter a mesma compatibilidade das capas dos PDFs.
Execute novamente depois de substituir um PDF ou de executar `npm run export:slides`.
As miniaturas ficam em `assets/images/library`; o manifesto gerado registra o
arquivo de origem e seu hash para conferir se a capa corresponde ao PDF atual.
`PYTHON_BIN` permite indicar o Python de um ambiente virtual. Python e suas
dependências são necessários apenas para gerar as imagens; o curso publicado
continua usando somente arquivos estáticos.

## Publicar no Moodle como arquivo HTML

1. Compacte o conteúdo desta pasta, mantendo `index.html` na raiz.
2. No curso, adicione um recurso **Arquivo**.
3. Envie e descompacte o `.zip` na área de arquivos do recurso.
4. Defina `index.html` como arquivo principal.
5. Escolha a forma de exibição desejada, normalmente **Abrir** ou **Incorporar**.

As rotas têm o formato:

```text
#/unidade/introducao/pagina/1
#/unidade/boas-vindas/pagina/3
#/unidade/unidade-1/pagina/2
#/unidade/unidade-1/pagina/3
#/unidade/unidade-1/pagina/4
#/unidade/unidade-1/pagina/5
#/unidade/unidade-1/pagina/6
#/unidade/unidade-1/pagina/7
#/unidade/unidade-1/pagina/8
```

Por serem rotas com fragmento, o Moodle sempre entrega o mesmo `index.html` e não precisa conhecer as rotas internas.

## Configurar links externos

A seção **Conclusão**, disponível na home e na rota `#/unidade/conclusao/pagina/1`,
contém uma única página com as atividades de Autoavaliação e Avaliação do módulo.
Os botões abrem em nova aba. Os destinos podem ser ajustados em `selfAssessmentUrl`
e `moduleAssessmentUrl`, no arquivo `assets/js/config.js`.

Edite `assets/js/config.js`. Os campos `forumUrl`, `unitOneAssessmentUrl` e `welcomeFormUrl` recebem, respectivamente, os endereços reais do fórum, da avaliação da Unidade 1 e do formulário no Moodle. Quando o mesmo pacote for reutilizado em contextos diferentes, defina também um `instanceId` único para separar o progresso local de cada instância.

Os links com `data-config-link` priorizam a URL configurada e, depois, a configuração indicada em `data-config-fallback`. Se ambas estiverem vazias, usam o endereço do próprio `href`. O link fica desativado quando nenhum destino está disponível; `href="#"` é apenas um marcador.

## Integração futura com um plugin Moodle

A SPA dispara o evento `pics:progresschange` sempre que uma página é visitada. Um plugin pode também fornecer:

```js
window.PICSMoodleAdapter = {
    async saveProgress(detail) {
        // Chamar core/ajax ou outro adaptador definido pelo plugin.
    },
};
```

A aplicação continua funcionando mesmo quando esse adaptador não existe.

## Conteúdo disponível

O pacote contém conteúdo publicado para **Introdução**, **Boas-Vindas** e as oito primeiras páginas da **Unidade 1**. A segunda página da Unidade 1 incorpora um flipbook interativo autocontido, disponível em `assets/flipbook`. A terceira página integra o componente visual de vídeo disponível em `assets/video`; o exemplo fornecido usa um iframe do `youtube-nocookie.com` e requer conexão com a internet para reprodução. A quarta página apresenta o histórico das PICS no SUS e uma linha do tempo horizontal autocontida, disponível em `assets/horizontal-timeline`. A quinta página apresenta, em texto corrido, a importância das PICS para a ampliação do cuidado em saúde, organiza seus cinco pontos principais no componente animado `pillar-stack`, disponível em `assets/pillar-stack`, e conclui com questões para reflexão e referências. A sexta página aborda políticas públicas, diretrizes da PNPIC, articulação com outras políticas de saúde, direitos da população, conclusão, perguntas e referências, reutilizando os padrões visuais das páginas anteriores. A sétima página reutiliza o conteúdo interativo da segunda página com o título “Papel dos ACS e ACE na promoção e fortalecimento das PICS”. A oitava página reúne a leitura complementar “Linha do tempo CNPICS”, o fórum “Dialogando com a Prática” e a avaliação da Unidade 1. A seção Conclusão reúne, em uma única página, os acessos à Autoavaliação e à Avaliação do módulo.
