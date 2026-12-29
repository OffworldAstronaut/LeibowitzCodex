# Princípios de Lógica

# Introdução

Construir uma definição completa da lógica é uma tarefa hercúlea e sem solução até o momento. Numa visão inicial, podemos definir a lógica (do grego <i>logos</i>, "estudo", "palavra", "sentido") como a ciência que se preocupa com a <b>validade</b> (corretude) dos argumentos. 

Linguisticamente, um <b>argumento</b> é uma parte do discurso (seja ele falado ou escrito) que organiza um conjunto formado por sentenças denominadas <b>premissas</b> e uma sentença denominada <b>conclusão</b>. Assim, estudamos sua validade perante sua estrutura mas não em relação ao conteúdo. 

Neste documento iremos nos preocupar com a chamada <b>lógica formal</b>, que pode ser compreendida simultaneamente como um sistema de regras, um conjunto de leis e uma estrutura linguística perante os argumentos. Essas três visões foram desenvolvidas ao longo do tempo desde o século IV a.C até os dias atuais. 

A história ocidental da lógica inicia-se na Grécia Antiga com Aristóteles (384 a.C — 322 a.C) e seu <i>Organon</i>, uma coleção de tratados lógicos reunida postumamente. A influência titânica da lógica aristotélica ofuscou ao longo do tempo outros corpos de pensamento como a lógica dos megáricos e estóicos. 

Pertencendo ao conjunto do <i>Trivium</i> — as três básicas artes liberais clássicas — juntamente com a gramática e a retórica, a lógica foi um pilar da educação medieval. A este período pertencem grandes nomes como Pedro Abelardo (1079 — 1142) e William de Ockham (1285 — 1347), lembrado pelo princípio filosófico que leva seu nome — a navalha de Ockham ou princípio da parcimônia.[^1]

Do fim da Idade Média ao início do século XIX, a lógica foi marcada pelo contínuo desenvolvimento a partir de suas bases aristotélicas porém com o acréscimo de outras abordagens ou interpretações. Neste período destacam-se as contribuições de René Descartes (1596 — 1650), Gottfried Liebniz (1646 — 1716) e os clérigos jansenistas Antoine Arnauld (1612 — 1694) e Pierre Nicole (1625 — 1695). O tratado <i>La Logique ou: L'Art de Penser</i> (do francês, "A Lógica ou: a Arte de Pensar") foi publicado anonimamente em 1662: de enorme sucesso, permaneceu como um dos livros-texto mais usados da área até o século XX. 

A lógica do século XIX em diante adquiriu progressivamente um caráter matemático e, principalmente, simbólico: passou-se a utilizar símbolos organizados de acordo com uma sintaxe própria para transmitir um certo significado (semântica). Assim, a lógica passa a vestir uma roupagem linguística. 

Com efeito, a influência matemática sobre a lǵoica não limitou-se a sua formalização, mas também estendeu seus braços sobre outros conceitos à partir dos trabalhos de Lobachevsky (1792 — 1856), Bolyai (1802 — 1860), Gauss (1777 — 1855), Cantor (1845 — 1918), Turing (1912 — 1954), Gödel (1906 — 1978), Russell (1872 — 1970), Whitehead (1861 — 1947), Tarski (1901 — 1983), da Costa (1929 — 2024) e tantos outros. 

<blockquote>
  <p>Todos os homens são mortais. Sócrates era mortal. Logo todos os homens são Sócrates.</p>
  <cite>Woody Allen</cite>
</blockquote>

# Cálculo proposicional 

O cálculo proposicional estuda a validade de argumentos apresentados numa linguagem própria. Trabalhamos com ferramentas como tabelas-verdade, tautologias e métodos dedutivos. A linguagem da lógica proposicional pode ser analizada por um aspecto sintático ou semântico. 

Sintaticamente observamos os símbolos usufruídos e as regras de formação das estruturas e deduções de validade. Semanticamente, definimos as propriedades <i>verdadeiro</i> e <i>falso</i>. O sistema formal do cálculo proposicional possui ampla utilização científica em razão de sua precisão. 

## Proposições e conectivos

Definimos <b>proposições</b> como sentenças <i>declarativas</i> que permitem a atribuição de um valor verdade (isto é, verdade e falsidade). Simbolicamente, fazemos uso das letras maiúsculas do alfabeto latino para representar proposições

