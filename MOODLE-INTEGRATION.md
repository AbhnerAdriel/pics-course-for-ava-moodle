# Preparar os nove ZIPs e publicar o curso no Moodle

Este guia explica o que fazer **no Moodle**, **no editor de arquivos** e **no terminal do seu computador**, nessa ordem.

**Para gerar os nove ZIPs, o comando é somente `npm run build`.** Ele gera todos os pacotes de uma vez. Os comandos `npm run check`, `npm run smoke` e `npm run smoke:iframe` são testes de desenvolvimento e não são etapas obrigatórias deste roteiro. A função de cada um está no final do guia.

O comando de geração não envia arquivos para o Moodle: ele cria ou atualiza os ZIPs no seu computador. Você fará o envio pelo navegador depois.

O caminho completo será:

1. **No Moodle:** criar os nove recursos com um arquivo provisório pequeno.
2. **No Moodle:** copiar a URL de cada recurso.
3. **No computador:** preencher e salvar essas URLs em `course-connections.js`.
4. **No terminal:** abrir a pasta do projeto e executar `npm run build`.
5. **No computador:** localizar os nove ZIPs prontos em `dist/packages/`.
6. **No Moodle:** substituir o arquivo provisório de cada recurso pelo ZIP correto.
7. **No Moodle:** conferir a navegação com acesso de estudante.
8. **Na seção Geral:** incorporar a Home usando o iframe que você já utiliza.

**Seu objetivo de deixar os nove ZIPs prontos termina na etapa 5.** As etapas seguintes explicam como publicá-los e conferir o curso.

## Antes de começar

- Tenha acesso ao curso Moodle com permissão para adicionar e editar recursos.
- No computador usado para gerar os ZIPs, tenha Node.js instalado. O projeto orienta usar a versão 22 ou superior; o npm acompanha a instalação do Node.js.
- A pasta principal deste projeto é `C:\pics-course-for-ava-moodle`. Ela contém `package.json`, `course-connections.js`, `projects/` e `assets/`.
- Para gerar os pacotes deste projeto, não é necessário executar `npm install`, iniciar um servidor ou instalar plugins no Moodle.

Node.js e npm são usados apenas no seu computador, durante a preparação. O Moodle receberá os arquivos estáticos já prontos.

## Etapa 1 — No Moodle: criar os nove recursos com um arquivo provisório

