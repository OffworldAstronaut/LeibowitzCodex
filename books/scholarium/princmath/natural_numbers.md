# Números Naturais

# Introdução

A história dos números se confunde com a história da própria Matemática. A razão disto, é claro, é que estes objetos são um dos conceitos mais fundamentais deste sistema de pensamento, juntamente com o espaço e suas figuras geométricas nele contidas. Há milhares de anos, no começo da civilização, o Homem sentiu a necessidade de contar. Sentindo a necessidade de contar, precisou abstrair em seu raciocínio um sistema que tornasse isso possível. 

Surgiram os <b>números naturais</b>, embora sua formalização só viesse a ser realizada muito tempo depois, no começo do século XX, por um italiano chamado Giuseppe Peano.

# Pré-requisitos 

- <a href="/books/scholarium/princmath/sets.html">Conjuntos</a>;

# O conjunto dos naturais

A crescente formalização da matemática nos séculos XIX e XX motivou a busca por uma definição precisa dos números naturais. Giuseppe Peano (1858 — 1932), matemático e linguista italiano natural de Spinetta, cidade do Reino da Sardenha (hoje Cuneo, província de Piemonte), publicou em 1889 axiomas para os números naturais — hoje representados pelo símbolo $\mathbb{N}$.

Estes axiomas ficaram conhecidos como os <b>axiomas de Peano</b>. São eles:

<aside class="axiom" data-title="Primeiro axioma de Peano">

Todo número natural tem um único sucessor.

</aside>

<aside class="axiom" data-title="Segundo axioma de Peano">

Números naturais diferentes possuem sucessores diferentes.

</aside>

<aside class="axiom" data-title="Terceiro axioma de Peano">

Existe um único número natural chamado "um", representado pelo símbolo $1$, que não é sucessor de nenhum outro.

</aside>

<aside class="axiom" data-title="Quarto axioma de Peano">

Seja $X$ um conjunto de números naturais. Se $1 \in X$ e se, além disso, o sucesso de todo elemento de $X$ ainda pertence a $X$, então $X = \mathbb{N}$.

</aside>

Todas as demais propriedades dos números naturais podem ser demonstrados como consequência desses axiomas. Além disso, o <b>sistema de numeração decimal</b> permite a representação de todos os números naturais por meio de símbolos, os chamados <b>algarismos</b>. No Ocidente, é universal a utilização da versão contemporânea dos algarismos indo-arábicos.

<aside class="remark" data-title="Zero é um número natural?">

Ainda é um motivo de discussão se o número zero é um número natural. Diversos argumentos existem para sua inclusão ou para sua exclusão. No fim, a resposta depende de quem você pergunta e da sua definição para $\mathbb{N}$.

</aside>

# O axioma da indução

O quarto axioma de Peano é conhecido pela denominação <i>axioma da indução</i>. Essa denominação possui fundamentação no fato de que este axioma é base para um método de demonstração muito conhecido, as <b>demonstrações por indução</b>, alternativamente chamadas de <b>demonstrações por recorrência</b>. 

Para demonstrações, esse axioma é geralmente enunciado em termos de propriedades, da seguinte forma: 

<aside class="axiom" data-title="Quarto axioma de Peano (formulação alternativa)">