Estes objetos básicos, em nosso contexto, obedecem aos <i>princípios da lógica clássica</i>. São eles: <b>identidade</b> (toda proposição é idêntica a si mesma); <b>não-contradição</b> (uma proposição não pode ser verdadeira e falsa simultaneamente) e <b>terceiro excluído</b> (toda proposição é verdadeira ou falsa, não havendo outra possibilidade). 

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

Caso duas proposições $A$ e $B$ estejam organizadas da forma "Se $A$, então $B$", estamos formam uma <b>condicional</b>. Neste arranjo, $A$ é a proposição <b>antecedente</b> e $B$ a <b>consequente</b>. Representamos a condicional pela flecha $\to$ de forma que "Se $A$, então $B$" torna-se $A \to B$. 

$$
\begin{align*}
    &C:\text{ Amanhã choverá} \\
    &F:\text{ A calçada ficará molhada} \\ 
    &C \to F: \text{ Se amanhã choverá, então a calçada ficará molhada}
\end{align*}
$$

Uma <b>bicondicional</b> é formada por proposições $A$ e $B$ na forma "$A$ se, e somente se, $B$". Representada pela dupla flecha $\leftrightarrow$, pode ser compreendida como a conjunção de duas condicionais, isto é, $A \leftrightarrow B$ é equivalente a escrever $(A \to B) \land (B \to A)$. 

$$
\begin{align*}
    &A:\text{ Dois é um número primo} \\
    &B:\text{ Dois não possui outros divisores além de um e ele próprio} \\ 
    &A \leftrightarrow B: \text{ Dois é um número primo se, e somente se, dois não possui outros divisores além de um e ele próprio}
\end{align*}
$$

Por fim, a <b>negação</b> não relaciona duas proposições, mas sim nega a afirmação da proposição que sofre seu efeito. Em razão disso, é classificada como um conectivo unário, em contrário dos demais que são conectivos <b>binários</b>. Representamos-a pelo símbolo $\lnot$. Caso $A$ seja verdadeira, $\lnot A$ é falsa e vice-versa. 

$$
\begin{align*}
    &P:\text{ Eu gosto de macarrão} \\
    &\lnot P: \text{ Não é verdade que eu gosto de macarrão}
\end{align*}
$$

Damos o nome <b>formalização</b> ao processo de tradução de proposições (relacionadas) para a linguagem formal que estamos estudando. Como visto anteriormente, nos servimos de letras latinas capitais, os símbolos associados a cada conectivo e os parênteses. Além disso, cada parêntese aberto deve ser fechado; os mais internos possuem maior prioridade na avaliação lógica. Quanto aos conectivos, sua disposição, em ordem decrescente de prioridade, é: $\lnot$; $\land$; $\lor$; $\to$ e $\leftrightarrow$. As proposições formalizadas são chamadas <b>fórmulas bem formadas</b>. 

<aside>

Algo de se ter em mente e que possui considerável utilidade é a percepção de que a linguagem da lógica proposicional pode ser analisada por meio da linguagem de <a href="/books/scholarium/princmath/sets.html" target="_blank">conjuntos</a> matemáticos. Por exemplo, o conectivo <b>e</b> possui o mesmo efeito de uma operação de <b>intersecção</b>. 

</aside>

# Tabelas-verdade 

Utilizamos <b>tabelas-verdade</b> para analisar o valor verdade de uma proposição composta ao representar todas as possibilidades, começando das proposições simples. Dessa foram, cada linha é uma possibilidade enquanto cada coluna é uma proposição, organizadas da esquerda para a direita em ordem crescente de complexidade e decrescente de prioridade (cf. seção anterior). 

O valor lógico de uma proposição composta depende unicamente do valor verdade das composições simples que a compõem. Uma conjunção será verdadeira apenas se ambas as proposições forem verdadeiras. Uma disjunção inclusiva será verdadeira se pelo menos uma das proposições o forem. Uma disjunção exclusiva, por outro lado, será falsa se ambas as proposições forem verdadeiras. Uma condicional será falsa apenas no caso em que a proposição antecedente for falsa e a consequente for verdadeira. Uma bicondicional será verdadeira se as proposições simples possuírem o mesmo valor verdade. 

Abaixo estão, como exemplo, algumas tabelas verdade para algumas proposições compostas. A primeira, a seguir, ilustra todas as regras de valor verdade das relações básicas conforme descritas no parágrafo anterior. 

