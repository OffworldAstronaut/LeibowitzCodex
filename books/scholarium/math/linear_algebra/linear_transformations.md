# Transformações Lineares 

# Introdução 

Da mesma forma que, ao estudar conjuntos logo nos preocupamos com as relações especiais entre eles denominadas <b>funções</b>, ao estudar espaços vetoriais (que também são conjuntos) logo nos preocupamos com as relações especiais entre eles chamadas <b>transformações lineares</b>. 

Embora este manuscrito tenha seu início nos conhecimentos básicos, é interessante e recomendado para o leitor estar familiarizado com conjuntos, funções, espaços vetoriais e matrizes antes de prosseguir. Esperamos transmitir o essencial sobre o tema nas linhas seguintes.

# Pré-requisitos 

- <a href="/books/scholarium/princmath/sets.html" target="_blank">Conjuntos</a>; 
- Funções;
- <a href="/books/scholarium/math/linear_algebra/matrices.html" target="_blank">Matrizes</a>;
- <a href="/books/scholarium/math/linear_algebra/vector_spaces.html" target="_blank">Espaços vetoriais</a>;

# Funções

Antes de definirmos o que são transformações lineares, talvez seja interessante revisitar algumas definições importantes sobre <b>funções</b>. 

<aside class="definition" data-title="Função">

Dados dois conjuntos $U$ e $V$, dizemos que $F: U \to V$ é uma <b>função</b> (ou <b>aplicação</b>) se existe um único elemento de $V$ correspondente para cada elemento de $U$, com essa relação sendo $F$. Aos elementos $v \in V$ associados a um certo $u \in U$, estes podem ser escritos pela notação $F(u)$. 

Nessas condições, chamamos os conjuntos $U$ e $V$ de <b>domínio</b> e <b>contradomínio</b> de $F$, respectivamente. Ao subconjunto de $V$ formado por todos os $F(u)$ dá-se o nome <b>imagem</b> de $F$, geralmente denotada por $\Im(F)$. 

</aside>

As funções podem ser classificadas entre <b>injetoras</b>, <b>sobrejetoras</b> e <b>bijetoras</b>. 

<aside class="definition" data-title="Injetividade, sobrejetividade e bijetividade">

Dizemos que uma função é injetora se $\forall u_1, u_2 \in U, F(u_1) = F(u_2) \implies u_1 = u_2$. Isto é, uma função $F$ é injetora se, para qualquer elemento escolhido no domínio, há um elemento único correspondente no conjunto imagem. 

Uma função é classificada como <b>sobrejetora</b> se, e somente se, $\Im(F) = V$. Ou seja, se todo elemento do conjunto imagem de $F$ está contido em $V$ e vice-versa. 

Por fim, uma função é classificada como <b>bijetora</b> se esta é <i>simultaneamente</i> injetora e sobrejetora. 

</aside>

# Transformações lineares

<aside class="definition" data-title="Transformação linear">

Dizemos que uma certa função $F: U \to V$, com $U$ e $V$ sendo espaços vetoriais, é uma <b>transformação linear</b> de $U$ em $V$ se vale 

$$
\begin{align*}
    F(\alpha u) &= \alpha F(u), \forall u \in U, \alpha \in \mathbb{R} \\ 
    F(u_1 + u_2) &= F(u_1) + F(u_2), \forall u_1, u_2 \in U
\end{align*}
$$

Em especial, quando $U = V$, esta função recebe o nome de <b>operador linear</b>.

</aside>

Desta definição e das noções anteriores sobre espaços vetoriais decorrem algumas propriedades. 

<aside class="proposition" data-title="Propriedades de transformações lineares">

Dada uma transformação linear qualquer, é válido que:

$$
\begin{align*}
    F(0) &= 0 \\ 
    F(-u) &= -F(u), \forall u \in U \\ 
    F(u_1 - u_2) &= F(u_1) - F(u_2), \forall u_1, u_2 \in U \\ 
    W \text{ é subespaço de } U &\implies \Im(F) \, (F: W \to V)  \text{ é um subespaço de } V \\
    F\left(\sum_{i = 1}^n a_i u_i\right) &= \sum_{i = 1}^n a_i F(u_1)
\end{align*}
$$

Isto é — da primeira afirmação para a última —, vale que uma transformação linear leva o vetor nulo de um espaço ao vetor nulo de outro espaço; que uma transformação linear de um oposto leva ao oposto da transformação linear do vetor; que a transformação linear da diferença entre dois vetores é a diferença das transformações lineares de cada vetor; que uma transformação linear leva de subespaço em subespaço e que, finalmente, a imagem da combinação linear de $n$ vetores é a combinação linear das imagens de $n$ vetores.

</aside>

<aside class="proof" data-title="Primeira propriedade">

Seja $F: U \to V$ uma transformação linear. Logo, vale que: 

$$
F(0) = F(0 + 0) = F(0)+ F(0) \iff F(0) - F(0) = T(0) \iff T(0) = 0. 
$$

</aside>

<aside class="proof" data-title="Segunda propriedade">

Seja $F: U \to V$ uma transformação linear. Logo, temos: 

$$
\begin{align*}
    F(u + (-u)) &= F(u) + F(-u) = F(\vec{o}_U) \\ 
                &= F(u) + F(-u) = \vec{o}_V \\ 
                &= F(u) = -F(-u) \\ 
                &= F(-u) = -F(u)
\end{align*}
$$

</aside>

<aside class="proof" data-title="Terceira propriedade">

Seja $F: U \to V$ uma transformação linear e $u_1, u_2 \in U$. Logo, vale que: 

$$
F(u_1 - u_2) = F(u + (-u_2)) = F(u_1) + F(-u_2) = F(u_1) - F(u_2)
$$

</aside>

<aside class="proof" data-title="Quarta propriedade">

Mostrar que o conjunto imagem de $F$ é um subespaço de $V$ implica em mostrar que a este conjunto pertence o elemento nulo de $V$, que este é fechado na adição e que este também é fechado no produto por escalar. 

A primeira condição é evidentemente satisfeita pela primeira propriedade. A segunda e a terceira, por outro lado, são consequências diretas das propriedades básicas de transformações lineares. 

</aside>

<aside class="proof" data-title="Quinta propriedade">

