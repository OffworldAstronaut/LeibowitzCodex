# Conjuntos

# Introdução

A linguagem de conjuntos, juntamente com a formalização simbólica da lógica clássica e entre outras contribuições, teve um impacto imensurável na maneira de <i>fazer matemática</i>. Com efeito, é impensável qualquer estudo ou desenvolvimento matemático na atualidade que não esteja relacionado direta ou indiretamente com esses objetos. 

Este documento se propõe a transmitir a vós, leitor, um conhecimento básico e necesssário sobre este tema. Convém ressaltar que não iremos nos aprofundar na teoria de conjuntos propriamente dita por questões de simplicidade.

# Pré-requisitos

- Não há pré-requisito associado a este manuscrito.

# Noções fundamentais 

Podemos introduzir a noção de conjunto como uma coleção de objetos matemáticos.

<aside class="definition" data-title="Pertencimento">

Os objetos de um conjunto são chamados <b>elementos</b> desse conjunto. Escrevemos $x \in A$ quando $x$ é um elemento de $A$ e $x \notin A$ quando $x$ não é um elemento de $A$.

</aside>

Geralmente denotamos os conjuntos por letras maiúsculas. A linguagem dos conjuntos permite tanto a precisão como a concisão necessárias à Matemática. Por exemplo, em vez de escrever "$x$ é um número inteiro par", basta escrever $x \in P$, com $P$ sendo o conjunto dos números inteiros pares, isto é, dos inteiros divisíveis por dois.

Ou seja, podemos representar as propriedades e as condições satisfeitas (ou não) por diversos objetos matemáticos com poucos símbolos! Além disso, os conjuntos admitem certas operações, como a <b>união</b> ou a <b>intersecção</b>, que permitem a manipulação e o estudo dessas propriedades e condições de forma cômoda.

<aside class="example" data-title="Conjunto de soluções de uma equação">

Considere o conjunto das soluções reais da equação $y^2 - 3y + 2 = 0$, ou, de outro modo, o conjunto de todos os números reais $y$ que satisfazem a condição imposta pela equação. Em linguagem de conjuntos, escrevemos

$$
S = \{y \in \mathbb{R} \mid y^2 - 3y + 2 = 0\} = \{1, 2\}.
$$

</aside>

Dentre os tipos de conjuntos que merecem nossa atenção inicial, podemos citar dois: os conjuntos unitários e o conjunto vazio.

<aside class="definition" data-title="Conjuntos unitários e conjunto vazio">

Chamamos <b>unitários</b> os conjuntos que possuem apenas um elemento. O conjunto <b>vazio</b>, denotado por $\emptyset$, não possui elementos.

</aside>

Podemos representá-los por meio de condições lógicas. Por exemplo, dado um número real fixo $a$, o conjunto de todos os números reais $x$ tais que $x = a$ é unitário, enquanto o conjunto de todos os números inteiros que são pares e ímpares simultaneamente é vazio, pois sua condição é uma contradição.

$$
\begin{align*}
\{x \in \mathbb{R} \mid x = a\} &= \{a\} \\
\{x \in \mathbb{Z} \mid x \text{ é par e ímpar}\} &= \emptyset
\end{align*}
$$

## Igualdade

É interessante discorrer um pouco sobre a noção de igualdade. Sabemos que a igualdade exprime a identidade entre objetos matemáticos. Logo, quando escrevemos algo do tipo $a = b$, estamos indicando que $a$ e $b$ designam o mesmo objeto.

Embora possa parecer pedantismo, tal esclarecimento é importante por questões de clareza de raciocínio. Por exemplo, dois ângulos considerados como objetos geométricos distintos podem ser <b>congruentes</b> por possuírem a mesma medida, sem que sejam o mesmo objeto. Nesse caso, são iguais as suas medidas.

<aside class="proposition" data-title="Propriedades da igualdade">

Dados objetos matemáticos $a$, $b$ e $c$, a igualdade possui as seguintes propriedades:

1. <b>Reflexividade:</b> $a = a$.
2. <b>Simetria:</b> $a = b \implies b = a$.
3. <b>Transitividade:</b> $(a = b \land b = c) \implies a = c$.

</aside>

A transitividade pode ser reconhecida em uma das noções comuns da geometria apresentadas por Euclides em seu famoso livro <i>Os Elementos</i>, escrito há mais de 2.000 anos.

No caso particular dos conjuntos, a igualdade pode ser caracterizada por seus elementos.

<aside class="remark" data-title="Igualdade entre conjuntos">

Dois conjuntos são iguais se, e somente se, possuem exatamente os mesmos elementos, isto é,

$$
A = B \iff \forall x\,(x \in A \iff x \in B).
$$

Esse princípio é conhecido, na teoria axiomática dos conjuntos, como <b>axioma da extensão</b>.

Em termos da relação de inclusão (que será vista adiante), podemos expressá-lo por

