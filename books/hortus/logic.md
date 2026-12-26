# Princípios de Lógica

# Introdução

Construir uma definição completa da lógica é uma tarefa hercúlea e sem solução até o momento. Numa visão inicial, podemos definir a lógica (do grego <i>lógos</i>, "estudo", "palavra", "sentido") como a ciência que se preocupa com a <b>validade</b> dos argumentos. 

Linguisticamente, um <b>argumento</b> é uma parte do discurso (seja ele falado ou escrito) que organiza um conjunto formado por sentenças denominadas <b>premissas</b> e uma sentença denominada <b>conclusão</b>. Assim, estudamos sua validade perante sua estrutura mas não em relação ao conteúdo. 

Neste documento iremos nos preocupar com a chamada <b>lógica formal</b>, que pode ser compreendida simultaneamente comi um sistema de regras, um conjunto de leis e uma estrutura linguística perante os argumentos. Essas três visões foram desenvolvidas ao longo do tempo desde o século IV a.C até os dias atuais. 

A história ocidental da lógica inicia-se na Grécia Antiga com Aristóteles (384 a.C — 322 a.C) e seu <i>Organon</i>, uma coleção de tratados lógicos reunida postumamente. A influência titânica da lógica aristotélica ofuscou ao longo do tempo outros corpos de pensamento como a lógica dos megáricos e estóicos. 

Pertencendo ao conjunto do Trivium — as três clássicas artes liberais básicas — juntamente com a gramática e a retórica, a lógica foi um pilar da educação medieval. A este período pertencem grandes nomes como Pedro Abelardo (1079 — 1142) e William de Ockham (1285 — 1347), lembrado pelo princípio filosófico que leva seu nome — a navalha de Ockham ou princípio da parcimônia.[^1]

Do fim da Idade Média ao início do século XIX, a lógica foi marcada pelo contínuo desenvolvimento a partir de suas bases aristotélicas porém com o acréscimo de outras abordagens ou interpretações. Neste período destacam-se as contribuições de René Descartes (1596 — 1650), Gottfried Liebniz (1646 — 1716) e os clérigos jansenistas Antoine Arnauld (1612 — 1694) e Pierre Nicole (1625 — 1695). O tratado <i>La Logique ou L'Art de Penser</i> foi publicado anonimamente em 1662: de enorme sucesso, permaneceu como um dos livros-texto mais usados da área até o século XX. 

A lógica do século XIX em diante adquiriu progressivamente um caráter matemático e, principalmente, simbólico: utilizam-se símbolos que devem ser organizados de acordo com uma sintaxe para transmitir um certo significado (semântica). Assim, a lógica passa a assumir uma roupagem linguística. 

Com efeito, a influência matemática sobre a lǵoica não limitou-se a sua formalização, mas também estendeu seus braços sobre outros conceitos à partir dos trabalhos de Lobachevsky (1792 — 1856), Bolyai (1802 — 1860), Gauss (1777 — 1855), Cantor (1845 — 1918), Turing (1912 — 1954), Gödel (1906 — 1978), Russell (1872 — 1970), Whitehead (1861 — 1947), Tarski (1901 — 1983), da Costa (1929 — 2024) e tantos outros. 

<blockquote>
  <p>Ninguém nos expulsará do paraíso que Cantor criou para nós.</p>
  <cite>David Hilbert</cite>
</blockquote>

# Cálculo proposicional 

O cálculo proposicional estuda a validade de argumentos apresentados numa linguagem própria. Trabalhamos com ferramentas como tabelas-verdade, tautologias e métodos dedutivos. A linguagem da lógica proposicional pode ser analizada por um aspecto sintático ou semântico. 

Sintaticamente observamos os símbolos usufruídos e as regras de formação das estruturas e deduções de validade. Semanticamente, definimos as propriedades "verdadeiro" e "falso". O sistema formal do cálculo proposicional possui ampla utilização científica em razão de sua precisão. 