Esta propriedade é consequência direta das condições básicas para uma aplicação ser uma transformação linear. 

$$
\begin{align*}
    F\left(\sum_{i=1}^n \alpha_i u_i\right) &= F(\alpha_1 u_1 + \dots + \alpha_n u_n) \\ 
    &= F(\alpha_1 u_1) + \dots + F(\alpha_n u_n) \\ 
    &= \alpha_1 F(u_1) + \dots + \alpha_n F(u_n) \\ 
    &= \sum_{i=1}^n \alpha_i F(u_i)
\end{align*}
$$

</aside>

# Núcleo e imagem

Dados dois espaços vetoriais $U$ e $V$ e uma transformação linear entre eles, definimos o <b>núcleo</b> dessa transformação como o conjunto de todos os elementos $u \in U$ tais que $F(u) = 0$. Em notação de conjuntos, escrevemos 

$$
\ker{F} = \{u \in U | F(u) = 0\}
$$

Desta definição inicial decorre que o núcleo de uma transformação linear é um subespaço vetorial de $U$ e que $F$ é injetora se, e somente se, seu núcleo conter apenas o vetor nulo. Vale mencionar que, além de $\ker{F}$, também é comum denotar o núcleo por $\text{Null}(F)$ ou $\text{N}(F)$.

Um resultado interessante que pode ser extraído é o seguinte:

<aside class="proposition">

Dada uma transformação linear $T: U \to V$, é válido que $\dim{\ker{T}} \le \dim{U}$ e, ao mesmo tempo, é válido que $\dim{\Im(T)} \le \min{\{\dim{U}, \dim{V}\}}$. 

</aside>

Além disso, um outro teorema relaciona o núcleo e a imagem de uma transformação por uma importante equação:

<aside class="theorem" data-title="Teorema do núcleo e da imagem">

Dados dois espaços vetoriais $U$ e $V$ sobre $\mathbb{R}$, ambos com dimensão finita, então, para uma transformação linear qualquer $F: U \to V$, vale 

$$
\dim{U} = \dim{\ker{F}} + \dim{\Im(F)}
$$

</aside>

<aside class="proof" data-title="Conforme Alfredo Vitorino, IMECC">

Considere $B_1 = \{u_1, \dots, u_r\}$ uma base para o núcleo de $F$. Logo, $\dim{\ker{F}}$= r. 

Sabemos que o núcleo de $F$ é um subespaço de $U$. Pelo teorema do completamento, a base $B_1$ pode ser completamente até obtermos uma bse para $U$, $B_2 = \{u_1, \dots, u_r, v_1, \dots, v_s\}$. 

Nosso objetivo agora será mostrar que $B = \{T(v_1), \dots, T(v_s)\}$ é uma base para a imagem de $F$. 

Dado $v \in \Im(F)$, $\exists u \in U | T(u) = v$. O elemento $u$ pode ser escrito como combinação linear dos elementos da base $B_2$ de U: 

$$
u = \alpha _1 u_1 + \dots + \alpha_r u_r + \beta_1 v_1 + \dots + \beta_s v_s 
$$

Como $u_1, \dots, u_r$ pertencem ao núcleo de $F$, temos que $F(u_1) = \dots = F(u_r) = \vec{O}_V$. 

Assim, dado $v \in \Im(F)$, vimos qeu este pode ser escrito como combinação linear dos vetores de $B$, logo, $\Im(F) = [F(v_1), \dots, F(v_s)]$.

Agora, vamos mostrar que $B$ é linearmente independente. Considere a combinação linear nula e sua implicação. 

$$
\beta_1 F(v_1) + \dots + \beta_s F(v_s) = \vec{O}_V \implies F(\beta_1 v_1 + \dots \beta_s v_s) = \vec{O}_V
$$

Logo, vale que $\beta_1v_1 + \dots + \beta_sv_s \in \ker{F}$. Assim, tal emento pode escrito como combinação linear da base do núcleo, $B_1$: 

$$
\beta_1 v_1 + \dots + \beta_s v_s = \alpha_1 u_1 + \dots + \alpha_r v_r \implies \alpha_1 u_1 + \dots + \alpha_r u_r + (-\beta_1)v_1 + \dots + (-\beta_s)v_s = \vec{O}_U
$$

Como $B_2 = \{u_1, \dots, u_r, v_1, \dots, v_s\}$ é linearmente independente, pois é base de $U$, todos os escalares da igualdade anterior são nulos. Logo, $\beta_1 = \dots = \beta_s = 0$ e, portanto, $B$ é linearmente independente. 

Como $B$ é linearmente independente e gera $\Im(F)$, $B$ é uma base de $\Im(F)$. Além disso, como $\dim{\Im(F)} = s$, $\dim{\ker{F}} = r$ e $\dim{U} = r+s$, nossa igualdade está formada. 

$$
\dim{U} = \dim{\ker{F}} + \dim{\Im(F)} = r + s
$$

</aside>

<aside class="corollary">

Sejam $U$ e $V$ espaços vetoriais de mesma dimensão e uma transformação linear $F: U \to V$. São equivalentes as afirmações: $F$ é sobrejetora; $F$ é bijetora; $F$ é injetora; $F$ transforma uma base de $U$ em uma base de $V$. 

</aside>

<aside class="proof">

Queremos primeiro mostrar que se $F$ é sobrejetora, isso implica que $F$ é injetora. 

Se $F$ é sobrejetora, significa que $\dim{\Im}(F) = \dim{V} \iff \dim{\ker{F}} = 0 \iff \ker{F} = \{\vec{O}_U\}$. Além disso, temos que, como o núcleo de $F$ contém apenas o vetor nulo, dados dois vetores quaisquer $u_1, u_2 \in U$: 

$$
\begin{align*}
    F(u_1) = F(u_2) &\implies F(u_1) - F(u_2) = \vec{O}_V \\ 
                    &\implies F(u_1 - u_2) = \vec{O}_V \\ 
                    &\implies u_1 = u_2 \, (\ker{F} = \vec{O}_U)
\end{align*}
$$

Logo, $F$ é injetora. 

O segundo passo é mostrar que se $F$ é injetora, $F$ é bijetora. Logo, demonstrar que $F$ é bijetora, supondo que esta é injetora, significa demonstrar que $F$ é sobrejetora.