Você pode reservar os endereços dos nove recursos **antes de enviar os ZIPs definitivos**. Porém, no formulário padrão do Moodle, um recurso Arquivo precisa ter pelo menos um arquivo para ser salvo. [Validação oficial do recurso Arquivo](https://github.com/moodle/moodle/blob/MOODLE_405_STABLE/mod/resource/mod_form.php).

Faça o seguinte:

1. No seu computador, abra o Bloco de Notas.
2. Escreva `Conteúdo em preparação`.
3. Salve como `em-preparacao.txt`. Pode ser em Documentos ou outra pasta fácil de localizar, fora do projeto.
4. No Moodle, entre no curso e ative o **Modo de edição**.
5. Clique em **Adicionar uma atividade ou recurso** e escolha **Arquivo**.
6. Dê o nome **Home** ao recurso.
7. Envie o arquivo `em-preparacao.txt` na área de arquivos.
8. Em **Aparência → Exibir**, escolha **Abrir**, se essa opção estiver disponível.
9. Clique em **Salvar e voltar ao curso**.
10. Repita o procedimento para os outros oito nomes: **Introdução**, **Boas-Vindas**, **Unidade 1**, **Unidade 2**, **Unidade 3**, **Unidade 4**, **Conclusão** e **Biblioteca**.

Você pode usar o mesmo `em-preparacao.txt` nos nove recursos. Não é necessário criar nove arquivos de texto diferentes nem enviar os ZIPs completos nesta etapa.

**Resultado esperado:** o curso tem nove recursos Arquivo salvos. Cada um ainda mostra apenas a mensagem provisória, mas já possui seu endereço próprio.

Se você já criou os nove recursos usando os ZIPs anteriores, aproveite esses mesmos recursos e siga para a etapa 2.

## Etapa 2 — No Moodle: copiar os nove endereços

1. Volte à página principal do curso, onde aparecem os títulos dos nove recursos.
2. Clique com o botão direito sobre o título **Home**.
3. Escolha **Copiar endereço do link** ou a opção equivalente do navegador.
4. Anote o nome do recurso e o endereço copiado, por exemplo no Bloco de Notas.
5. Repita para os outros oito recursos.

O endereço do recurso normalmente tem este formato:

```text
https://seu-moodle.example/mod/resource/view.php?id=101
```

Esse endereço é apenas um exemplo. Você usará o domínio, os caminhos e os números reais copiados do seu curso.

**Copie o link do título do recurso na página do curso.** Não copie o endereço do arquivo de texto aberto, que pode conter `pluginfile.php` e `em-preparacao.txt`: esse arquivo será substituído depois.

Não acrescente `#`, nome de unidade ou número de página ao endereço copiado. O próprio projeto acrescenta a paginação quando necessário.

**Resultado esperado:** você tem nove URLs, identificadas pelos nomes dos respectivos recursos.

## Etapa 3 — No computador: preencher e salvar `course-connections.js`

Abra este arquivo no editor que você usa para o código:

```text
C:\pics-course-for-ava-moodle\course-connections.js
```

É o arquivo da **pasta principal** do projeto. Não edite as cópias que ficam dentro de `dist/` ou dos ZIPs.

Localize o trecho que começa com:

```js
export const connections = Object.freeze({
```

Preencha o espaço entre as aspas de cada item com a URL correspondente. O trecho ficará semelhante ao exemplo abaixo, **mas usando os endereços reais que você copiou**, não estes números ilustrativos:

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

Mantenha as aspas, vírgulas, nomes das chaves e demais linhas do arquivo. As chaves continuam sendo `unidade-1` a `unidade-4`; não as troque por `unidade-01` a `unidade-04`. Os dois dígitos são usados apenas nos nomes dos pacotes finais.

Depois de preencher, pressione **Ctrl + S** para salvar o arquivo.

### Se você também vai usar os fóruns, avaliações e formulário

No mesmo arquivo existe uma seção chamada `activities`. Os valores que já estão nela pertencem à configuração anterior do projeto; confira-os para não enviar os estudantes às atividades de outro curso.

Crie as atividades correspondentes no seu Moodle e coloque suas URLs nestes campos:

| Campo em `activities` | Destino |
| --- | --- |
| `forumUrl` | Fórum da Unidade 1 |
| `unitTwoForumUrl` | Fórum da Unidade 2 |
| `unitThreeForumUrl` | Fórum da Unidade 3 |
| `unitFourForumUrl` | Fórum da Unidade 4 |
| `unitOneAssessmentUrl` | Avaliação da Unidade 1 |
| `selfAssessmentUrl` | Autoavaliação |
| `moduleAssessmentUrl` | Avaliação do módulo |
| `welcomeFormUrl` | Formulário de Boas-Vindas |
| `unitThreeMeditationAudioUrl` | Áudio de meditação, quando disponível |
| `unitFourVideoUrl` | Vídeo final da Unidade 4, quando disponível |

Os nove ZIPs não criam essas atividades automaticamente. Elas são atividades adicionais do curso, separadas dos nove recursos Arquivo. Um campo de atividade deixado como `''` desativa seu botão enquanto o destino não estiver disponível. Salve novamente com **Ctrl + S** depois dos ajustes.

**Resultado esperado:** o arquivo central está salvo com os nove links dos recursos e, quando utilizadas, as URLs das atividades e mídias.

## Etapa 4 — No terminal do computador: gerar os nove ZIPs

Esta etapa acontece no **PowerShell do Windows**, não no navegador, no editor do Moodle ou dentro deste arquivo Markdown.

### 4.1. Abrir o PowerShell

Abra o menu Iniciar do Windows, pesquise **PowerShell** e abra o aplicativo.

### 4.2. Entrar na pasta do projeto

Copie a linha abaixo, cole no PowerShell e pressione **Enter**:

```powershell
cd C:\pics-course-for-ava-moodle
```

Esse comando apenas coloca o terminal na pasta correta. Se você mover o projeto para outro local, use o novo caminho.

O início da linha do terminal deverá ficar parecido com:

```text
PS C:\pics-course-for-ava-moodle>
```

Essa linha com `PS` é apenas uma indicação visual: você não precisa digitá-la.

### 4.3. Gerar todos os pacotes de uma vez

Agora cole esta linha no mesmo terminal e pressione **Enter**:

```powershell
npm run build
```

**Esse é o comando que gera os nove ZIPs.** Não é necessário executar o comando uma vez para cada unidade.

Ele lê os arquivos atuais do projeto, incorpora as URLs que você salvou e gera uma pasta completa e um ZIP para cada um dos nove projetos. Se os ZIPs já existirem, eles serão atualizados.

Aguarde até o terminal terminar e mostrar novamente a linha que começa com `PS`. Durante a execução, aparecerão mensagens de saída parecidas com:

```text
home: ... arquivos → dist/packages/home.zip
introducao: ... arquivos → dist/packages/introducao.zip
boas-vindas: ... arquivos → dist/packages/boas-vindas.zip
unidade-1: ... arquivos → dist/packages/unidade-01.zip
unidade-2: ... arquivos → dist/packages/unidade-02.zip
unidade-3: ... arquivos → dist/packages/unidade-03.zip
unidade-4: ... arquivos → dist/packages/unidade-04.zip
conclusao: ... arquivos → dist/packages/conclusao.zip
biblioteca: ... arquivos → dist/packages/biblioteca.zip
```

As reticências representam a quantidade de arquivos; o número pode variar conforme o conteúdo. Se aparecer uma mensagem de erro, confira a seção **Se um comando não funcionar** antes de continuar.

Para esta etapa, não é necessário executar `npm start`, `npm install` ou os três comandos de teste apresentados no final do guia.

**Resultado esperado:** o comando termina sem erro e informa a saída dos nove pacotes.

## Etapa 5 — No computador: localizar os nove ZIPs prontos

Abra o Explorador de Arquivos do Windows. Cole este caminho na barra de endereços e pressione **Enter**:

```text
C:\pics-course-for-ava-moodle\dist\packages
```

Essa pasta deve conter:

| Recurso no Moodle | ZIP que você enviará |
| --- | --- |
| Home | `home.zip` |
| Introdução | `introducao.zip` |
| Boas-Vindas | `boas-vindas.zip` |
| Unidade 1 | `unidade-01.zip` |
| Unidade 2 | `unidade-02.zip` |
| Unidade 3 | `unidade-03.zip` |
| Unidade 4 | `unidade-04.zip` |
| Conclusão | `conclusao.zip` |
| Biblioteca | `biblioteca.zip` |

Confira também a **data de modificação**: ela deve corresponder à geração que você acabou de realizar. A presença de ZIPs antigos, sozinha, não confirma que a última geração terminou corretamente.

**Pronto: aqui termina a preparação dos nove ZIPs com os links configurados.** Você não precisa compactar nenhuma pasta manualmente. Cada ZIP já contém `index.html` na raiz e as dependências necessárias para funcionar como um recurso independente.

Não envie o repositório inteiro, a pasta `dist/` inteira ou as pastas-fonte de `projects/`. Use os nove arquivos ZIP indicados na tabela.

## Etapa 6 — No Moodle: enviar os ZIPs definitivos aos mesmos recursos

Agora volte ao Moodle. Você vai atualizar os recursos criados na etapa 1.

**Não exclua e recrie os recursos.** Mantenha os mesmos recursos para preservar os IDs e as URLs que você já colocou em `course-connections.js`.

Exemplo para o recurso **Home**:

1. Abra **Editar configurações** desse recurso.
2. Na área de arquivos, remova `em-preparacao.txt`. Se já houver uma versão anterior do projeto, substitua os arquivos e pastas dessa versão dentro da área de arquivos.
3. Envie `home.zip`, da pasta `dist/packages/`.
4. Clique no ZIP enviado e escolha **Descompactar**.
5. Clique no `index.html` extraído e escolha **Definir arquivo principal**.
6. Preserve as pastas e arquivos extraídos, incluindo `assets/`, `projects/` e `course-connections.js`.
7. Em **Aparência → Exibir**, escolha **Abrir**.
8. Salve o recurso.

Repita o procedimento para os outros oito recursos, usando o ZIP correspondente a cada nome.

O procedimento de descompactar um site e definir `index.html` como principal é previsto na [documentação oficial do Moodle](https://docs.moodle.org/en/File_resource_settings#Displaying_a_website_index_page). Os nomes dos botões podem variar conforme a versão e o idioma.

Use **Abrir** para entregar o HTML diretamente ao navegador. **Incorporar** pode acrescentar uma moldura Moodle em torno do conteúdo; **Forçar download** faz o navegador baixar o arquivo. [Opções de exibição do recurso Arquivo](https://docs.moodle.org/en/File_resource_settings#Appearance).

Confira o limite de upload do curso. Na entrega atual, o maior pacote é `biblioteca.zip`, com aproximadamente **86,7 MiB**. Se o limite for menor, o responsável pelo ambiente Moodle precisará verificar a configuração de upload antes desse envio.

**Resultado esperado:** os nove recursos mostram seus conteúdos definitivos e a Home oferece acesso aos outros oito projetos.

## Etapa 7 — No Moodle: conferir os links e os conteúdos

Faça esta conferência com uma conta que tenha o mesmo acesso de um estudante:

1. Abra a Home e acesse cada uma das sete partes do percurso e a Biblioteca.
2. Confira imagens, fontes, paginação, flipbooks e demais interações das unidades.
3. Confira os links de retorno à Home e de acesso à Biblioteca.
4. Na Biblioteca, teste os filtros, os downloads e os links que voltam às páginas específicas das unidades.
5. Confira os destinos de fóruns, avaliações e formulário, caso você os tenha configurado.
6. Repita a navegação em uma largura de celular.

Um link não libera acesso a um recurso que esteja bloqueado para o estudante: confira também as permissões e restrições de acesso do curso.

Se um link da Biblioteca abrir a unidade, mas não a página indicada, confira o modo **Abrir**. O fragmento `#/unidade/.../pagina/...` precisa chegar ao `index.html`; uma página intermediária do Moodle pode retê-lo. Se necessário, configure a URL direta do `index.html` desse recurso, após confirmar o acesso de estudante. Nesse caso específico, confira a URL novamente após substituir os arquivos, pois o endereço direto pode mudar.

Os pacotes passaram por verificações locais, mas **não houve teste em uma instalação real do Moodle**. Esta etapa confirma as condições do seu ambiente.

## Etapa 8 — Na seção Geral: incorporar a Home

Faça esta etapa depois de os nove recursos estarem publicados e os links conferidos.

1. Com a edição ativada, abra as configurações da seção **Geral/0** do curso.
2. Abra o modo de **código-fonte HTML** do editor de texto rico.
3. Cole o iframe e o script de redimensionamento que você já utiliza.
4. No atributo `src`, coloque a URL real do recurso **Home**, copiada na etapa 2.
5. Salve e abra a página do curso.

O código abaixo é o mesmo mecanismo externo que você forneceu, com um endereço ilustrativo. Se for copiá-lo, troque o valor de `src` pela URL real da sua Home:

```html
<p>
    <iframe
        id="Frame"
        style="display: block; margin: 0 auto;"
        src="https://seu-moodle.example/mod/resource/view.php?id=ID_HOME"
        width="100%"
        height="0"
        frameborder="0"
        scrolling="no">
    </iframe>
</p>
<p>
    <script type="text/javascript">
        // <![CDATA[
        var iframe = document.getElementById('Frame');
        setInterval(function() {
            iframe.style.height =
                iframe.contentDocument.body.scrollHeight + 'px';
        }, 500);
        // ]]>
    </script>
</p>
```

Esse código pertence à seção do Moodle, não ao arquivo `index.html` da Home. Mantenha o ID `Frame` único na página e o recurso Home com exibição **Abrir**.

Confira se a Home aparece, se o rodapé fica acessível e se a altura cresce e diminui ao alternar entre larguras de celular e desktop. Os cards e os links do menu da Home incorporada abrem os outros recursos em nova aba, preservando a página do curso.

### Se a Home ficar invisível no iframe

O `height="0"` inicial só aumenta se o script externo funcionar. Confira se:

- O editor manteve o iframe e o script depois de salvar.
- O recurso Home abre o conteúdo correto, e não uma tela de login, download ou moldura adicional.
- A página do curso e o documento final da Home têm a mesma origem: protocolo, domínio e porta. O navegador exige isso para permitir a leitura de `iframe.contentDocument`. [Documentação de `contentDocument`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/contentDocument).

O Moodle pode filtrar scripts enviados pelo editor. Caso isso ocorra, peça ao administrador para verificar o campo, as permissões e a política aplicável. O modo de código-fonte do editor, sozinho, não garante a execução do script. [Conteúdo confiável no Moodle](https://docs.moodle.org/en/Site_security_settings#Enable_trusted_content), [capacidade de confiar no conteúdo enviado](https://docs.moodle.org/en/Capabilities/moodle/site:trustcontent).

Políticas do servidor, como `Content-Security-Policy` e `X-Frame-Options`, também podem bloquear scripts ou frames. O administrador pode identificar a condição pelo console e pelos cabeçalhos da página. Essas restrições não podem ser sobrepostas pelo ZIP; não se recomenda desabilitar proteções globalmente. [CSP para frames](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors), [CSP para scripts](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src), [X-Frame-Options](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options).

## Referência — O que fazem os quatro comandos do guia anterior?

Você não precisa executar os quatro para preparar a publicação. Eles têm funções diferentes:

| Comando | Para que serve | Necessário para gerar os nove ZIPs? |
| --- | --- | --- |
| `npm run build` | Gera ou atualiza os nove projetos estáticos e os nove ZIPs em `dist/packages/`. | **Sim. É o comando usado na etapa 4.** |
| `npm run check` | Valida a estrutura e executa os testes automatizados do código. | Não. É uma verificação de desenvolvimento. |
| `npm run smoke` | Abre Chrome ou Edge para testar os pacotes e a navegação local. | Não. É um teste de navegador. |
| `npm run smoke:iframe` | Abre Chrome ou Edge para testar a Home em um iframe local que simula a entrega do Moodle. | Não. É um teste de incorporação. |

Alguns cenários de `check` e `smoke` pressupõem a configuração local, com URLs dos recursos vazias. Depois de preencher os endereços reais do Moodle, esses cenários podem falhar por essa premissa de teste. Por isso, os três comandos de teste não fazem parte da sequência obrigatória de publicação deste guia e não substituem a conferência no Moodle da etapa 7.

## Se um comando não funcionar

| Mensagem ou situação | O que fazer |
| --- | --- |
| `node` ou `npm` não é reconhecido | Confira se o Node.js está instalado. Depois da instalação, feche e abra o PowerShell novamente. Você pode conferir as versões com `node --version` e `npm --version`. |
| O PowerShell diz que `npm.ps1` não pode ser carregado ou que scripts estão desabilitados | No mesmo terminal e pasta, use `npm.cmd run build` em vez de `npm run build`. Isso chama o mesmo npm pelo executável de comando do Windows. |
| Erro dizendo que não encontrou `package.json` | Execute `cd C:\pics-course-for-ava-moodle` e tente novamente. `package.json` deve estar na pasta atual. |
| `SyntaxError` depois de editar `course-connections.js` | Confira se manteve aspas, vírgulas, chaves e parênteses. Cada URL deve continuar entre aspas. Salve o arquivo e execute o build novamente. |
| O build informa um arquivo necessário ausente | Confira o caminho indicado na mensagem. Não considere os ZIPs antigos como uma geração bem-sucedida; resolva a ausência antes de publicar. |
| O build terminou, mas você não encontrou os ZIPs | Abra `C:\pics-course-for-ava-moodle\dist\packages` no Explorador. Eles não são enviados automaticamente para Downloads nem para o Moodle. |

## Para atualizar o curso depois da primeira publicação

- **Mudou uma URL de conexão:** ajuste o arquivo central, salve, execute `npm run build` e envie novamente os pacotes atualizados aos mesmos recursos.
- **Mudou apenas o conteúdo de uma unidade:** você pode gerar somente essa unidade. Por exemplo, `npm run build -- --project unidade-2` gera `dist/packages/unidade-02.zip`.
- **Mudou um documento que também aparece no acervo:** atualize também o pacote da Biblioteca.
- **Mudou um componente visual compartilhado:** gere e atualize os pacotes que usam esse componente.

Páginas visitadas e exercícios locais são mantidos no navegador. Os ZIPs não enviam automaticamente notas ou conclusão ao Moodle; configure as regras próprias do curso conforme o planejamento pedagógico.

A [arquitetura](ARCHITECTURE.md) e o [relatório de revisão](docs/relatorio-arquitetura-moodle.md) registram os detalhes técnicos e as verificações já realizadas.