## Proposições e conectivos

Definimos <b>proposições</b> como sentenças <i>declarativas</i> que permitem a atribuição de um valor-verdade (as propriedades de "verdadeiro" e "falso"). Simbolicamente, fazemos uso das letras maiúsculas do alfabeto latino para representar proposições. 

Estes objetos básicos, em nosso contexto, obedecem aos princípios da lógica clássica. São eles: identidade (toda proposição é idêntica a si mesma); não-contradição (uma proposição não pode ser verdadeira e falsa simultaneamente) e terceiro excluído (toda proposição é verdadeira ou falsa, não havendo outra possibilidade). 

As proposições são classificadas em simples e compostas. Proposições <b>simples</b> contém apenas uma única afirmação enquanto proposições <b>compostas</b> são formadas por uma sequência finita de proposições simples relacionadas por palavras especiais chamadas <b>conectivos</b>. São os conectivos (proposicionais): e; ou; se..., então...; se, e somente se; não. 

Ao voltarmos nossos olhos para as proposições compostas mais simples, podemos classificá-las em alguns tipos. As <b>conjunções</b> são o resultado da relação de duas proposições por meio do conectivo <b>e</b>. Este conceito é substituído simbolicamente por $\land$, enquanto as proposições são representadas (geralmente) pela primeira letra de sua palavra chave. 

$$
\begin{align*}
    &C:\text{ Eu irei ao cinema} \\
    &T:\text{ Eu irei ao teatro} \\ 
    &C \land T: \text{ Eu irei ao cinema e ao teatro}
\end{align*}
$$

A disjunção é o resultado da relação de duas proposições por meio do conectivo <b>ou</b>, representado pelo símbolo $\lor$ (ou inclusivo) ou $\oplus$ (ou exclusivo). A diferença para estes está no significado, como ficará mais claro mais adiante quando virmos sobre <b>tabelas-verdade</b>: o ou exclusivo reprenta situações em que uma proposição ou outra proposição pode ser verdadeira, mas não ambas simultaneamente. 

$$
\begin{align*}
    &C:\text{ Amanhã choverá} \\
    &V:\text{ Amanhã o prefeito virá à cidade} \\ 
    &C \lor V: \text{ Amanhã choverá ou o prefeito virá à cidade}
\end{align*}
$$

$$
\begin{align*}
    &P:\text{ Fillipe é paraibano} \\
    &A:\text{ Fillipe é alagoano} \\ 
    &P \oplus A: \text{ Fillipe é paraibano ou Fillipe é alagoano}
\end{align*}
$$

Caso duas proposições $A$ e $B$ estejam organizadas da forma "Se $A$, então $B$", estamos formam uma <b>condicional</b>. Neste arranjo, $A$ é a proposição <b>antecedente</b> e $B$ a <b>consequente</b>. Representamos a condicional pela flecha $\rightarrow$ de forma que "Se $A$, então $B$" torna-se $A \rightarrow B$. 

$$
\begin{align*}
    &C:\text{ Amanhã choverá} \\
    &F:\text{ A calçada ficará molhada} \\ 
    &C \rightarrow F: \text{ Se amanhã choverá, então a calçada ficará molhada}
\end{align*}
$$

Uma <b>bicondicional</b> é formada por proposições $A$ e $B$ na forma "$A$ se, e somente se, $B$". Representada pela dupla flecha $\leftrightarrow$, pode ser compreendida como a conjunção de duas condicionais, isto é, $A \leftrightarrow B$ é equivalente a escrever $(A \rightarrow B) \land (B \rightarrow A)$. 

$$
\begin{align*}
    &A:\text{ Dois é um número primo} \\
    &B:\text{ Dois não possui outros divisores além de um e ele próprio} \\ 
    &A \iff B: \text{ Dois é um número primo se, e somente se, dois não possui outros divisores além de um e ele próprio}