Se $F$ é injetora, cada vetor de $\Im{(F)}$ tem uma correspondência única no espaço vetorial $U$. Como o vetor nulo de $U$ deve estar em $\ker{F}$ (pelas propriedades de transformações lineares), temos que apenas o vetor nulo de $U$ está no $\ker{F}$, caso contrário esta não seria injetora. Logo, $\dim{\ker{F}} = 0$ e, pelo teorema do núcleo e da imagem, $\dim{\Im{F}} = \dim{V}$ e $F$ é sobrejetora. Se $F$ é injetora e sobrejetora, $F$ é bijetora. 

O terceiro passo é mostrar que se $F$ é bijetora, $F$ leva uma base de $U$ em uma base de $V$. 

Considere o vetor nulo de $U$ e uma base $B = \{u_1, \dots, u_n\}$ para $U$. É válido que: 

$$
\begin{align*}
    F(\vec{O}_U) &= \vec{O}_V \\ 
    F(\alpha_1 u_1 + \dots + \alpha_n u_n) &= \alpha_1 F(u_1) + \dots + \alpha_n F(u_n) = \vec{O}_V
\end{align*}
$$

Como $B$ é base, temos que $\alpha_1 = \dots = \alpha_n = 0$ e, portanto, o conjunto $B' = \{F(u_1), \dots, F(u_n)\}$ é linearmente independente. Possuindo $n$ vetores, concluimos que $B'$ é base, pois $\dim{V} = n$. 

Por fim, o último passo é mostrar que, se $F$ leva base de $U$ em base de $V$, $F$ deve ser sobrejetora.

Para isso, seja $B = \{u_1, \dots, u_n\}$ base de $U$ e $B' = \{v_1, \dots, v_n\}$ base de $V$. Por hipótese, $F(u_i) = v_i, \forall u_i \in B$. Logo, dado um vetor qualquer $u \in U$, 

$$
F(u) = F(\alpha_1 u_1 + \dots + \alpha_n u_n) = \alpha_1 v_1 + \dots + \alpha_n v_n
$$

Ou seja, a imagem de $F$ possui dimensão $n$. Pelo teorema do completamento, um subespaço de $V$ com a mesma dimensão de $V$ é o próprio $V$. Logo, $\Im{(F)} = V$, $F$ é sobrejetora. 

</aside>

Estes teoremas em conjunto ainda fornecem condições para que determinados subespaços sejam imagens ou núcleos de transformações lineares. Com efeito, se $Z$ for o núcleo de uma transformação linear $T$, temos que 

$$
\dim{U} = \dim{Z} + \dim{\Im(T)} \le \dim{Z} + \dim{V}
$$

assim, a desigualdade 

$$
\dim{U} - \dim{V} \le \dim{Z}
$$

é a única condição necessária para que um subespaço $Z$ seja o núcleo de alguma transformação linear de $U$ em $V$. Podemos resumir essas investigações num terceiro resultado. 

<aside class="proposition">

Sejam $U$ e $V$ espaços vetoriais de dimensão finita. Um subespaço $Z$ de $U$ é o núcleo de uma transformação linear de $U$ em $V$ se, e somente se, $\dim{Z} \ge \dim{U} - \dim{V}$. Além disso, um subespaço $W$ de $V$ é a imagem de uma transformação linear de $U$ em $V$ se, e somente se, $\dim{W} \le \dim{U}$.

</aside>

## Isomorfismo e automorfismo

<aside class="definition" data-title="Isomorfismo">

Um <b>isomorfismo</b> de $U$ em $V$ é uma transformação linear $F: U \to V$ tal que $F$ seja bijetora. Se $F: U \to U$ for bijetora, dizemos que $F$ é um <b>automorfismo</b> em $U$. 

</aside>

Desta definição decorrem duas importantes propriedades. 

<aside class="proposition" data-title="Isomorfismo inverso">

Se $F$ é um isomorfismo de $U$ em $V$, então $F^{-1}: V \to U$ também é um isomorfismo (de $V$ em $U$), denominado <b>isomorfismo inverso</b> de $F$. Além disso, dizemos de $U$ e $V$ são espaços <b>isomorfos</b> entre si. 

</aside>

<aside class="proposition" data-title="Isomorfismo e dimensão">

Dados dois espaços de dimensão finita $U$ e $V$, temos que estes são isomorfos se, e somente se, $\dim{U} = \dim{V}$.

</aside>

# Operações com transformações lineares

Algo interessante é que podemos realizar operações para formar novas transformações lineares. Nesta seção iniciaremos a utilização de $L(U,V)$ para denotador o conjunto de todas as transformações lineares que levam de $U$ em $V$.

<aside class="definition" data-title="Soma de transformações lineares">
Dados $F, G \in L(U,V)$, definimos a <b>soma</b> $F + G$, denotada por $F+G: U \to V$, da forma 

$$
(F+G)(u)=F(u)+G(u), \forall u \in U
$$

</aside>

<aside class="proposition" data-title="Propriedades da adição entre transformações lineares">

A adição entre transformações lineares é comutativa, associativa e possui elemento neutro. Além disso, podemos afirmar a existência da <b>transformação oposta</b> $(-F)$ tal que $F + (-F) = 0$. 

</aside>

<aside class="definition" data-title="Produto por escalar">

O produto $\alpha F: U \to V$, com $\alpha \in \mathbb{R}$, é definido por 

$$
(\alpha F)(u) = \alpha F(u), \forall u \in U
$$

</aside>

<aside class="proposition" data-title="Propriedades do produto entre uma transformação linear e um escalar">

O produto entre uma transformação linear e um escalar goza das propriedades de associatividade, distributividade relativa à adição, distributividade relativa à adição de escalares e a existência de elemento neutro. 

</aside>

<aside class="corollary">

O conjunto $L(U, V)$ é um espaço vetorial sobre $\mathbb{R}$. 

</aside>

<aside class="definition" data-title="Transformação linear composta">

Dada a existência de três espaços vetoriais sobre $\mathbb{R}$ — $U$, $V$ e $W$ — tanto como a existência das transformações lineares $F: U \to V$ e $G: V \to W$, definimos a <b>transformação composta</b> de $F$ e $G$ (denotada por $G \circ F: U \to W$) como 

