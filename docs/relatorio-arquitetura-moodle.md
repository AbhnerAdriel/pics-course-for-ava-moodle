# Revisão da arquitetura para nove recursos Arquivo

Revisão realizada em 2 de dezembro de 2026, a partir do prompt de arquitetura Moodle fornecido em PDF pelo solicitante. A análise inicial foi feita antes das correções desta revisão e incluiu as entradas, o código de navegação, as folhas de estilo, a configuração, o build, os testes e os manifestos dos nove pacotes existentes.

## Diagnóstico solicitado

| Pergunta | Situação encontrada antes das correções | Adequação e evidência |
| --- | --- | --- |
| 1. A arquitetura corresponde exatamente ao modelo descrito? | O núcleo de nove recursos independentes já existia. Faltavam os nomes finais das unidades com dois dígitos e a validação específica da Home incorporada. | A distribuição usa `unidade-01` a `unidade-04`; o contexto incorporado recebeu tratamento de altura e navegação. A publicação na instalação Moodle real permanece sob conferência. |
| 2. Existem nove projetos independentes? | Sim, como projetos de publicação. As pastas de desenvolvimento compartilham o sistema visual, conforme permitido pelo prompt. | Há nove entradas em `projects/` e nove pastas estáticas de entrega. `collectProjectFiles` rejeita dependências de arquivos de outro projeto. |
| 3. Cada projeto pode ser compactado e publicado individualmente? | Sim, usando a saída do build. Compactar diretamente uma pasta-fonte de `projects/` deixaria de fora dependências compartilhadas. | Cada pasta final de `dist/` tem `index.html` na raiz e seu próprio ZIP. O guia orienta enviar os pacotes de `dist/packages/`. |
| 4. Cada projeto tem entrada e dependências próprias? | Sim nos pacotes: os manifestos dos nove projetos foram conferidos; não havia arquivo listado ausente nem código de outra entrada. | O build copia a cadeia de imports, CSS, fontes, imagens, PDFs e recursos derivados de flipbook necessários. A saída não conserva o `<base>` usado na fonte. |
| 5. A Home integra os outros recursos mesmo separada? | Sim. Existem acessos às sete partes do percurso e à Biblioteca, resolvidos pela configuração central. As URLs reais estavam vazias. | `course-connections.js` reúne os nove destinos. Em produção, um destino ainda vazio fica desativado; após configurar e gerar os pacotes, a navegação usa a URL Moodle correspondente. |
| 6. A Home está preparada para o iframe apresentado? | Não havia validação desse cenário. O piso `min-height: 100vh` de `body` e `#app` podia impedir a redução da altura no redimensionador externo. | `frame-context.js` identifica a incorporação; o CSS usa altura natural nesse contexto e os links externos da Home preservam o iframe. O script de 500 ms continua fora do projeto, no HTML da seção Moodle. |
| 7. Há caminhos, rotas ou scripts incompatíveis? | Não foram encontradas dependências de diretórios de outros recursos nos finais. A compatibilidade do iframe e dos caminhos Moodle precisava de teste específico. | Assets internos são relativos ao pacote; a paginação usa o próprio documento e preserva caminho e consulta. O teste de incorporação simula `mod/resource/view.php` e `pluginfile.php`. Um wrapper de exibição Moodle ainda pode reter o fragmento de destino, motivo da recomendação de **Abrir** e da conferência após publicar. |
| 8. É necessária infraestrutura adicional em produção? | Não. Node.js e as ferramentas auxiliares pertencem ao desenvolvimento. | Os nove resultados são HTML, CSS, JavaScript, fontes e materiais estáticos. Não exigem servidor Node, plugin adicional ou mudança no core. O adaptador Moodle opcional não é uma dependência de execução. |

## Correções desta revisão

1. **Nomes de entrega:** `packageName(id)` deriva `unidade-01` a `unidade-04` para pastas e ZIPs, preservando `unidade-1` a `unidade-4` como identificadores de conteúdo, configuração e rotas. As saídas antigas sem zero foram removidas da entrega.
2. **Altura incorporada:** o contexto de frame é identificado sem acessar o DOM da página que o contém. Nesse contexto, foram retirados os pisos de altura relacionados ao viewport. Isso permite ao script externo ajustar a altura para cima e para baixo. A região de anúncios acessíveis tem posição explícita para não acrescentar altura fora do conteúdo.
3. **Navegação da Home:** os cards continuam abrindo os recursos em nova aba. Quando a Home está incorporada, os acessos equivalentes do menu também abrem em nova aba; a página do curso e sua Home permanecem abertas.
4. **Verificação e documentação:** foram acrescentados testes do contexto de frame e uma verificação no navegador com o iframe e a rotina externa fornecidos. Os guias agora distinguem a fonte compartilhada, os nove pacotes isolados e as condições do ambiente Moodle.

Não foi criada outra forma de incorporar a Home. O HTML do iframe não foi inserido no pacote, e o endereço ilustrativo do PDF não foi adotado como URL real. Conteúdos didáticos, identidade visual e componentes existentes foram preservados.

## Entregáveis