\end{align*}
$$

Por fim, a <b>negação</b> não relaciona duas proposições, mas sim nega a afirmação da proposição que sofre seu efeito. Em razão disso, é classificada como um conectivo unário, em contrário dos demais que são conectivos <b>binários</b>. Representamos-a pelo símbolo $\lnot$. Caso $A$ seja verdadeira, $\lnot A$ é falsa e vice-versa. 

$$
\begin{align*}
    &P:\text{ Eu gosto de macarrão} \\
    &\lnot P: \text{ Não é verdade que eu gosto de macarrão}
\end{align*}
$$

Damos o nome <b>formalização</b> ao processo de tradução de proposições (relacionadas) para a linguagem formal que estamos estudando. Como visto anteriormente, nos servimos de letras latinas capitais, os símbolos associados a cada conectivo e os parênteses. Além disso, cada parêntese aberto deve ser fechado; os mais internos possuem maior prioridade na avaliação lógica. Quanto aos conectivos, sua disposição, em ordem decrescente de prioridade, é: $\lnot$; $\land$; $\lor$; $\rightarrow$ e $\leftrightarrow$. As proposições formalizadas são chamadas <b>fórmulas bem formadas</b>. 

# Tabelas-verdade 

Utilizamos <b>tabelas</b> para analisar o valor verdade de uma proposição composta ao representar todas as possibilidades, começando das proposições simples. Dessa foram, cada linha é uma possibilidade enquanto cada coluna é uma proposição, organizadas da esquerda para a direita em ordem crescente de complexidade e decrescente de prioridade (cf. seção anterior). 

O valor lógico de uma proposição composta depende unicamente do valor verdade das composições simples que a compõem. Uma conjunção será verdadeira apenas se ambas as proposições forem verdadeiras. Uma disjunção inclusiva será verdadeira se pelo menos uma das proposições o forem. Uma disjunção exclusiva, por outro lado, será falsa se ambas as proposições forem verdadeiras. Uma condicional será falsa apenas no caso em que a proposição antecedente for falsa e a consequente for verdadeira. Uma bicondicional será verdadeira se as proposições simples possuírem o mesmo valor verdade. 

Abaixo estão, como exemplo, algumas tabelas verdade para algumas proposições compostas. A primeira, a seguir, ilustra todas as regras de valor verdade das relações básicas conforme descritas no parágrafo anterior. 

| $P$ | $Q$ | $P \land Q$ | $P \lor Q$ | $P \oplus Q$ | $P \rightarrow Q$ | $P \leftrightarrow Q$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| V | V | V | V | F | V | V |
| V | F | F | V | V | F | F |
| F | V | F | V | V | V | F |
| F | F | F | F | F | V | V |

| $P$ | $Q$ | $\lnot P$ | $P \rightarrow Q$ | $\lnot P \rightarrow Q$ | $(P \rightarrow Q) \lor (\lnot P \rightarrow Q)$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| V | V | F | V | V | V |
| V | F | F | F | V | V |
| F | V | V | V | V | V |
| F | F | V | V | F | V |

| $P$ | $Q$ | $\lnot P$ | $P \oplus Q$ | $\lnot P \oplus Q$ | $(P \oplus Q) \rightarrow (\lnot P \oplus Q)$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| V | V | F | F | V | V |
| V | F | F | V | F | F |
| F | V | V | V | F | F |
| F | F | V | F | V | V |

## Tautologias, contradições e contingências

Ao analisar proposições compostas, com o auxílio da tabela verdade, podemos classificar estas em tautológicas, contraditórias ou contingências.

Proposições <b>tautológicas</b> (do grego <i>tautos</i>, "o mesmo") são sempre verdadeiras, independentemente dos valores-verdade de suas proposições simples, enquanto proposições <b>contraditórias</b> são sempre falsas nas mesmas condições. Uma proposição <b>contingente</b>, por outro lado, pode ser verdadeira ou falsa a depender dos valores-verdade das proposições simples que a compõem. É o caso mais geral. 