$$
(G \circ F)(u) = G(F(u)), \forall u \in U
$$

</aside>

<aside class="proposition" data-title="Caso particular em que $U=V=W$">

No caso especial em que $U = V = W$, essa transformação composta se torna uma operação do conjunto $L(U)$, o conjunto de todos os operadores lineares do espaço $U$. Essa operação é associativa, distributiva e admite elemento neutro (chamado <b>operador idêntico</b> ou <b> operador identidade</b>), valendo as relações para todo $H, G, F \in L(U)$:

$$
\begin{align*}
    (H \circ G)\circ F &= H \circ (G \circ F) \\
    H \circ (F + G) &= H \circ F + H \circ G \\ 
    (F+G)\circ H &= F \circ H + G \circ H
\end{align*}
$$

</aside>

# Matriz de uma transformação

Sejam $U$ e $V$ dois espaços vetoriais sobre $\mathbb{R}$ de dimensão finita. Além disso, sejam $B = \{u_1, u_2, \dots, u_n\}$ e $C = \{v_1, v_2, \dots, v_m\}$ bases de $U$ e $V$, respectivamente. 

Note que o vetor genérico $F(u) \in V$ pode ser escrito como $F$ aplicada a uma combinação linear dos vetores de $B$. 

$$
\begin{align*}
    F(u) &= F(\beta_1u_1 + \beta_2u_2 + \dots + \beta_nu_n) \\ 
    \therefore F(u) &= F(\beta_1u_1) + F(\beta_2u_2) + \dots + F(\beta_nu_n) \\ 
    \therefore F(u) &= \beta_1 F(u_1) + \beta_2 F(u_2) + \dots + \beta_n F(u_n)
\end{align*}
$$

Como os vetores $F(u_1), F(u_2), \dots, F(u_n)$ pertencem ao espaço $V$, estes podem ser escritos como combinações lineares dos vetores de $C$. 

$$
\begin{align*}
    F(u_1) &= \alpha_{11} v_1 + \alpha_{12} v_2 + \dots + \alpha_{1m}v_m \\ 
    F(u_2) &= \alpha_{21} v_1 + \alpha_{22} v_2 + \dots + \alpha_{2m}v_m \\ 
    \dots \\ 
    F(u_n) &= \alpha_{n1} v_1 + \alpha_{n2} v_2 + \dots + \alpha_{nm}v_m
\end{align*}
$$

Perceba então que, ao considerarmos o vetor formado pelas coordenadas do vetor $u \in U$ genérico, 

$$
X =
\begin{pmatrix}
    \beta_1 \\ \beta_2 \\ \dots \\ \beta_n 
\end{pmatrix}_{n \times 1}
$$

podemos construir uma matriz 

$$
\begin{pmatrix}
    \alpha_{11} & \alpha_{21} & \dots & \alpha_{n1} \\ 
    \alpha_{12} & \alpha_{22} & \dots & \alpha_{n2} \\ 
    \dots & \dots & \dots & \dots \\ 
    \alpha_{1m} & \alpha_{2m} & \dots & \alpha_{nm}
\end{pmatrix}_{m \times n}
$$

de forma que 

$$
\begin{pmatrix}
    \alpha_{11} & \alpha_{21} & \dots & \alpha_{n1} \\ 
    \alpha_{12} & \alpha_{22} & \dots & \alpha_{n2} \\ 
    \dots & \dots & \dots & \dots \\ 
    \alpha_{1m} & \alpha_{2m} & \dots & \alpha_{nm}
\end{pmatrix}_{m \times n}
\begin{pmatrix}
    \beta_1 \\ \beta_2 \\ \dots \\ \beta_n 
\end{pmatrix}_{n \times 1}
=
\begin{pmatrix}
    \alpha_{11} \beta_1 + \alpha_{21} \beta_2 + \dots + \alpha_{n1} \beta_n \\ 
    \alpha_{12} \beta_1 + \alpha_{22} \beta_2 + \dots + \alpha_{n2} \beta_n \\ 
    \dots \\ 
    \alpha_{1m} \beta_1 + \alpha_{2m} \beta_2 + \dots + \alpha_{nm} \beta_n
\end{pmatrix}
$$

Perceba que a i-ésima linha da matriz no membro direito da equação corresponde à coordenada associada ao i-ésimo vetor de $C$. Isto pode ser verificado fazendo a substituição de $F(u_1), F(u_2), \dots, F(u_n)$ na expressão para $F(u)$, obtendo

$$
\begin{align*}
    F(u) &= \beta_1 F(u_1) + \beta_2 F(u_2) + \dots + \beta_n F(u_n) \\ 
    \therefore F(u) &= \beta_1 (\alpha_{11} v_1 + \alpha_{12} v_2 + \dots + \alpha_{1m} v_m) + \beta_2 (\alpha_{21} v_1 + \alpha_{22} v_2 + \dots + \alpha_{2m} v_m) + \dots + \beta_n(\alpha_{n1} v_1 + \alpha_{n2} v_2 + \dots + \alpha_{nm} v_m) \\ 
    \therefore F(u) &= v_1(\beta_1 \alpha_{11} + \beta_2 \alpha_{21} + \dots + \beta_n \alpha_{n1}) + v_2(\beta_1 \alpha_{12} + \beta_2 \alpha_{22} + \dots + \beta_n \alpha_{n2}) + \dots + v_m(\beta_1 \alpha_{1n} + \beta_2 \alpha_{2m} + \dots + \beta_n \alpha_{nm})
\end{align*}
$$

Perceba que os escalares associados aos vetores $v_1, v_2, \dots, v_m$ são precisamente as linhas da matriz que produzimos. 

Dessa forma, a matriz 

$$
\begin{pmatrix}
    \alpha_{11} & \alpha_{21} & \dots & \alpha_{n1} \\ 
    \alpha_{12} & \alpha_{22} & \dots & \alpha_{n2} \\ 
    \vdots & \vdots & \ddots & \vdots \\ 
    \alpha_{1m} & \alpha_{2m} & \dots & \alpha_{nm}
\end{pmatrix}_{m \times n}
$$