| $P$ | $Q$ | $P \land Q$ | $P \lor Q$ | $P \oplus Q$ | $P \to Q$ | $P \leftrightarrow Q$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| V | V | V | V | F | V | V |
| V | F | F | V | V | F | F |
| F | V | F | V | V | V | F |
| F | F | F | F | F | V | V |

| $P$ | $Q$ | $\lnot P$ | $P \to Q$ | $\lnot P \to Q$ | $(P \to Q) \lor (\lnot P \to Q)$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| V | V | F | V | V | V |
| V | F | F | F | V | V |
| F | V | V | V | V | V |
| F | F | V | V | F | V |

| $P$ | $Q$ | $\lnot P$ | $P \oplus Q$ | $\lnot P \oplus Q$ | $(P \oplus Q) \to (\lnot P \oplus Q)$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| V | V | F | F | V | V |
| V | F | F | V | F | F |
| F | V | V | V | F | F |
| F | F | V | F | V | V |

## Tautologias, contradições e contingências

Ao analisar proposições compostas, com o auxílio da tabela-verdade, podemos classificar estas em tautológicas, contraditórias ou contingências.

Proposições <b>tautológicas</b> (do grego <i>tautos</i>, "o mesmo") são sempre verdadeiras[^2], independentemente dos valores-verdade de suas proposições simples, enquanto proposições <b>contraditórias</b> são sempre falsas nas mesmas condições. Uma proposição <b>contingente</b>, por outro lado, pode ser verdadeira ou falsa a depender dos valores-verdade das proposições simples que a compõem. É o caso mais geral. 

| $P$ | $Q$ | $R$ | $P \to Q$ | $Q \to R$ | $P \to R$ | $(P \to Q) \land (Q \to R)$ | $[(P \to Q) \land (Q \to R)] \to (P \to R)$ |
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

| $P$ | $Q$ | $\lnot P$ | $P \land Q$ | $\lnot P \lor Q$ | $(P \land Q) \to (\lnot P \lor Q)$ |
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
| Distribuição (DIS) | $[P \to (Q \land R)] \leftrightarrow [(P \to Q) \land (P \to R)]$ |
| Distribuição (DIS) | $[P \to (Q \lor R)] \leftrightarrow [(P \to Q) \lor (P \to R)]$ |
| Lei de De Morgan (MOR) | $\lnot(P \lor Q) \leftrightarrow (\lnot P \land \lnot Q)$ |
| Lei de De Morgan (MOR) | $\lnot(P \land Q) \leftrightarrow (\lnot P \lor \lnot Q)$ |
| Dupla negação (D.N.) | $\lnot(\lnot P) \leftrightarrow P$ |
| Equivalência material (E.M.) | $(P \leftrightarrow Q) \leftrightarrow [(P \to Q) \land (Q \to P)]$ |
| Equivalência material (E.M.) | $(P \leftrightarrow Q) \leftrightarrow [(P \land Q) \lor (\lnot P \land \lnot Q)]$ |
| Implicação material (I.M.) | $(P \to Q) \leftrightarrow (\lnot P \lor Q)$ |
| Negação da implicação material (N.I.M.) | $\lnot(P \to Q) \leftrightarrow (P \land \lnot Q)$ |
| Transposição (TRA) | $(P \to Q) \leftrightarrow (\lnot Q \to \lnot P)$ |
| Importação/Exportação (I.E.) | $[(P \land Q) \to R] \leftrightarrow [P \to (Q \to R)]$ |
| Absurdo (ABD) | $[P \to (Q \land \lnot Q)] \leftrightarrow \lnot P$ |

### Implicações tautológicas