| $P$ | $Q$ | $R$ | $P \rightarrow Q$ | $Q \rightarrow R$ | $P \rightarrow R$ | $(P \rightarrow Q) \land (Q \rightarrow R)$ | $[(P \rightarrow Q) \land (Q \rightarrow R)] \rightarrow (P \rightarrow R)$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| V | V | V | V | V | V | V | V |
| V | V | F | V | F | F | F | V |
| V | F | V | F | V | V | F | V |
| V | F | F | F | V | F | F | V |
| F | V | V | V | V | V | V | V |
| F | V | F | V | F | V | F | V |
| F | F | V | V | V | V | V | V |
| F | F | F | V | V | V | V | V |

| $P$ | $Q$ | $\lnot Q$ | $P \leftrightarrow Q$ | $P \leftrightarrow \lnot Q$ | $(P \leftrightarrow Q) \land (P \leftrightarrow \lnot Q)$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| V | V | F | V | F | F |
| V | F | V | F | V | F |
| F | V | F | F | V | F |
| F | F | V | V | F | F |

| $P$ | $Q$ | $\lnot P$ | $P \land Q$ | $\lnot P \lor Q$ | $(P \land Q) \rightarrow (\lnot P \lor Q)$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| V | V | F | V | V | V |
| V | F | F | F | F | V |
| F | V | V | F | V | V |
| F | F | V | F | V | V |

Perceba pelo primeiro exemplo que podemos utilizar quantas proposições simples quisermos. Nossa única limitação é o papel.

Algumas tautologias são especialmente úteis para o tratamento de argumentos, que será visto na seção seguinte. Estas estão listadas a seguir.

### Equivalências tautológicas

| Nome | Modo |
|:---|:---:|
| Idempotência (IND) | $(P \land P) \leftrightarrow P$ |
| Idempotência (IND) | $(P \lor P) \leftrightarrow P$ |
| Comutação (COM) | $(P \land Q) \leftrightarrow (Q \land P)$ |
| Comutação (COM) | $(P \lor Q) \leftrightarrow (Q \lor P)$ |
| Associação (ASS) | $[(P \land Q) \land R] \leftrightarrow [P \land (Q \land R)]$ |
| Associação (ASS) | $[(P \lor Q) \lor R] \leftrightarrow [P \lor (Q \lor R)]$ |
| Distribuição (DIS) | $[P \land (Q \lor R)] \leftrightarrow [(P \land Q) \lor (P \land R)]$ |
| Distribuição (DIS) | $[P \lor (Q \land R)] \leftrightarrow [(P \lor Q) \land (P \lor R)]$ |
| Distribuição (DIS) | $[P \rightarrow (Q \land R)] \leftrightarrow [(P \rightarrow Q) \land (P \rightarrow R)]$ |
| Distribuição (DIS) | $[P \rightarrow (Q \lor R)] \leftrightarrow [(P \rightarrow Q) \lor (P \rightarrow R)]$ |
| Lei de De Morgan (MOR) | $\lnot(P \lor Q) \leftrightarrow (\lnot P \land \lnot Q)$ |
| Lei de De Morgan (MOR) | $\lnot(P \land Q) \leftrightarrow (\lnot P \lor \lnot Q)$ |
| Dupla negação (D.N.) | $\lnot(\lnot P) \leftrightarrow P$ |
| Equivalência material (E.M.) | $(P \leftrightarrow Q) \leftrightarrow [(P \rightarrow Q) \land (Q \rightarrow P)]$ |
| Equivalência material (E.M.) | $(P \leftrightarrow Q) \leftrightarrow [(P \land Q) \lor (\lnot P \land \lnot Q)]$ |
| Implicação material (I.M.) | $(P \rightarrow Q) \leftrightarrow (\lnot P \lor Q)$ |
| Negação da implicação material (N.I.M.) | $\lnot(P \rightarrow Q) \leftrightarrow (P \land \lnot Q)$ |
| Transposição (TRA) | $(P \rightarrow Q) \leftrightarrow (\lnot Q \rightarrow \lnot P)$ |
| Importação/Exportação (I.E.) | $[(P \land Q) \rightarrow R] \leftrightarrow [P \rightarrow (Q \rightarrow R)]$ |
| Absurdo (ABD) | $[P \rightarrow (Q \land \lnot Q)] \leftrightarrow \lnot P$ |