$$
A = B \iff (A \subset B \land B \subset A).
$$

</aside>

# Inclusão: relacionando conjuntos

Assim como podemos relacionar números ou outros objetos com conjuntos por uma relação de <b>pertencimento</b>, podemos relacionar conjuntos com outros conjuntos por uma relação de <b>inclusão</b>.

<aside class="definition" data-title="Inclusão">

Sejam $A$ e $B$ dois conjuntos. Se todo elemento de $A$ também for elemento de $B$, dizemos que $A$ <b>está contido em</b> ou então <b>é subconjunto de</b> $B$. Denotamos esta relação por $A \subset B$.

$$
A \subset B \iff \forall x\,(x \in A \implies x \in B)
$$

Por outro lado, quando $A$ não está contido em $B$, escrevemos $A \not\subset B$.

</aside>

<aside class="remark" data-title="Notação">

Neste livro, empregamos $\subset$ para a inclusão em sentido amplo, admitindo a possibilidade de igualdade entre os conjuntos. É comum também encontrar o símbolo $\subseteq$ para expressar essa mesma relação.

</aside>

Desta relação podemos extrair algumas propriedades importantes.

<aside class="proposition" data-title="Propriedades da inclusão">

Dados três conjuntos $A$, $B$ e $C$, valem as seguintes propriedades:

1. <b>Reflexividade:</b> $A \subset A$.
2. <b>Antissimetria:</b> se $A \subset B$ e $B \subset A$, então $A = B$.
3. <b>Transitividade:</b> se $A \subset B$ e $B \subset C$, então $A \subset C$.

</aside>

Além dessas propriedades, temos um caso particular da inclusão que merece nossa atenção.

<aside class="proposition" data-title="Inclusão do conjunto vazio">

O conjunto vazio é subconjunto de qualquer conjunto, isto é, $\emptyset \subset A$ para todo conjunto $A$.

</aside>

<aside class="proof" data-title="Inclusão do conjunto vazio">

Suponhamos, por absurdo, que a proposição seja falsa. Portanto, deve existir um conjunto $A$ tal que $\emptyset \not\subset A$.

Pela definição de inclusão, isso implica que existe algum elemento do conjunto vazio que não pertence a $A$. Entretanto, o conjunto vazio não possui elementos, o que constitui uma contradição.

Logo, temos que $\emptyset \subset A$ para todo conjunto $A$.

</aside>

Uma vez que a inclusão admite a igualdade entre os conjuntos, é útil distinguirmos o caso em que um conjunto está contido em outro sem ser igual a este.

<aside class="definition" data-title="Subconjunto próprio">

Dizemos que um conjunto $A$ é um <b>subconjunto próprio</b> de um conjunto $B$ se, simultaneamente, $A \subset B$ e $A \neq B$. Denotamos essa relação por $A \subsetneq B$.

</aside>

Em particular, o conjunto vazio é um subconjunto próprio de todo conjunto não vazio.

# Operações entre conjuntos 

## Complementares

Para começarmos a falar de complementares, temos que primeiro introduzir a noção de conjunto universo.

<aside class="definition" data-title="Conjunto universo">

O <b>conjunto universo</b>, geralmente denotado por $U$, é um conjunto que fixamos e que contém todos os elementos de nossa consideração. Os conjuntos que consideramos nesse contexto são subconjuntos de $U$.

</aside>

<aside class="definition" data-title="Complementar">

Considere um conjunto $A \subset U$. Definimos o <b>conjunto complementar de $A$</b>, ou simplesmente o <b>complementar</b> de $A$, como o conjunto formado por todos os elementos de $U$ que não estão em $A$. Denotamo-lo por $A^C$.

$$
A^C = \{x \in U \mid x \notin A\}
$$

</aside>

Da complementaridade podemos verificar duas propriedades: todo subconjunto de $U$ é o complementar de seu complementar e, caso um conjunto esteja contido em outro, seu complementar contém o complementar desse outro.

<aside class="proposition" data-title="Propriedades da complementaridade">

Sejam $A$ e $B$ subconjuntos de $U$. Valem as relações

$$
\begin{align*}
(A^C)^C &= A \\
A \subset B &\iff B^C \subset A^C.
\end{align*}
$$

</aside>

Esta última equivalência pode ser interpretada sob a visão das proposições lógicas. Sendo $P$ e $Q$ proposições, temos que vale

$$
(P \implies Q) \iff (\neg Q \implies \neg P).
$$

A afirmação $\neg Q \implies \neg P$ é chamada <b>contrapositiva</b> de $P \implies Q$. A utilização da contrapositiva pode ser útil na elaboração de demonstrações e na compreensão de teoremas.

<aside class="remark" data-title="Complementares de U e do conjunto vazio">

Relativamente ao universo $U$, temos que $U^C = \emptyset$ e $\emptyset^C = U$.

</aside>

## Reunião e intersecção

