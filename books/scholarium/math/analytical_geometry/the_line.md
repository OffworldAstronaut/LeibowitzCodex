# A Reta

# Introdução 

Ao analisar a geometria plana, vemos que, após o ponto, a reta é a construção geométrica mais simples existente. Neste documento, iremos nos concentrar na análise de uma única reta, relacionando-a com diersos conjuntos numéricos. Nesta prática encontra-se o germe da geometria analítica — da qual este documento é o primeiro volume: a integração dos objetos mais fundamentais de toda matemática (cf. <a href="/books/scholarium/princmath/natural_numbers.html" target="_blank">Números naturais</a>).

# Pré-requisitos 

- <a href="/books/scholarium/princmath/natural_numbers.html" target="_blank">Números Naturais</a>;

# Números racionais

Dentre todos os números existentes, em nosso contexto alguns conjuntos nos interessam de forma particular. São eles os números naturais $\mathbb{N} = \{1, 2, 3, ...\}$, os inteiros $\mathbb{Z} = \{..., -3, -2, -1, 0, 1, 2, 3, ... \}$ e, a partir destes, os <b>números racionais</b>.

<aside class="definition" data-title="Números racionais">

São membros do conjunto dos números racionais — denotado por $\mathbb{Q}$ — todos aqueles que podem ser escritos por meio de uma razão $\dfrac{p}{q}$, com $p$ e $q$ sendo números inteiros e, especialmente, $q \neq 0$.

É possível denotar o conjunto dos números racionais da seguinte maneira: 

$$ 
\mathbb{Q} = \{x: x = \dfrac{p}{q}, p, q \in \mathbb{Z} \text{ e } q \neq 0\}
$$

</aside>

# Números irracionais

São membros do conjunto dos números irracionais, denotado pelo símbolo $\mathbb{I}$, todos aqueles que não podem ser representados por uma razão entre dois números inteiros, conforme a definição de $\mathbb{Q}$. Entretanto, estes podem ser representados na reta real por construções geométricas, por exemplo. 

Entre os números irracionais, $\sqrt{2}$ merece especial destaque pela sua simplicidade de construção e a prova de sua irracionalidade, que se originou na Grécia Antiga com o pensador pitagórico Hípaso de Metaponto, que foi afogado por seus pares após infringir a crença da seita que todo o Universo baseava-se em números racionais. 

Abaixo, conduzimos a prova de Hípaso (cf. previamente reproduzida em <a href="/books/hortus/logic.html" target="_blank">Fundamentos de Lógica</a>).

<aside class="proposition" data-title="Irracionalidade da raiz de dois">

A raiz quadrada de dois é irracional.

</aside>

<aside class="proof">

Suponha que a raiz quadrada de dois é racional. Sendo isto verdade, é válido que existem $p,q \in \mathbb{Z}$ (com $q \neq 0$) tais que 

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

Algumas propriedades intuitivas desses conjuntos podem ser rigorosamente demonstradas de acordo com princípios mais fundamentais, como desigualdades.

<aside class="proposition" data-title="Infinidade de números racionais e irracionais">

Sejam $a, b \in \mathbb{R}$ com $a < b$. Entre $a$ e $b$ existem infinitos números racionais e irracionais. 

</aside>

<aside class="proof">

Existem números irracionais arbitrariamente pequenos. Seja então $s$ irracional e positivo tal que $s \lt b -a$. Seja $n$ o maior inteiro tal que $ns \le a$. Então, o número $(n + 1)$ satisfaz a equação 

$$ 
a < (n+1)s < b
$$

pois, sendo $n$ o maior inteiro tal que $ns \le a$, segue-se que $a < (n+1)s$ e também que $(n + 1)s = ns + s < a + (b-a) = b$, porque $ns \le a$ e $s \lt b-a$, logo $a \lt (n+1)s \lt b$.

Portanto, o número irracional $(n+1)s$ está entre $a$ e $b$. Fazendo-se $(n+1)s = a_1$ e repetindo o processo, vamos encontrar $a_2 \in \mathbb{I}$ tal que $a_1 \lt a_2 \lt b$. É possível construir quantos números irracionais quisermos entre $a$ e $b$, portanto, há infinitos números irracionais. Este mesmo argumento para a infinidade dos números racionais pode ser realizado supondo $s$ racional. 

</aside>

<aside class="proposition" data-title="Existência de números racionais e irracionais arbitrariamente próximos">

Dado um número real $b$, existem números racionais e irracionais arbitrariamente próximos de $b$. 

</aside>

<aside class="proof">

Escolhemos $a \lt b$ com $a$ tão próximo de $b$ quanto desejarmos. Pela proposição anterior, concluímos que entre $a$ e $b$ existem infinitos números racionais e irracionais. Estes números estão mais próximos de $b$ que o próprio $a$, portanto, arbitrariamente próximos de $b$. 

</aside>

# Números reais 

Os <b>números reais</b> — representados pelo símbolo $\mathbb{R}$ — podem ser representados como pontos numa reta. Nesta reta, seu ponto de origem $\text{O}$ é associado ao número zero. Uma consequência direta é que, se os números reais podem ser representados, seus subconjuntos (naturais, racionais, irracionais, ...) também podem.

Nesta reta, chamada <b>reta real</b>, se um número $a$ é menor que um número $b$, este está à esquerda de $b$. Denotamos esta relação por $a \lt b$. Caso o contrário seja verdade, escrevemos $b \lt a$. Além disso, é equivalente escrever $a \gt b$ ou $b \gt a$, com a abertura do símbolo voltada para o número maior. Caso a igualdade também seja uma opção, podemos escrever $a \ge b$ ou $a \le b$.

Ainda é correto afirmar as proposições abaixo:

<aside class="proposition">

Entre dois números reais existem infinitos racionais e irracionais.

</aside>

<aside class="proposition">

Há um número racional arbitrariamente próximo de um irracional. 

</aside>

<aside class="theorem" data-title="Propriedade dos intervalos encaixantes">

Seja $[a_0, b_0], [a_1, b_1], [a_2, b_2], ..., [a_n, b_n]$ uma sequência de intervalos de forma que: cada intervalo da sequência contenha o seguinte; para todo $r \gt 0$, existe um natural $n$ tal que $b_n - a_n \lt r$ (à medida que $n$ cresce, o comprimento do intervalo $[a_n, b_n]$ tende à zero). Logo, existe um único $\alpha \in \mathbb{R}$ que pertence a todos os intervalos da sequência. Como consequência, vemos que a reta real não possui "buracos", com todos os seus pontos sendo relacionados a um número real.

</aside>

<aside class="theorem" data-title="Propriedade de Arquimedes">

<b>Teorema (Guidorizzi, Propriedade de Arquimedes)</b> — Se $x \gt 0$ e $y$ são dois números reais quaisuqer, então existe pelo menos um número natural $n$ tal que $nx \gt y$. 

</aside>

# Referências 

1. LIMA, G.; SILVA. Geometria analitica. Rio de Janeiro. 2015.
2. GUIDORIZZI, Hamilton Luiz. Um curso de cálculo. 5.ed., reimpr. Rio de Janeiro: LTC, 2011. 530 p. LTC