### Implicações tautológicas

| Nome | Modo |
|:---|:---:|
| Adição (ADI) | $P \rightarrow (P \lor Q)$ |
| Simplificação (SIM) | $(P \land Q) \rightarrow P$ |
| Simplificação (SIM) | $(P \land Q) \rightarrow Q$ |
| Conjunção (CON) | $(P \land Q) \rightarrow (P \land Q)$ |
| Conjunção (CON) | $(P \land Q) \rightarrow (Q \land P)$ |
| Absorção (ABS) | $(P \rightarrow Q) \rightarrow [P \rightarrow (P \land Q)]$ |
| Modus ponens (M.P.) | $[(P \rightarrow Q) \land P] \rightarrow Q$ |
| Modus tollens (M.T.) | $[(P \rightarrow Q) \land \lnot Q] \rightarrow \lnot P$ |
| Dilema construtivo (D.C.) | $[(P \rightarrow Q) \land (R \rightarrow S) \land (P \lor R)] \rightarrow (Q \lor S)$ |
| Dilema destrutivo (D.D.) | $[(P \rightarrow Q) \land (R \rightarrow S) \land (\lnot Q \lor \lnot S)] \rightarrow (\lnot P \lor \lnot R)$ |
| Silogismo disjuntivo (S.D.) | $[(P \lor Q) \land \lnot P] \rightarrow Q$ |
| Silogismo disjuntivo (S.D.) | $[(P \lor Q) \land \lnot Q] \rightarrow P$ |
| Silogismo hipotético (S.H.) | $[(P \rightarrow Q) \land (Q \rightarrow R)] \rightarrow (P \rightarrow R)$ |
| Exportação (EXP) | $[(P \land Q) \rightarrow R] \rightarrow (P \rightarrow (Q \rightarrow R))$ |
| Importação (IMP) | $(P \rightarrow (Q \rightarrow R)) \rightarrow [(P \land Q) \rightarrow R]$ |

### Outras tautologias

| Nome | Modo |
|:---|:---:|
| Princípio da identidade | $P \leftrightarrow P$ |
| Princípio da não contradição | $\lnot(P \land \lnot P)$ |
| Princípio do terceiro excluído | $P \lor \lnot P$ |


# Dedução formal 

Podemos inciar essa seção revisitando o conceito de <b>argumento</b>, introduzido no início desse manuscrito. Neste nosso novo contexto, mais desenvolvido, podemos compreender um argumento como um conjunto de proposições em que uma delas (denominada conclusão) é consequência das outras (denominadas premissas). 

Formalmente, definimos um argumento como um conjunto de $n$ proposições em que a n-ésima, a conclusão, é consequência direta das $n-1$ anteriores, as premissas. Denotando-as por $P_i, i=1,2,\dots, n-1$ e a conclusão por $C$, uma maneira é organizá-la é dispor as premissas na forma 

$$
\begin{array}{rll}
    1. & P_1 \\
    2. & P_2 \\
    \vdots & \vdots  \\ 
    n-1. & P_{n-1}\\
    \hline
    n. & \therefore C
\end{array}
$$

que é equivalente a escrever $P_1 \land P_2 \land P_3 \land \dots \land P_{n-1} \rightarrow C$. 

<!--TODO: ADICIONAR EXEMPLO AQUI SOBRE ESSA ESTRUTURA DE ARGUMENTO-->