é denominada <b>matriz de $F$ em relação às bases $B$ e $C$</b>, sendo denotada como $(F)_{B,C}$. Por questões de notação, quando $B = C$ podemos omitir uma das bases ou então, quando a base considerada for inambígua pelo contexto, podemos omiti-la da notação totalmente. 

Ao considerarmos um espaço vetorial $U$ de bases $B$ e $C$, verificamos que a matriz do operador idêntico $I \in L(U)$ escreve as coordenadas de um vetor $u$ qualquer, inicialmente em relação a uma base $B$, em relação a uma outra base $C$. Este é um caso particular da definição considerada anteriormente, e pode ser verificada ao substituir $F$ geral acima pelo operador idêntico $I$.

<aside class="example" data-title="Transformação linear em relação a duas bases">

Seja $T: \mathbb{R}^2 \to \mathbb{R}^2$ uma transformação linear dada por $T(x, y) = (x + 3y, x + 2y)$. Como poderemos escrever a matriz de $T$ em relação à base canônica e em relação à base $\beta = \{(2, 3), (-3, 2)\}$?

Em relação à base canônica, temos: 

$$
\begin{align*}
    T(1, 0) &= (1, 1) = 1(1,0) + 1(0,1) \\ 
    T(0, 1) &= (3, 2) = 3(1,0) + 2(0,1)
\end{align*}
$$

Consequentemente, 

$$
(T) =
\begin{pmatrix}
    1 & 3 \\ 
    1 & 2     
\end{pmatrix}
$$

Em relação à base $\beta$, temos: 

$$
\begin{align*}
    T(2, 3) &= (13, 8) = a(2, 3) + b(-3,2) \\ 
    T(-3, 2) &= (3, 1) = c(2, 3) + d(-3, 2)
\end{align*}
$$

Consequentemente, temos o sistema

$$
\begin{cases}
  2a - 3b = 13 \\ 
  3a + 2b = 8 \\ 
  2c - 3d = 3 \\ 
  3c + 2d = 1   
\end{cases}
$$

cujas soluções são

$$
\begin{cases}
    a = 50/13 \\ 
    b = -23/13 \\ 
    c = 9/13 \\ 
    d = -7/13
\end{cases}
$$

e, portanto, a matriz $(T)_{\beta}$ é: 

$$
(T)_{\beta} =
\begin{pmatrix}
    50/13 & 9/13 \\ 
    -23/13 & -7/13    
\end{pmatrix}
$$

</aside>

Por fim, vemos que, caso fixarmos as bases para $U$ e $V$, podemos associar a cada $F \in L(U, V)$ uma matriz $M \in M_{m \times n} (\mathbb{R})$. Ou seja, definimos uma função 

$$
F \to (F): L(U,V) \to M_{m \times n} (\mathbb{R})
$$ 

bijetora e, portanto, um isomorfismo entre $L(U,V)$ e $M_{m \times n} (\mathbb{R})$. Toda transformação linear possui uma matriz associada e vice-versa.

## Matriz de uma transformação composta 

<aside class="proposition" data-title="Matriz de uma transformação composta">

Dados três espaços vetoriais, $U$, $V$ e $W$ sobre $\mathbb{R}$ de dimensões $m$, $n$ e $p$, respectivamente, e bases $B = \{u_1, u_2, \dots, u_n\}$, $C = \{v_1, v_2, \dots, v_m\}$ e $D = \{w_1, w_2, \dots, w_p\}$, além de duas transformações lineares $F: U \to V$ e $G: V \to W$, a matriz correspondente à 

$$
(G \circ F)_{B, D}
$$

é dada por

$$
(G)_{C,D} \cdot (F)_{B, C}
$$

</aside>

Esta igualdade pode ser verificada comparando o termo geral de $(G \circ F)_{B, D}$ com o termo geral da multiplicação das duas matrizes. 

Como consequência direta da existência de matrizes de transformações compostas, além das noções básicas de mais anteriormente nesta seção, é possível definir a <b>matriz da transformação inversa</b> de uma transformação linear $F: U \to V$.

De fato, se temos dois espaços vetoriais, $U$ e $V$, sobre $\mathbb{R}$ de mesma dimensão $n$ e bases $B$ e $C$, respectivamente, temos que

$$
(F)_{B, C}
$$

é uma matriz inversível e sua inversa é

$$
(F^{-1})_{B, C}
$$

representando essa transformação linear inversa. É importante lembrar que para esta função inversa estar definida, é necessário que $F$ seja bijetora, isto é, que $F: U \to V$ seja um isomorfismo entre $U$ e $V$. 

Para visualizar uma outra consequência dessa definição, perceba que

$$
\begin{align*}
    (F)_{B, C} \cdot (F^{-1})_{C, B} &= (F \circ F^{-1})_C = I_n \\ 
    (F^{-1})_{C, B} \cdot (F)_{B,C} &= (F^{-1} \circ F)_B = I_n
\end{align*}
$$

e, portanto, $I_n$ é a matriz do operador idêntico tanto de $U$ como de $V$.

Destas conclusões podemos explorar um problema interessante.

Considere um espaço vetorial $U$ sobre $\mathbb{R}$ de dimensão $n$ e duas bases deste espaço, $B = \{u_1, u_2, \dots, u_n\}$ e $C = \{v_1, v_2, \dots, v_n\}$. Considere ainda um operador linear de $U$, $T$. Dado duas matrizes $(T)_B$ e $(T)_C$, como relacioná-las por meio de uma expressão? Em outras palavras, como a matriz de um operador linear modifica-se ao considerarmos uma outra base, e como podemos obtê-la? 

De início, sabemos que a matriz de mudança de base de $B$ para $C$ é da forma 

$$
M = (I)_{C, B}
$$

e, portanto 

$$
M^{-1} = (I^{-1})_{B, C} = (I)_{B, C}
$$

assim, podemos escrever, finalmente:

$$
M(T)_B M^{-1}=(I)_{C, B} (T)_B (I)_{B, C} = (I)_{C, B}(T)_{B, C} = (T)_C
$$

## Matrizes semelhantes 

<aside class="definition" data-title="Matriz semelhante">

Considere duas matrizes quadradas de ordem $n$, $P$ e $Q$. Dizemos que $P$ é <b>semelhante</b> a $Q$ se, e somente se, existe uma matriz inversível $M_{n \times n}$ de forma que seja possível afirmar