| Nome | Modo |
|:---|:---:|
| Adição (ADI) | $P \to (P \lor Q)$ |
| Simplificação (SIM) | $(P \land Q) \to P$ |
| Simplificação (SIM) | $(P \land Q) \to Q$ |
| Conjunção (CON) | $(P \land Q) \to (P \land Q)$ |
| Conjunção (CON) | $(P \land Q) \to (Q \land P)$ |
| Absorção (ABS) | $(P \to Q) \to [P \to (P \land Q)]$ |
| Modus ponens (M.P.) | $[(P \to Q) \land P] \to Q$ |
| Modus tollens (M.T.) | $[(P \to Q) \land \lnot Q] \to \lnot P$ |
| Dilema construtivo (D.C.) | $[(P \to Q) \land (R \to S) \land (P \lor R)] \to (Q \lor S)$ |
| Dilema destrutivo (D.D.) | $[(P \to Q) \land (R \to S) \land (\lnot Q \lor \lnot S)] \to (\lnot P \lor \lnot R)$ |
| Silogismo disjuntivo (S.D.) | $[(P \lor Q) \land \lnot P] \to Q$ |
| Silogismo disjuntivo (S.D.) | $[(P \lor Q) \land \lnot Q] \to P$ |
| Silogismo hipotético (S.H.) | $[(P \to Q) \land (Q \to R)] \to (P \to R)$ |
| Exportação (EXP) | $[(P \land Q) \to R] \to (P \to (Q \to R))$ |
| Importação (IMP) | $(P \to (Q \to R)) \to [(P \land Q) \to R]$ |

### Outras tautologias

| Nome | Modo |
|:---|:---:|
| Princípio da identidade | $P \leftrightarrow P$ |
| Princípio da não contradição | $\lnot(P \land \lnot P)$ |
| Princípio do terceiro excluído | $P \lor \lnot P$ |

# Dedução formal 

Podemos iniciar esta seção revisitando o conceito de <b>argumento</b>, introduzido no início deste manuscrito. Neste nosso novo contexto, mais desenvolvido, podemos compreender um argumento como um conjunto de proposições em que uma delas (denominada conclusão) é consequência das outras (denominadas premissas). 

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

que é equivalente a escrever $P_1 \land P_2 \land P_3 \land \dots \land P_{n-1} \to C$. 

Por exemplo, considere o seguinte argumento: "Alguém é político. Quem é político, faz promessas. Quem faz promessas, mente. Portanto, alguém mente". Simbolizando as proposições "Alguém é político", "Alguém faz promessas" e "Alguém mente" por, respectivamente, $A$, $P$ e $M$, o argumento possui a forma: 

$$
\begin{array}{rll}
    1. & A \to P \\
    2. & P \to M \\
    \hline
    n. & \therefore A \to M
\end{array}
$$

Dizemos que um argumento é <b>válido</b> quando é impossível a falsidade de $C$ dado que $P_1, \dots, P_{n-1}$ sejam verdadeiras. Isto é, o argumento deverá ser uma implicação tautológica. Nesse caso, escrevemos $P_1, P_2, \dots, P_{n-1} \vdash C$, com o símbolo $\vdash$ chamado <b>traço de asserção</b>. 

Um argumento é dito <b>inválido</b> quando existe o caso em que todas as suas premissas são verdadeiras e a sua conclusão é falsa. 

Para deduzir conclusões com base nas premissas pelo que denominamos <b>prova direta</b>, seguimos as seguintes orientações: 

1. Introduzir premissas mediante o uso de equivalência tautológicas, de implicações tautológicas ou do <i>teorema da dedução</i>; 
2. Cada nova premissa introduzida deve indicar, à sua direita, a tautologia e o número de linhas por ela utilizada; 
3. Utilizar a regra 1 para chegar à conclusão. 

Como exemplo, considere o seguinte argumento: "Iremos ao baile ou andaremos pela rua. Não fomos ao baile. Portanto, andamos pela rua". Simbolicamente, este estaria representado por 

$$
\begin{array}{rll}
    1. & B \lor R \\
    2. & \lnot B \\
    \hline
    3. & \therefore R
\end{array}
$$

Para verificar a validade do argumento, podemos aplicar o silogismo disjuntivo (S.D.) nas premissas 1 e 2 produzindo uma nova premissa, 4.

$$
\begin{array}{rll}
    1. & B \lor R \\
    2. & \lnot B \\
    \hline
    3. & \therefore R \\ 
    4. & R & \text{(1.2. S.D.)}
\end{array}
$$

Como a nova premissa deduzida é idêntica à conclusão, o argumento é provado válido.

O <b>teorema da dedução</b> foi estabelecido de forma independente duas vezes: a primeira por Jacques Herbrand (1908 — 1931) em 1930 e a segunda por Alfred Tarski em 1936. A base deste importante teorema está na constatação de que os argumentos 

$$
\begin{align}
    A_1 \land A_2 \land \dots \land A_{n-1} \to (B \to C) \\ 
    A_1 \land A_2 \land \dots \land A_{n-1} \land B \to C
\end{align}
$$

