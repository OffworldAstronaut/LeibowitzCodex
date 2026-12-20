# FORTRAN

# Introdução

## Uma breve história da computação

<div class="wiki-thumb">

![](https://upload.wikimedia.org/wikipedia/commons/c/cc/Babbages_Analytical_Engine%2C_1834-1871._%289660574685%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Parte da máquina analítica de Charles Babbage, parte do acervo do Science Museum. Imagem sob CC-BY-SA, via <a href="https://commons.wikimedia.org/wiki/File:Babbages_Analytical_Engine,_1834-1871._(9660574685).jpg" target="_blank">Wikimedia Commons</a>.</i>

</div>

A história contemporânea do que hoje denominamos <i>computação</i> tem seu início no começo do século XIX por meio dos trabalhos do polímata inglês Charles Babbage (1791-1871). Babbage projetou duas máquinas hoje reconhecidas como as precursoras dos computadores modernos: a máquina diferencial e a máquina analítica. 

A máquina diferencial de Babbage foi projetada e parcialmente construída entre as décadas de 1820 e 1830. Foi pensada como completamente mecânica, utilizando engrenagens para seus cálculos e chapas de metal como memória de trabalho. 

Motivado pela necessidade de acelerar tediosos cálculos astronômicos e a construção de longas tabelas numéricas — como as tabelas logarítmicas utilizadas na navegação —, Babbage obteve um certo apoio do governo britânico para sua construção. Entretanto, este apoio fornecido eram inconstante e escasso, provocando o fim da construção da máquina diferencial no ano de 1833.

A máquina analítica foi pensada como uma evolução da máquina diferencial. Desenvolvida concomitantemente a esta última, foi deixada incompleta em seu projeto — com sua construção nunca realizada — pela morte de Babbage em 1871. 

Enquanto a máquina diferencial ocupava-se em construir tabelas numéricas e executar outros cálculos repetitivos, a máquina analítica como projetada era muito mais ambiciosa: poderia executar qualquer cálculo desejado, desde que fosse programada para isso. 

Com efeito, a arquitetura da máquina analítica era bem similar ao hoje conhecido design de John von Neumann, contendo seções de cálculo, memória, escrita e leitura. O gigantesco mecanismo poderia ser operado por apenas um técnico, que inseriria as instruções e dados necessários por meio de cartões perfurados, como os utilizados pelo tear de Jacquard. 

<div class="wiki-thumb">

![](https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Retrato de Ada King, condessa de Lovelace. Domínio público, via <a href="https://commons.wikimedia.org/wiki/File:Ada_Lovelace_portrait.jpg" target="_blank">Wikimedia Commons</a>.</i>

</div>

Em 1843, Ada Lovelace (1815-1852) escreveu instruções próprias para a máquina de Babbage com o objetivo desta calcular os números de Bernoulli. Por causa deste feito, hoje a nobre inglesa é batizada como a primeira programadora do mundo.

Entre os anos de 1903 e 1909, Percy Ludgate (1883-1922), contador irlandês, projetou uma máquina analítica como a de Babbage, embora não conhecesse o trabalho deste até muito tempo depois. Uma característica importante da máquina de Ludgate evidencia essa independência: esta baseava-se na operação de multiplicação e em aparatos reminiscentes de réguas logarítmicas.

Uma outra personalidade importante foi o prolífico engenheiro espanhol Leonardo Torres Quevedo (1882-1936), que desenhou diversas máquinas algébricas e aritméticas, precursoras, respectivamente, dos computadores analógicos e digitais. De acordo com o próprio, uma máquina algébrica é "um dispositivo que impõe, aos valores simultâneos de diferentes elementos, relações matematicamente expressas numa fórmula analítica". Dessa forma, "qualquer dispositivo que permita a reprodução arbitrária de um fenômeno físico pode ser chamado máquina algébrica". 

Das mãos de Quevedo surgiram muitos proejtos notáveis dessa categoria entre o fim do século XIX e o começo do século XX: máquinas que calculavam raízes de polinômios fornecidos por um operador e jogadores mecânicos de xadrez. 

O polímata americano Charles Peirce (1839-1914), conhecido como o "pai do pragmatismo", em razão de seus trabalhos basilares na corrente filosófica de mesmo nome, desempenhou um papel importante no desenvolvimento da computação ao demonstrar em 1886 que operações lógicas poderiam ser efetuadas com circuitos elétricos e que, além disso, bastava uma combinação de portas NOR (ou NAND) para reproduzir todas as outras. Essa última afirmação, entretanto, só foi publicada postumamente em 1933. 

Mais ou menos na mesma época (~1910), outra contribuição importante veio da parte da engenharia: Lee de Forest (1873-1961) projetou o primeiro tubo à vácuo (batizado Audion), que serviu como o precursor do transistor e como base dos elementos lógicos dos computadores primitivos, iniciando uma era sem o uso exclusivo de relés elétricos. 

O período entreguerras e a Segunda Guerra Mundial motivaram o avanço da tecnologia computacional em razão de sua utilidade no meio bélico. Deste período, três personalidades se destacam: Konrad Zuse, Alan Turing e Vannevar Bush. 

Konrad Zuse (1910-1995) foi um engenheiro alemão que, ao longo das décadas de 1930 a 1950, construiu sua série de computadores Z (Z1, Z2, Z3, Z4). Estes computadores eram programáveis e eletromecânicos. Em razão das tensas circunstâncias que o cercaram durante boa parte dos anos 30 e 40, Zuse teve que desenvolver suas máquinas de forma secreta (o computador Z1 foi construído na casa de seus país) e sem contato com matemáticos estrangeiros. 

<div class="wiki-thumb">

![](https://upload.wikimedia.org/wikipedia/commons/f/f8/Alan_Turing_%281951%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Fotografia de Alan Turing em 29 de março de 1951. Imagem sob domínio público, via <a href="https://commons.wikimedia.org/wiki/File:Alan_Turing_(1951).jpg" target="_blank">Wikimedia Commons</a>.</i>

</div>

Dos previamente mencionados, o mais famoso provavelmente é o britânico Alan Turing (1912-1954), considerado por muitos como o verdadeiro "pai da computação". Turing publicou em 1936 um modelo de uma máquina, hoje conhecido por <i>máquina de Turing</i>, com a capacidade de implementar qualquer algoritmo existente. Todos os computadores da atualidade baseiam sua unidade central de processamento (UCP, CPU na sigla em inglês) no modelo da máquina de Turing. 

Líder do projeto da bomba eletromecânica, baseado na bomba polonesa, teve um papel fundamental na vitória inglesa na Batalha do Atlântico ao frustrar a criptografia da rede de comunicação alemã, baseada na máquina Enigma. Turing famosamente suicidou-se em 1954 após todo o preconceito e pressão sofrida sobre ele como um homem homossexual no Reino Unido do pós-Guerra. 

Vannevar Bush (1890-1974) foi um engenheiro americano que esteve à frente do Projeto Manhattan durante a Segunda Guerra Mundial como diretor do Escritório para Pesquisa Científica e Desenvolvimento. No campo da computação, Bush é lembrado por sua ideia do <i>Memex</i>, um aparato que possibilitaria o acesso a todo o conhecimento existente da humanidade, proposto logo após o fim do conflito. Tim Berners-Lee deu vida à ideia de BUsh ao criar o HTML e o sistema de hiperligações, a base da Internet. 

Além disso, em 1927, o engenheiro foi responsável pela construção de um analisador diferencial,  um computador analógico com o objetivo de solucionar equações diferenciais de até 18 variáveis independentes. Essa contribuição prímeva colocou Bush como um dos pioneiros da computação. 

Entre tantas outras personalidades e acontecimentos, destaca-se como um dos grandes marcos da computação moderna a criação do ENIAC (<i>Electronic Numerical Integrator and Calculator</i>, Calculador e Integrador Numérico e Eletrônico), o primeiro computador eletrônico e de propósito geral do mundo.

Embora fosse originalmente projetado para automatizar o cálculo de tabelas de alcance de projéteis, o emprego de cartões perfurados e a recombinação de seus fios permitia sua reprogramação para quaisquer outras tarefas. De fato, por ter sua construção terminada depois do fim da Segunda Guerra Mundial, seu primeiro emprego prático foi na realização de cálculos necessários para a construção de bombas de hidrogênio.

![](https://upload.wikimedia.org/wikipedia/commons/1/16/Classic_shot_of_the_ENIAC.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original)

<i>Técnicos operando o ENIAC. Imagem sob domínio público, via <a href="https://commons.wikimedia.org/wiki/File:Classic_shot_of_the_ENIAC.jpg" target="_blank">Wikimedia Commons</a>.</i>

O ENIAC é frequentemente utilizado como exemplo da miniaturização da tecnologia provocada pelo emprego de tecnologias como o transistor e os circuitos integrados: ocupava três paredes (~140 m²) de uma sala dedicada da Universidade da Pensilvânia, onde foi construído. A máquina pesava 30 toneladas, consumia 150 kWh de eletricidade e era formada por 18.000 tubos à vácuo, 70.000 resistores e 10.000 capacitores. Como aniversário de 50 anos de sua construção, a Universidade reconstruiu o computador num circuito integrado do tamanho de uma moeda de um centavo de dólar.

Desde o ENIAC, muitas transformações ocorreram para que chegássemos ao estado atual da computação: novos algoritmos foram desenvolvidos para as mais variadas funções, supercomputadores foram desenhados e construídos nos mais diversos países, a popularização do computador pessoal (e portátil) aconteceu, a criação da Internet e muitos outros fenômenos. 

## Hardware e software

Denominamos <b>hardware</b> ("equipamento") como toda a estrutura física do computador, formada por diversos componentes. Embora múltiplas <b>arquiteturas</b> de computador existam, a discutida a seguir será a arquitetura de von Neumann, a mais utilizada atualmente, escolhida por sua simplicidade. 

O que são estes componentes? Em nossos computadores, estes são <b>dispositivos de dois estados</b>. Um dispositivo de dois estados pode assumir apenas duas configurações, apenas uma por vez. A esta categoria pertencem, portanto, lâmpadas elétricas, chaves eletrônicas e outros circuitos simples. Um computador é formado por componentes de dois estados em razão da simplicidade de sua construção. Este emprego justifica a escolha o sistema binário de representação numérica, ao invés da base-10 de uso corrente (e escolhida nos antigos computadores mecânicos como os de Babbage). 

O sistema binário (ou "de base 2") é chamado assim pois utiliza apenas dois dígitos, geralmente representados por 0 e 1, para representar qualquer número. Assim, enquanto para posição no sistema decimal de unidades está reservada para um múltiplo de uma potência de dez, cada posição no sistema binário está reservada para um múltiplo de uma potência de dois. Por exemplo, o número $253 = 2 \cdot 10^2 + 5 \cdot 10^1 + 3 \cdot 10^0$ é escrito como $11111101$, pois $1 \cdot 2^7 + 1 \cdot 2^6 + 1 \cdot 2^5 + 1 \cdot 2^4 + 1 \cdot 2^3 + 1 \cdot 2^2 + 0 \cdot 2^1 + 1 \cdot 2^0 = 253$.

Explanados os componentes básicos de um computador e sua linguagem de preferência em razão desses componentes básicos, podemos nos aprofundar em suas demais partes.

Todo computador possui uma <b>memória</b> (ou <b>memória de trabalho</b>) para guardar instruções em curso e os dados necessários para sua execução. Além disso, duas outras unidades ainda existem: a <b>unidade aritmética</b> realiza cálculos simples (as quatro operações) enquanto a <b>unidade de controle</b> coordena o funcionamento das outras duas pela passagem das instruções da memória para a unidade aritmética e vice-versa. Essas três unidades formam a <b>unidade central de processamento</b> do computador, conhecida popularmente pela sua sigla anglófona: CPU. 

Nota-se que todo dispositivo que permite a entrada de informações no computador é chamado <b>dispositivo de entrada</b> enquanto todos aqueles que permitem a escrita de informação para algum meio externo são chamados <b>dispositivos de saída</b>. 

Daqui podemos pensar que nosso computador está completo. Entretanto, surge um problema: e se quisermos guardar alguma informação no computador para uso futuro, que dure mesmo após a máquina seja desligada? Para solucioná-lo, introduzimos a <b>memória permanente</b> do computador: os dados são escritos em algum dispositivo, geralmente em meios magnéticos, que permite seu armazenamento a longo prazo e leitura pelo computador quando estes forem necessários.

Atualmente, os maiores representantes dessa memória são os discos rígidos (HDD, <i>Hard Disk Drive</i>) e os discos de estado sólido (SSD, <i>Solid State Drive</i>). No passado, CDs, disquetes e fitas magnéticas foram amplamente utilizados como memória permamente de computadores. Dessa forma, podemos contrastar a memória permanente com a memória padrão do computador previamente comentada, denominada <b>memória volátil</b>.

O que seria então o <b>software</b> de um computador? Definimos como <i>software</i> todo <i>programa</i>, isto é, toda sequência de instruções que pode ser executada num computador — isto é, um algoritmo escrito numa forma que o computador consegue interpretar e executar. 

Dos softwares considerados, o conjunto destes necessários para controlar o hardware de um computador é chamado <b>software de sistema operacional</b> ou simplesmente <b>sistema operacional</b>. Outros programas não necessários para o funcionamento do computador mas que assistem o usuário em determinadas tarefas são chamados <b>aplicações</b>, <b>programas de aplicação</b> ou simplesmente <b>aplicativos</b>. 

Perceba que para enviar instruções para um computador precisamos escrever <b>programas</b>, isto é, precisamos programar. Esta será nossa porta de entrada para o capítulo a seguir. 

# Programação

Para escrever programas para um computador precisamos utilizar as chamadas <b>linguagens de programação</b>. A utilidade destas linguagens reside em adicionar uma certa camada de abstração entre o computador — que "compreende" apenas binário, como discutido anteriormente — e a mente humana: os primeiros programadores tiveram que aprender binário. 

A linguagem presente nesse documento foi a primeira linguagem de programação em escala comercial do mundo: FORTRAN (<i>FORmula TRANslator</i>, "tradutor de fórmulas") surgiu em 1956, sendo exemplo de uma linguagem de <b>baixo nível</b>. 

Diferenciamos linguagens de alto ou baixo nível a partir do nível de abstração que esta emprega: quanto mais alto, mais próximo da linguagem humana; quanto mais baixo, mais próximos da <b>linguagem de máquina</b>, o binário. Das linguagens de programação existentes, as de nível mais baixo possível são as <i>linguagens assembly</i>, que permitem a manipulação bit a bit da memória do computador. 

Algo importante para se ter em mente é que não importa a linguagem utilizada, seu computador só apenas irá efetuar combinações de algumas poucas operações: leitura e escrita de dados, operações aritméticas, decisões (por operações lógicas) e organização interna de dados. 

Dessa forma, um programador será tão mais habilidoso quanto este for mais capaz em escrever algoritmos que simplifiquem problemas como combinações dessas instruções. Com efeito, um programa será útil na resolução de um problema se o esforço para escrevê-lo for menor que o esforço humano para solucionar o problema sem ele. 

Por fim, é importante ter em mente qeu os programas a serem escritos devem ser gerais, resolvendo completamente o problema proposto independentemente de valores numéricos arbitrários. Para ilustrar esse requerimento e um possível esqueleto de programa, considere o seguinte problema: dado um conjunto de temperaturas (com cada uma podendo estar em °C ou °F), o computador deverá convertê-las para a outra escala. 

Um possível algoritmo para isso é o seguinte: 

```pseudocode
LER PAR TEMP_ESCALA 
SE ESCALA FOR FAHRENHEIT, CONVERTA PARA CELCIUS E IMPRIMA
CASO CONTRÁRIO, CONVERTA PARA FAHRENHEIT E IMPRIMA
REPITA ATÉ NÃO HOUVER MAIS PARES 
PARE A EXECUÇÃO
```

Veja que nosso programa é geral e conciso, solucionando completamente o problema proposto. Como mencionado anteriormente, essa estrutura de instruções encadeadas é chamada <b>algoritmo</b>.

# Pseudocódigos

Representar algoritmos antes de escrever o código que será enviado para o computador é indispensável para uma boa qualidade de trabalho, mantendo-o claro e eficiente. A razão para tal é que a representação prévia permite o rascunho e o planejamento efetivo do algoritmo, que poderá ser revisado indefinidas vezes. 

Existem diferentes maneiras de realizar essa representação. São duas as mais comuns: fluxogramas e pseudocódigos. FLuxogramas são diagramas estruturados que representam caminhos de decisão por meio de símbolos e setas, sendo úteis e visuais para programas menores. Entretanto, para problemas mais complexos, seu uso é desencorajado em razão de sua verbosidade em favor da abordagem estruturada do pseudocódigo. 

Os pseudocódigos representam os algoritmos pela utilização de frases curtas na linguagem usual (inglês, português, ...) para a escrita das instruções, cadeias de decisão e laços de repetição necessários num algoritmo. O algoritmo anterior para o problema de conversão de temperaturas pode ser considerado um pseucódigo, embora não muito bem estruturado. Como segundo exemplo, podemos citar um pseucódigo para um algoritmo que verifica a paridade de um número inteiro. 

```pseudocode
DECLARAR n: INTEIRO
n <- 17; 
SE n MOD 2 = 0 LOGO 
    IMPRIMA n, " é par"
SE NÃO
    IMPRIMA n, " é impar"
FIM SE 
PARAR EXECUÇÃO
```

# Seu primeiro contato com FORTRAN

Previamente comentamso sobre a diferença da linguagem humana para a chamada <b>linguagem de máquina</b>, o binário. Esta tradução é feita por programas especiais chamados <b>compiladores</b>, que recebem o código-fonte, escrito por um human, e produzem seu equivalente em binário para execução. 

Nota-se que algumas linguagens modernas, como o Python, são <b>interpretadas</b> ao invés de compiladas: o programa <b>interpretador</b> lê o código-fonte em tempo real e transmite a instrução equivalente em binário para a máquina. Embora isso permita uma grande versatilidade, a perda de performance frente às linguagens compiladas como C ou FORTRAN torna algumas aplicações inviáveis para o uso desse gênero de linguagens. 

Assim como todo sistema de escrita tem seu conjunto de símbolos, o FORTRAN também o possui. Nesta linguagem, são válidas todas as letras do alfabeto e os dígitos decimais, além dos cinco símbolos aritméticos (+, -, /, * e **) além dos símbolos especiais (, ), ., =, ', $, : e o espaço.[^1]

Dois elementos são fundamentais para a linguagem: <b>constantes</b> e <b>variáveis</b>. Ambos os construtos servem como representações de locais na memória do computador que dados poderão ser guardados. As constantes, como seu nome indica, não podem sofrer mudança nos dados armazenados ao longo da execução do programa. Estes espaços invariantes na memória podem tanto guardar texto como valores numéricos, sejam eles inteiros ou não. Os valores inteiros podem ainda ser sinalados ou não (o que permite a representação de números negativos), com os valores reais sendo também chamados <b>de ponto flutuante</b>. 

As variáveis funcionam exatamente como as constantes, exceto qeu seu valor pode ser alterado durante a execução do programa. 

Ao escrevermos uma constante ou uma variável no código-fonte, estamos empregando uma abstração de não precisar lembrar do endereço exato na memória que o dado está armazenado: podemos apenas utilizar o nome da variável/constante e o compilador fará o resto. 

Ao confeccionar os nomes de nossas variáveis, é importante levar em conta que podemos utilizar apenas o alfabeto e os dígitos decimais, com o primeiro caractere precisando ser alfabético. Além disso, há um limite para o tamanho de suas variáveis: 63 caracteres na versão mais recente da linguagem.[^2] Como boa prática, os nomes devem ser o mais curtos possível, porém claros.

Caso a variável inicie com as letras I, J, K, L, M ou N, esta será declarada imediatamente como um inteiro (``INTEGER``). Por outro lado, qualquer outra letra implicará no compilador interpretando a variável como real (``REAL``). Esse comportamento pode ser evitado pela instrução ``IMPLICIT NONE``, que será vista adiante. 

Vale notar que ao escrevermos um código em FORTRAN, o compilador não irá diferenciar as letras minúsculas das maiúsculas: ainda assim, é recomendado manter um padrão uniforme de letras minúsculas ou MAIÚSCULAS para evitar confusão. 

É uma boa prática a <i>documentação</i> de um código, especialmente em algoritmos mais longos ou complexos. Podemos reservar linhas para documentação (que serão ignoradas pelo compilador) ao escrever como primeiro caractere um ponto de exclamação (!). Estes pontos de exclamação podem ser também colocados numa linha de código sem problemas.[^3] 

# Escrita e leitura em formato livre 

Nesta seção iremos nos concentrar na captação e na impressão de dados sem nos atermos muito às intricácias da formatação. Abaixo temos um programa bem simples que lê dois números (um real e um inteiro) e os imprime na ordeim inversa. 

```fortran
PROGRAM INOUT1 

! ESTE PROGRAMA LÊ UM VALOR REAL E UM INTEIRO E OS IMPRIME NA ORDEM INVERSA 

READ (*, *) REAL1, INT1 
WRITE (*, *) INT1, REAL1 

END PROGRAM INOUT1 
```

Note que pela palavra ``PROGRAM`` reservar a linha para o nome do programa, este não possui tipo de dado algum e nem pode ser utilizado novamente no restante do código-fonte. 

De forma bastante intuitiva, as palavras reservadas ``READ`` e ``WRITE`` instruem o sistema a esperar a entrada ou imprimir valores como saída. Por exemplo, na linha 4 do código anterior, dois números são esperados para serem alocados nas variáveis ``REAL1`` e ``INT1``.


Uma estrutura similar ocorre com o comando ``WRITE``, que também pode ser utilizado para escrever texto junto com valores. O programa abaixo serve como exemplo: 

```fortran
PROGRAM ANIVERSARIO

IMPLICIT NONE 

! ESTE PROGRAMA PERGUNTA A IDADE DO USUARIO E RETORNA FELIZ ANIVERSARIO COM SUA IDADE

INTEGER :: IDADE

READ (*, *) IDADE
WRITE (*, *) "FELIZ ANIVERSARIO! SUA IDADE (EM ANOS): ", IDADE

END PROGRAM ANIVERSARIO
```

A construção ``(*, *)`` é uma herança da idade dinossáurica da linguagem que estamos lidando: enquanto o asterisco é um símbolo coringa que indica que o computador irá ler ou escrever da primeira fonte disponível (o teclado ou a interface de linha de comando), outros números são utilizados para indicar outras fontes como discos rígidos, CDs, disquetes... 

Atualmente, números são utilizados nas instruções ``READ`` e ``WRITE`` para a especificação de arquivos que serão lidos ou escritos, similarmente ao realizado por outras linguagens como C. De fato, para ler/escrever para algum arquivo utilizamos a instrução ``OPEN``. 

A sintaxe básica do comando ``OPEN`` é da forma ``OPEN(unit=number, file='file_name', status='choice_here', options)``. O número referenciado em ``unit`` será o mesmo empregado na espeficação de ``READ`` e ``WRITE`` (como será visto adiante); ``file_name`` se refere ao nome ou caminho do arquivo a ser lido/criado. As opções para ``status`` são ``old``, ``new`` e ``unknown``: a primeira indica ao sistema que o arquivo já existe e portnato não deve ser criado, a segunda informa que o arquivo deve ser imediatamente criado. Nas ``options``, podemos, por exemplo, declarar um arquivo como ``read_only`` para que este não seja acidentalmente modificado. 

De forma similar, a sintaxe dos comandos ``READ`` e ``WRITE`` é da forma ``READ/WRITE(unit_number, format, options) var1, var2, ...``. Nestes casos, as ``options`` disponíveis são ``END=label``, ``ERR=label`` e ``IOSTAT=integer_var``. Nos dois primeiros casos, o programa irá pular para uma linha específica ao chegar no fim do arquivo ou encontrar algum erro, respectivamente. ``IOSTAT`` retornará um número a depender da execução: zero, caso erro algum tenha acontecido; negativo, caso o fim do arquivo tenha sido encontrado e positivo, caso algum erro tenha sido encontrado durante a execução. Neste último caso, o valor positivo é o código de erro específico. 

Abaixo temos três exemplos que ilustram a utilização do ``OPEN``, do ``READ`` e do ``WRITE``. 

```fortran
PROGRAM WRITE_EXAMPLE

IMPLICIT NONE

INTEGER :: UNIT_NUM = 10
REAL :: pi = 3.14159

! ABRE (OU CRIA) O ARQUIVO PARA ESCRITA 
OPEN(unit=UNIT_NUM, file='hello.txt', status='replace', action='write')

! ESCREVE NO ARQUIVO COM FORMATAÇÃO PADRÃO
write(UNIT_NUM, *) 'Hello, Fortran!'
write(UNIT_NUM, *) 'The value of pi is:', pi

! FECHA O ARQUIVO APÓS TERMINAR A ESCRITA
close(UNIT_NUM)

! ESCREVE NA TELA 
PRINT *, 'File written successfully.'
END PROGRAM WRITE_EXAMPLE
```

```fortran
PROGRAM READ_EXAMPLE

IMPLICIT NONE
INTEGER :: UNIT_NUM = 10
CHARACTER(len=50) :: LINE1, LABEL
REAL :: PI_VAL

! ABRE O ARQUIVO PARA LEITURA
OPEN(unit=UNIT_NUM, file='hello.txt', status='old', action='read')

! LÊ A PRIMEIRA LINHA
READ(UNIT_NUM, '(A)') LINE1

! LÊ O TEXTO E O NÚMERO DA SEGUNDA LINHA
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

# Repetições e decisões 

# Formatações em escrita e leitura

# Vetores e matrizes

# Laços DO

# Subrotinas

# Engenharia de suporte lógico

# Referências

1. SHILEY, John. Essentials of Fortran 77. 1984.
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
13. "Basic program structure". <i>Stanford University</i>. (<a href="https://web.stanford.edu/class/me200c/tutorial_90/04_basic.html">Acesse aqui</a>)
14. "FORTRAN 90+: FILE INPUT AND OUTPUT". <i>Georgia Institute of Technology</i>. (<a href="https://aeresources.gatech.edu/Fortran/Webpage/File_IO/Theory/File_IO.php" target="_blank">Acesse aqui</a>)

[^1]: No FORTRAN 90, a versão mais recente e utilizada aqui, é completamente válido utilizar o <i>underscore</i>, "_".
[^2]: No FORTRAN 77, as variáveis só podiam ter no máximo seis letras em seus nomes!
[^3]: Nas versões mais antigas do FORTRAN, escrever "C" ou "c" ou ainda "+" reservava uma linha para comentários. 