Dizemos que um argumento é <b>válido</b> quando é impossível a falsidade de $C$ dado que $P_1, \dots, P_{n-1}$ sejam verdadeiras. Isto é, o argumento deverá ser uma implicação tautológica. Nesse caso, escrevemos $P_1, P_2, \dots, P_{n-1} \vdash C$, com o símbolo $\vdash$ chamado <b>traço de asserção</b>. 

Um argumento é dito <b>inválido</b> quando existe o caso em que todas as suas premissas são verdadeiras e a sua conclusão é falsa. 

Para deduzir conclusões com base nas premissas pelo que denominamos <b>prova direta</b>, seguimos as seguintes orientações: 

1. Introduzir premissas mediante o uso de equivalência tautológicas, de implicações tautológicas ou do <i>teorema da dedução</i>; 
2. Cada nova premissa introduzida deve indicar, à sua direita, a tautologia e o número de linhas por ela utilizada; 
3. Utilizar a regra 1 para chegar à conclusão. 

<!--TODO: ADICIONAR EXEMPLO SOBRE ESTRUTURA DO ARGUMENTO-->

O <b>teorema da dedução</b> foi estabelecido de forma independente duas vezes: a primeira por Jacques Herbrand (1908 — 1931) em 1930 e a segunda por Alfred Tarski em 1936. A base deste importante teorema está na constatação de que os argumentos 

$$
\begin{align}
    A_1 \land A_2 \land \dots \land A_{n-1} \rightarrow (B \rightarrow C) \\ 
    A_1 \land A_2 \land \dots \land A_{n-1} \land B \rightarrow C
\end{align}
$$

são tautologicamente equivalentes pela equivalência tautológica de importação-exportação. Isto é, se $(1)$ for válido, $(2)$ também deve o ser.

<aside>

<b>Teorema (da dedução)</b> — Seja $\Gamma = \{A_1, A_2, \dots, A_{n-1}\}$ um conjunto de premissas de um dado argumento. Além disso, seja $B$ uma premissa adicional. Se a conclusão $C$ é consequência de $\Gamma$ e $B$, então $B \rightarrow C$ é consequência de $\Gamma$, ou ainda, se $\Gamma, B \vdash C$, então $\Gamma \vdash B \rightarrow C$. 

</aside>

Também é possível provar a validade de um argumento de forma indireta. É o caso da prova de <b>redução ao absurdo</b> (do latim <i>reductio ad absurdum</i>). A essência da prova está em adicionar uma nova premissa $\lnot \phi$ que seja a negação da conclusão $\phi$. Caso o argumento resultante seja uma contradição, podemos aceitar a conclusão $\phi$ como correta. 

Este resultado é muito utilizado no meio matemático. 

<!--ADICIONAR EXEMPLO: PROVA DA IRRACIONALIDADE DA RAIZ DE DOIS-->

Da mesma forma que podemos mostrar a validade de um argumento, podemos mostrar a sua <b>invalidade</b> tanto pela análise de sua tabela-verdade (o que pode se tornar rapidamente impraticável), pela atribuição de diferentes valores-verdade às proposições da conclusão para que esta seja falsa (método da atribuição de valores) ou ainda pela chamada <b>árvore de refutação</b> 

<!--ADICIONAR EXEMPLO: MÉTODO DA ATRIBUIÇÃO DE VALORES-->

## Árvore de refutação

# Cálculo de predicados

Enquanto o cálculo proposicional concentra-se no estudo da composição das proposições simples em argumentos, o cálculo de predicados (ou, alternativamente, <b>cálculo funcional</b>) volta para a análise da estrutura de uma proposição simples. 

Dada uma proposição simples qualquer, esta pode ser dividida em duas componentes: o <b>termo</b> e o <b>predicado</b>. Podemos compreender o primeiro como o sujeito da sentença e o último como a declaração a respeito do sujeito.