são tautologicamente equivalentes pela equivalência tautológica de importação-exportação. Isto é, se $(1)$ for válido, $(2)$ também deve o ser.

<aside>

<b>Teorema (da dedução)</b> — Seja $\Gamma = \{A_1, A_2, \dots, A_{n-1}\}$ um conjunto de premissas de um dado argumento. Além disso, seja $B$ uma premissa adicional. Se a conclusão $C$ é consequência de $\Gamma$ e $B$, então $B \to C$ é consequência de $\Gamma$, ou ainda, se $\Gamma, B \vdash C$, então $\Gamma \vdash B \to C$. 

</aside>

Também é possível provar a validade de um argumento de forma indireta. É o caso da prova de <b>redução ao absurdo</b> (do latim <i>reductio ad absurdum</i>). A essência da prova está em adicionar uma nova premissa $\lnot \phi$ que seja a negação da conclusão $\phi$. Caso seja possível deduzir uma contradição a partir do conjunto resultante de premissas, podemos concluir que $\phi$ é uma consequência lógica das premissas originais.

Este método é amplamente utilizado em demonstrações matemáticas, sendo um exemplo clássico a prova da irracionalidade da raiz quadrada de dois.

<aside>

<b>Teorema</b> — A raiz quadrada de dois é irracional.

</aside>

<aside>

<b>Demonstração</b> — Suponha que a raiz quadrada de dois é racional. Sendo isto verdade, é válido que existem $p,q \in \mathbb{Z}$ (com $q \neq 0$) tais que 

$$
\sqrt{2} = \dfrac{p}{q}
$$

é uma fração irredutível. Pela álgebra, obtemos a relação 

$$
\begin{align}
    2q^2 = p^2
\end{align}
$$

que indica que o número $p^2$ é par. Pelo lema de Euclides, temos que $p$ é par. Como $p$ é par, este pode ser escrito como $p = 2k$ e, consequentemente, $p^2 = 4k^2$. Pela relação $(3)$, temos que $2q^2 = 4k^2$ ou $q^2 = 2k^2$ com $k \in \mathbb{Z}$. Pelo lema de Euclides, $q$ também deve ser par. Ora, isto contradiz nossa hipótese inicial que $p/q$ é uma fração irredutível. Portanto, a raiz de dois é irracional. 

</aside>

Como formalizar esta demonstração logicamente a partir do que vimos até agora? Eis uma possível maneira:

$$
\begin{array}{rll}
    1. & \sqrt{2}\in\mathbb{Q} & \text{(Hipótese)} \\
    2. & \sqrt{2}=\dfrac{p}{q} & \text{(1. Def. de racional)} \\
    3. & \gcd(p,q)=1 & \text{(Fração irredutível)} \\
    4. & p^2=2q^2 & \text{(2. Álgebra)} \\
    5. & 2\mid p^2 & \text{(4. Divisibilidade)} \\
    6. & 2\mid p & \text{(5. Lema de Euclides)} \\
    7. & p=2k & \text{(6. Divisibilidade)} \\
    8. & 4k^2=2q^2 & \text{(4, 7. Substituição)} \\
    9. & q^2=2k^2 & \text{(8. Álgebra)} \\
    10. & 2\mid q^2 & \text{(9. Divisibilidade)} \\
    11. & 2\mid q & \text{(10. Lema de Euclides)} \\
    12. & (2\mid p)\land(2\mid q) & \text{(6, 11. CON)} \\
    13. & \gcd(p,q)\neq1 & \text{(12. Divisor comum)} \\
    14. & \bot & \text{(3, 13. Contradição)} \\
    \hline
    15. & \therefore\sqrt{2}\notin\mathbb{Q} & \text{(1--14. ABD)}
\end{array}
$$

Note que o símbolo $\bot$ significa <b>falsidade</b> em razão da contradição entre as premissas 3 e 13. 

Da mesma forma que podemos demonstrar a validade de um argumento, podemos demonstrar sua <b>invalidade</b>. Isso pode ser feito tanto pela análise de sua tabela-verdade (o que pode se tornar rapidamente impraticável) quanto pela busca de uma atribuição de valores-verdade às proposições de modo que todas as premissas sejam verdadeiras e a conclusão seja falsa (método da atribuição de valores).

Como exemplo da demonstração de invalidade pelo método da atribuição de valores, podemos citar a prova da invalidade do argumento a seguir:

$$
\begin{array}{rll}
    1. & A \to B \\
    2. & C \to D \\
    3. & A \lor D \\ 
    \hline
    4. & \therefore B \lor C
\end{array}
$$

Perceba que para que $B \lor C$ seja falsa, $B$ deverá ser falsa e $C$ deverá ser falsa. Além disso, para que a primeira premissa seja verdadeira, $A$ deverá ser falsa. Além disso, para que a terceira premissa seja verdadeira, $D$ deverá ser verdadeira (o valor verdade de $D$ na segunda premissa é irrelevante).

Assim, conseguimos mostrar que existe uma maneira de que a conclusão seja falsa enquanto todas as premissas sejam verdadeiras. Mostramos a invalidade do argumento por um contraexemplo (método da atribuição de valores). 

Podemos, ainda, verificar tanto a validade quanto a invalidade de um argumento por meio de um método sistemático denominado <b>árvore de refutação</b>, também conhecido como método dos <i>tableaux semânticos</i>.

## Árvore de refutação

<span title="Esta seção ainda é muito difícil de ler..."><b>Árvores de refutação</b> são...</span>

# Cálculo de predicados

Enquanto o cálculo proposicional concentra-se no estudo da composição das proposições simples em argumentos, o cálculo de predicados (ou, alternativamente, <b>cálculo funcional</b>) volta para a análise da estrutura de uma proposição simples. 

Dada uma proposição simples qualquer, esta pode ser dividida em duas componentes: o <b>termo</b> e o <b>predicado</b>. Podemos compreender o primeiro como o sujeito da sentença e o último como a declaração a respeito do sujeito.

Convencionalmente, indicamos o predicado por uma letra latina maiúscula e o termo por uma letra latina minúscula. Na notação usual, a proposição é representada por um dígrafo em que o predicado vem primeiro em relação ao termo. Por exemplo, a proposição "Eu sou brasileiro" pode ser simbolizada pelo dígrafo $Be$, em que $B$ é o predicado "é brasileiro" e $e$ é o sujeito, "eu". 

Dado um conjunto de termos $\Omega$, definimos uma <b>função proposicional</b> em $\Omega$ como um predicado $P$, associado a um termo $x$ genérico, que não pode ser qualificado como verdadeiro ou falso por si só. Essa classificação só pode ser realizada quando $x$ for <b>pelo menos um</b> ou <b>todos</b> os elementos de $\Omega$.

Essa verificação nos leva ao conceito de <b>quantificadores</b>. Os quantificadores são definidos como operadores lógicos que restringem às funçẽs proposicionais. Dessa forma, quando unimos um quantificador a uma função proposicional obtemos uma proposição. 

Há dois quantificadores possíveis: o <b>quantificador universal</b>, representado lexicalmente como "para todo", "qualquer que seja", etc. e graficamente pelo símbolo $\forall$ e o <b>quantificador existencial</b>, representado pelas palavras "alguns", "há", "existe" e pelo símbolo $\exists$. 

Como exemplo de proposição formada seguindo estas normas, podemos citar aquela formada pela união da função proposicional "Todo $A$ tem propriedade $B$" com um termo $x$ qualquer de $\Omega$ formando "Qualquer $x$ que goze da propriedade $A$ também goza da propriedade $B$". Simbolicamente, representamos esta construção por $\forall x (Ax \to Bx)$. 

Com efeito, no contexto do cálculo proposicional, uma fórmula bem formada possui as seguintes características: 

1. Um predicado $P$ seguido de um termo $x$ é uma fórmula bem formada simbolizada por $Px$;
2. Se $Px$ é uma fórmula bem formada, então $\lnot Px$ também é uma fórmula bem formada; 
3. Se $Px$ e $Qx$ são fórmulas bem formadas, então $Px \land Qx$, $Px \lor Qx$, $Px \to Qx$ e $Px \leftrightarrow Qx$ também são fórmulas bem formadas; 
4. Se $Px$ é uma fórmula bem formada, então $\forall x(Px)$ e $\exists x(Px)$ também são fórmulas bem formadas. 

# Validando argumentos com quantificadores

Esta seção será uma expansão de tudo que foi dito anteriormente sobre a validação de argumentos como consequência da consideração destes com quantificadores. 