| Projeto | Pasta estática | ZIP |
| --- | --- | --- |
| Home | `dist/home/` | `dist/packages/home.zip` |
| Introdução | `dist/introducao/` | `dist/packages/introducao.zip` |
| Boas-Vindas | `dist/boas-vindas/` | `dist/packages/boas-vindas.zip` |
| Unidade 1 | `dist/unidade-01/` | `dist/packages/unidade-01.zip` |
| Unidade 2 | `dist/unidade-02/` | `dist/packages/unidade-02.zip` |
| Unidade 3 | `dist/unidade-03/` | `dist/packages/unidade-03.zip` |
| Unidade 4 | `dist/unidade-04/` | `dist/packages/unidade-04.zip` |
| Conclusão | `dist/conclusao/` | `dist/packages/conclusao.zip` |
| Biblioteca | `dist/biblioteca/` | `dist/packages/biblioteca.zip` |

A configuração está em [`course-connections.js`](../course-connections.js), a organização técnica em [`ARCHITECTURE.md`](../ARCHITECTURE.md) e o procedimento de envio, configuração e incorporação em [`MOODLE-INTEGRATION.md`](../MOODLE-INTEGRATION.md).

## Validações

| Verificação | Resultado desta revisão | Evidência |
| --- | --- | --- |
| Estrutura e testes automatizados | Aprovados: 108 testes. | `npm run check` |
| Geração das nove pastas e ZIPs com os nomes exigidos | Aprovada. | `npm run build`; `package-manifest.json` de cada saída |
| Integridade dos ZIPs e isolamento dos arquivos | Aprovados nos nove arquivos: CRC válido, arquivos do manifesto presentes e nenhum código de outro projeto. | Verificação dos ZIPs e manifestos de cada saída |
| Navegação e arquivos em cada pacote isolado | Aprovados: dez cenários, incluindo os nove pacotes e a fonte; todas as 36 páginas das unidades, Home e Biblioteca, sem erros locais de JavaScript, HTTP ou assets ausentes. | `npm run smoke`; `dist/qa/smoke-report.json` |
| Home em iframe com medição a cada 500 ms | Aprovada: dez verificações, incluindo altura inicial zero, desktop, celular, redução de altura, menu, links externos e ausência de erros locais. | `npm run smoke:iframe`; `dist/qa/iframe/iframe-report.json` |
| Instalação real do Moodle | Não executada: não houve acesso a uma instalação para publicação. | Roteiro de conferência no guia Moodle |

O teste de iframe usa uma página externa local com o trecho fornecido, começando em `height="0"`, e a medição de `body.scrollHeight` a cada 500 ms. Simula uma URL `mod/resource/view.php` que redireciona para um endereço com prefixo `pluginfile.php`, mantendo os arquivos internos no próprio pacote.

Na medição final, a Home ocupou 3.857 px em desktop de 1.440 px de largura, cresceu para 5.813 px na largura de 390 px e voltou a 3.857 px ao retornar ao desktop. Não houve excesso horizontal, e a abertura e o fechamento do menu não acrescentaram altura persistente. Os oito links do menu incorporado receberam `_blank`; um clique real abriu Introdução fora do frame e preservou a Home na página do curso. As capturas em desktop e celular foram conferidas visualmente.

Essa simulação verifica carregamento, navegação e altura dinâmica em contexto incorporado. Não reproduz autenticação, permissões, editor, tema e políticas HTTP de uma instalação Moodle específica.

## Limitações e conferência após publicar

As URLs reais dos nove recursos precisam ser informadas pelo responsável após criá-los. A configuração central deve ser distribuída novamente pelos pacotes depois dessa etapa.

O maior ZIP desta entrega é a Biblioteca, com aproximadamente 86,7 MiB. O limite de upload do curso precisa comportar esse arquivo; os documentos locais foram preservados no pacote para manter o acervo independente.

O redimensionador fornecido depende de o documento final da Home ter a mesma origem da página do curso. Em outra origem, `contentDocument` não fica disponível. A filtragem do HTML salvo na seção ou uma política que bloqueie o script também pode impedir o ajuste de altura. Essas condições são do navegador e do ambiente Moodle, e o código estático não as pode sobrepor. [Acesso ao documento do iframe](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/contentDocument), [conteúdo confiável no Moodle](https://docs.moodle.org/en/Site_security_settings#Enable_trusted_content).

Recomenda-se **Abrir** para entregar o HTML diretamente ao iframe já existente na seção Geral. **Incorporar** pode introduzir uma moldura adicional, alterando a medição e o destino dos fragmentos. O procedimento precisa ser conferido com uma conta de estudante, incluindo os links da Biblioteca para páginas específicas. [Opções de exibição do recurso Arquivo](https://docs.moodle.org/en/File_resource_settings#Appearance).

Cabeçalhos HTTP podem restringir a incorporação e a execução de scripts. O guia apresenta a identificação desses bloqueios, sem exigir plugin, alteração de core ou desativação global de proteções. [CSP de frames](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors), [CSP de scripts](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src).

Materiais de serviços externos continuam dependendo desses serviços. Progresso e exercícios locais continuam armazenados no navegador, sem envio automático de notas ou conclusão ao Moodle. Nenhuma dessas funcionalidades exige um servidor de aplicação externo para executar os nove projetos.
