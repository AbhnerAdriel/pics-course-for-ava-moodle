# Integração da Unidade 4

Após a integração, por solicitação do usuário, foi removido da página 1 o bloco “Unidade 4 - Aula completa”, “Identificação da aula” e os campos Título, Curso, Carga horária estimada e Descrição. Foram retirados os colchetes de “Acolhimento e contextualização” e adicionada a etiqueta “Introdução” à esquerda da linha superior, repetindo o padrão da Unidade 3. O inventário original do ZIP foi preservado, e a conferência considera essas alterações autorizadas.

A unidade usa como fonte `unidade-04.zip`, especialmente `unidade-04/index.html`, `js/data.js` e `js/script.js`. Após a integração, a avaliação da aprendizagem foi removida integralmente por solicitação do usuário. A antiga página 6 passou a se chamar “Refletir, praticar e encerrar”, e “Referências e materiais complementares” passou a constituir a página 7. Os colchetes desse título e de “Encerramento e continuidade” foram retirados.

## Conteúdo e apresentação

`projects/unidade-4/source-content.js` contém os blocos do HTML de origem, com alterações somente na marcação de apresentação. `projects/unidade-4/interactions.js` contém os sete tipos de grupos, os seis conceitos, os três roteiros, os quatro pares da associação e as cinco questões originais. `projects/unidade-4/content.js` reúne esses conteúdos e registra as páginas, com entrada própria em `projects/unidade-4/index.html`.

O banner, o menu, a paginação e o progresso são os componentes existentes. A unidade reutiliza as estruturas de leitura, destaques, referências, abas e questionário da Unidade 2; `projects/unidade-4/styles.css` aplica a mesma identidade visual e ajusta os componentes específicos sem mudar as demais unidades. A abertura utiliza a imagem da Unidade 4 já existente no projeto, com proporção original e descrição acessível.

Os grupos usam `details`, com o primeiro aberto. O mapa e os roteiros usam `bindContentSliders`, com seleção por botões, setas, Home e End. Os detalhes de cada roteiro mantêm o passo a passo em ordem. A página 6 tem navegação local pelos títulos originais para facilitar o acesso aos trechos extensos.

`bindUnitFourTools` implementa a associação por clique, teclado e arrastar/soltar, com reposicionamento dos termos, progresso, mensagens originais e reinício. A avaliação exige uma resposta para cada questão, usa o gabarito original e concede dois pontos por acerto. O feedback “Você acertou!” aparece somente nas respostas corretas; nas incorretas, a alternativa correta é identificada. Nenhum feedback didático foi inventado. A tentativa é preservada em `sessionStorage`, com reinício disponível. A nota é local e não é enviada ao livro de notas do Moodle.

Os estados das respostas têm indicação visual por símbolos e cores, além de atributos acessíveis. Os listeners e os atributos temporários são removidos/restaurados ao sair da rota.

## Materiais de apoio e recursos previstos

O ZIP menciona 15 PDFs, mas traz somente `docs/LEIA-ME.txt`. Os documentos correspondentes foram obtidos de suas fontes ou repositórios institucionais e anexados em `assets/documents/unidade-4/`. Todos os links continuam nos trechos e na sequência da fonte. `unidade-4-recursos.json` registra a origem, a edição, o tamanho, o SHA256 e a conferência de integridade/título de cada documento.

A HQ5, seu roteiro completo e a gravação VA4 não estão no ZIP. As notas de produção e as reservas de recursos não foram apresentadas ao aluno. Os dois links do Globoplay são referências originais e continuam identificados pelo texto original; não foram usados como se fossem a gravação VA4. A unidade está preparada para incorporar o vídeo final pela configuração `unitFourVideoUrl`, usando arquivo de vídeo ou URL de incorporação. O fórum usa `unitFourForumUrl`; essas URLs devem ser informadas na seção `activities` de `course-connections.js`. Limpar a URL do fórum desativa seu botão.

Os campos “[A DEFINIR]” de carga horária e “[A DEFINIR PELA COORDENAÇÃO DO CURSO]” de nota mínima permanecem como na fonte. A duração de 60 minutos do roteiro ACS e os tempos de suas etapas, que somam 130 minutos, também foram preservados, sem correção editorial.

## Verificação

`tests/fixtures/unit-four-source-text.json` registra os arquivos de origem e seus hashes, os 145 blocos/176 segmentos didáticos, os 88 textos dinâmicos, as cinco questões, as mensagens, os links e as notas editoriais separadas. `tests/unit-four-content.test.mjs` verifica fidelidade, ordem, ausência de duplicações indevidas, integração, referências de acessibilidade e os 15 PDFs. `tests/unit-four-tools.test.mjs` verifica avaliação, associação, reinício, recuperação, cleanup e navegação local.

As páginas foram conferidas no Chrome em 1366, 390 e 320 pixels, sem transbordamento horizontal nem imagens ausentes. Também foram conferidos o primeiro item aberto, as abas por teclado, os três roteiros, os quatro pares por clique/teclado/arraste, o reinício, os atalhos locais e o card da Unidade 4 na página principal. Todos os 15 PDFs responderam corretamente pelo servidor local.
