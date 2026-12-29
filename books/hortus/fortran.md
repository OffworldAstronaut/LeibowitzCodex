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

O ENIAC é frequentemente utilizado como exemplo da miniaturização da tecnologia provocada pelo emprego de tecnologias como o transistor e os circuitos integrados: ocupava cerca de 167 m² (1.800 pés quadrados) de uma sala dedicada da Universidade da Pensilvânia, onde foi construído. A máquina pesava cerca de 27 toneladas, consumia 150 kW de potência elétrica e era formada por cerca de 17.500 tubos a vácuo, 70.000 resistores e 10.000 capacitores. <!-- VERIFICAR estes números nas referências 3 e 4 --> Como aniversário de 50 anos de sua construção, a Universidade reconstruiu o computador num circuito integrado do tamanho de uma moeda de um centavo de dólar.

Desde o ENIAC, muitas transformações ocorreram para que chegássemos ao estado atual da computação: novos algoritmos foram desenvolvidos para as mais variadas funções, supercomputadores foram desenhados e construídos nos mais diversos países, a popularização do computador pessoal (e portátil) aconteceu, a criação da Internet e muitos outros fenômenos. 

## Hardware e software

<div class="wiki-thumb">

![](https://upload.wikimedia.org/wikipedia/commons/5/5e/JohnvonNeumann-LosAlamos.gif?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>John von Neumann, imigrante húngaro, trabalhou no projeto Manhattan ao lado de Teller e Oppenheimer. Fotografia disponibilizada pelo Laboratório de Los Alamos, via <a href="https://commons.wikimedia.org/wiki/File:JohnvonNeumann-LosAlamos.gif" target="_blank">Wikimedia Commons</a>.</i>

</div>

Denominamos <b>hardware</b> ("equipamento") como toda a estrutura física do computador, formada por diversos componentes. Embora múltiplas <b>arquiteturas</b> de computador existam, a discutida a seguir será a arquitetura de von Neumann (proposta pelo matemático John von Neumann em 1945, no relatório sobre o computador EDVAC), a mais utilizada atualmente, escolhida por sua simplicidade. 

O que são estes componentes? Em nossos computadores, estes são <b>dispositivos de dois estados</b>. Um dispositivo de dois estados pode assumir apenas duas configurações, apenas uma por vez. A esta categoria pertencem, portanto, lâmpadas elétricas, chaves eletrônicas e outros circuitos simples. Um computador é formado por componentes de dois estados em razão da simplicidade de sua construção. Este emprego justifica a escolha do sistema binário de representação numérica, ao invés da base-10 de uso corrente (escolhida nos antigos computadores mecânicos como os de Babbage e até mesmo no ENIAC; o binário se consolidou em projetos posteriores, como o EDVAC). 

O sistema binário (ou "de base 2") é chamado assim pois utiliza apenas dois dígitos, geralmente representados por 0 e 1, para representar qualquer número. Assim, enquanto cada posição no sistema decimal está reservada para um múltiplo de uma potência de dez, cada posição no sistema binário está reservada para um múltiplo de uma potência de dois. Por exemplo, o número $253 = 2 \cdot 10^2 + 5 \cdot 10^1 + 3 \cdot 10^0$ é escrito como $11111101$, pois $1 \cdot 2^7 + 1 \cdot 2^6 + 1 \cdot 2^5 + 1 \cdot 2^4 + 1 \cdot 2^3 + 1 \cdot 2^2 + 0 \cdot 2^1 + 1 \cdot 2^0 = 253$.

Explicados os componentes básicos de um computador e sua linguagem de preferência em razão desses componentes básicos, podemos nos aprofundar em suas demais partes.

<div class="wiki-thumb">

![](https://upload.wikimedia.org/wikipedia/commons/c/c9/ENIAC_Penn2.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Fotografia do verso de um painel do ENIAC, repleto de tubos de vácuo. Estas estruturas eram a memória de trabalho do computador. Imagem sob CC-BY-SA, via <a href="https://commons.wikimedia.org/wiki/File:ENIAC_Penn2.jpg" target="_blank">Wikimedia Commons</a>.</i>

</div>

Todo computador possui uma <b>memória</b> (ou <b>memória de trabalho</b>) para guardar instruções em curso e os dados necessários para sua execução. Além disso, duas outras unidades ainda existem: a <b>unidade lógica e aritmética</b> (ULA) realiza cálculos simples (as quatro operações) e operações lógicas (comparações, E, OU, NÃO), enquanto a <b>unidade de controle</b> coordena o funcionamento da ULA e da memória, trazendo as instruções da memória e direcionando-as para a execução. A unidade de controle e a ULA formam a <b>unidade central de processamento</b> do computador, conhecida popularmente pela sua sigla anglófona: CPU, que se comunica com a memória. 

Nota-se que todo dispositivo que permite a entrada de informações no computador é chamado <b>dispositivo de entrada</b> enquanto todos aqueles que permitem a escrita de informação para algum meio externo são chamados <b>dispositivos de saída</b>. 

Daqui podemos pensar que nosso computador está completo. Entretanto, surge um problema: e se quisermos guardar alguma informação no computador para uso futuro, que dure mesmo após a máquina ser desligada? Para solucioná-lo, introduzimos a <b>memória permanente</b> do computador: os dados são escritos em algum dispositivo, geralmente em meios magnéticos ou de estado sólido, que permite seu armazenamento a longo prazo e leitura pelo computador quando estes forem necessários.

<div class="wiki-thumb">

![](https://upload.wikimedia.org/wikipedia/commons/d/d7/Magnetic-tape_data_storage.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Diferentes dispositivos de armazenamento por meio de fitas magnéticas. Imagem sob CC-BY-SA, via <a href="https://commons.wikimedia.org/wiki/File:Magnetic-tape_data_storage.jpg" target="_blank">Wikimedia Commons</a>.</i>

</div>

Atualmente, os maiores representantes dessa memória são os discos rígidos (HDD, <i>Hard Disk Drive</i>) e os discos de estado sólido (SSD, <i>Solid State Drive</i>). No passado, CDs, disquetes e fitas magnéticas foram amplamente utilizados como memória permanente de computadores. Dessa forma, podemos contrastar a memória permanente com a memória padrão do computador previamente comentada, denominada <b>memória volátil</b>.

O que seria então o <b>software</b> de um computador? Definimos como <i>software</i> todo <i>programa</i>, isto é, toda sequência de instruções que pode ser executada num computador, ou seja, um algoritmo (uma sequência finita e bem definida de passos para resolver um problema) escrito numa forma que o computador consegue interpretar e executar. 

Dos softwares considerados, o conjunto destes necessários para controlar o hardware de um computador é chamado <b>software de sistema operacional</b> ou simplesmente <b>sistema operacional</b>. Outros programas não necessários para o funcionamento do computador mas que assistem o usuário em determinadas tarefas são chamados <b>aplicações</b>, <b>programas de aplicação</b> ou simplesmente <b>aplicativos</b>. 

Perceba que para enviar instruções para um computador precisamos escrever <b>programas</b>, isto é, precisamos programar. Esta será nossa porta de entrada para o capítulo a seguir. 

# Programação

Para escrever programas para um computador precisamos utilizar as chamadas <b>linguagens de programação</b>. A utilidade destas linguagens reside em adicionar uma certa camada de abstração entre o computador — que "compreende" apenas binário, como discutido anteriormente — e a mente humana: os primeiros programadores tiveram que aprender binário. 

<div class="wiki-thumb">

![](https://upload.wikimedia.org/wikipedia/commons/0/07/Fortran_acs_cover.jpeg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Capa do primeiro manual de FORTRAN publicado no mundo, datado de 1956. Imagem sob domínio público, via <a href="https://commons.wikimedia.org/wiki/File:Fortran_acs_cover.jpeg" target="_blank">Wikimedia Commons</a>.</i>

</div>

A linguagem presente nesse documento foi a primeira linguagem de alto nível amplamente utilizada no mundo. FORTRAN (<i>FORmula TRANslator</i>, "tradutor de fórmulas") foi desenvolvida na IBM por uma equipe liderada por John Backus, com manual publicado em 1956 e primeiro compilador entregue em 1957.

Antes de prosseguir, vale uma observação sobre a grafia do nome da linguagem. Por ser a contração de <i>FORmula TRANslator</i>, o nome foi escrito em letras maiúsculas durante décadas — hábito reforçado pelo fato de que os cartões perfurados e muitos dos computadores da época sequer dispunham de letras minúsculas. Com a revisão de 1990, entretanto, o próprio documento da norma passou a escrever "Fortran", grafia que se manteve nas versões seguintes (Fortran 95, 2003, 2008, 2018 e 2023) e que é a adotada atualmente pela comunidade. Nestas notas, seguimos a convenção usual: escrevemos "FORTRAN" para nos referirmos às versões anteriores a 1990 (como o FORTRAN 66 e o FORTRAN 77) e "Fortran" para a linguagem em geral e para as versões de 1990 em diante. Trata-se de uma diferença puramente de convenção: como veremos, o compilador não distingue letras maiúsculas de minúsculas no código-fonte. 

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

Em nosso contexto de aprendizes programadores, representar algoritmos é indispensável. Essa necessidade é motivada pelos seus frutos: um algoritmo previamente estruturado antes de ser enviado ao computador acelera o processo de correção de possíveis erros, mantendo-o claro e eficiente.

Esta representação pode ser efetuada de diversas maneiras. Das existentes, duas se destacam: os fluxogramas e os pseudocódigos. Fluxogramas (uma aglutinação de "fluxo" e "diagrama") são diagramas que representam caminhos de decisão por meio de caixas e setas, sendo especialmente úteis para a representação de algoritmos mais curtos. Entretanto, para problemas mais complexos, seu uso é desencorajado em razão de sua verbosidade em favor da abordagem estruturada do pseudocódigo. 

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

# Seu primeiro contato com Fortran

<div class="wiki-thumb">

![](https://upload.wikimedia.org/wikipedia/commons/a/a2/Saturn_Apollo_Program_%286760629%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Fortran foi e ainda é a linguagem padrão para muitas tarefas científicas: a NASA foi (e em partes ainda é) uma grande utilizadora da linguagem. Imagem sob domínio público, via <a href="https://commons.wikimedia.org/wiki/File:Saturn_Apollo_Program_(6760629).jpg" target="_blank">Wikimedia Commons</a>.</i>

</div>

Previamente comentamos sobre a diferença da linguagem humana para a chamada <b>linguagem de máquina</b>, o binário. Esta tradução é feita por programas especiais chamados <b>compiladores</b>, que recebem o código-fonte, escrito por um humano, e produzem seu equivalente em binário para execução. 

Nota-se que algumas linguagens modernas, como o Python, são <b>interpretadas</b> ao invés de compiladas: o programa <b>interpretador</b> lê o código-fonte durante a execução e o traduz — instrução a instrução, ou por meio de uma representação intermediária chamada <i>bytecode</i> — em operações executadas pela máquina. Embora isso permita uma grande versatilidade, a perda de performance frente às linguagens compiladas como C ou Fortran torna algumas aplicações inviáveis para o uso desse gênero de linguagens (bibliotecas como o NumPy contornam parte do problema ao executar código compilado por baixo dos panos). 

Assim como todo sistema de escrita tem seu conjunto de símbolos, o Fortran também o possui. No FORTRAN 77, o conjunto de caracteres é formado pelas letras do alfabeto, pelos dígitos decimais e pelos caracteres especiais espaço, =, +, -, *, /, (, ), vírgula, ., $, ' e :. Os cinco operadores aritméticos são +, -, *, / e ** (exponenciação, formada por dois asteriscos).[^1]

Dois elementos são fundamentais para a linguagem: <b>constantes</b> e <b>variáveis</b>. Ambos os construtos servem como representações de locais na memória do computador em que dados poderão ser guardados. As constantes, como seu nome indica, não podem sofrer mudança nos dados armazenados ao longo da execução do programa. Estes espaços invariantes na memória podem tanto guardar texto como valores numéricos, sejam eles inteiros ou não. As constantes podem ser <i>literais</i> (como ``3.14`` ou ``'texto'``, escritas diretamente no código) ou <i>nomeadas</i>, declaradas com o atributo ``PARAMETER`` (por exemplo, ``REAL, PARAMETER :: PI = 3.14159``). Os valores inteiros (``INTEGER``) podem ser positivos ou negativos (em Fortran, todo inteiro tem sinal), com os valores reais (``REAL``) sendo também chamados <b>de ponto flutuante</b>. Além desses, existem os tipos ``DOUBLE PRECISION`` (real de precisão dupla, essencial em cálculos científicos), ``COMPLEX``, ``LOGICAL`` e ``CHARACTER``. 

A diferença do ``REAL`` para o ``DOUBLE PRECISION`` é a quantidade de memória alocada e, em consequência, a precisão: tipicamente, 4 bytes (cerca de 7 dígitos decimais) para o primeiro e 8 bytes (cerca de 15 dígitos) para o segundo. Em termos de uso, os dois tipos são idênticos, mas os resultados numéricos não são: o acúmulo de milhões de somas em precisão simples, por exemplo, pode comprometer o resultado de uma simulação. Nota-se que até mesmo uma constante como ``3.14159`` é do tipo ``REAL``; para uma constante em precisão dupla, escrevemos ``3.14159D0``. O tipo ``COMPLEX`` representa números complexos e é declarado como uma dupla de números reais (p. ex. ``COMPLEX :: X = (2.0, 3.0)`` indica o número $2 + 3i$). Por fim, o tipo ``LOGICAL`` armazena os valores lógicos ``.TRUE.`` e ``.FALSE.``, sendo útil em algumas situações para a construção de bandeiras (<i>flags</i>). O tipo ``CHARACTER`` é utilizado para o tratamento de texto, que será visto mais adiante. 

As variáveis funcionam exatamente como as constantes, exceto que seu valor pode ser alterado durante a execução do programa. 

Ao escrevermos uma constante ou uma variável no código-fonte, estamos empregando uma abstração de não precisar lembrar do endereço exato na memória que o dado está armazenado: podemos apenas utilizar o nome da variável/constante e o compilador fará o resto. 

Ao confeccionar os nomes de nossas variáveis, é importante levar em conta que podemos utilizar apenas o alfabeto e os dígitos decimais, com o primeiro caractere precisando ser alfabético. Além disso, há um limite para o tamanho de suas variáveis: 6 caracteres no FORTRAN 77, 31 no Fortran 90/95 e 63 a partir do Fortran 2003.[^2] Como boa prática, os nomes devem ser curtos, porém claros e descritivos (evite abreviações enigmáticas).

Caso a variável inicie com as letras I, J, K, L, M ou N, esta será declarada imediatamente como um inteiro (``INTEGER``). Por outro lado, qualquer outra letra implicará no compilador interpretando a variável como real (``REAL``). Esse comportamento pode ser evitado pela instrução ``IMPLICIT NONE``, que deve ser usada em todo programa: com ela, toda variável precisa ser declarada explicitamente, e o compilador aponta erros de digitação nos nomes. 

Vale notar que ao escrevermos um código em Fortran, o compilador não irá diferenciar as letras minúsculas das maiúsculas: ainda assim, é recomendado manter um padrão uniforme de letras minúsculas ou MAIÚSCULAS para evitar confusão. 

É uma boa prática a <i>documentação</i> de um código, especialmente em algoritmos mais longos ou complexos. Podemos reservar linhas para documentação (que serão ignoradas pelo compilador) ao iniciá-las com um ponto de exclamação (!). Em formato livre, o ponto de exclamação pode também ser colocado no meio de uma linha, após um comando: tudo o que o segue é ignorado.[^3] 

## Formato fixo e formato livre

O FORTRAN 77 utiliza o chamado <b>formato fixo</b>, herdado dos cartões perfurados de 80 colunas: as colunas 1 a 5 são reservadas para rótulos numéricos (e a coluna 1 para comentários, com "C" ou "*"); um caractere qualquer diferente de espaço ou zero na coluna 6 indica que a linha continua a anterior; os comandos são escritos entre as colunas 7 e 72; e o que passar da coluna 72 é ignorado. A partir do Fortran 90, existe também o <b>formato livre</b>, sem restrição de colunas, com comentários iniciados por ``!`` e continuação de linha com ``&`` no fim da linha.

![](https://upload.wikimedia.org/wikipedia/commons/d/d0/Fortran_punch_card_ESA.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Cartão perfurado da Agência Espacial Europeia com código FORTRAN datado da década de 70. Imagem sob CC-BY-SA, via <a href="https://commons.wikimedia.org/wiki/File:Fortran_punch_card_ESA.jpg" target="_blank">Wikimedia Commons</a>.</i>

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

Essa seção será dedicada a todos os possíveis tratamentos aritméticos que poderemos conduzir em Fortran, afinal, apenas ler e escrever valores não nos levará muito longe. O programa a seguir ilustra a adição entre dois números, $A$ e $B$.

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

Em razão de sua natureza científica, Fortran possui uma representação matemática muito próxima da álgebra usual, como é possível ver no código acima. As operações restantes de subtração, multiplicação, divisão e exponenciação poderiam ser feitas, respectivamente, com os escritos ``X = A - B``, ``X = A * B``, ``X = A / B`` e ``X = A ** B``.

É importante mencionar que o sinal ``=`` não significa "igual a", mas sim "recebe": estamos guardando um valor numa determinada região da memória do computador que é identificada com a variável utilizada. Assim, não é válido escrever ``A + B = X``, por exemplo. Por fim, todas as operações irão seguir a ordem de prioridade usual da aritmética: parênteses, exponenciação, multiplicação (ou divisão) e finalmente soma (ou subtração). Operações de mesma prioridade são executadas da esquerda para a direita, exceto a exponenciação, que é feita da direita para a esquerda: ``2**3**2`` vale ``2**9``, isto é, 512. Além disso, ``-A**2`` equivale a ``-(A**2)``.[^4]

Um cuidado especial deve ser tomado ao misturar valores inteiros e reais em operações. Tentar guardar um valor inteiro numa variável real não acarreta problemas, mas o contrário provoca o fenômeno do <b>truncamento</b>: todos os dígitos após o ponto decimal são descartados, restando apenas a parte inteira (sem arredondamento: ``3.99`` vira ``3`` e ``-3.99`` vira ``-3``). Além disso, a divisão entre dois números inteiros retorna um número inteiro, sem a parte decimal: ``7/2`` vale ``3`` e ``1/2`` vale ``0``. Numa expressão que mistura os dois tipos, o inteiro é convertido para real antes da operação; por isso ``5.0/9.0`` vale aproximadamente ``0.5556``, mas ``5/9`` vale ``0``. 

Fortran também possui uma série de funções matemáticas intrínsecas que podem ser utilizadas normalmente. As funções trigonométricas trabalham com ângulos em <b>radianos</b>. São elas: 

| Função matemática                       | Fortran     |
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

Por outro lado, as estruturas condicionais, como bem esperado, bifurcam o programa com base numa condição lógica. No Fortran temos as estruturas ``IF-THEN-ELSE`` (se-então-senão) e ``IF-THEN-ELSEIF`` (se-então-senão-se) que avaliam expressões lógicas e executam as linhas de código em seu interior se estas forem verdadeiras.

A sintaxe básica de um bloco condicional é ``IF(expressão_lógica) THEN``, e o bloco termina com ``END IF`` (ou ``ENDIF``). As expressões lógicas podem ser construídas a partir da combinação de qualquer expressão aritmética (números, variáveis, ...) com operadores relacionais e, para formar expressões maiores, operadores lógicos.[^5]

Dessa forma, os operadores relacionais e lógicos disponíveis são:

| Operador                | Símbolo |  Fortran  |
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

Abaixo temos dois exemplos de códigos que utilizam estruturas de repetição e decisão: a versão em Fortran do algoritmo de conversão de temperatura (previamente esboçado em pseudocódigo) e um contador de pessoas pelo seu sexo.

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

Ilustramos ambas nos códigos a seguir, adaptados do tutorial da comunidade Fortran (referência 16). O segundo exemplo utiliza recursos do Fortran 2003 e, por isso, não é aceito se o compilador for forçado a um padrão mais antigo (por exemplo, com ``-std=f95``): 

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

# Laços DO e DO WHILE

A instrução ``DO`` permite um maior controle da repetição nos programas ao condicioná-la a um contador: a mesma instrução (ou conjunto de instruções) será efetuada um número fixo de vezes. 

Por exemplo, considere o seguinte código: 

```fortran
PROGRAM LE_IDADES

IMPLICIT NONE

! ESTE PROGRAMA LÊ 20 IDADES E AS GUARDA NO VETOR AGE

INTEGER, DIMENSION(20) :: AGE
INTEGER :: K

DO 10 K = 1, 20
    READ (*, *) AGE(K)
10 CONTINUE

WRITE (*, *) 'ULTIMA IDADE LIDA: ', AGE(20)

END PROGRAM LE_IDADES
```

O que irá acontecer é a leitura das 20 idades guardadas em ``AGE``, com o contador ``K`` sendo incrementado de unidade em unidade. Note que cada comando ``READ`` consome uma nova linha da entrada, de modo que as idades devem ser digitadas uma por linha. A instrução ``CONTINUE`` — que na prática é uma instrução de "não faça nada" — apenas marca, por meio de seu rótulo (10, neste caso), o final do laço: ao alcançá-la, o ``DO`` incrementa o contador e decide se o bloco deve ser executado novamente. Quando ``K`` alcança 21, o laço de repetição é quebrado e a execução sequencial de instruções continua para além deste. 

Nota-se que poderíamos muito bem omitir a instrução ``CONTINUE`` — rotulando diretamente o último comando do laço, com um pequeno custo de legibilidade — ou, desde o Fortran 90, substituí-la por ``END DO``, o que dispensa o rótulo:

```fortran
DO K = 1, 20
    READ (*, *) AGE(K)
END DO
```

Esta última forma é a recomendada atualmente. Embora o FORTRAN 77 permitisse que o contador da instrução ``DO`` fosse um número real, esta possibilidade foi removida do padrão no Fortran 95: os erros de arredondamento podem fazer com que o número de repetições seja diferente do esperado (um laço de 0.0 a 1.0 com passo 0.1, por exemplo, pode ser executado 10 ou 11 vezes, a depender do arredondamento). Dessa forma, o contador deve ser sempre um número inteiro, calculando-se o valor real a partir dele quando necessário.

Com efeito, a sintaxe completa dessa palavra de ordem é ``DO [LABEL_FIM_LOOP] [LOOP_VAR] = M1, M2, M3``, com ``LABEL_FIM_LOOP`` sendo a etiqueta (<i>label</i>) que indica a linha final do laço ``DO`` (omitida quando o laço termina em ``END DO``); ``LOOP_VAR`` a variável-contador do laço, que deve ser um número inteiro; ``M1`` o valor inicial do contador; ``M2`` o valor final e ``M3`` o incremento a cada execução. 

Caso ``M3`` seja omitido, seu valor é considerado automaticamente como a unidade; valores negativos são permitidos e produzem uma contagem regressiva. O número de repetições é calculado antes do início do laço, de modo que este pode inclusive não ser executado nenhuma vez (por exemplo, se ``M1`` for maior que ``M2`` e ``M3`` for positivo). Além disso, o contador não deve ser modificado no interior do laço. É importante mencionar que o laço ``DO`` pode ser encerrado prematuramente, antes do número de repetições estipulado ser realizado, por meio de uma instrução ``GOTO`` para fora do laço ou, desde o Fortran 90, da instrução ``EXIT``. Já a instrução ``CYCLE`` abandona apenas a repetição corrente, passando imediatamente à seguinte. Estes laços também podem ser aninhados, desde que não se sobreponham. O programa abaixo ilustra o passo do contador e as instruções ``CYCLE`` e ``EXIT``:

```fortran
PROGRAM LACOS_DO

IMPLICIT NONE

INTEGER :: K

! PASSO POSITIVO
DO K = 2, 10, 2
    WRITE (*, *) 'K = ', K            ! resultado: 2, 4, 6, 8 e 10
END DO

! PASSO NEGATIVO (CONTAGEM REGRESSIVA)
DO K = 3, 1, -1
    WRITE (*, *) 'FALTAM ', K         ! resultado: 3, 2 e 1
END DO

! CYCLE PULA A REPETIÇÃO CORRENTE E EXIT ENCERRA O LAÇO
DO K = 1, 10
    IF (MOD(K, 2) .EQ. 0) CYCLE       ! IGNORA OS NÚMEROS PARES
    IF (K .GT. 7) EXIT                ! PARA ANTES DE ESCREVER O 9
    WRITE (*, *) 'IMPAR: ', K         ! resultado: 1, 3, 5 e 7
END DO

END PROGRAM LACOS_DO
```

O laço ``DO WHILE`` (também conhecido por ``DO`` condicional) é uma construção presente nas versões mais recentes do Fortran (como o F90). Como indica seu nome, funciona de forma semelhante a um laço ``DO``, porém sem um contador: o mesmo conjunto de instruções é repetido enquanto for válida a expressão lógica em seu interior, que é testada antes de cada repetição — dessa forma, o bloco pode inclusive nunca ser executado. É responsabilidade de quem programa garantir que a condição se torne falsa em algum momento, pois, caso contrário, o laço será infinito. A sintaxe básica é ``DO WHILE (expressão_lógica)``, com o bloco terminando em ``END DO``. O programa abaixo soma números inteiros lidos do teclado até que o valor 0 seja digitado: 

```fortran
PROGRAM SOMA_ATE_ZERO

IMPLICIT NONE

! LÊ NÚMEROS INTEIROS E OS SOMA ATÉ QUE O VALOR 0 SEJA DIGITADO

INTEGER :: N, SOMA

SOMA = 0
READ (*, *) N

DO WHILE (N .NE. 0)
    SOMA = SOMA + N
    READ (*, *) N
END DO

WRITE (*, *) 'SOMA = ', SOMA

END PROGRAM SOMA_ATE_ZERO
```

Nota-se que o mesmo resultado pode ser obtido com um laço ``DO`` sem contador, que se repete indefinidamente até que uma instrução ``EXIT`` seja alcançada. Esta forma é conveniente quando o teste de parada ocorre no meio do bloco e substitui com vantagem os laços construídos com ``GOTO`` vistos anteriormente:

```fortran
SOMA = 0
DO
    READ (*, *) N
    IF (N .EQ. 0) EXIT
    SOMA = SOMA + N
END DO
```

# Operações com vetores e matrizes

Uma das grandes vantagens do Fortran, a partir da versão 90, é a possibilidade de operar sobre vetores e matrizes <i>inteiros</i> por meio de uma única instrução, sem a necessidade de escrever um laço ``DO`` para cada elemento. Além de aproximar o código da notação matemática usual, esta abordagem permite ao compilador otimizar as operações com mais facilidade. Esta seção será dedicada a essas operações: veremos como combinar vetores elemento a elemento, selecionar partes de vetores e matrizes, aplicar máscaras, calcular somas e produtos, e ainda efetuar o produto escalar, o produto matricial e deslocamentos.

Nos exemplos a seguir, utilizamos a notação ``[ ... ]`` para escrever vetores literais, os chamados <b>construtores de vetores</b>.[^6]

## Operações elemento a elemento

Quando aplicamos um operador aritmético a vetores ou matrizes, a operação é efetuada <b>elemento a elemento</b>. Para isso, os operandos devem ser <b>conformes</b>, isto é, ter a mesma forma (``SHAPE``) — ou então um deles deve ser um escalar, que é aplicado a todos os elementos do outro. O mesmo vale para as funções intrínsecas que vimos anteriormente (``SQRT``, ``SIN``, ``EXP``, ...), ditas <b>elementais</b>, e para a atribuição. O programa abaixo serve como exemplo: 

```fortran
PROGRAM ELEMENTO_A_ELEMENTO

IMPLICIT NONE

REAL, DIMENSION(4) :: A = [1.0, 2.0, 3.0, 4.0]
REAL, DIMENSION(4) :: B = [2.0, 2.0, 2.0, 2.0]
REAL, DIMENSION(4) :: C

C = A + B
WRITE (*, *) C            ! resultado: 3.0 4.0 5.0 6.0

C = A * B
WRITE (*, *) C            ! resultado: 2.0 4.0 6.0 8.0

C = A ** 2
WRITE (*, *) C            ! resultado: 1.0 4.0 9.0 16.0

C = SQRT(A)
WRITE (*, *) C            ! resultado: 1.0 1.414 1.732 2.0 (aproximadamente)

C = 10.0                  ! O ESCALAR É ATRIBUÍDO A TODOS OS ELEMENTOS
WRITE (*, *) C            ! resultado: 10.0 10.0 10.0 10.0

END PROGRAM ELEMENTO_A_ELEMENTO
```

É importante mencionar que o operador ``*`` aplicado a duas matrizes efetua o produto <i>elemento a elemento</i>, e não o produto matricial da álgebra linear, que veremos adiante.

## Seções de vetores e matrizes

Podemos selecionar uma parte de um vetor ou de uma matriz por meio da <b>notação de tripla</b> ``[INÍCIO]:[FIM]:[PASSO]``, com cada um dos três valores podendo ser omitido: sem ``INÍCIO`` e ``FIM``, são considerados os limites do vetor e, sem ``PASSO``, seu valor é considerado como a unidade. Em matrizes, a notação é aplicada separadamente a cada dimensão e o símbolo ``:`` sozinho seleciona toda uma linha ou coluna. O resultado dessa seleção, chamado <b>seção</b>, pode ser utilizado como qualquer outro vetor ou matriz. 

Para escrever os exemplos a seguir, utilizamos também a função ``RESHAPE``, que reorganiza os elementos de um vetor numa matriz de forma especificada. Por padrão, ela preenche a matriz por colunas (lembre-se de que o Fortran armazena as matrizes dessa forma); o argumento ``ORDER = [2, 1]`` faz com que o preenchimento seja por linhas, mais próximo da notação usual.

```fortran
PROGRAM SECOES

IMPLICIT NONE

INTEGER, DIMENSION(8) :: V = [10, 20, 30, 40, 50, 60, 70, 80]
INTEGER, DIMENSION(3, 3) :: M

! LINHAS (1 2 3), (4 5 6) E (7 8 9)
M = RESHAPE([1, 2, 3, 4, 5, 6, 7, 8, 9], [3, 3], ORDER = [2, 1])

WRITE (*, *) V(2:4)         ! resultado: 20 30 40
WRITE (*, *) V(:3)          ! resultado: 10 20 30
WRITE (*, *) V(6:)          ! resultado: 60 70 80
WRITE (*, *) V(::2)         ! resultado: 10 30 50 70
WRITE (*, *) V(8:1:-1)      ! resultado: 80 70 60 50 40 30 20 10

WRITE (*, *) M(2, :)        ! SEGUNDA LINHA: 4 5 6
WRITE (*, *) M(:, 3)        ! TERCEIRA COLUNA: 3 6 9
WRITE (*, *) M(1:2, 1:2)    ! SUBMATRIZ 2x2, EM ORDEM DE COLUNAS: 1 4 2 5

END PROGRAM SECOES
```

Seções também podem aparecer no lado esquerdo de uma atribuição: ``V(1:3) = 0`` zera os três primeiros elementos de ``V``, sem alterar os demais.

## Máscaras

Os operadores relacionais que vimos anteriormente também podem ser aplicados a vetores e matrizes, produzindo um vetor ou uma matriz de valores lógicos de mesma forma — a chamada <b>máscara</b>. As funções ``COUNT``, ``ANY`` e ``ALL`` retornam, respectivamente, o número de elementos verdadeiros, se ao menos um elemento é verdadeiro e se todos os elementos são verdadeiros. 

A máscara pode ainda ser utilizada para restringir uma atribuição: o comando ``WHERE`` (e seu bloco ``WHERE ... ELSEWHERE ... END WHERE``) efetua a atribuição apenas nos elementos em que a máscara é verdadeira, o que o torna ideal para evitar operações inválidas, como divisões por zero. Já a função ``MERGE(A, B, MASK)`` escolhe, elemento a elemento, o valor de ``A`` onde a máscara é verdadeira e o de ``B`` onde ela é falsa.

```fortran
PROGRAM MASCARAS

IMPLICIT NONE

REAL, DIMENSION(6) :: A = [3.0, -1.0, 0.0, 5.0, -2.0, 4.0]
REAL, DIMENSION(6) :: B

WRITE (*, *) A .GT. 0.0           ! resultado: T F F T F T
WRITE (*, *) COUNT(A .GT. 0.0)    ! resultado: 3
WRITE (*, *) ANY(A .LT. 0.0)      ! resultado: T
WRITE (*, *) ALL(A .GT. 0.0)      ! resultado: F

B = 0.0
WHERE (A .NE. 0.0) B = 1.0 / A    ! EVITA A DIVISÃO POR ZERO

WHERE (A .LT. 0.0)
    A = 0.0                       ! SUBSTITUI OS VALORES NEGATIVOS POR ZERO
END WHERE

WRITE (*, *) A                    ! resultado: 3.0 0.0 0.0 5.0 0.0 4.0
WRITE (*, *) B                    ! resultado: 0.333 -1.0 0.0 0.2 -0.5 0.25 (aproximadamente)

WRITE (*, *) MERGE(1.0, -1.0, A .GT. 0.0)    ! resultado: 1.0 -1.0 -1.0 1.0 -1.0 1.0

END PROGRAM MASCARAS
```

## Funções de redução

As funções de <b>redução</b> recebem um vetor ou uma matriz e retornam um valor (ou um vetor de dimensão menor) que resume seus elementos. As principais são: 

| Função                         | Retorna                                                         |
|--------------------------------|-----------------------------------------------------------------|
| ``SUM(A)``                     | soma dos elementos                                              |
| ``PRODUCT(A)``                 | produto dos elementos                                           |
| ``MAXVAL(A)`` e ``MINVAL(A)``  | maior e menor elementos                                         |
| ``MAXLOC(A)`` e ``MINLOC(A)``  | posições do maior e do menor elementos (retornadas como vetores) |

Todas elas aceitam ainda dois argumentos opcionais: ``DIM``, que indica a dimensão ao longo da qual a redução é efetuada (de modo que, numa matriz, o resultado é um vetor), e ``MASK``, que restringe a operação aos elementos em que uma máscara é verdadeira.

```fortran
PROGRAM REDUCOES

IMPLICIT NONE

REAL, DIMENSION(4) :: A = [3.0, 9.0, 2.0, 7.0]
REAL, DIMENSION(2, 3) :: M

! LINHAS (1 2 3) E (4 5 6)
M = RESHAPE([1.0, 2.0, 3.0, 4.0, 5.0, 6.0], [2, 3], ORDER = [2, 1])

WRITE (*, *) SUM(A)                       ! resultado: 21.0
WRITE (*, *) PRODUCT(A)                   ! resultado: 378.0
WRITE (*, *) MAXVAL(A), MINVAL(A)         ! resultado: 9.0 2.0
WRITE (*, *) MAXLOC(A), MINLOC(A)         ! resultado: 2 3

WRITE (*, *) SUM(M)                       ! resultado: 21.0
WRITE (*, *) SUM(M, DIM = 1)              ! SOMA DE CADA COLUNA: 5.0 7.0 9.0
WRITE (*, *) SUM(M, DIM = 2)              ! SOMA DE CADA LINHA: 6.0 15.0
WRITE (*, *) SUM(A, MASK = A .GT. 2.5)    ! SOMA DOS ELEMENTOS MAIORES QUE 2.5: 19.0

END PROGRAM REDUCOES
```

## Produto escalar e produto matricial

O <b>produto escalar</b> de dois vetores é calculado pela função ``DOT_PRODUCT(U, W)``, que equivale a ``SUM(U * W)`` para vetores reais ou inteiros. Já o <b>produto matricial</b> da álgebra linear é calculado pela função ``MATMUL(A, B)``, em que o número de colunas de ``A`` deve ser igual ao número de linhas de ``B``: o produto de uma matriz $2 \times 3$ por uma matriz $3 \times 2$, por exemplo, é uma matriz $2 \times 2$. A função ``MATMUL`` aceita também um vetor como um de seus argumentos, efetuando o produto matriz-vetor ou vetor-matriz. Por fim, a função ``TRANSPOSE(A)`` retorna a matriz transposta de ``A``. 

```fortran
PROGRAM PRODUTOS

IMPLICIT NONE

INTEGER, DIMENSION(3) :: U = [1, 2, 3]
INTEGER, DIMENSION(3) :: W = [4, 5, 6]
INTEGER, DIMENSION(2, 3) :: A
INTEGER, DIMENSION(3, 2) :: B, AT
INTEGER, DIMENSION(2, 2) :: C
INTEGER :: I

! A TEM LINHAS (1 2 3) E (4 5 6); B TEM LINHAS (7 8), (9 10) E (11 12)
A = RESHAPE([1, 2, 3, 4, 5, 6], [2, 3], ORDER = [2, 1])
B = RESHAPE([7, 8, 9, 10, 11, 12], [3, 2], ORDER = [2, 1])

WRITE (*, *) DOT_PRODUCT(U, W)    ! resultado: 32, ISTO É, 1*4 + 2*5 + 3*6

C = MATMUL(A, B)
DO I = 1, 2
    WRITE (*, *) C(I, :)          ! resultado: 58 64 (PRIMEIRA LINHA) E 139 154 (SEGUNDA LINHA)
END DO

WRITE (*, *) MATMUL(A, U)         ! PRODUTO MATRIZ-VETOR; resultado: 14 32

AT = TRANSPOSE(A)
DO I = 1, 3
    WRITE (*, *) AT(I, :)         ! resultado: 1 4, DEPOIS 2 5 E, POR FIM, 3 6
END DO

END PROGRAM PRODUTOS
```

Nota-se que, para vetores e matrizes pequenos, estas funções são mais do que suficientes. Para matrizes grandes, entretanto, bibliotecas especializadas como a BLAS e a LAPACK costumam ser consideravelmente mais rápidas; o ``gfortran`` permite, inclusive, delegar o ``MATMUL`` a uma BLAS externa por meio da opção de compilação ``-fexternal-blas``.

## Deslocamentos

Em muitos problemas físicos, precisamos comparar cada elemento de um vetor com seus vizinhos. Isto pode ser feito por meio das funções de deslocamento ``CSHIFT`` e ``EOSHIFT``, ambas na forma ``FUNÇÃO(VETOR, SHIFT [, DIM])``. Num deslocamento ``SHIFT`` positivo, os elementos movem-se em direção ao início do vetor (isto é, o elemento de posição ``I + SHIFT`` passa para a posição ``I``); num deslocamento negativo, em direção ao final. A diferença entre as duas funções está no tratamento das extremidades: ``CSHIFT`` efetua um deslocamento <b>circular</b>, em que os elementos que saem por uma extremidade retornam pela outra; já ``EOSHIFT`` (<i>end-off shift</i>) descarta os elementos que saem e preenche os espaços vazios com zeros — ou com o valor especificado no argumento opcional ``BOUNDARY``. Em matrizes, o argumento ``DIM`` indica ao longo de qual dimensão o deslocamento é efetuado.

O último comando do programa abaixo ilustra uma aplicação prática: numa cadeia circular de seis sítios, com uma partícula no sítio 1, a soma ``CSHIFT(PSI, 1) + CSHIFT(PSI, -1)`` fornece os vizinhos do sítio ocupado (o 2 e o 6, em razão das condições de contorno periódicas).

```fortran
PROGRAM DESLOCAMENTOS

IMPLICIT NONE

INTEGER, DIMENSION(5) :: V = [1, 2, 3, 4, 5]
INTEGER, DIMENSION(6) :: PSI = [1, 0, 0, 0, 0, 0]

WRITE (*, *) CSHIFT(V, 1)                    ! resultado: 2 3 4 5 1
WRITE (*, *) CSHIFT(V, -1)                   ! resultado: 5 1 2 3 4
WRITE (*, *) EOSHIFT(V, 1)                   ! resultado: 2 3 4 5 0
WRITE (*, *) EOSHIFT(V, -2, BOUNDARY = 9)    ! resultado: 9 9 1 2 3

WRITE (*, *) CSHIFT(PSI, 1) + CSHIFT(PSI, -1)    ! resultado: 0 1 0 0 0 1

END PROGRAM DESLOCAMENTOS
```

Outra forma de efetuar deslocamentos, sem fronteiras periódicas, é utilizar seções do próprio vetor: ``F(3:N)`` é o vetor ``F`` deslocado de duas posições em relação a ``F(1:N-2)``, e ambos possuem o mesmo tamanho. Isto permite escrever, por exemplo, as derivadas primeira e segunda de uma função discretizada em pontos igualmente espaçados (diferenças finitas centrais) sem nenhum laço: 

```fortran
PROGRAM DIFERENCAS_FINITAS

IMPLICIT NONE

INTEGER, PARAMETER :: N = 5
REAL, PARAMETER :: H = 1.0
REAL, DIMENSION(N) :: X = [0.0, 1.0, 2.0, 3.0, 4.0]
REAL, DIMENSION(N) :: F, DF, D2F

F = X ** 2                  ! FUNÇÃO f(x) = x^2
DF = 0.0
D2F = 0.0

! DERIVADAS NOS PONTOS INTERIORES
DF(2:N-1) = (F(3:N) - F(1:N-2)) / (2.0 * H)
D2F(2:N-1) = (F(3:N) - 2.0 * F(2:N-1) + F(1:N-2)) / H**2

WRITE (*, *) DF(2:N-1)      ! resultado: 2.0 4.0 6.0
WRITE (*, *) D2F(2:N-1)     ! resultado: 2.0 2.0 2.0

END PROGRAM DIFERENCAS_FINITAS
```

# Procedimentos 

Ao longo deste documento utilizamos um paradigma de programação chamado <b>programação procedural</b>, intimamente ligado à <b>programação estruturada</b>. Neste paradigma, organizamos nossos algoritmos como conjuntos de instruções chamadas <b>procedimentos</b> que convocam umas as outras para que estas tratem os dados recebidos de forma sequencial e que produzam, no fim, os dados desejados. 

Na linguagem Fortran, dois principais tipos de procedimentos existem. São eles as subrotinas e as funções. Além destes, trataremos no fim desta seção dos <b>módulos</b>, unidades de programa introduzidas no Fortran 90 que agrupam variáveis, constantes e procedimentos.

## Subrotinas 

Definimos as <b>subrotinas</b> como procedimentos cujo objetivo é a produção de algum efeito colateral, como a modificação de variáveis ou a realização de operações de entrada e saída. Estes procedimentos especiais se apoiam na prática da <b>programação modular</b>, a subdivisão de um algoritmo monolítico em diversas partes menores (e autossuficientes) chamadas <b>módulos</b> (não confundir com os módulos de Fortran 90, previamente mencionados). Esta prática justifica-se na possibilidade (muitas vezes eficiente) de subdividir um problema complexo em um conjunto de problemas simples, possibilitando uma maior facilidade no planejamento, na implementação e na manutenção dos programas produzidos. 

No contexto da linguagem Fortran, as subrotinas são unidades de programa independentes da rotina principal (isto é, aquela limitada por ``PROGRAM`` e ``END PROGRAM``), que podem inclusive ser compiladas separadamente, e são indicadas por ``SUBROUTINE [NOME DA SUBROTINA]``. Seu fim, similarmente à rotina principal, deve ser indicado por uma instrução ``END SUBROUTINE``, em geral precedida de um ``RETURN``. A instrução ``RETURN`` indica ao sistema para retornar imediatamente à unidade que chamou a subrotina (o que permite também encerrá-la antes de seu último comando) enquanto ``END`` indica ao compilador que o bloco da subrotina especificada chegou ao fim. 

No interior da rotina principal (ou de qualquer outro procedimento), as subrotinas são invocadas através da instrução ``CALL [NOME DA SUBROTINA]``, seguida, entre parênteses, da lista de argumentos. 

A consequência direta dessa independência é que cada unidade de programa possui seu próprio <b>escopo</b>: as variáveis declaradas na rotina principal não são visíveis na subrotina, e vice-versa, mesmo que possuam o mesmo nome. Como, então, realizar a comunicação de dados entre as subrotinas e entre as subrotinas e a rotina principal?

Este problema é solucionado por meio dos <b>argumentos</b> (também chamados <b>parâmetros</b>) que podem ser passados para as subrotinas. Estes parâmetros são referenciados tanto na instrução ``CALL`` (sendo chamados <i>parâmetros verdadeiros</i> ou <i>argumentos reais</i>) como na definição das subrotinas (os chamados <i>parâmetros modelo</i> ou <i>argumentos formais</i>).

Em Fortran, os argumentos são passados por <b>referência</b>: a subrotina trabalha diretamente sobre as posições de memória das variáveis da unidade que a chamou, de modo que alterar um parâmetro modelo altera o parâmetro verdadeiro correspondente. Por isso, é uma boa prática declarar a intenção de cada argumento por meio do atributo ``INTENT`` (``IN`` para argumentos apenas lidos, ``OUT`` para os apenas escritos e ``INOUT`` para os que são lidos e modificados), o que permite ao compilador apontar usos indevidos. Os tipos dos parâmetros verdadeiros e modelo devem coincidir. O programa abaixo calcula a média e o desvio padrão de um vetor por meio de uma subrotina; note que o tamanho ``N`` do vetor é passado como argumento para que o parâmetro modelo ``X`` possa ser dimensionado:

```fortran
PROGRAM MEDIA_E_DESVIO

IMPLICIT NONE

INTEGER, PARAMETER :: N = 8
REAL, DIMENSION(N) :: X = [2.0, 4.0, 4.0, 4.0, 5.0, 5.0, 7.0, 9.0]
REAL :: MEDIA, DESVIO

CALL ESTATISTICA(N, X, MEDIA, DESVIO)

WRITE (*, *) 'MEDIA = ', MEDIA, ' DESVIO PADRAO = ', DESVIO    ! resultado: 5.0 e 2.0

END PROGRAM MEDIA_E_DESVIO

SUBROUTINE ESTATISTICA(N, X, MEDIA, DESVIO)

IMPLICIT NONE

INTEGER, INTENT(IN) :: N
REAL, DIMENSION(N), INTENT(IN) :: X
REAL, INTENT(OUT) :: MEDIA, DESVIO

INTEGER :: I
REAL :: SOMA

! MÉDIA ARITMÉTICA
SOMA = 0.0
DO I = 1, N
    SOMA = SOMA + X(I)
END DO
MEDIA = SOMA / N

! DESVIO PADRÃO (DIVIDINDO POR N)
SOMA = 0.0
DO I = 1, N
    SOMA = SOMA + (X(I) - MEDIA)**2
END DO
DESVIO = SQRT(SOMA / N)

RETURN
END SUBROUTINE ESTATISTICA
```

O comando ``COMMON`` reserva um conjunto de variáveis que podem ser utilizadas por tantas rotinas quantas se queira, desde que o bloco ``COMMON`` seja copiado nelas; a correspondência entre as variáveis das diferentes rotinas é feita pela <i>posição</i> no bloco, e não pelo nome. É preferível evitar esta construção ao máximo por questões de simplicidade em favor da abordagem da utilização de parâmetros, entretanto, em algumas situações pode ser que o uso do bloco ``COMMON`` seja mais simples. No Fortran 90, aliás, a mesma funcionalidade é oferecida de forma mais segura pelos módulos, que veremos adiante. O programa abaixo ilustra um bloco ``COMMON`` de nome ``FISICA``, compartilhado entre a rotina principal e uma subrotina sem argumentos: 

```fortran
PROGRAM EXEMPLO_COMMON

IMPLICIT NONE

REAL :: G, MASSA
COMMON /FISICA/ G, MASSA

G = 9.8
MASSA = 2.0

CALL PESO

END PROGRAM EXEMPLO_COMMON

SUBROUTINE PESO

IMPLICIT NONE

REAL :: G, MASSA
COMMON /FISICA/ G, MASSA

WRITE (*, *) 'PESO = ', MASSA * G    ! resultado: aproximadamente 19.6

RETURN
END SUBROUTINE PESO
```

## Funções

Ao contrário das subrotinas, as funções são procedimentos cujo propósito é retornar um valor após sua execução que pode ser armazenado, por exemplo. Nota-se que funções podem desempenhar o mesmo papel que subrotinas e vice-versa, mas essas são diferenciadas por questões de organização. 

A sintaxe básica de uma função é da forma 

```fortran
[TIPO_RETORNO] FUNCTION [NOME_FUNÇÃO] ([PARÂMETROS])
    [CÓDIGO]
RETURN 
END FUNCTION [NOME_FUNÇÃO]
```

O valor retornado pela função é aquele atribuído, no interior de seu código, ao próprio nome da função. Além disso, ao contrário das subrotinas, uma função não é invocada com ``CALL``, mas utilizada diretamente dentro de uma expressão, como em ``X = 2.0 * FATORIAL(3)``. Nota-se que, se a unidade que a chama possuir ``IMPLICIT NONE``, o tipo da função deve ser declarado também nela, como no exemplo abaixo, que calcula o fatorial de um número inteiro:

```fortran
PROGRAM USA_FATORIAL

IMPLICIT NONE

INTEGER :: FATORIAL    ! TIPO DA FUNÇÃO, DECLARADO NA UNIDADE QUE A CHAMA

WRITE (*, *) '5! = ', FATORIAL(5)    ! resultado: 120

END PROGRAM USA_FATORIAL

INTEGER FUNCTION FATORIAL(N)

IMPLICIT NONE

INTEGER, INTENT(IN) :: N
INTEGER :: I

FATORIAL = 1
DO I = 2, N
    FATORIAL = FATORIAL * I
END DO

RETURN
END FUNCTION FATORIAL
```

Um cuidado especial deve ser tomado com o tamanho do resultado: o fatorial de 13 já excede o maior valor que um ``INTEGER`` de 32 bits pode armazenar (2147483647) e, por isso, seria calculado incorretamente. Este fenômeno é chamado <b>estouro</b> (<i>overflow</i>).

Funções nativas do Fortran são chamadas <b>funções intrínsecas</b>. Podemos citar exemplos como as funções ``SIN``, ``COS`` e ``SQRT``. Não é necessário declará-las, mas o comando ``INTRINSIC [NOME DA FUNÇÃO]`` deixa explícito que um nome se refere a uma função da própria linguagem, o que é útil quando desejamos passá-la como argumento para outro procedimento ou evitar confusão com uma função de mesmo nome definida por quem programa.

Por fim, as chamadas <b>funções de comando</b> (<i>statement functions</i>) são funções declaradas em uma única linha, com o objetivo de simplificar cálculos repetidos numa mesma unidade de programa. Elas devem ser escritas depois das declarações e antes do primeiro comando executável, e podem utilizar as variáveis da unidade em que estão. Não devem ser confundidas com as chamadas <i>funções lambda</i> de outras linguagens, que são anônimas. O programa abaixo calcula a energia cinética $\frac{1}{2}mv^2$ de um corpo:

```fortran
PROGRAM FUNCAO_COMANDO

IMPLICIT NONE

REAL :: MASSA, V, EC

EC(V) = 0.5 * MASSA * V**2     ! FUNÇÃO DE COMANDO

MASSA = 2.0

WRITE (*, *) 'EC = ', EC(3.0)    ! resultado: 9.0

END PROGRAM FUNCAO_COMANDO
```

As funções de comando foram consideradas <i>obsolescentes</i> a partir do Fortran 95 (isto é, são mantidas apenas por compatibilidade) e não devem ser utilizadas em programas novos. Em seu lugar, utilizamos as <b>funções internas</b>, definidas dentro de uma unidade de programa após a instrução ``CONTAINS``, que também enxergam as variáveis dessa unidade:

```fortran
PROGRAM FUNCAO_INTERNA

IMPLICIT NONE

REAL :: MASSA

MASSA = 2.0

WRITE (*, *) 'EC = ', EC(3.0)    ! resultado: 9.0

CONTAINS

    REAL FUNCTION EC(V)
        REAL, INTENT(IN) :: V
        EC = 0.5 * MASSA * V**2
    END FUNCTION EC

END PROGRAM FUNCAO_INTERNA
```

## Módulos 

Os módulos, introduzidos no Fortran 90, são construções simples definidas com o objetivo de simplificar a utilização de variáveis, parâmetros e subprogramas por diversos programas, sem a necessidade de copiá-las sempre. A estrutura básica de um módulo é da forma:

```fortran
MODULE [NOME_MÓDULO]
    [ESPECIFICAÇÕES]
CONTAINS
    [PROCEDIMENTOS]
END MODULE [NOME_MÓDULO]
```

com a parte ``CONTAINS`` sendo opcional. Além disso, para utilizar os módulos, escrevemos ``USE [NOME_MÓDULO]`` antes das declarações da unidade de programa. Por padrão, tudo o que é declarado num módulo é acessível por quem o utiliza; é possível restringir esse acesso com o atributo ``PRIVATE`` ou importar apenas parte do módulo com ``USE [NOME_MÓDULO], ONLY: [LISTA]``. Uma vantagem importante dos módulos é que o compilador passa a conhecer a forma exata de cada procedimento (seus argumentos e seus tipos) e pode verificar se as chamadas estão corretas. Considere o exemplo abaixo, em que um módulo reúne duas constantes físicas e uma função que as utiliza para calcular o período de um pêndulo simples, $T = 2\pi\sqrt{L/g}$:

```fortran
MODULE CONSTANTES_FISICAS

IMPLICIT NONE

REAL, PARAMETER :: PI = 3.14159265
REAL, PARAMETER :: G = 9.80665

CONTAINS

    REAL FUNCTION PERIODO_PENDULO(L)
        REAL, INTENT(IN) :: L
        PERIODO_PENDULO = 2.0 * PI * SQRT(L / G)
    END FUNCTION PERIODO_PENDULO

END MODULE CONSTANTES_FISICAS

PROGRAM PENDULO

USE CONSTANTES_FISICAS

IMPLICIT NONE

REAL :: L

L = 1.0

WRITE (*, *) 'PERIODO (S) = ', PERIODO_PENDULO(L)    ! resultado: aproximadamente 2.006

END PROGRAM PENDULO
```

Nota-se que o módulo deve ser compilado antes das unidades que o utilizam. No exemplo acima, ambos estão no mesmo arquivo, com o módulo escrito primeiro; caso estivessem em arquivos separados, compilaríamos com ``gfortran -o pendulo constantes.f90 pendulo.f90``, nesta ordem.


# Referências

1. SHELLEY, John. <i>Essentials of Fortran 77</i>. Chichester: John Wiley, 1984.
2. ADAMS, Jeanne C. et al. <i>Fortran 90 Handbook: Complete ANSI/ISO Reference</i>. Nova Iorque: McGraw-Hill, 1992.
3. "ENIAC". <i>Penn Engineering — History & Heritage</i>. (<a href="https://www.engineering.upenn.edu/about/history-heritage/eniac/" target="_blank">Acesse aqui</a>)
4. "Computer history: All about the ENIAC". <i>HP Tech Takes</i>. (<a href="https://www.hp.com/gb-en/tech-takes/desktops/explainer/computer-history-all-about-the-eniac.html" target="_blank">Acesse aqui</a>)
5. "Charles Babbage". <i>Encyclopædia Britannica</i>. (<a href="https://www.britannica.com/biography/Charles-Babbage" target="_blank">Acesse aqui</a>)
6. "Difference Engine". <i>Encyclopædia Britannica</i>. (<a href="https://www.britannica.com/technology/Difference-Engine" target="_blank">Acesse aqui</a>)
7. "A máquina de Turing e a computabilidade". <i>SciELO Brasil — Revista Latinoamericana de Psicopatologia Fundamental</i>. (<a href="https://www.scielo.br/j/rlpf/a/4cfGFz5ss7W8p56ZLtFQg7j/?lang=pt" target="_blank">Acesse aqui</a>)
8. "Vannevar Bush". <i>Sigma Xi — William Procter Prize</i>. (<a href="https://www.sigmaxi.org/programs/prizes-awards/william-procter/award-winner/vannevar-bush" target="_blank">Acesse aqui</a>)
9. "Proceedings of the IEEE (DOI: 10.1109/JPROC.2005.851230)". <i>IEEE Xplore</i>. (<a href="https://doi.org/10.1109/JPROC.2005.851230" target="_blank">Acesse aqui</a>)
10. "Lee de Forest". <i>Encyclopædia Britannica</i>. (<a href="https://www.britannica.com/biography/Lee-de-Forest" target="_blank">Acesse aqui</a>)
11. "IEEE Annals of the History of Computing (DOI: 10.1109/MAHC.2020.3038431)". <i>IEEE Computer Society</i>. (<a href="https://doi.ieeecomputersociety.org/10.1109/MAHC.2020.3038431" target="_blank">Acesse aqui</a>)
12. "Konrad Zuse". <i>Technische Universität Berlin</i>. (<a href="https://www.tu.berlin/en/about/history/people-portraits/konrad-zuse" target="_blank">Acesse aqui</a>)
13. "Konrad Zuse". <i>Deutsches Museum</i>. (<a href="https://www.deutsches-museum.de/en/forschung/forschungsinstitut/projekte-und-forschungsbereiche/projects/detail-page/konrad-zuse" target="_blank">Acesse aqui</a>)
14. "Basic program structure". <i>Stanford University</i>. (<a href="https://web.stanford.edu/class/me200c/tutorial_90/04_basic.html" target="_blank">Acesse aqui</a>)
15. "FORTRAN 90+: FILE INPUT AND OUTPUT". <i>Georgia Institute of Technology</i>. (<a href="https://aeresources.gatech.edu/Fortran/Webpage/File_IO/Theory/File_IO.php" target="_blank">Acesse aqui</a>)
16. "Arrays and Strings". <i>Fortran Community</i>. (<a href="https://fortran-lang.org/learn/quickstart/arrays_strings/" target="_blank">Acesse aqui</a>)
17. "Operators and Flow Control". <i>Fortran Community</i>. (<a href="https://fortran-lang.org/learn/quickstart/operators_control_flow/" target="_blank">Acesse aqui</a>)
18. "Common Blocks". <i>Stanford University</i>. (<a href="https://web.stanford.edu/class/me200c/tutorial_77/13_common.html" target="_blank">Acesse aqui</a>)
19. "Subprograms". <i>Stanford University</i>. (<a href="https://web.stanford.edu/class/me200c/tutorial_77/11_subprograms.html" target="_blank">Acesse aqui</a>)
20. "Functions and Subroutines". <i>University of Oxford</i>. (<a href="https://web.chem.ox.ac.uk/fortran/subprograms.html" target="_blank">Acesse aqui</a>)
21. "Functions". <i>University of Utah</i>. (<a href="https://users.cs.utah.edu/~germain/PPS/Topics/functions.html" target="_blank">Acesse aqui</a>)
22. "Modules". <i>Stanford University</i>. (<a href="https://web.stanford.edu/class/me200c/tutorial_90/09_modules.html" target="_blank">Acesse aqui</a>) 

[^1]: No Fortran 90, versão utilizada aqui (a mais recente é o Fortran 2023), é válido utilizar o <i>underscore</i>, "_", além de outros caracteres como as aspas duplas (") e o ponto e vírgula (;).
[^2]: No FORTRAN 77, os nomes das variáveis só podiam ter no máximo seis caracteres (letras ou dígitos)!
[^3]: Nas versões mais antigas do FORTRAN (formato fixo), escrever "C", "c" ou "*" na primeira coluna reservava a linha para comentários.
[^4]: Em todos os casos os operadores aritméticos devem ser incluídos. Por exemplo, a escrita ``X = C(A+B)`` está errada em Fortran. Deve-se escrever ``X = C * (A+B)``. 
[^5]: Desde o Fortran 90 é possível escrever os operadores relacionais com símbolos (``==``, ``/=``, ``>``, ``<``, ``>=`` e ``<=``) no lugar de ``.EQ.``, ``.NE.``, ``.GT.``, ``.LT.``, ``.GE.`` e ``.LE.``.
[^6]: No Fortran 90 e no Fortran 95, os construtores de vetores eram escritos com ``(/`` e ``/)``, como em ``(/ 1, 2, 3 /)``; a notação com colchetes foi introduzida no Fortran 2003. Os compiladores atuais aceitam ambas as formas.