$$
P = M^{-1}QM
$$

</aside>

Essa relação é importante no estudo da álgebra linear pois, caso $P$ e $Q$ sejam semelhantes, elas representam o mesmo operador linear, porém em bases diferentes. É interessante mencionar que a recíproca também é verdadeira: duas matrizes de um mesmo operador linear são semelhantes. 

Dessa descrição é perceptível que $M$ é a <b>matriz de mudança de base</b> do operador linear.

## Interpretando matrizes-transformações

Como notado no início dessa seção, é possível interpretar matrizes como transformações e transformações como matrizes. Essa bijeção nos permite introduzir conceitos como <b>núcleo</b>, <b>imagem</b>, <b>nulidade</b> e <b>posto</b> de uma dada matriz. 

Na verdade, essa bijeção entre transformações lineares e matrizes é tão importante que inaugurou duas maneiras de "enxergar" a Álgebra Linear. A primeira maneira é mais algébrica, enquanto a segunda se utiliza quase em sua totalidade de uma linguagem matricial (cf. mencionado na introdução de <a href="/books/scholarium/math/linear_algebra/matrices.html" target="_blank">Matrizes</a>). 

Assim, sendo $A$ uma matriz $m$ por $n$ — uma transformação linear de $U$ em $V$, com $\dim{U} = n$ e $\dim{V} = m$ — podemos definir a <b>imagem de $A$</b>. 

<aside class="definition" data-title="Imagem de uma matriz">

A imagem de $A$ é o conjunto de todos os vetores $y$ tais que $Ax = y$, com $x \in U$.

</aside>

Note que essa aplicação pode ser escrita como a combinação linear das colunas da matriz $A$ (verifique!).

<aside class="example" data-title="Imagem de uma matriz">

Considere a transformação linear $A: \mathbb{R}^3 \mapsto \mathbb{R}^3$ dada pela matriz 

$$
A = 
\begin{pmatrix}
    1 & 2 & 4 \\ 
    3 & 1 & 2 \\ 
    0 & 2 & 4 
\end{pmatrix}
$$

Aplicando esta transformação num vetor coluna, obtemos

$$
Ax = 
\begin{pmatrix}
    1 & 2 & 4 \\ 
    3 & 1 & 2 \\ 
    0 & 2 & 4 
\end{pmatrix}
\begin{pmatrix}
    x \\ y \\ z
\end{pmatrix}
=
\begin{pmatrix}
    1 \\ 3 \\ 0
\end{pmatrix}
x
+
\begin{pmatrix}
    2 \\ 1 \\ 2
\end{pmatrix}
y
+
\begin{pmatrix}
    4 \\ 2 \\ 4
\end{pmatrix}
z
$$

</aside>

Essa percepção de que a imagem de $A$ é construída à partir da combinação linear de suas colunas nos introduz ao conceito de <b>posto</b>.

<aside class="definition" data-title="Posto">

O <b>posto</b> da matriz $A$ é a dimensão da imagem de $A$, isto é, o número de vetores-coluna de $A$ que são linearmente dependentes.

</aside>

No exemplo acima, podemos verificar que o posto de $A$ é 2, i.e $\dim{\Im(A)}=2$, pois embora as duas últimas colunas sejam múltiplas uma da outra, estas não podem ser formadas por uma combinação linear com a primeira coluna.

Embora a análise inicial seja feita pelas colunas de $A$, é possível demonstrar que a dimensão da imagem desta matriz é o número máximo de vetores linha linearmente independentes (é equivalente verificar a independência linear entre as linhas ou entre as colunas). Além disso, o posto pode ser encontrado com a ajuda de <b><a href="/books/scholarium/math/linear_algebra/determinants.html" target="_blank">determinantes</a></b>.

<aside class="remark" data-title="Posto e determinantes dos menores">

Relembrando o conceito de <b>menor</b> (a matriz obtida ao eliminar a i-ésima linha e a j-ésima coluna da matriz original), podemos afirmar que, para uma dada matriz $A$, seu posto é nulo se o determinante de todo menor for nulo. Caso contrário, seu posto é igual à ordem do menor de maior ordem cujo determinante é não-nulo. 

</aside>

Tomando novamente como exemplo a matriz do operador linear em $\mathbb{R}^3$ exposto anteriormente, podemos verificar que, embora 

$$
\det{
    \begin{pmatrix}
        1 & 2 & 4 \\ 
        3 & 1 & 2 \\ 
        0 & 2 & 4 
    \end{pmatrix}
}
=0
$$

temos que 

$$
\det{
    \begin{pmatrix}
        1 & 2 \\ 
        3 & 1 
    \end{pmatrix}
}
=
\det{
    \begin{pmatrix}
        3 & 1 \\ 
        0 & 2 
    \end{pmatrix}
}
\neq 0
$$

Um outro conceito que pode ser transportado para a linguagem de matriz é o conceito de <b>núcleo</b>.

<aside class="definition" data-title="Núcleo de uma matriz">

Definimos <b>núcleo</b> de uma matriz $A$ como o conjunto de vetores $x \in U$ tais que $Ax = 0$. Isto é, $\ker{A} = \{x \in U | Ax = 0\}$. A dimensão do núcleo de $A$ de <b>nulidade</b> de $A$ e denotamos-a por $\text{nul }{A}$.

</aside>

Dessa forma, podemos novamente enunciar o <b>teorema do núcleo e da imagem</b>, visto acima, numa linguagem matricial.

<aside class="theorem" data-title="Teorema do núcleo e da imagem (notação matricial)">

Seja uma matriz $A_{m \times n}$. Vale, portanto,

$$
\text{nul }{A} + \text{posto }{A} = n
$$

ou, alternativamente,

$$
\text{null}{(A)} + \text{rank}{(A)} = n
$$ 

</aside>

De forma análoga, podemos expressar um outro teorema, que estabelece as condições mínimas para que subespaços sejam núcleos ou imagens de transformações lineares, numa linguagem matricial. 

<aside class="proposition">

Se $Z$ é um subespaço de $U$, com $\dim{U} = n$, de forma que 

$$
k = \dim{Z} \ge n - m
$$

