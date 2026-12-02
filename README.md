# PICS — projetos independentes para Moodle

O curso está dividido em **nove projetos com entradas próprias**. A Home conecta as sete partes do percurso e a Biblioteca Digital. Cada projeto pode ser publicado e atualizado como um recurso **Arquivo** separado no Moodle, com o mesmo layout e os mesmos componentes visuais.

| Projeto | Entrada no desenvolvimento | Pacote para Moodle |
| --- | --- | --- |
| Página Inicial | `projects/home/index.html` | `dist/packages/home.zip` |
| Introdução | `projects/introducao/index.html` | `dist/packages/introducao.zip` |
| Boas-Vindas | `projects/boas-vindas/index.html` | `dist/packages/boas-vindas.zip` |
| Unidade 1 | `projects/unidade-1/index.html` | `dist/packages/unidade-01.zip` |
| Unidade 2 | `projects/unidade-2/index.html` | `dist/packages/unidade-02.zip` |
| Unidade 3 | `projects/unidade-3/index.html` | `dist/packages/unidade-03.zip` |
| Unidade 4 | `projects/unidade-4/index.html` | `dist/packages/unidade-04.zip` |
| Conclusão | `projects/conclusao/index.html` | `dist/packages/conclusao.zip` |
| Biblioteca Digital | `projects/biblioteca/index.html` | `dist/packages/biblioteca.zip` |

## Executar e verificar

Use Node.js 22 ou superior. Não é necessário instalar dependências npm para executar, testar ou gerar os pacotes.

```bash
npm start
```

Abra `http://localhost:8080`. A entrada da raiz encaminha para a Home; cada endereço da tabela também abre diretamente. Os arquivos precisam ser servidos por HTTP, como no Moodle, para carregar os módulos JavaScript e o manifesto do flipbook.

```bash
npm run check
npm run build
```

O build gera uma pasta autossuficiente em `dist/<pacote>/`, com `index.html` na raiz, e seu ZIP em `dist/packages/`. Os nomes finais das unidades usam dois dígitos (`unidade-01` a `unidade-04`); os identificadores de conteúdo, configuração e desenvolvimento continuam `unidade-1` a `unidade-4`. Para gerar somente um projeto:

```bash
npm run build -- --project unidade-2
```

As pastas geradas contêm suas próprias dependências. Uma unidade publicada não precisa buscar scripts, estilos ou documentos no recurso da Home, da Biblioteca ou de outra unidade.

Para conferir os pacotes no navegador, execute `npm run smoke` depois do build. O teste usa Chrome ou Edge, percorre as páginas de cada pacote servido isoladamente e verifica também a navegação da fonte. `BROWSER_BIN` permite escolher o executável. As capturas de conferência ficam em `dist/qa/`.

Para abrir manualmente um pacote isolado, use `npm start -- --dir dist/unidade-02` e acesse `http://localhost:8080`.

Para verificar a Home incorporada com o iframe e o redimensionamento a cada 500 ms fornecidos pelo solicitante, execute `npm run smoke:iframe` depois do build. O teste usa endereços locais que simulam `mod/resource/view.php` e `pluginfile.php`, variações de largura e links entre recursos. Os resultados ficam em `dist/qa/`; essa simulação não substitui a conferência na instalação Moodle real.

## Configurar as conexões

Edite **[course-connections.js](course-connections.js)** antes da publicação:

- `connections`: endereços dos nove projetos no Moodle;
- `activities`: fóruns, avaliações, formulário e mídias externas;
- `settings`: identificadores de armazenamento do progresso local.

