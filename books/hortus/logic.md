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

# Referências

1. BISPO, C. A. F.; CASTANHEIRA, L. B.; FILHO, O. M. S. <i>Introdução à Lógica Matemática</i>. São Paulo: Cengage Learning. 2011.
2. FILHO, D. C. M. <i>Um Convite à Matemática</i>. Rio de Janeiro: Sociedade Brasileira de Matemática. Coleção do Professor de Matemática.  

[^1]: Entre hipóteses levantadas sobre as mesmas evidências, é mais racional acreditar naquela que requer o menor número de suposições para que seja válida. Parcimônia vem do latim <i>parcimonia</i>, sendo sinônima de moderação ou frugalidade. 