Ao analisar a validade de um argumento que possui quantificadores, teremos que não só trabalhar com proposições, mas também com os próprios quantificadores. Consequentemente, se faz necessário ter em mente que, dado um predicado $\alpha$ associado aos termos $x$ de um conjunto $\Omega$, $\lnot \exists x (\alpha x)$ é equivalente a $\forall x \lnot (\alpha x)$ e $\lnot \forall x (\alpha x)$ é equivalente a $\exists x \lnot (\alpha x)$. 

Com efeito, para validar argumentos com quantificadores deve-se acrescentar quatro novas identidades lógicas além das tautologias que conhecemos e foram exaustivamente listadas nas tabelas anteriores. Dessa forma, dados um conjunto $\Omega$ de termos e um predicado $\alpha$ qualquer, é correto afirmar: 

1. Se existe um termo associado ao predicado $\alpha$, podemos afirmar que este é um termo específico $c$. Simbolicamente, isto é traduzido pela <b>exemplificação existencial</b> (E.E.): 

$$
\begin{array}{rll}
    & \exists x (\alpha x) \\
    \hline
    & \therefore \alpha c 
\end{array}
$$

2. Se todos os termos estão associados a um predicado $\alpha$, podemos associá-lo a um termo $c$ qualquer. Simbolicamente, esta é a <b>exemplificação universal</b> (E.U.): 

$$
\begin{array}{rll}
    & \forall x (\alpha x) \\
    \hline
    & \therefore \alpha c 
\end{array}
$$

3. Se um termo $c$ está associado a $\alpha$, então existe um termo associado a $\alpha$. Esta é a <b>generalização existencial</b> (G.E.): 

$$
\begin{array}{rll}
    & \alpha c \\
    \hline
    &\therefore \exists x (\alpha x) 
\end{array}
$$

4. Se o termo $c$ associado a $\alpha$ pode ser qualquer um, então qualquer termo associa-se a $\alpha$. Simbolicamente, esta é a <b>generalização universal</b> (G.U.): 

$$
\begin{array}{rll}
    & \alpha c \\
    \hline
    & \therefore \forall x(\alpha x)
\end{array}
$$

Por exemplo, considere o argumento a seguir: "Todos os jogadores são atletas. Todos os atletas sofrem contusões. Portanto, todos os jogadores sofrem contusões". 

Formalizando-o na notação adequada, obtemos: 

$$
\begin{array}{rll}
    1. & \forall x (Jx \to Ax) \\
    2. & \forall x (Ax \to Cx) \\
    \hline
    3. & \therefore \forall x (Jx \to Cx) \\ 
\end{array}
$$

Podemos aplicar a exemplificação universal em ambas as premissas. Logo em seguida, a implicação tautológica do silogismo hipotético (S.H.) e, finalmente, a generalização universal garantem a validade do argumento. 

Eis a demonstração de forma completa: 

$$
\begin{array}{rll}
    1. & \forall x (Jx \to Ax) \\
    2. & \forall x (Ax \to Cx) \\
    \hline
    3. & \therefore \forall x (Jx \to Cx) \\ 
    4. & Jc \to Ac & \text{(1. E.U.)} \\ 
    5. & Ac \to Cc & \text{(2. E.U.)} \\ 
    6. & Jc \to Cc  & \text{(4.5. S.H.)} \\ 
    7. & \forall x (Jx \to Cx) & \text{(6. G.U.)}
\end{array}
$$

Como fizemos anteriormente, a formação de uma premissa idêntica à conclusão garante a validade do argumento.

# Referências

1. BISPO, C. A. F.; CASTANHEIRA, L. B.; FILHO, O. M. S. <i>Introdução à Lógica Matemática</i>. São Paulo: Cengage Learning. 2011.
2. FILHO, D. C. M. <i>Um Convite à Matemática</i>. Rio de Janeiro: Sociedade Brasileira de Matemática. Coleção do Professor de Matemática.  

[^1]: Entre hipóteses levantadas sobre as mesmas evidências, é mais racional acreditar naquela que requer o menor número de suposições para que seja válida. Parcimônia vem do latim <i>parcimonia</i>, sendo sinônima de moderação ou frugalidade. 

[^2]: Isto fica muito claro pela visualização de conjuntos ou pela noção linguística de <i>equivalência</i>. Uma tautologia é sempre verdadeira pelo fato de ambas as expressões ao redor da dupla flecha significam a mesma coisa, mas escritas de maneiras diferentes.