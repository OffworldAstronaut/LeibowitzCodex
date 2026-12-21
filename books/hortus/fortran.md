# Fortran

# Introdução

## Uma breve história da computação

<div class="wiki-thumb">

![](https://upload.wikimedia.org/wikipedia/commons/c/cc/Babbages_Analytical_Engine%2C_1834-1871._%289660574685%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Parte da máquina analítica de Charles Babbage, parte do acervo do Science Museum. Imagem sob CC-BY-SA, via <a href="https://commons.wikimedia.org/wiki/File:Babbages_Analytical_Engine,_1834-1871._(9660574685).jpg" target="_blank">Wikimedia Commons</a>.</i>

</div>

A história contemporânea do que hoje denominamos <i>computação</i> tem seu início no começo do século XIX por meio dos trabalhos do polímata inglês Charles Babbage (1791-1871). Babbage projetou duas máquinas hoje reconhecidas como as precursoras dos computadores modernos: a máquina diferencial e a máquina analítica. 

A máquina diferencial de Babbage foi projetada e parcialmente construída entre as décadas de 1820 e 1830. Foi pensada como completamente mecânica, utilizando rodas dentadas, empilhadas em colunas, tanto para calcular quanto para armazenar os números. 

Motivado pela necessidade de acelerar tediosos cálculos astronômicos e a construção de longas tabelas numéricas — como as tabelas logarítmicas utilizadas na navegação —, Babbage obteve um certo apoio do governo britânico para sua construção. Entretanto, o apoio fornecido era inconstante e escasso. Em 1833, uma disputa com o engenheiro responsável pela construção, Joseph Clement, interrompeu os trabalhos; o financiamento governamental só seria formalmente encerrado em 1842.

A máquina analítica foi pensada como uma evolução da máquina diferencial. Concebida a partir de 1837, quando a construção da máquina diferencial já estava interrompida, foi deixada incompleta em seu projeto — com sua construção nunca realizada — pela morte de Babbage em 1871. 

Enquanto a máquina diferencial ocupava-se em construir tabelas numéricas e executar outros cálculos repetitivos, a máquina analítica como projetada era muito mais ambiciosa: poderia executar qualquer cálculo desejado, desde que fosse programada para isso. 

Com efeito, a arquitetura da máquina analítica era bem similar ao hoje conhecido design de John von Neumann, contendo seções de cálculo, memória, escrita e leitura. O gigantesco mecanismo poderia ser operado por apenas um técnico, que inseriria as instruções e dados necessários por meio de cartões perfurados, como os utilizados pelo tear de Jacquard. 

<div class="wiki-thumb">

![](https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Retrato de Ada King, condessa de Lovelace. Domínio público, via <a href="https://commons.wikimedia.org/wiki/File:Ada_Lovelace_portrait.jpg" target="_blank">Wikimedia Commons</a>.</i>

</div>

Em 1843, Ada Lovelace (1815-1852) escreveu instruções próprias para a máquina de Babbage com o objetivo desta calcular os números de Bernoulli. Por causa deste feito, hoje a nobre inglesa é batizada como a primeira programadora do mundo.

Entre os anos de 1903 e 1909, Percy Ludgate (1883-1922), contador irlandês, projetou uma máquina analítica como a de Babbage, embora, ao que tudo indica, não conhecesse o trabalho deste quando iniciou o projeto. <!-- VERIFICAR: quando exatamente Ludgate tomou conhecimento da obra de Babbage --> Uma característica importante da máquina de Ludgate evidencia essa independência: esta baseava-se na operação de multiplicação e em aparatos reminiscentes de réguas logarítmicas.

Uma outra personalidade importante foi o prolífico engenheiro espanhol Leonardo Torres Quevedo (1852-1936), que desenhou diversas máquinas algébricas e aritméticas, precursoras, respectivamente, dos computadores analógicos e digitais. De acordo com o próprio, uma máquina algébrica é "um dispositivo que impõe, aos valores simultâneos de diferentes elementos, relações matematicamente expressas numa fórmula analítica". Dessa forma, "qualquer dispositivo que permita a reprodução arbitrária de um fenômeno físico pode ser chamado máquina algébrica". 

Das mãos de Quevedo surgiram muitos projetos notáveis dessa categoria entre o fim do século XIX e o começo do século XX: máquinas que calculavam raízes de polinômios fornecidos por um operador e jogadores mecânicos de xadrez. 

O polímata americano Charles Peirce (1839-1914), conhecido como o "pai do pragmatismo", em razão de seus trabalhos basilares na corrente filosófica de mesmo nome, desempenhou um papel importante no desenvolvimento da computação ao sugerir, numa carta de 1886, que operações lógicas poderiam ser efetuadas com circuitos elétricos. Por volta de 1880, havia demonstrado ainda que um único operador — o equivalente a uma porta NOR (ou NAND) — bastava para reproduzir todos os outros; esse resultado, entretanto, só foi publicado postumamente, em 1933. 

Já no início do século XX (~1906), outra contribuição importante veio da parte da engenharia: Lee de Forest (1873-1961) projetou o Audion, o primeiro tubo a vácuo triodo (capaz de amplificar sinais, ao contrário do diodo de John Ambrose Fleming, de 1904), que serviu como o precursor do transistor e como base dos elementos lógicos dos computadores primitivos, iniciando uma era sem o uso exclusivo de relés elétricos. 

O período entreguerras e a Segunda Guerra Mundial motivaram o avanço da tecnologia computacional em razão de sua utilidade no meio bélico. Deste período, três personalidades se destacam: Konrad Zuse, Alan Turing e Vannevar Bush. 

Konrad Zuse (1910-1995) foi um engenheiro alemão que, ao longo das décadas de 1930 a 1950, construiu sua série de computadores Z (Z1, Z2, Z3, Z4). Estes computadores eram programáveis: o Z1 era puramente mecânico, enquanto o Z3 e o Z4 utilizavam relés elétricos (eram eletromecânicos). Em razão das circunstâncias que o cercaram durante boa parte dos anos 30 e 40, Zuse desenvolveu suas máquinas de forma largamente isolada (o computador Z1 foi construído no apartamento de seus pais) e sem contato com matemáticos estrangeiros. 

<div class="wiki-thumb">

![](https://upload.wikimedia.org/wikipedia/commons/f/f8/Alan_Turing_%281951%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Fotografia de Alan Turing em 29 de março de 1951. Imagem sob domínio público, via <a href="https://commons.wikimedia.org/wiki/File:Alan_Turing_(1951).jpg" target="_blank">Wikimedia Commons</a>.</i>

</div>

Dos previamente mencionados, o mais famoso provavelmente é o britânico Alan Turing (1912-1954), considerado por muitos como o verdadeiro "pai da computação". Turing publicou em 1936 um modelo de uma máquina, hoje conhecido por <i>máquina de Turing</i>, capaz de implementar qualquer algoritmo (a chamada tese de Church-Turing). Todos os computadores da atualidade são, em princípio, equivalentes à máquina de Turing em poder de computação, embora sua unidade central de processamento (UCP, CPU na sigla em inglês) seja organizada segundo a arquitetura de von Neumann, e não segundo o modelo da máquina de Turing. 

Turing liderou o projeto da bomba eletromecânica (a <i>Bombe</i>), baseada na bomba polonesa, e teve um papel fundamental na vitória inglesa na Batalha do Atlântico ao quebrar a criptografia da rede de comunicação alemã, baseada na máquina Enigma. Turing morreu em 1954, por envenenamento com cianeto; o inquérito concluiu tratar-se de suicídio. Dois anos antes, havia sido condenado por "indecência grave" por ser homossexual — crime no Reino Unido da época — e submetido a um tratamento hormonal (a chamada castração química), imposto como alternativa à prisão. 

Vannevar Bush (1890-1974) foi um engenheiro americano que dirigiu, durante a Segunda Guerra Mundial, o Escritório para Pesquisa Científica e Desenvolvimento (OSRD), responsável por coordenar a pesquisa científica militar americana e decisivo para o início do Projeto Manhattan. No campo da computação, Bush é lembrado por sua ideia do <i>Memex</i>, um aparato que possibilitaria o acesso a todo o conhecimento existente da humanidade, descrito no ensaio "As We May Think" (1945), ao final do conflito. A ideia de Bush influenciou os pioneiros do hipertexto; Tim Berners-Lee, ao criar a World Wide Web (HTTP, HTML e URLs) entre 1989 e 1991, concretizou algo próximo dessa visão. Note-se que a Web é um serviço que roda sobre a Internet — a rede de computadores baseada no protocolo TCP/IP —, e não se confunde com ela. 

Além disso, entre 1927 e 1931, o engenheiro foi responsável pela construção, no MIT, de um analisador diferencial, um computador analógico com o objetivo de solucionar equações diferenciais de até 18 variáveis independentes. Essa contribuição primeva colocou Bush como um dos pioneiros da computação. 

Entre tantas outras personalidades e acontecimentos, destaca-se como um dos grandes marcos da computação moderna a criação do ENIAC (<i>Electronic Numerical Integrator and Computer</i>, Integrador e Computador Numérico Eletrônico), frequentemente citado como o primeiro computador digital eletrônico, programável e de propósito geral do mundo (o britânico Colossus, de 1943-44, era eletrônico e programável, mas de propósito específico: a criptoanálise).

Embora fosse originalmente projetado para automatizar o cálculo de tabelas de alcance de projéteis, a recombinação de seus cabos e a configuração de suas chaves permitiam sua reprogramação para quaisquer outras tarefas (os cartões perfurados serviam à entrada e à saída de dados). De fato, por ter sua construção terminada depois do fim da Segunda Guerra Mundial, seu primeiro emprego prático foi na realização de cálculos necessários para a construção de bombas de hidrogênio.

![](https://upload.wikimedia.org/wikipedia/commons/1/16/Classic_shot_of_the_ENIAC.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Técnicos operando o ENIAC. Imagem sob domínio público, via <a href="https://commons.wikimedia.org/wiki/File:Classic_shot_of_the_ENIAC.jpg" target="_blank">Wikimedia Commons</a>.</i>

O ENIAC é frequentemente utilizado como exemplo da miniaturização da tecnologia provocada pelo emprego de tecnologias como o transistor e os circuitos integrados: ocupava cerca de 167 m² (1.800 pés quadrados) de uma sala dedicada da Universidade da Pensilvânia, onde foi construído. A máquina pesava cerca de 27 toneladas, consumia 150 kW de potência elétrica e era formada por cerca de 17.500 tubos a vácuo, 70.000 resistores e 10.000 capacitores. <!-- VERIFICAR estes números nas referências 2 e 3 --> Como aniversário de 50 anos de sua construção, a Universidade reconstruiu o computador num circuito integrado do tamanho de uma moeda de um centavo de dólar.

Desde o ENIAC, muitas transformações ocorreram para que chegássemos ao estado atual da computação: novos algoritmos foram desenvolvidos para as mais variadas funções, supercomputadores foram desenhados e construídos nos mais diversos países, a popularização do computador pessoal (e portátil) aconteceu, a criação da Internet e muitos outros fenômenos. 

## Hardware e software

Denominamos <b>hardware</b> ("equipamento") como toda a estrutura física do computador, formada por diversos componentes. Embora múltiplas <b>arquiteturas</b> de computador existam, a discutida a seguir será a arquitetura de von Neumann (proposta pelo matemático John von Neumann em 1945, no relatório sobre o computador EDVAC), a mais utilizada atualmente, escolhida por sua simplicidade. 

O que são estes componentes? Em nossos computadores, estes são <b>dispositivos de dois estados</b>. Um dispositivo de dois estados pode assumir apenas duas configurações, apenas uma por vez. A esta categoria pertencem, portanto, lâmpadas elétricas, chaves eletrônicas e outros circuitos simples. Um computador é formado por componentes de dois estados em razão da simplicidade de sua construção. Este emprego justifica a escolha do sistema binário de representação numérica, ao invés da base-10 de uso corrente (escolhida nos antigos computadores mecânicos como os de Babbage e até mesmo no ENIAC; o binário se consolidou em projetos posteriores, como o EDVAC). 

O sistema binário (ou "de base 2") é chamado assim pois utiliza apenas dois dígitos, geralmente representados por 0 e 1, para representar qualquer número. Assim, enquanto cada posição no sistema decimal está reservada para um múltiplo de uma potência de dez, cada posição no sistema binário está reservada para um múltiplo de uma potência de dois. Por exemplo, o número $253 = 2 \cdot 10^2 + 5 \cdot 10^1 + 3 \cdot 10^0$ é escrito como $11111101$, pois $1 \cdot 2^7 + 1 \cdot 2^6 + 1 \cdot 2^5 + 1 \cdot 2^4 + 1 \cdot 2^3 + 1 \cdot 2^2 + 0 \cdot 2^1 + 1 \cdot 2^0 = 253$.

Explicados os componentes básicos de um computador e sua linguagem de preferência em razão desses componentes básicos, podemos nos aprofundar em suas demais partes.

Todo computador possui uma <b>memória</b> (ou <b>memória de trabalho</b>) para guardar instruções em curso e os dados necessários para sua execução. Além disso, duas outras unidades ainda existem: a <b>unidade lógica e aritmética</b> (ULA) realiza cálculos simples (as quatro operações) e operações lógicas (comparações, E, OU, NÃO), enquanto a <b>unidade de controle</b> coordena o funcionamento da ULA e da memória, trazendo as instruções da memória e direcionando-as para a execução. A unidade de controle e a ULA formam a <b>unidade central de processamento</b> do computador, conhecida popularmente pela sua sigla anglófona: CPU, que se comunica com a memória. 

Nota-se que todo dispositivo que permite a entrada de informações no computador é chamado <b>dispositivo de entrada</b> enquanto todos aqueles que permitem a escrita de informação para algum meio externo são chamados <b>dispositivos de saída</b>. 

Daqui podemos pensar que nosso computador está completo. Entretanto, surge um problema: e se quisermos guardar alguma informação no computador para uso futuro, que dure mesmo após a máquina ser desligada? Para solucioná-lo, introduzimos a <b>memória permanente</b> do computador: os dados são escritos em algum dispositivo, geralmente em meios magnéticos ou de estado sólido, que permite seu armazenamento a longo prazo e leitura pelo computador quando estes forem necessários.

Atualmente, os maiores representantes dessa memória são os discos rígidos (HDD, <i>Hard Disk Drive</i>) e os discos de estado sólido (SSD, <i>Solid State Drive</i>). No passado, CDs, disquetes e fitas magnéticas foram amplamente utilizados como memória permanente de computadores. Dessa forma, podemos contrastar a memória permanente com a memória padrão do computador previamente comentada, denominada <b>memória volátil</b>.

O que seria então o <b>software</b> de um computador? Definimos como <i>software</i> todo <i>programa</i>, isto é, toda sequência de instruções que pode ser executada num computador, ou seja, um algoritmo (uma sequência finita e bem definida de passos para resolver um problema) escrito numa forma que o computador consegue interpretar e executar. 

Dos softwares considerados, o conjunto destes necessários para controlar o hardware de um computador é chamado <b>software de sistema operacional</b> ou simplesmente <b>sistema operacional</b>. Outros programas não necessários para o funcionamento do computador mas que assistem o usuário em determinadas tarefas são chamados <b>aplicações</b>, <b>programas de aplicação</b> ou simplesmente <b>aplicativos</b>. 

Perceba que para enviar instruções para um computador precisamos escrever <b>programas</b>, isto é, precisamos programar. Esta será nossa porta de entrada para o capítulo a seguir. 

# Programação

Para escrever programas para um computador precisamos utilizar as chamadas <b>linguagens de programação</b>. A utilidade destas linguagens reside em adicionar uma certa camada de abstração entre o computador — que "compreende" apenas binário, como discutido anteriormente — e a mente humana: os primeiros programadores tiveram que aprender binário. 

A linguagem presente nesse documento foi a primeira linguagem de alto nível amplamente utilizada no mundo. FORTRAN (<i>FORmula TRANslator</i>, "tradutor de fórmulas") foi desenvolvida na IBM por uma equipe liderada por John Backus, com manual publicado em 1956 e primeiro compilador entregue em 1957. 

Diferenciamos linguagens de alto ou baixo nível a partir do nível de abstração que esta emprega: quanto mais alto, mais próximo da linguagem humana; quanto mais baixo, mais próximos da <b>linguagem de máquina</b>, o binário. Abaixo das linguagens de alto nível estão as <i>linguagens assembly</i>, que usam mnemônicos para as instruções do processador e dão controle direto sobre registradores e memória; o nível mais baixo de todos é a própria linguagem de máquina. 

Algo importante para se ter em mente é que não importa a linguagem utilizada, seu computador apenas irá efetuar combinações de algumas poucas operações: leitura e escrita de dados, operações aritméticas, decisões (por operações lógicas) e organização interna de dados. 

Dessa forma, um programador será tão mais habilidoso quanto este for mais capaz em escrever algoritmos que simplifiquem problemas como combinações dessas instruções. Com efeito, um programa será útil na resolução de um problema se o esforço para escrevê-lo for menor que o esforço humano para solucionar o problema sem ele. 

Por fim, é importante ter em mente que os programas a serem escritos devem ser gerais, resolvendo completamente o problema proposto independentemente de valores numéricos arbitrários. Para ilustrar esse requerimento e um possível esqueleto de programa, considere o seguinte problema: dado um conjunto de temperaturas (com cada uma podendo estar em °C ou °F), o computador deverá convertê-las para a outra escala. 

Um possível algoritmo para isso é o seguinte: 

```pseudocode
LER PAR TEMP_ESCALA 
SE ESCALA FOR FAHRENHEIT, CONVERTA PARA CELSIUS E IMPRIMA
CASO CONTRÁRIO, CONVERTA PARA FAHRENHEIT E IMPRIMA
REPITA ATÉ NÃO HAVER MAIS PARES 
PARAR EXECUÇÃO
```

Veja que nosso programa é geral e conciso, solucionando completamente o problema proposto. Como mencionado anteriormente, essa estrutura de instruções encadeadas é chamada <b>algoritmo</b>.

# Pseudocódigos

Representar algoritmos antes de escrever o código que será enviado para o computador é indispensável para uma boa qualidade de trabalho, mantendo-o claro e eficiente. A razão para tal é que a representação prévia permite o rascunho e o planejamento efetivo do algoritmo, que poderá ser revisado indefinidas vezes. 

Existem diferentes maneiras de realizar essa representação. São duas as mais comuns: fluxogramas e pseudocódigos. Fluxogramas são diagramas estruturados que representam caminhos de decisão por meio de símbolos e setas, sendo úteis e visuais para programas menores. Entretanto, para problemas mais complexos, seu uso é desencorajado em razão de sua verbosidade em favor da abordagem estruturada do pseudocódigo. 

Os pseudocódigos representam os algoritmos pela utilização de frases curtas na linguagem usual (inglês, português, ...) para a escrita das instruções, cadeias de decisão e laços de repetição necessários num algoritmo. O algoritmo anterior para o problema de conversão de temperaturas pode ser considerado um pseudocódigo, embora não muito bem estruturado. Como segundo exemplo, podemos citar um pseudocódigo para um algoritmo que verifica a paridade de um número inteiro. 

```pseudocode
DECLARAR n: INTEIRO
LER n
SE n MOD 2 = 0 ENTÃO 
    IMPRIMA n, " é par"
SENÃO
    IMPRIMA n, " é ímpar"
FIM SE 
PARAR EXECUÇÃO
```

# Seu primeiro contato com FORTRAN

Previamente comentamos sobre a diferença da linguagem humana para a chamada <b>linguagem de máquina</b>, o binário. Esta tradução é feita por programas especiais chamados <b>compiladores</b>, que recebem o código-fonte, escrito por um humano, e produzem seu equivalente em binário para execução. 

Nota-se que algumas linguagens modernas, como o Python, são <b>interpretadas</b> ao invés de compiladas: o programa <b>interpretador</b> lê o código-fonte durante a execução e o traduz — instrução a instrução, ou por meio de uma representação intermediária chamada <i>bytecode</i> — em operações executadas pela máquina. Embora isso permita uma grande versatilidade, a perda de performance frente às linguagens compiladas como C ou FORTRAN torna algumas aplicações inviáveis para o uso desse gênero de linguagens (bibliotecas como o NumPy contornam parte do problema ao executar código compilado por baixo dos panos). 

Assim como todo sistema de escrita tem seu conjunto de símbolos, o FORTRAN também o possui. No FORTRAN 77, o conjunto de caracteres é formado pelas letras do alfabeto, pelos dígitos decimais e pelos caracteres especiais espaço, =, +, -, *, /, (, ), vírgula, ., $, ' e :. Os cinco operadores aritméticos são +, -, *, / e ** (exponenciação, formada por dois asteriscos).[^1]

Dois elementos são fundamentais para a linguagem: <b>constantes</b> e <b>variáveis</b>. Ambos os construtos servem como representações de locais na memória do computador em que dados poderão ser guardados. As constantes, como seu nome indica, não podem sofrer mudança nos dados armazenados ao longo da execução do programa. Estes espaços invariantes na memória podem tanto guardar texto como valores numéricos, sejam eles inteiros ou não. As constantes podem ser <i>literais</i> (como ``3.14`` ou ``'texto'``, escritas diretamente no código) ou <i>nomeadas</i>, declaradas com o atributo ``PARAMETER`` (por exemplo, ``REAL, PARAMETER :: PI = 3.14159``). Os valores inteiros (``INTEGER``) podem ser positivos ou negativos (em Fortran, todo inteiro tem sinal), com os valores reais (``REAL``) sendo também chamados <b>de ponto flutuante</b>. Além desses, existem os tipos ``DOUBLE PRECISION`` (real de precisão dupla, essencial em cálculos científicos), ``COMPLEX``, ``LOGICAL`` e ``CHARACTER``. 

As variáveis funcionam exatamente como as constantes, exceto que seu valor pode ser alterado durante a execução do programa. 

Ao escrevermos uma constante ou uma variável no código-fonte, estamos empregando uma abstração de não precisar lembrar do endereço exato na memória que o dado está armazenado: podemos apenas utilizar o nome da variável/constante e o compilador fará o resto. 

Ao confeccionar os nomes de nossas variáveis, é importante levar em conta que podemos utilizar apenas o alfabeto e os dígitos decimais, com o primeiro caractere precisando ser alfabético. Além disso, há um limite para o tamanho de suas variáveis: 6 caracteres no FORTRAN 77, 31 no Fortran 90/95 e 63 a partir do Fortran 2003.[^2] Como boa prática, os nomes devem ser curtos, porém claros e descritivos (evite abreviações enigmáticas).

Caso a variável inicie com as letras I, J, K, L, M ou N, esta será declarada imediatamente como um inteiro (``INTEGER``). Por outro lado, qualquer outra letra implicará no compilador interpretando a variável como real (``REAL``). Esse comportamento pode ser evitado pela instrução ``IMPLICIT NONE``, que deve ser usada em todo programa: com ela, toda variável precisa ser declarada explicitamente, e o compilador aponta erros de digitação nos nomes. 

Vale notar que ao escrevermos um código em FORTRAN, o compilador não irá diferenciar as letras minúsculas das maiúsculas: ainda assim, é recomendado manter um padrão uniforme de letras minúsculas ou MAIÚSCULAS para evitar confusão. 

É uma boa prática a <i>documentação</i> de um código, especialmente em algoritmos mais longos ou complexos. Podemos reservar linhas para documentação (que serão ignoradas pelo compilador) ao iniciá-las com um ponto de exclamação (!). Em formato livre, o ponto de exclamação pode também ser colocado no meio de uma linha, após um comando: tudo o que o segue é ignorado.[^3] 

## Formato fixo e formato livre

O FORTRAN 77 utiliza o chamado <b>formato fixo</b>, herdado dos cartões perfurados de 80 colunas: as colunas 1 a 5 são reservadas para rótulos numéricos (e a coluna 1 para comentários, com "C" ou "*"); um caractere qualquer diferente de espaço ou zero na coluna 6 indica que a linha continua a anterior; os comandos são escritos entre as colunas 7 e 72; e o que passar da coluna 72 é ignorado. A partir do Fortran 90, existe também o <b>formato livre</b>, sem restrição de colunas, com comentários iniciados por ``!`` e continuação de linha com ``&`` no fim da linha.

Os exemplos destas notas estão em formato livre. Ao copiar código de livros de FORTRAN 77, será preciso adaptá-lo. Em geral, os compiladores tratam arquivos ``.f`` como formato fixo e arquivos ``.f90`` como formato livre.

## Compilando e executando

Com o compilador GNU Fortran (gfortran), um programa salvo como ``programa.f90`` é compilado e executado assim:

```bash
gfortran -Wall -o programa programa.f90
./programa
```

A opção ``-Wall`` ativa avisos úteis e ``-o`` define o nome do executável.

# Escrita e leitura em formato livre 

Nesta seção iremos nos concentrar na captação e na impressão de dados sem nos atermos muito às intricácias da formatação. Abaixo temos um programa bem simples que lê dois números (um real e um inteiro) e os imprime na ordem inversa. 

```fortran
PROGRAM INOUT1 

! ESTE PROGRAMA LÊ UM VALOR REAL E UM INTEIRO E OS IMPRIME NA ORDEM INVERSA 

IMPLICIT NONE

REAL :: REAL1
INTEGER :: INT1

READ (*, *) REAL1, INT1 
WRITE (*, *) INT1, REAL1 

END PROGRAM INOUT1 
```

Note que pela palavra ``PROGRAM`` reservar a linha para o nome do programa, este não possui tipo de dado algum e nem pode ser utilizado novamente no restante do código-fonte. (Em FORTRAN 77, a linha ``PROGRAM`` é opcional e o programa termina apenas com ``END``; a forma ``END PROGRAM nome`` é do Fortran 90.) 

De forma bastante intuitiva, as palavras reservadas ``READ`` e ``WRITE`` instruem o sistema a esperar a entrada ou imprimir valores como saída. Por exemplo, no comando ``READ`` do código anterior, dois números são esperados para serem alocados nas variáveis ``REAL1`` e ``INT1``.


Uma estrutura similar ocorre com o comando ``WRITE``, que também pode ser utilizado para escrever texto junto com valores. Existe ainda o comando ``PRINT *, ...``, equivalente a ``WRITE (*, *)``. O programa abaixo serve como exemplo: 

```fortran
PROGRAM ANIVERSARIO

IMPLICIT NONE 

! ESTE PROGRAMA PERGUNTA A IDADE DO USUARIO E RETORNA FELIZ ANIVERSARIO COM SUA IDADE

INTEGER :: IDADE

READ (*, *) IDADE
WRITE (*, *) "FELIZ ANIVERSARIO! SUA IDADE (EM ANOS): ", IDADE

END PROGRAM ANIVERSARIO
```

Na construção ``(*, *)``, o primeiro asterisco indica a <b>unidade</b> de entrada ou saída: o asterisco representa a unidade padrão (o teclado para ``READ`` e a tela para ``WRITE``). O segundo asterisco indica o <b>formato</b>: ele pede o chamado <i>formato livre</i> (<i>list-directed</i>), em que o compilador decide como ler e escrever os valores; formatos próprios, que controlam casas decimais e alinhamento, serão vistos mais adiante. Números no lugar do primeiro asterisco indicam outras unidades, associadas a arquivos pelo comando ``OPEN`` (por convenção, muitos compiladores usam 5 para o teclado, 6 para a tela e 0 para mensagens de erro; evite esses números para seus arquivos). 

Assim, números são utilizados nas instruções ``READ`` e ``WRITE`` para a especificação de arquivos que serão lidos ou escritos, similarmente ao realizado por outras linguagens como C. De fato, para ler/escrever para algum arquivo utilizamos a instrução ``OPEN``. 

A sintaxe básica do comando ``OPEN`` é da forma ``OPEN(unit=number, file='file_name', status='choice_here', options)``. O número referenciado em ``unit`` será o mesmo empregado na especificação de ``READ`` e ``WRITE`` (como será visto adiante); ``file_name`` se refere ao nome ou caminho do arquivo a ser lido/criado. As opções para ``status`` são ``old``, ``new``, ``replace``, ``scratch`` e ``unknown``: ``old`` indica que o arquivo já existe (ocorre erro se não existir); ``new`` indica que o arquivo deve ser criado (ocorre erro se já existir); ``replace`` cria o arquivo ou, se ele já existir, o sobrescreve; ``scratch`` cria um arquivo temporário, apagado ao ser fechado (sem ``file=``); e ``unknown`` deixa a decisão para o compilador. Nas ``options``, podemos, por exemplo, usar ``action='read'`` para abrir um arquivo apenas para leitura, de modo que este não seja acidentalmente modificado (também existem ``action='write'`` e ``action='readwrite'``). Ao final, o arquivo deve ser fechado com ``CLOSE(unit=number)``. 

De forma similar, a sintaxe dos comandos ``READ`` e ``WRITE`` é da forma ``READ/WRITE(unit_number, format, options) var1, var2, ...``. Nestes casos, as ``options`` disponíveis são ``END=label``, ``ERR=label`` e ``IOSTAT=integer_var``. Nos dois primeiros casos, o programa irá pular para uma linha específica ao chegar no fim do arquivo ou encontrar algum erro, respectivamente. ``IOSTAT`` retornará um número a depender da execução: zero, caso erro algum tenha acontecido; negativo, caso o fim do arquivo tenha sido encontrado e positivo, caso algum erro tenha sido encontrado durante a execução. Neste último caso, o valor positivo é o código de erro específico. Em código moderno, prefere-se testar ``IOSTAT`` com um ``IF``, o que dispensa os rótulos exigidos por ``END=`` e ``ERR=``. 

Abaixo temos três exemplos: os dois primeiros ilustram a utilização do ``OPEN``, do ``READ`` e do ``WRITE`` com arquivos (execute o primeiro antes do segundo), e o terceiro, a leitura e a escrita pelo terminal, com uma expressão (``AGE + 10``) dentro do ``WRITE``. 

```fortran
PROGRAM WRITE_EXAMPLE

IMPLICIT NONE

INTEGER, PARAMETER :: UNIT_NUM = 10
REAL :: PI = 3.14159

! ABRE (OU CRIA) O ARQUIVO PARA ESCRITA
OPEN(UNIT=UNIT_NUM, FILE='hello.txt', STATUS='REPLACE', ACTION='WRITE')

! ESCREVE NO ARQUIVO COM FORMATAÇÃO PADRÃO (FORMATO LIVRE)
! NA SEGUNDA LINHA HÁ UMA ÚNICA PALAVRA ANTES DO NÚMERO, PARA FACILITAR A LEITURA DEPOIS
WRITE(UNIT_NUM, *) 'Hello, Fortran!'
WRITE(UNIT_NUM, *) 'pi', PI

! FECHA O ARQUIVO APÓS TERMINAR A ESCRITA
CLOSE(UNIT_NUM)

! ESCREVE NA TELA
PRINT *, 'File written successfully.'
END PROGRAM WRITE_EXAMPLE
```

```fortran
PROGRAM READ_EXAMPLE

IMPLICIT NONE
INTEGER, PARAMETER :: UNIT_NUM = 10
CHARACTER(LEN=50) :: LINE1, LABEL
REAL :: PI_VAL

! ESTE PROGRAMA LÊ O ARQUIVO CRIADO PELO WRITE_EXAMPLE (EXECUTE-O ANTES)

! ABRE O ARQUIVO PARA LEITURA
OPEN(UNIT=UNIT_NUM, FILE='hello.txt', STATUS='OLD', ACTION='READ')

! LÊ A PRIMEIRA LINHA INTEIRA COMO TEXTO ('(A)' É UM FORMATO, VISTO ADIANTE)
READ(UNIT_NUM, '(A)') LINE1

! LÊ A PALAVRA E O NÚMERO DA SEGUNDA LINHA (O FORMATO LIVRE SEPARA OS VALORES POR ESPAÇOS)
READ(UNIT_NUM, *) LABEL, PI_VAL

CLOSE(UNIT_NUM)

PRINT *, 'Line 1:', TRIM(LINE1)
PRINT *, 'Number:', PI_VAL
END PROGRAM READ_EXAMPLE
```

```fortran
PROGRAM TERMINAL_IO
IMPLICIT NONE
INTEGER :: AGE

WRITE (*, *) 'ENTER YOUR AGE:'
READ (*, *) AGE

WRITE (*, *) 'IN TEN YEARS, YOU WILL BE', AGE + 10
END PROGRAM TERMINAL_IO
```

# Aritmética 

Essa seção será dedicada a todos os possíveis tratamentos aritméticos que poderemos conduzir em FORTRAN, afinal, apenas ler e escrever valores não nos levará muito longe. O programa a seguir ilustra a adição entre dois números, $A$ e $B$.

```fortran
PROGRAM ADD

IMPLICIT NONE

! LER DOIS VALORES REAIS, SOMA-LOS E IMPRIMIR O RESULTADO

REAL :: A, B, X

READ (*, *) A, B
X = A + B
WRITE (*, *) A, ' + ', B, ' = ', X

END PROGRAM ADD
```

Em razão de sua natureza científica, FORTRAN possui uma representação matemática muito próxima da álgebra usual, como é possível ver no código acima. As operações restantes de subtração, multiplicação, divisão e exponenciação poderiam ser feitas, respectivamente, com os escritos ``X = A - B``, ``X = A * B``, ``X = A / B`` e ``X = A ** B``.

É importante mencionar que o sinal ``=`` não significa "igual a", mas sim "recebe": estamos guardando um valor numa determinada região da memória do computador que é identificada com a variável utilizada. Assim, não é válido escrever ``A + B = X``, por exemplo. Por fim, todas as operações irão seguir a ordem de prioridade usual da aritmética: parênteses, exponenciação, multiplicação (ou divisão) e finalmente soma (ou subtração). Operações de mesma prioridade são executadas da esquerda para a direita, exceto a exponenciação, que é feita da direita para a esquerda: ``2**3**2`` vale ``2**9``, isto é, 512. Além disso, ``-A**2`` equivale a ``-(A**2)``.[^4]

Um cuidado especial deve ser tomado ao misturar valores inteiros e reais em operações. Tentar guardar um valor inteiro numa variável real não acarreta problemas, mas o contrário provoca o fenômeno do <b>truncamento</b>: todos os dígitos após o ponto decimal são descartados, restando apenas a parte inteira (sem arredondamento: ``3.99`` vira ``3`` e ``-3.99`` vira ``-3``). Além disso, a divisão entre dois números inteiros retorna um número inteiro, sem a parte decimal: ``7/2`` vale ``3`` e ``1/2`` vale ``0``. Numa expressão que mistura os dois tipos, o inteiro é convertido para real antes da operação; por isso ``5.0/9.0`` vale aproximadamente ``0.5556``, mas ``5/9`` vale ``0``. 

FORTRAN também possui uma série de funções matemáticas intrínsecas que podem ser utilizadas normalmente. As funções trigonométricas trabalham com ângulos em <b>radianos</b>. São elas: 

| Função matemática                       | FORTRAN     |
|-----------------------------------------|-------------|
| $\lvert x\rvert$                        | ABS(x)      |
| $\sqrt{x}$                              | SQRT(x)     |
| $\sin{x}$                               | SIN(x)      |
| $\cos{x}$                               | COS(x)      |
| $\tan{x}$                               | TAN(x)      |
| $\arcsin{x}$                            | ASIN(x)     |
| $\arccos{x}$                            | ACOS(x)     |
| $\arctan{x}$                            | ATAN(x)     |
| $\arctan{(y/x)}$ (quadrante correto)    | ATAN2(y, x) |
| $\log_{10}(x)$                          | LOG10(x)    |
| $e^{x}$                                 | EXP(x)      |
| $\ln{x}$                                | LOG(x)      |
| Converter real para inteiro (trunca)    | INT(x)      |
| Arredondar real para o inteiro mais próximo | NINT(x) |
| Converter inteiro para real             | REAL(i)     |
| Retornar resto da divisão inteira (mod) | MOD(a, p)   |

Os nomes ``ALOG``, ``ALOG10``, ``IFIX`` e ``FLOAT``, comuns em livros de FORTRAN 77, são nomes específicos que só funcionam com o tipo ``REAL`` simples (por exemplo, ``ALOG`` não aceita ``DOUBLE PRECISION``). Os nomes genéricos da tabela funcionam com qualquer precisão e são os recomendados.

# Repetições e decisões 

Por padrão, a unidade de controle enviará nossas instruções para as demais unidades de forma sequencial. Entretanto, nos algoritmos, frequentemente desejamos quebrar esse fluxo natural por meio de duas formas: condicionais e estruturas de repetição. Esta seção será dedicada a todos os comandos que tornam isto possível. 

É interessante iniciarmos nossa discussão com o ``GOTO``. O comando ``GOTO`` ordena ao computador que continue a execução do programa a partir de um comando identificado por um <b>rótulo</b> (<i>label</i>): um número inteiro de até cinco dígitos escrito no início do comando. Por exemplo, escrever ``GOTO 150`` forçará as instruções a serem executadas de forma sequencial a partir do comando de rótulo 150, como em ``150 CONTINUE`` (o rótulo é apenas um identificador, não o número da linha no arquivo). Este é um exemplo de uma instrução de <b>bifurcação direta</b> (ou não-condicional) do programa. Caso não seja efetuada com atenção, pode gerar erros de lógica e inconsistências no interior do algoritmo. Em programas modernos, o ``GOTO`` é quase sempre substituído pelos laços ``DO``, que veremos adiante.

Por outro lado, as estruturas condicionais, como bem esperado, bifurcam o programa com base numa condição lógica. No FORTRAN temos as estruturas ``IF-THEN-ELSE`` (se-então-senão) e ``IF-THEN-ELSEIF`` (se-então-senão-se) que avaliam expressões lógicas e executam as linhas de código em seu interior se estas forem verdadeiras.

A sintaxe básica de um bloco condicional é ``IF(expressão_lógica) THEN``, e o bloco termina com ``END IF`` (ou ``ENDIF``). As expressões lógicas podem ser construídas a partir da combinação de qualquer expressão aritmética (números, variáveis, ...) com operadores relacionais e, para formar expressões maiores, operadores lógicos.[^5]

Dessa forma, os operadores relacionais e lógicos disponíveis são:

| Operador                | Símbolo |  FORTRAN  |
|-------------------------|---------|-----------|
| Igualdade               | $=$     |  `.EQ.`   |
| Não-igualdade           | $\neq$  |  `.NE.`   |
| Maior que               | $\gt$   |  `.GT.`   |
| Menor que               | $\lt$   |  `.LT.`   |
| Maior ou igual a        | $\ge$   |  `.GE.`   |
| Menor ou igual a        | $\le$   |  `.LE.`   |
| Negação lógica          | $\lnot$ |  `.NOT.`  |
| Conjunção lógica        | $\land$ |  `.AND.`  |
| Disjunção lógica        | $\lor$  |  `.OR.`   |
| Equivalência            | $\iff$  |  `.EQV.`  |
| Negação da equivalência | $\not\iff$ |  `.NEQV.` |

Nota-se que estes operadores estão organizados em ordem decrescente de prioridade, com todos eles possuindo prioridade menor do que os operadores aritméticos discutidos na seção anterior. Os seis operadores relacionais possuem a mesma prioridade entre si, assim como ``.EQV.`` e ``.NEQV.``; entre os operadores lógicos, a ordem é ``.NOT.``, ``.AND.``, ``.OR.`` e, por último, ``.EQV.``/``.NEQV.``.

Abaixo temos dois exemplos de códigos que utilizam estruturas de repetição e decisão: a versão em FORTRAN do algoritmo de conversão de temperatura (previamente esboçado em pseudocódigo) e um contador de pessoas pelo seu sexo.

```fortran
PROGRAM CONVERSOR_TEMPERATURA

IMPLICIT NONE

! LÊ PARES (ITYPE, TEMP). ITYPE = 1: TEMPERATURA EM FAHRENHEIT (CONVERTE PARA CELSIUS).
! QUALQUER OUTRO VALOR DE ITYPE: TEMPERATURA EM CELSIUS (CONVERTE PARA FAHRENHEIT).
! O PROGRAMA TERMINA QUANDO NÃO HÁ MAIS PARES NA ENTRADA.

INTEGER :: ITYPE, IOS
REAL :: TEMP, C, F

10 READ (*, *, IOSTAT=IOS) ITYPE, TEMP

IF (IOS .NE. 0) STOP

IF (ITYPE .EQ. 1) THEN
    C = (5.0/9.0) * (TEMP - 32.0)
    WRITE (*, *) 'CELSIUS = ', C
ELSE
    F = (9.0/5.0) * TEMP + 32.0
    WRITE (*, *) 'FAHRENHEIT = ', F
ENDIF

GOTO 10

END PROGRAM CONVERSOR_TEMPERATURA
```

```fortran
PROGRAM CONTADOR_PESSOAS

IMPLICIT NONE

! ARQUIVO 'INPUT': UM CÓDIGO POR LINHA (1 = MENINO, 2 = MENINA, 9 = FIM DOS DADOS)

INTEGER :: ISEX, NMENINOS = 0, NMENINAS = 0
INTEGER, PARAMETER :: U_IN = 10, U_OUT = 11

OPEN(UNIT=U_IN, FILE='INPUT', STATUS='OLD', ACTION='READ')
OPEN(UNIT=U_OUT, FILE='OUTPUT', STATUS='REPLACE', ACTION='WRITE')

11 READ(U_IN, *) ISEX 

IF (ISEX .EQ. 9) THEN
    WRITE (U_OUT, *) 'NUMERO DE MENINOS = ', NMENINOS 
    WRITE (U_OUT, *) 'NUMERO DE MENINAS = ', NMENINAS

    CLOSE(U_IN)
    CLOSE(U_OUT)

    STOP
ELSE IF (ISEX .EQ. 1) THEN
    NMENINOS = NMENINOS + 1 
ELSE IF (ISEX .EQ. 2) THEN 
    NMENINAS = NMENINAS + 1 
ELSE
    WRITE(U_OUT, *) 'CODIGO INVALIDO'
ENDIF

GOTO 11

END PROGRAM CONTADOR_PESSOAS
```

Nota-se que, em formato livre, a indentação e os espaços extras entre os elementos do código são indiferentes para o compilador: os utilizamos apenas por questões de legibilidade humana (não é permitido, porém, inserir espaços no meio de nomes e palavras reservadas, como ``IN TEGER``; em formato fixo, a posição das colunas importa). Além disso, perceba que as condicionais podem ser aninhadas umas dentro das outras e integradas com a expressão ``GOTO`` naturalmente. 

# Caracteres

Definimos uma <b>constante</b> (ou <b>cadeia</b>) de caracteres como qualquer combinação de caracteres entre apóstrofos ou aspas (``'texto'`` ou ``"texto"``; no FORTRAN 77, apenas apóstrofos). Para incluir um apóstrofo numa cadeia delimitada por apóstrofos, ele é escrito duas vezes: ``'IT''S'``. Utilizamos essas sequências para representar textos, conforme os comandos ``WRITE`` dos programas-exemplo vistos anteriormente. 

Para guardar caracteres na memória, definimos uma variável do tipo ``CHARACTER``, cujo comprimento é dado por ``LEN``: ``CHARACTER(LEN=10) :: NOME`` (no FORTRAN 77, escrevia-se ``CHARACTER*10 NOME``). Em Fortran, uma cadeia é um único valor (escalar) de comprimento fixo, e não um vetor de caracteres: trechos dela são acessados por <i>substrings</i>, como ``NOME(1:3)``. Nas primeiras versões do FORTRAN, era inconcebível tratar variáveis que armazenassem cadeias de caracteres de forma <b>dinâmica</b>, isto é, de forma que o computador alocasse a quantidade necessária de memória de acordo com o tamanho da cadeia ao invés de um tamanho fixo. Entretanto, desde o Fortran 2003, ambas as possibilidades existem.

Ilustramos ambas nos códigos a seguir, adaptados do tutorial da comunidade Fortran (referência 15). O segundo exemplo utiliza recursos do Fortran 2003 e, por isso, não é aceito se o compilador for forçado a um padrão mais antigo (por exemplo, com ``-std=f95``): 

```fortran
PROGRAM STRING
! este programa ilustra a utilização de strings de tamanho fixo

IMPLICIT NONE 

CHARACTER(LEN=4) :: FIRST_NAME 
CHARACTER(LEN=5) :: LAST_NAME 
CHARACTER(10) :: FULL_NAME

FIRST_NAME = 'JOHN' 
LAST_NAME = 'SMITH' 

FULL_NAME = FIRST_NAME//' '//LAST_NAME ! o símbolo '//' indica concatenação
PRINT *, FULL_NAME

END PROGRAM STRING
```

```fortran
PROGRAM ALLOCATABLE_STRING 
! este programa ilustra a utilização de strings de tamanho variável 
IMPLICIT NONE

CHARACTER(:), ALLOCATABLE :: FIRST_NAME 
CHARACTER(:), ALLOCATABLE :: LAST_NAME 

! alocação explícita, com ALLOCATE
ALLOCATE(CHARACTER(4) :: FIRST_NAME)
FIRST_NAME = 'JOHN'
! alocação automática na atribuição
LAST_NAME = 'SMITH'

PRINT *, FIRST_NAME//' '//LAST_NAME 

END PROGRAM ALLOCATABLE_STRING
```

Nota-se que as cadeias de caracteres estão sujeitas ao truncamento caso estas sejam armazenadas em variáveis de tamanho insuficiente (o excesso à direita é descartado). Se sobrar espaço, a variável é completada com espaços em branco; a função ``TRIM`` remove os espaços finais e ``LEN_TRIM`` informa o comprimento sem eles.

# Formatação

Podemos formatar a saída e a entrada de informação no computador através do comando ``FORMAT`` e seus diversos parâmetros. Por exemplo, ao escrever ``WRITE(*, 32) IVALUE`` e, em outra linha do programa, ``32 FORMAT(I3)``, a regra de formatação será aplicada à impressão da variável ``IVALUE``. O número 32 é o <b>rótulo</b> do comando ``FORMAT``, e não o número de uma linha do arquivo. 

Neste exemplo, ``I3`` indica que o valor a ser impresso é um inteiro, escrito num campo de largura três (alinhado à direita e, se necessário, precedido de espaços; o sinal de menos também ocupa uma posição). Se o número não couber no campo, o compilador preenche todo o campo com asteriscos (``***``): o valor <i>não</i> é cortado. Espaços podem ser levados em conta através do parâmetro ``nX``, com ``n`` sendo o número de espaços a serem impressos (p. ex. ``2X``, ``4X`` ou ``6X``).

Para ilustrar essas duas formatações possíveis, considere o programa-exemplo a seguir: 

```fortran
PROGRAM FORMATANDO_NUMEROS

IMPLICIT NONE

INTEGER :: INT1

INT1 = 123

6 FORMAT(I3, I5, I7)
7 FORMAT(I3, 5X, I5, 5X, I7)

WRITE(*, 6) INT1, INT1, INT1 ! resultado: 123  123    123
WRITE(*, 7) INT1, INT1, INT1 ! resultado: 123       123         123

END PROGRAM FORMATANDO_NUMEROS
```

Se, no programa acima, ``INT1`` valesse ``1234567``, a primeira linha de saída seria ``********1234567``: os campos ``I3`` e ``I5`` são estreitos demais e saem preenchidos com asteriscos.

E no caso da escrita de números reais? Isto pode ser feito ao substituir ``I`` no comando ``FORMAT`` por ``F``: a sintaxe padrão ``Fw.d`` indica que o número a ser impresso ocupará, no total, ``w`` espaços (incluindo o sinal e o ponto decimal) e terá ``d`` dígitos após o ponto decimal. Por exemplo, ``WRITE(*, '(F8.3)') 3.14159`` imprime ``   3.142`` (o valor é arredondado e alinhado à direita). Para notação científica, usa-se ``ES``: com ``ES12.4``, o número ``12345.678`` é impresso como ``  1.2346E+04``. Note que o formato também pode ser escrito diretamente no comando, entre apóstrofos, em vez de usar um ``FORMAT`` com rótulo, como já vimos em ``'(A)'``.

Ao imprimir cadeias de caracteres, escrevemos ``An``, que reserva um campo de ``n`` caracteres (se a cadeia for maior, apenas os ``n`` primeiros caracteres aparecem; se for menor, ela é alinhada à direita); ``A``, sem número, usa o comprimento da própria cadeia. 

# Vetores e matrizes

Em muitos problemas, precisamos guardar conjuntos de dados sob uma única etiqueta: são as <b>variáveis subscritas</b>, cujos elementos são identificados por índices. É mais usual referir-se a elas como <b>vetores</b> (uma dimensão), <b>matrizes</b> (duas dimensões) ou, em geral, <i>arrays</i>, segundo a nomenclatura anglófona. Atenção: as cadeias de caracteres vistas anteriormente <i>não</i> são vetores de caracteres em Fortran (diferentemente de C): cada cadeia é um único valor com comprimento, e seus trechos são acessados por substrings.

No nível físico do computador, o que estamos ordenando é que o sistema reserve uma certa quantidade de espaços consecutivos na memória, cujo tamanho pode ser fixado na própria declaração (alocação <b>estática</b>) ou decidido durante a execução (alocação <b>dinâmica</b>, com o atributo ``ALLOCATABLE`` e o comando ``ALLOCATE``, como na seção anterior). Cada espaço será associado com um índice identificador, um número inteiro. Em matrizes, o Fortran armazena os elementos <i>por colunas</i> (o primeiro índice varia mais rápido), o oposto do C; isso importa para o desempenho ao percorrer matrizes grandes.

Algo de se ter em mente é que todos os elementos de um vetor deverão ser do mesmo tipo, definido em sua declaração, efetuada por meio do atributo ``DIMENSION`` seguido, entre parênteses, do número de espaços na memória a serem reservados. Por exemplo, ``REAL, DIMENSION(10) :: ARRAY1`` reservará dez espaços na memória para a variável real ``ARRAY1`` (``DIMENSION(10) :: ARRAY1`` sozinho não é uma declaração válida, pois falta o tipo). A forma equivalente ``REAL :: ARRAY1(10)`` também é aceita; no FORTRAN 77, escrevia-se ``REAL ARRAY1(10)``.

Uma possibilidade curiosa é a capacidade de criar vetores com intervalos de índices customizados. Por exemplo, o comando ``REAL :: ARRAY(-1:5)`` cria um vetor de sete espaços e índices -1, 0, ..., 5. ``REAL, DIMENSION(7) :: V``, por outro lado, cria um vetor de índices 1, ..., 7: <b>por padrão, a numeração dos índices começa em 1</b> (e não em 0, como em C).

```fortran
PROGRAM INDICES

IMPLICIT NONE

REAL, DIMENSION(7) :: V       ! ÍNDICES 1, ..., 7
REAL, DIMENSION(-1:5) :: W    ! ÍNDICES -1, 0, ..., 5
REAL, DIMENSION(10, 5) :: M   ! 10 LINHAS E 5 COLUNAS

PRINT *, LBOUND(V), UBOUND(V) ! resultado: 1 7
PRINT *, LBOUND(W), UBOUND(W) ! resultado: -1 5
PRINT *, SIZE(M), SHAPE(M)    ! resultado: 50 10 5

END PROGRAM INDICES
```

``LBOUND`` e ``UBOUND`` retornam o menor e o maior índice, ``SIZE`` o número total de elementos e ``SHAPE`` as dimensões do vetor ou matriz.

Cuidados devem ser tomados com os limites impostos aos vetores: acessar índices fora destes limites ou guardar mais dados que o vetor comporta não é permitido pelo padrão. Na prática, porém, o compilador normalmente <i>não</i> avisa: o programa pode ler lixo ou sobrescrever outras variáveis sem qualquer mensagem de erro. Durante o desenvolvimento, compile com ``gfortran -Wall -fcheck=bounds`` para que os acessos fora dos limites sejam detectados na execução. Mais dimensões — até o momento estávamos discorrendo sobre vetores unidimensionais — são permitidas, desde que estas sejam especificadas na declaração (até sete no FORTRAN 77 e quinze desde o Fortran 2008). Por exemplo, ``REAL, DIMENSION(10,5) :: M`` declara uma matriz de dez linhas e cinco colunas. 

# Laços DO



# Subrotinas

# Engenharia de suporte lógico

# Referências

1. SHELLEY, John. <i>Essentials of Fortran 77</i>. Chichester: John Wiley, 1984.
2. "ENIAC". <i>Penn Engineering — History & Heritage</i>. (<a href="https://www.engineering.upenn.edu/about/history-heritage/eniac/" target="_blank">Acesse aqui</a>)
3. "Computer history: All about the ENIAC". <i>HP Tech Takes</i>. (<a href="https://www.hp.com/gb-en/tech-takes/desktops/explainer/computer-history-all-about-the-eniac.html" target="_blank">Acesse aqui</a>)
4. "Charles Babbage". <i>Encyclopædia Britannica</i>. (<a href="https://www.britannica.com/biography/Charles-Babbage" target="_blank">Acesse aqui</a>)
5. "Difference Engine". <i>Encyclopædia Britannica</i>. (<a href="https://www.britannica.com/technology/Difference-Engine" target="_blank">Acesse aqui</a>)
6. "A máquina de Turing e a computabilidade". <i>SciELO Brasil — Revista Latinoamericana de Psicopatologia Fundamental</i>. (<a href="https://www.scielo.br/j/rlpf/a/4cfGFz5ss7W8p56ZLtFQg7j/?lang=pt" target="_blank">Acesse aqui</a>)
7. "Vannevar Bush". <i>Sigma Xi — William Procter Prize</i>. (<a href="https://www.sigmaxi.org/programs/prizes-awards/william-procter/award-winner/vannevar-bush" target="_blank">Acesse aqui</a>)
8. "Proceedings of the IEEE (DOI: 10.1109/JPROC.2005.851230)". <i>IEEE Xplore</i>. (<a href="https://doi.org/10.1109/JPROC.2005.851230" target="_blank">Acesse aqui</a>)
9. "Lee de Forest". <i>Encyclopædia Britannica</i>. (<a href="https://www.britannica.com/biography/Lee-de-Forest" target="_blank">Acesse aqui</a>)
10. "IEEE Annals of the History of Computing (DOI: 10.1109/MAHC.2020.3038431)". <i>IEEE Computer Society</i>. (<a href="https://doi.ieeecomputersociety.org/10.1109/MAHC.2020.3038431" target="_blank">Acesse aqui</a>)
11. "Konrad Zuse". <i>Technische Universität Berlin</i>. (<a href="https://www.tu.berlin/en/about/history/people-portraits/konrad-zuse" target="_blank">Acesse aqui</a>)
12. "Konrad Zuse". <i>Deutsches Museum</i>. (<a href="https://www.deutsches-museum.de/en/forschung/forschungsinstitut/projekte-und-forschungsbereiche/projects/detail-page/konrad-zuse" target="_blank">Acesse aqui</a>)
13. "Basic program structure". <i>Stanford University</i>. (<a href="https://web.stanford.edu/class/me200c/tutorial_90/04_basic.html" target="_blank">Acesse aqui</a>)
14. "FORTRAN 90+: FILE INPUT AND OUTPUT". <i>Georgia Institute of Technology</i>. (<a href="https://aeresources.gatech.edu/Fortran/Webpage/File_IO/Theory/File_IO.php" target="_blank">Acesse aqui</a>)
15. "Arrays and Strings". <i>Fortran Community</i>. (<a href="https://fortran-lang.org/learn/quickstart/arrays_strings/" target="_blank">Acesse aqui</a>)

[^1]: No Fortran 90, versão utilizada aqui (a mais recente é o Fortran 2023), é válido utilizar o <i>underscore</i>, "_", além de outros caracteres como as aspas duplas (") e o ponto e vírgula (;).
[^2]: No FORTRAN 77, os nomes das variáveis só podiam ter no máximo seis caracteres (letras ou dígitos)!
[^3]: Nas versões mais antigas do FORTRAN (formato fixo), escrever "C", "c" ou "*" na primeira coluna reservava a linha para comentários.
[^4]: Em todos os casos os operadores aritméticos devem ser incluídos. Por exemplo, a escrita ``X = C(A+B)`` está errada em FORTRAN. Deve-se escrever ``X = C * (A+B)``. 
[^5]: Desde o Fortran 90 é possível escrever os operadores relacionais com símbolos (``==``, ``/=``, ``>``, ``<``, ``>=`` e ``<=``) no lugar de ``.EQ.``, ``.NE.``, ``.GT.``, ``.LT.``, ``.GE.`` e ``.LE.``.