então $Z$ é o núcleo de uma matriz $T_{m\times n}$ de posto $n-k$. Além disso, se $W$ é um subespaço de $V$, de forma que $\dim{V} = m$, tal que 

$$
p = \dim{W} \le n
$$

então $W$ é a imagem de alguma matriz $A_{m \times n}$.

</aside>

# Espaço dual

<aside class="definition" data-title="Espaço dual e funcional linear">

Dado um espaço vetorial $U$ sobre $\mathbb{R}$, denominamos por <b>espaço dual</b> de $U$ (e denotamos por $U^*$) o espaço de todas as transformações lineares $F: U \to \mathbb{R}$. Dessa forma, podemos escrever $L(U, \mathbb{R}) = U^*$. Cada transformação $F \in U^*$ é chamada <b>forma linear</b> ou <b>funcional linear</b> sobre $U$. 

</aside>

Um exemplo interessante que nos estimula a pensar em técnicas que nos irão ajudar a validar um importante resultado é a forma geral de um funcional linear sobre $\mathbb{R}^n$. 

<aside class="example" data-title="Forma geral de um funcional linear sobre o $\mathbb{R}^n$">

Imagine uma forma linear $F$ sobre o $\mathbb{R}^n$. Seja então $\{e_1, e_2, \dots, e_n\}$ a <b>base canônica</b> do $\mathbb{R}^n$, isto é, 

$$
\begin{align*}
    e_1 &= (1, 0, \dots, 0) \\ 
    e_2 &= (0, 1, \dots, 0) \\ 
    &\vdots \\ 
    e_n &= (0, 0, \dots, 1)
\end{align*}
$$

Dado então $u = (x_1, \dots, x_n) \in \mathbb{R}^n$, temos que $u = x_1e_1 + \dots + x_ne_n$. Assim, aplicando $F$, obtemos $F(u) = x_1F(e_1) + \dots + x_nF(e_n) = x_1k_1 + \dots + x_nk_n$. Note que indicamos os escalares $F(e_1), \dots, F(e_n)$ por $k_1, \dots, k_n$. 

Como a aplicação $F: \mathbb{R}^n \to \mathbb{R}$, com $F(x_1, \dots, x_n) = k_1x_1 + \dots + k_nx_n$ é uma forma linear sobre $\mathbb{R}^n$, podemos afirmar então que 

$$
F \in (\mathbb{R}^n)^* \iff \exists k_1, \dots, k_n \in \mathbb{R} | F(x_1, \dots, x_n) = k_1x_1 + \dots + k_nx_n \forall (x_1, \dots, x_n) \in \mathbb{R}^n
$$

Isto é, que uma aplicação $F$ é um funcional linear de $\mathbb{R}^n$ se, e somente se, existem escalares $k_1, \dots, k_n$ reais tais que, para todo vetor pertencente ao $\mathbb{R}^n$, a aplicação desse vetor resulte na combinação linear de suas coordenadas e dos escalares $k_1, \dots, k_n$. 

</aside>

Agora, o importante resultado previamente mencionado.

<aside class="proposition" data-title="Dimensão do espaço dual">

Se $B = (u_1, \dots, u_n)$ é uma base do espaço vetorial $U$, então as aplicações $F_1, \dots, F_n$ que associam a cada $u = x_1u_1 + \dots + x_nu_n \in U$ os elementos $x_1, \dots, x_n$, respectivamente (isto é, cada $F_i$ retorna a i-ésima coordenada do vetor), constituem uma base desse espaço. Logo, se $\dim{U} = n$, então $\dim{U} = \dim{U^*} = n$.

</aside>

<aside class="proof">

Para demonstrá-lo, vamos supor um espaço vetorial $U$ sobre $\mathbb{R}$ com um conjunto base $B = {u_1, \dots, u_n}$. Dessa forma, todo vetor $u$ é da forma $u = x_1u_1 + \dots + x_nu_n, x_i \in \mathbb{R}$. 

Ao definirmos aplicações $F_1, \dots, F_n$ de forma que 

$$
F_i: U \to \mathbb{R} \\ 
F_i(u) = x_i (i = 1, 2, \dots, n)
$$

é possível verificar que estas pertencem a $U^*$.

Dado um funcional linear $F$ sobre $U$, vamos supor que $F(u_1) = k_1, \dots, F(u_n) = k_n$. Consequentemente, temos que 

$$
\begin{align*}
F(u) &= x_1F(u_1) + \dots + x_nF(u_n) \\
\therefore F(u) &= k_1x_1 + \dots + k_nx_n \\ 
\therefore F(u) &= k_1F_1(u)+\dots+k_nF_n(u) \\ 
\therefore F(u) &=(k_1F_1 + \dots + k_nF_n)(u) 
\end{align*}
$$

Como $u$ é um vetor qualquer, mostramos que $F = k_1F_1 + \dots + k_nF_n$ e que, portanto, $[F_1, \dots, F_n] = U^*$ (o conjunto formado pelas $F_i$ gera o espaço dual).

Por outro lado, se supormos $\alpha_1 F_1 + \dots + \alpha_n F_n = 0$, teremos 

$$
\begin{align*}
    \alpha_1 F_1(u_1) + \dots + \alpha_n F_n (u_1) &= \alpha_1 = 0 \\ 
    &\vdots \\ 
    \alpha_1 F_1(u_n) + \dots + \alpha_n F_n (u_n) &= \alpha_n = 0
\end{align*}
$$

e, portanto, o conjunto $\{F_1, \dots, F_n\}$ é linearmente independente em $U^*$. Como este conjunto é L.I. e gera $U^*$, vemos que este é uma base do espaço dual de $U$.

</aside>

## Teorema da representação

Quando o espaço $U$ é munido de um produto interno, o <b>teorema da representação de Riesz</b> diz que, se $U$ e portanto $U^*$ forem munidos de <a href="/books/scholarium/math/linear_algebra/internal_product.html" target="_blank">produto interno</a>, todo funcional linear $F \in U^*$ pode ser representado por um único vetor $v \in U$ pela relação

$$
F(u) = \langle v, u \rangle 
$$

De fato, se $u = (x_1, \dots, x_n)$ e $v = (k_1, \dots, k_n)$, um caso particular de produto interno foi mostrado acima,