Convencionalmente, indicamos o predicado por uma letra latina maiúscula e o termo por uma letra latina minúscula. Na notação usual, a proposição é representada por um dígrafo em que o predicado vem primeiro em relação ao termo. Por exemplo, a proposição "Eu sou brasileiro" pode ser simbolizada pelo dígrafo $Be$, em que $B$ é o predicado "é brasileiro" e $e$ é o sujeito, "eu". 

Dado um conjunto de termos $\Omega$, definimos uma <b>função proposicional</b> em $\Omega$ como um predicado $P$, associado a um termo $x$ genérico, que não pode ser qualificado como verdadeiro ou falso por si só. Essa classificação só pode ser realizada quando $x$ for <b>pelo menos um</b> ou <b>todos</b> os elementos de $\Omega$.

Essa verificação nos leva ao conceito de <b>quantificadores</b>. Os quantificadores são definidos como operadores lógicos que restringem às funçẽs proposicionais. Dessa forma, quando unimos um quantificador a uma função proposicional obtemos uma proposição. 

Há dois quantificadores possíveis: o <b>quantificador universal</b>, representado lexicalmente como "para todo", "qualquer que seja", etc. e graficamente pelo símbolo $\forall$ e o <b>quantificador existencial</b>, representado pelas palavras "alguns", "há", "existe" e pelo símbolo $\exists$. 

Como exemplo de proposição formada seguindo estas normas, podemos citar aquela formada pela união da função proposicional "Todo $A$ tem propriedade $B$" com um termo $x$ qualquer de $\Omega$ formando "Qualquer $x$ que goze da propriedade $A$ também goza da propriedade $B$". Simbolicamente, representamos esta construção por $\forall x (Ax \rightarrow Bx)$. 

Com efeito, no contexto do cálculo proposicional, uma fórmula bem formada possui as seguintes características: 

1. Um predicado $P$ seguido de um termo $x$ é uma fórmula bem formada simbolizada por $Px$;
2. Se $Px$ é uma fórmula bem formada, então $\lnot Px$ também é uma fórmula bem formada; 
3. Se $Px$ e $Qx$ são fórmulas bem formadas, então $Px \land Qx$, $Px \lor Qx$, $Px \rightarrow Qx$ e $Px \leftrightarrow Qx$ também são fórmulas bem formadas; 
4. Se $Px$ é uma fórmula bem formada, então $\forall x(Px)$ e $\exists x(Px)$ também são fórmulas bem formadas. 

# Validando argumentos com quantificadores

Esta seção será uma expansão de tudo que foi dito anteriormente sobre a validação de argumentos como consequência da consideração destes com quantificadores. 

Ao analisar a validade de um argumento que possui quantificadores, teremos que não só trabalhar com proposições, mas também com os próprios quantificadores. Consequentemente, se faz necessário ter em mente que, dado um predicado $\alpha$ associado aos termos $x$ de um conjunto $\Omega$, $\lnot \exists x (\alpha x)$ é equivalente a $\forall x \lnot (\alpha x)$ e $\lnot \forall x (\alpha x)$ é equivalente a $\exists x \lnot (\alpha x)$. 

<!--TODO: ADICIONAR EXEMPLOS-->

# Referências

1. BISPO, C. A. F.; CASTANHEIRA, L. B.; FILHO, O. M. S. <i>Introdução à Lógica Matemática</i>. São Paulo: Cengage Learning. 2011.
2. FILHO, D. C. M. <i>Um Convite à Matemática</i>. Rio de Janeiro: Sociedade Brasileira de Matemática. Coleção do Professor de Matemática.  

[^1]: Entre hipóteses levantadas sobre as mesmas evidências, é mais racional acreditar naquela que requer o menor número de suposições para que seja válida. Parcimônia vem do latim <i>parcimonia</i>, sendo sinônima de moderação ou frugalidade. 