```js
export const connections = Object.freeze({
    home: 'https://seu-moodle.example/mod/resource/view.php?id=101',
    introducao: 'https://seu-moodle.example/mod/resource/view.php?id=102',
    'boas-vindas': 'https://seu-moodle.example/mod/resource/view.php?id=103',
    'unidade-1': 'https://seu-moodle.example/mod/resource/view.php?id=104',
    'unidade-2': 'https://seu-moodle.example/mod/resource/view.php?id=105',
    'unidade-3': 'https://seu-moodle.example/mod/resource/view.php?id=106',
    'unidade-4': 'https://seu-moodle.example/mod/resource/view.php?id=107',
    conclusao: 'https://seu-moodle.example/mod/resource/view.php?id=108',
    biblioteca: 'https://seu-moodle.example/mod/resource/view.php?id=109',
});
```

Esses endereços são exemplos. Use os IDs reais do seu curso. Informe as URLs sem fragmento `#`; o curso acrescenta a página de destino quando necessário.

No desenvolvimento, conexões vazias usam os projetos locais. Nos pacotes gerados, links para outros projetos sem URL configurada ficam desativados; a leitura e a paginação da própria unidade continuam disponíveis. Após alterar conexões, gere novamente e substitua os pacotes publicados para distribuir a configuração atualizada.

Para publicar cada ZIP, siga **[MOODLE-INTEGRATION.md](MOODLE-INTEGRATION.md)**. O guia explica a incorporação manual da Home na seção Geral, a exibição recomendada e os requisitos do script externo de altura. O projeto não cria outro mecanismo de incorporação.

## Home dentro do curso

A Home pode ser aberta diretamente ou dentro do iframe inserido manualmente na seção 0/Geral. No contexto incorporado, a página usa sua altura natural para que o script externo possa ampliar e reduzir o iframe quando o conteúdo ou a largura mudarem. Os acessos a outros recursos abrem em nova aba, preservando a Home na página do curso.

O script fornecido lê `iframe.contentDocument.body.scrollHeight`; por isso, o documento efetivamente carregado precisa ter a mesma origem da página do curso. O recurso Home deve usar **Abrir**, evitando uma segunda moldura Moodle dentro do iframe. Permissões do editor, filtragem do HTML e políticas do servidor ainda precisam ser conferidas no Moodle real. Veja os detalhes e o roteiro de validação no [guia de publicação](MOODLE-INTEGRATION.md#4-incorporar-a-home-na-seção-0geral).

O [relatório de revisão](docs/relatorio-arquitetura-moodle.md) registra o diagnóstico solicitado, as correções e o alcance dos testes.

## Manutenção

Cada pasta de unidade reúne `project.js`, `index.html` e `content.js`. As Unidades 2, 3 e 4 também mantêm ali seus estilos, ferramentas e dados específicos. Edite o conteúdo na pasta da unidade correspondente; os arquivos de `dist/` são gerados e serão sobrescritos.

Os elementos comuns ficam em `assets/`: identidade visual, renderização do banner, menu, paginação, acessibilidade e componentes interativos. Assim, um ajuste comum mantém o visual consistente. Depois de modificar um componente compartilhado, gere e atualize os pacotes que o utilizam. A [arquitetura](ARCHITECTURE.md) detalha essa organização.

O progresso de leitura é salvo no navegador. Avaliações locais e páginas visitadas não enviam notas ou conclusão ao Moodle. O contrato opcional `window.PICSMoodleAdapter` continua disponível para uma integração futura.

## PDFs dos slides e imagens da Biblioteca

```bash
npm run export:slides
```

Atualiza os três PDFs de slides das Unidades 1 e 2 em `assets/documents`. Requer Chrome ou Edge instalado; `BROWSER_BIN` permite indicar outro executável Chromium.

```bash
python -m pip install -r scripts/requirements-previews.txt
npm run export:library
```

Atualiza as miniaturas WebP da Biblioteca em `assets/images/library`. Execute depois de substituir um PDF ou gerar novos slides. `PYTHON_BIN` permite indicar outro Python. Essas dependências são usadas apenas na geração das imagens; os recursos publicados continuam estáticos. Gere novamente os pacotes afetados depois de atualizar esses materiais.

O [sistema de design do conteúdo](docs/design-system-conteudo.md) descreve os padrões de leitura e a preservação do layout próprio das páginas com flipbook.