$$
F(x_1, \dots, x_n) = k_1x_1 + \dots + k_nx_n
$$

Ou seja, em um espaço com produto interno, cada funcional linear é identificado por um vetor do próprio espaço.

Assim, dada a base canônica mencionada acima, os funcionais que extraem as coordenadas de um vetor $u$ são

$$
F_i(u) = \langle e_i, u \rangle
$$

Em notação de <b>bras</b> e <b>kets</b> (ou então simplesmente conhecida como <b>notação bra-ket</b>), introduzida por Paul Dirac (1902-1984), escrevemos $\ket{u}$ (ket) para o vetor e $\bra{v}$ (bra) para o funcional linear. Dessa forma, a ação do funcional $\bra{v}$ sobre o vetor $\ket{u}$ é denotada por

$$
F(u)= \bra{v} \,(\ket{u})= \bra{v} \, \ket{u}
$$

que pode ser comprimida para 

$$
\bra{v} \, \ket{u} = \langle v, u \rangle = \braket{v}{u}
$$

relação esta que é extensivamente utilizada na <b>mecânica quântica</b>. É digno de nota, também, mencionar que o bra $\bra{v}$ é dito dual do ket $\ket{v}$, de modo que 

$$
\bra{v}=\ket{v}^\dagger
$$ 

em que $^\dagger$ (lê-se "adaga") é a adjunta do vetor, que no caso de vetores $\in \mathbb{R}^n$ é equivalente a somente tomar a transposta de sua representação matricial.

# Exercícios

## Problemas

<aside class="exercise" data-title="Problema 1">

Seja $T: \mathbb{R}^3 \to \mathbb{R}$ uma transformação linear, dada por 

$$
T(x, y, z) = (x - 2y, z, x + y)
$$

Mostre que $T$ é um isomofirsmo e determine a transformação inversa, $T^{-1}$. 

</aside>

## Soluções

<aside class="exercise" data-title="Solução 1">

Como a dimensão do domínio e do contradomínio são iguais, sabemos que, pelo corolário ao teorema do núcleo e da imagem, são equivalentes as afirmações: $T$ é injetora; $T$ é sobrejetora; $T$ é bijetora (isomorfismo); $T$ leva uma base do domínio a uma base do contradomínio. 

Assim, vamos mostrar que $T$ é injetora. Temos que $\ker{T} = \{v \in \mathbb{R}^3 | (x-2y, z, x+ y) = (0,0,0)\}$. Logo, todos os vetores que $\ker{T}$ satisfazem o sistema

$$
\begin{cases}
    x - 2y = 0 \\ 
    z = 0 \\ 
    x + y = 0
\end{cases}
$$

cuja solução única é a trivial. Portanto, $\ker{T} = \{(0,0,0)\}$ e, consequentemente, $T$ é injetora. Logo, $T$ é um isomorfismo. 

Podemos determinar a transformação inversa de $T$ de duas maneiras diferentes. As duas serão detalhadas aqui por questão de aprendizado. 

Um primeiro caminho a ser seguido é o mais tradicional. Tomando $(a, b, c) = (x-2y, z, x+y) = T(x, y, z)$, queremos $T^{-1}$ tal que $T^{-1}(a, b, c) = (x, y, z)$. 

Isto é, precisamos resolver o sistema a seguir em termos de $a$, $b$ e $c$. 

$$
\begin{cases}
    x - 2y = a \\ 
    z = b \\ 
    x + y = c
\end{cases}
$$

De fato, a solução para este sistema é: 

$$
\begin{cases}
    x = \dfrac{2c + a}{3} \\ 
    y = \dfrac{a-c}{3} \\ 
    z = b
\end{cases}
$$

O que implica que $T^{-1}(a, b, c) = \left(\dfrac{2c+a}{3}, \dfrac{c-a}{3}, b\right)$. 

Uma outra abordagem é obtida ao perceber que, dada uma transformação $T$ bijetora, $(T)^{-1} = (T^{-1})$, isto é, a inversa de sua matriz é a matriz de sua inversa. Aplicando $T$ nos vetores da base canônica e os decompondo também na base canônica, podemos encontrar uma matriz para $T$. 

$$
(T) =
\begin{pmatrix}
    1 & -2 & 0 \\ 
    0 & 0 & 1 \\ 
    1 & 1 & 0     
\end{pmatrix}
$$

Assim, por eliminação gaussiana, podemos executar as seguintes operações elementares para obter a inversa: permutar a segunda e a terceira linha; subtrair a segunda linha da primeira e atualizar a segunda linha; multiplicar a segunda linha por $\frac{-2}{3}$, somar com a primeira linha e atualizar esta e multiplicar a segunda linha por $\frac{-1}{3}$. 

Dessa forma, ao executar essas operações, obtemos a matriz da transformação inversa. 

$$
(T)^{-1} = (T^{-1}) = 
\begin{pmatrix}
    \frac{1}{3} & 0 & \frac{2}{3} \\ 
    -\frac{1}{3} & 0 & \frac{1}{3} \\ 
    0 & 1 & 0 
\end{pmatrix}
$$

Consequentemente, temos que 

$$
T^{-1}(x, y, z) = x\left(\dfrac{1}{3}, -\dfrac{1}{3}, 0\right) + y\left(0, 0, 1\right) + z\left(\dfrac{2}{3}, \dfrac{1}{3}\right) = \left(\dfrac{x+2z}{3}, \dfrac{z-x}{3}, y\right)
$$

Finalizado. 

</aside>

# Referências

1. CALLIOLI, Carlos Alberto; DOMINGUES, Hygino H.; COSTA, Roberto da. <i>Álgebra Linear e Aplicações</i>. 4ª edição revisada. São Paulo: Atual, 1983.
2. Website da iniciação científica de Alfredo Vitorino, IMECC-UNICAMP, <i>Álgebra Linear e Aplicações</i>. (<a href="https://www.ime.unicamp.br/~marcia/AlgebraLinear/index.html" target="_blank">Acesse aqui</a>)
3. KAPLAN, Wilfred; LEWIS, Donald J. Cálculo e Álgebra Linear. v. 3. Rio de Janeiro: Livros Técnicos e Científicos, 1972