<aside class="definition" data-title="Reunião e intersecção">

Dados dois conjuntos $A$ e $B$, temos que a <b>reunião</b> ou <b>união</b> de $A$ e $B$ é o conjunto, denotado por $A \cup B$, formado por todos os elementos que estão em $A$ ou em $B$ (ou em ambos).

Por outro lado, o conjunto <b>intersecção</b>, denotado por $A \cap B$, é formado por todos os elementos que estão simultaneamente em $A$ e em $B$.

$$
\begin{align*}
A \cup B &= \{x \mid x \in A \lor x \in B\} \\
A \cap B &= \{x \mid x \in A \land x \in B\}
\end{align*}
$$

</aside>

É visível, portanto, que a união e a intersecção de conjuntos correspondem aos conectivos lógicos "ou" (inclusivo) e "e".

<aside class="example" data-title="Intersecção de dois conjuntos">

Vamos construir o conjunto de todos os números naturais primos que também satisfazem a equação $x^2 = 4$.

Seja $P$ o conjunto dos números naturais primos e $Q$ o conjunto dos números naturais que satisfazem a equação dada. Temos que

$$
\begin{align*}
P &= \{2, 3, 5, 7, 11, 13, 17, \ldots\} \\
Q &= \{2\} \\
P \cap Q &= \{2\}.
\end{align*}
$$

</aside>

# Álgebra dos conjuntos

Discorrendo um pouco sobre as propriedades das operações de união e intersecção, podemos ver que elas são comutativas e também associativas.

<aside class="proposition" data-title="Comutatividade e associatividade">

Dados três conjuntos $A$, $B$ e $C$, valem as relações

$$
\begin{align*}
A \cap B &= B \cap A \\
A \cup B &= B \cup A \\
(A \cup B) \cup C &= A \cup (B \cup C) \\
(A \cap B) \cap C &= A \cap (B \cap C).
\end{align*}
$$

</aside>

Cada operação também é distributiva em relação à outra.

<aside class="proposition" data-title="Distributividade">

Dados três conjuntos $A$, $B$ e $C$, valem as relações

$$
\begin{align*}
A \cap (B \cup C) &= (A \cap B) \cup (A \cap C) \\
A \cup (B \cap C) &= (A \cup B) \cap (A \cup C).
\end{align*}
$$

</aside>

As operações de união e intersecção também permitem expressar a relação de inclusão.

<aside class="proposition" data-title="União, intersecção e inclusão">

Dados dois conjuntos $A$ e $B$, vale a equivalência

$$
A \cup B = B \iff A \subset B \iff A \cap B = A.
$$

Além disso, para todo conjunto $C$, valem as implicações

$$
\begin{align*}
A \subset B &\implies A \cup C \subset B \cup C \\
A \subset B &\implies A \cap C \subset B \cap C.
\end{align*}
$$

</aside>

Por fim, temos as chamadas <b>relações de De Morgan</b>, assim denominadas em referência ao matemático inglês Augustus De Morgan.

<aside class="theorem" data-title="Leis de De Morgan">

Sendo $A$ e $B$ conjuntos contidos no conjunto universo $U$, valem as relações

$$
\begin{align*}
(A \cup B)^C &= A^C \cap B^C \\
(A \cap B)^C &= A^C \cup B^C.
\end{align*}
$$

</aside>

Para demonstrarmos estas relações, podemos recorrer às leis de De Morgan da lógica proposicional, expressas pelas equivalências

$$
\begin{align*}
\neg(P \lor Q) &\iff \neg P \land \neg Q \\
\neg(P \land Q) &\iff \neg P \lor \neg Q.
\end{align*}
$$

<aside class="proof">

Seja $x \in U$. Aplicando as equivalências lógicas acima, temos, para a primeira relação,

$$
\begin{align*}
x \in (A \cup B)^C
&\iff x \notin A \cup B \\
&\iff x \notin A \land x \notin B \\
&\iff x \in A^C \land x \in B^C \\
&\iff x \in A^C \cap B^C.
\end{align*}
$$

E para a segunda relação,

$$
\begin{align*}
x \in (A \cap B)^C
&\iff x \notin A \cap B \\
&\iff x \notin A \lor x \notin B \\
&\iff x \in A^C \lor x \in B^C \\
&\iff x \in A^C \cup B^C.
\end{align*}
$$

Como essas equivalências valem para todo elemento de $U$, seguem as duas igualdades.

</aside>

# Exercícios 

<i>Os exercícios ainda não foram selecionados...</i>

<!--TODO: ADICIONAR EXERCÍCIOS-->

# Referências

1. LIMA, Elon Lages et al. A Matemática do Ensino Médio. 11. ed. Rio de Janeiro: SBM, 2016. v. 1. (Coleção Professor de Matemática; 13). ISBN 978-85-8337-090-1.

<!--MARGINALIA / NOTAS DE RODAPÉ -->