Seja $P(n)$ uma propriedade relativa ao número natural $n$. Suponha que: i) $P(1)$ é válida; ii) Para todo $n \in \mathbb{N}$, $P(n)$ ser válida implica na validez de $P(n')$, com $n'$ sendo o sucessor de $n$. Logo, $P(n)$ é válida para todo $n$.

</aside>

Para ilustrar esse processo, vamos imaginar um exemplo.

<aside class="example" data-title="Soma de Gauss">

Vamos provar que, para todo natural $n$, vale a propriedade 

$$
P(n): 1 + 2 + ... + n = \dfrac{n(n+1)}{2}
$$

Primeiro, temos o chamado <b>caso base</b>: $P(1) = 1 = \dfrac{1(1+1)}{2}$ é verdadeiro. Assim, vamos supor que, para algum $k$ natural, $P$ é válida para o caso $n = k$. Esta é nossa hipótese de indução.

Como $P(k)$ é válida, temos que, por hipótese, é verdadeira a afirmação 

$$
P(k) = 1 + 2 + 3 + ... + k = \dfrac{k(k+1)}{2}
$$

Somando $k+1$ em ambos os lados, temos 

$$
1 + 2 + 3 + ... + k + (k+1) = \dfrac{k(k+1)}{2}+(k+1)
$$

Perceba que o primeiro membro é $P(k+1)$, enquanto o segundo membro pode ser simplificado para finalmente obtermos 

$$
P(k+1) = 1 + 2 + 3 + ... + k + (k+1) = \dfrac{(k+1)((k+1)+1)}{2}
$$

</aside>

Ou seja, supondo que $P(k)$ é verdade para um natural qualquer, temos que $P(k+1)$ também é verdadeira. Como $P(1)$ é verdadeira, como observado, temos que $P(n)$ é válida para qualquer $n$.

Interessante, não? Esse processo é frequentemente comparado com o ato de derrubar dominós alinhados em sequência.

# Adição e multiplicação

Duas importantes operações estão definidas para o conjunto dos números naturais. A primeira é a <b>adição</b>, que liga os números $n, p \in \mathbb{N}$ ao número $n+p$, a <b>soma</b> deles. A <b>multiplicação</b> liga estes números ao seu <b>produto</b>, $np$. 

POdemos definir a operação soma como a aplicação da operação sucessor $p$ vezes a partir de um número inicial $n$. Isso nos possibilita denotar o sucessor de $n$ por $n+1$. 

Em relação à operação produto, definimos $n \cdot 1 = n$ e que, para qualquer $p \neq 1$, o produto $np$ é a soma de $p$ parcelas $n$. 

Por fim, podemos demonstrar a validade dessas opreações para todos os naturais, além de suas propriedades (associatividade, comutatividade e distributividade) por indução. 

## Ordem entre os naturais

No conjunto dos números naturais há uma relação entre dois elementos que chamamos <b>relação de ordem</b>. Essa relação, dados dois naturais $m$ e $n$, é denotada por $m \lt n$ e lida como "m é menor que n" se existe algum $p$ natural tal que $n = m + p$. 

Essa relação, $m \lt n$, ainda tem algumas propriedades. 

<aside class="proposition" data-title="Transitividade">

Se $m \lt n$ e $n \lt p$, então $m \lt p$. 

</aside>

<aside class="proposition" data-title="Tricotomia">

Dados $m, n \in \mathbb{N}$, somente uma das seguintes alternativas pode ser verdadeira: $m = n$, $m \lt n$ ou $n \lt m$. 

</aside>

<aside class="proposition" data-title="Monotonicidade">

Se $m \lt n$, então, para qualquer $p \in \mathbb{N}$, tem-se que $m + p \lt n +p$ e $mp \lt np$. 

</aside>

<aside class="proposition" data-title="Boa ordenação">

Todo subconjunto não vazio $X \subset \mathbb{N}$ possui um menor elemento.

</aside>

É interessante mencionar que a importância desta quarta propriedade reside na possibilidade de prova de algumas relações de maneira muito mais concisa e rápida em relação ao método de indução. 

# Apêndice: Método axiomático

O <b>método axiomático</b> é um método de organização do raciocínio matemático em uso desde pelo menos Euclides e sua obra <i>Os Elementos</i>. Este método está apoiado em construções lógicas como <b>definições</b>, <b>axiomas</b>, <b>teoremas</b>, <b>lemas</b> e <b>corolários</b>. 

As <b>definições</b> são sentenças breves, não-ambíguas e não circulares que designam objetos ou propriedades. Também conhecidas por <i>definições de nome</i>, são um tópico importante no tratado <a href="/books/reliquiae/geometric_spirit_pascal.html" target="_blank"><i>Do Espírito Geométrico</i></a> de Blaise Pascal (1623 — 1662). 

De fato, toda definição e'consequência lógica de definições anteriores exceto as mais básicas possíveis, denominadas <b>axiomas</b>. Os axiomas são tão fundamentais e autoevidentes que desprezam qualquer justificativa para sua validade. 

Proposições — isto é, sentenças declarativas passíveis de receber um valor verdade (cf. <a href="/books/hortus/logic.html" target="_blank">Princípios de Lógica</a>) — a serem provadas são chamadas <b>teoremas</b>. Teoremas menores, auxiliares para um resultado maior, são chamados <b>lemas</b>. Consequências imediatas dos teoremas são chamadas <b>corolários</b>. 

O método axiomático foi palco de uma profunda discussão filosófica no interior da matemática do século XX. Matemáticos como David Hilbert (1862 — 1943) sonhavam com um futuro que fosse possível apoiar toda a matemática num conjunto bem determinado de axiomas. Esta esperança foi estilhaçada por resultados como o de Kurt Gödel (1906 — 1978). Gödel, por meio de seu teorema da incompleteza, demonstrou que, para apoiar todos os resultados da matemática como o desejado por Hilbert e os formalistas, seria necessário um conjunto infinito de axiomas para manter a consistência lógica da matemática.

# Exercícios

<i>Os exercícios não foram adicionados ainda...</i>

# Referências 

1. LIMA, Elon Lages et al. A Matemática do Ensino Médio. 11. ed. Rio de Janeiro: SBM, 2016. v. 1. (Coleção Professor de Matemática; 13). ISBN 978-85-8337-090-1.