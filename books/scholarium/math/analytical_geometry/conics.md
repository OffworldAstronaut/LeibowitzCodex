# Cônicas 

# Introdução

O estudo das côincas possui origens traçadas a Mecêcmo (280 AC — 320 AC). Infelizmente,, o trabalho do aluno de Platão não sobreviveu ao tempo. Ainda na Antiguidade, podemos continuar o fio de contribuições por personalidades como Euclides, Arquimedes de Siracusa (287 AC — 212 AC) e Apolônio de Perga (262 AC — 194 AC). 

O progresso matemático continuou motivado especialmente por problemas físicos: a <a href="/books/scholarium/physics/physics_one/gravitation.html" target="_blank">trajetória dos planetas</a>, lentes e espelhos com propriedades especiais... muitas aplicações foram e continuam a ser descobertas. 

Este manuscrito se propõe a transmitir ao leitor uma compreensão simples, porém completa, sobre estes objetos.

# Pré-requisitos 

- <a href="/books/scholarium/math/analytical_geometry/the_plane_the_space.html" target="_blank">O Plano e o Espaço</a>;

# Cônicas

<div class="wiki-thumb">

![](https://upload.wikimedia.org/wikipedia/commons/1/11/Conic_Sections.svg)

<i>Representação das seções cônicas a partir do corte de um cone por um plano. Imagem sob CC-BY-SA, via <a href="https://commons.wikimedia.org/wiki/File:Conic_Sections.svg" target="_blank">Wikimedia Commons</a>.</i>

</div>

Algumas construções geométricas recebem o nome de <b>cônicas</b> ou ainda <b>seções cônicas</b> em razão de sua construção tradicional ser realizada a partir do corte de cones por planos em orientações particulares. Entretanto, outras maneiras de construção e definição existem, inclusive além das que serão discutidas neste manuscrito.

## Elipses 

<aside class="definition" data-title="Elipse">

Dados dois pontos $F_1$ e $F_2$ e um terceiro ponto $P$ no plano, além de um número $r$ de forma que $r \gt d(F_1, F_2)$,definimos a elipse como o conjunto de todos os pontos $P(x,y)$ tais que 

$$
d(P, F_1) + d(P, F_2) = r
$$

</aside>

Dessa definição extrai-se a popular construção de elipses com dois pontos fixos, um lápis e um barbante amarrado nestes. Apoia-se o lápis no barbante e desenha-se de forma que o barbante mantenha-se esticado. O traçado final é uma elipse. 

![](https://upload.wikimedia.org/wikipedia/commons/2/2e/Ellipse_Animation_Small.gif)

<i>Construção geométrica de uma elipse a partir de pontos fixos. Animação sob CC-BY-SA, via <a href="https://commons.wikimedia.org/wiki/File:Ellipse_Animation_Small.gif" target="_blank">Wikimedia Commons</a>.</i>

Os pontos $F_1$ e $F_2$ são chamados <b>focos</b> da elipse, com os pontos formados pela intersecção da reta que passa por eles com a elipse e pela intersecção da reta perpendicular a esta e que passa pelo ponto médio entre os focos sendo denominados <b>vértices</b>. Sendo os dois primeiros pontos $D$ e $B$ e os dois últimos $A$ e $C$, temos o segmento $\overline{BD}$ de comprimento $a$ (o <b>eixo maior</b>) e o segmento $\overline{AC}$ de comprimento $b$ (o <b>eixo menor</b>). 

A equação reduzida da elipse no plano cartesiano, centrada na origem com seus focos sobre o eixo das abscissas, é dada por: 

$$
\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1
$$

## Hipérboles 

<aside class="definition" data-title="Hipérbole">

Dados dois pontos $F_1$ e $F_2$ e um número $r \lt d(F_1, F_2)$, a hipérbole é o conjunto de todos os pontos $P(x,y)$ tais que $|d(F_1, P) - d(F_2, P)| = r$. Enquanto os pontos $F_1$ e $F_2$ ainda possuem a denominação de "focos", a distância $r$ recebe a nomenclatura de "eixo" da hipérbole. 

</aside>

De forma similar a elipse, os pontos $A_1$ e $A_2$ formados pela intersecção da hipérbole com o segmento de reta que une os seus focos são chamados de <b>vértices</b> da hipérbole. 

Uma hipérbole centrada na origem com focos sobre o eixo das abscissas é dada pela equação reduzida

$$ 
\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1
$$

Além disso, as retas 

$$ 
\begin{align*}
    y &= \dfrac{b}{a}x \\ 
    y &= -\dfrac{b}{a}x
\end{align*}
$$

são chamadas <b>assíntotas</b> da hipérbole, sendo os casos extremos das retas secantes à hipérbole que passam pela origem, com estas possuindo coeficientes angulares $m \in \left[-\dfrac{b}{a}, \dfrac{b}{a}\right]$.

![](https://upload.wikimedia.org/wikipedia/commons/d/de/Hyperbel-def-ass-e.svg)

<i>Esquema de uma hipérbole. Imagem sob CC-BY-SA, via <a href="https://commons.wikimedia.org/wiki/File:Hyperbel-def-ass-e.svg" target="_blank">Wikimedia Commons</a>.</i>

## Parábolas 

<aside class="definition" data-title="Parábola">

Dados um ponto $F$ e uma reta $r$, chamamos de <b>parábola de foco $F$ e diretriz $r$</b> o conjunto de pontos que satisfaz $d(P, F) = d(P, r)$. Perceba que a reta diretriz <i>direciona</i> a orientação da parábola no plano. 

</aside>

![](https://upload.wikimedia.org/wikipedia/commons/f/f4/Parts_of_Parabola.svg)

<i>Esquema de uma parábola. Imagem sob CC-BY-SA, via <a href="https://commons.wikimedia.org/wiki/File:Parts_of_Parabola.svg" target="_blank">Wikimedia Commons</a>.</i>

Quando consideramos as posições de uma parábola com seu vértice na origem, há quatro casos especiais que podem ser analisados: concavidade para cima, concavidade para baixo, concavidade para a direita e concavidade para a esquerda. Respectivamente, suas equações são: 

$$ 
\begin{align*}
    y &= \dfrac{1}{4a}x^2 \\ 
    y &= -\dfrac{1}{4a}x^2 \\ 
    x &= \dfrac{1}{4a}y^2 \\
    x &= -\dfrac{1}{4a}y^2 
\end{align*}
$$

Nestes quatro casos especiais, $a = \dfrac{1}{2}d(F,r)$. 

# Translação e rotação de eixos

Utilizar novos sistemas de coordenadas originados de translações (movimentos) e/ou rotações do sistema de coordenada usual no plano cartesiano pode se mostrar algo extremamente útil para simplificar equações e problemas.

## Translação 

Podemos transladar os eixos coordenados de forma que a origem se encontre num outro determinado ponto $O'$ ao invés do usual $(0, 0)$ por meio de simples operações de subtração. 
Dado um outro sistema de coordenadas com origem em $O'= (a,b)$, as coordenadas de um ponto $P(x, y)$ neste novo sistema serão $P(x - a, y - b)$. 

Esta relação pode ser demonstrada/visualizada por meio de um diagrama contendo ambos os sistemas de coordenadas. 

![](https://upload.wikimedia.org/wikipedia/commons/d/d5/CoordinateTranslation.png)

<i>Mudanças de coordenadas por translação são extremamente comuns na mecânica. Imagem sob CC-BY-SA, via <a href="https://commons.wikimedia.org/wiki/File:CoordinateTranslation.png" target="_blank">Wikimedia Commons</a>.</i>

Numa interpretação física, modificar o sistema de coordenadas utilizado (mais usualmente por meio de translação) é a chamada <b><a href="/books/scholarium/physics/physics_one/kinematics.html" target="_blank">mudança de referencial</a></b>, tornando possível a análise de um sistema físico a partir de outro "ponto de vista".

## Rotação 

Ao rotacionar os eixos coordenados em um ângulo $\theta$, mensurado no sentido usual (anti-horário), criamos um outro sistema de coordenadas em que todos os pontos $P(x,y)$ do sistema usual recebem novas coordenadas $(x_1, y_1) = (x\cos{\theta} - y\sin{\theta}, x\sin{\theta} + y\cos{\theta})$.

![](https://upload.wikimedia.org/wikipedia/commons/9/9a/Passive_versus_active_rotation.svg)

<i>Diagrama ilustrando duas diferentes maneiras de rotacionar um ponto: rotacionar o próprio ponto ou rotacionar o sistema de coordenadas. Ambas são equivalentes entre si. Imagem sob domínio público, via <a href="https://commons.wikimedia.org/wiki/File:Passive_versus_active_rotation.svg" target="_blank">Wikimedia Commons</a>.</i>

De fato, qualquer ponto (vetor) $(x, y)$ no plano pode ser rotacionado em $\theta$ graus para um ponto (vetor) $(x_1, y_1)$ por meio de sua multiplicação por uma <b>matriz de rotação</b>. 

$$
\begin{bmatrix}
    \cos \theta & -\sin \theta \\
    \sin \theta & \cos \theta     
\end{bmatrix}
\begin{bmatrix}
    x \\ y
\end{bmatrix}
= 
\begin{bmatrix}
    x_1 \\ y_1
\end{bmatrix}
$$

# Equação geral do segundo grau

É conhecido dos nossos estudos anteriores que uma equação do segundo grau em $x$ e em $y$ pode nos fornecer elipses, parábolas e hipérboles. Entretanto, o conjunto das seções cônicas possíveis de serem obtidas por equações do segundo grau é maior. Isso pode ser justificado por meio do seguinte raciocínio. 

Imagine duas retas, $r$ e $s$, com suas respectivas equações cartesianas $ax+by+c=0$ e $a_1x+b_1y+c_1=0$. Vamos indicar o subconjunto do plano formado por estas duas retas pela notação $r \cup s$. Perceba que um dado ponto $P(x_0, y_0)$ pertence a este subconjunto se, e somente se este ponto satisfaz uma equação ou outra. 

Isto implica que este ponto pertence a este conjunto se, e somente se, este satisfaz a equação oriunda do produto das equações de ambas as retas, ou seja, a equação 

$$
(ax + by + c)(a_1x + b_1y + c_1) = 0
$$

É fácil ver que esta equação é uma equação do segundo grau em $x$ e em $y$. Além disso, é notável que as retas podem ser coincidentes, com seu conjunto solução sendo uma reta, ou concorrentes,fornecendo um único ponto.

Concluímos que uma equação da forma 

$$
Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0
$$

com $A \neq 0$ ou $C \neq 0$ é uma cônica e o número $\Delta = B^2 - 4AC$ é invariante por rotação e denominado <b>discriminante</b>. Se $\Delta < 0$, a cônica formada é uma elipse ou um ponto; se $\Delta = 0$, uma parábola, uma única reta ou um par de retas paralelas e, por fim, se $\Delta > 0$, uma hipérbole ou um par de retas concorrentes. 

Como dito anteriormente, a rotação de eixos pode ser uma técnica especialmente útil para simplificação de equações. De fato, é possível provar que eliminaremos o termo $xy$ da equação se rotacionarmos os eixos em um ângulo de 

$$
\begin{cases}
    \dfrac{1}{2}\arctan{\left(\dfrac{B}{A-C}\right)} & A \neq C \\ 
    \dfrac{\pi}{4} & A = C
\end{cases}
$$

com raciocínios semelhantes podendo ser utilizados para simplificar uma determinada equação dada. 

# Definição unificada das cônicas

<aside class="definition" data-title="Cônica">

Sejam $r$ uma reta, $F$ um ponto não pertencente à $r$ e $e > 0$, dizemos que o conjunto de pontos do plano que satisfazem a equação 

$$
d(P,F) = e \cdot d(P,r)
$$

é uma cônica de excentricidade $e$.

</aside>

<aside class="proof" data-title="Elipse como cônica pela definição geral">

Tomando $F = (c, 0)$, $e = \dfrac{c}{a}$, $c = \sqrt{a^2 - b^2}$ e $r: x = \dfrac{a}{e}$, temos, pela definição geral das cônicas: 

$$
\begin{align*}
    d(P, F) &= e \cdot d(P, r) \\ 
    \therefore \sqrt{(x-c)^2 + y^2} &= e \cdot \left(x - \dfrac{a}{e}\right) \\ 
    \therefore \sqrt{(x-c)^2 + y^2} &= e \cdot \left(\dfrac{xe - a}{e}\right) \\
    \therefore \sqrt{(x-c)^2 + y^2} &= xe - a \\ 
    \therefore x^2 - b ^2 + y^2 &= \dfrac{x^2 c^2}{a^2} \\
    \therefore a^2x^2 - a^2b^2 + a^2y^2 &= x^2a^2 - x^2b^2 \\ 
    \therefore a^2y^2 + x^2b^2 &= a^2b^2 \\ 
    \therefore \dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} &= 1
\end{align*}
$$

Perceba ainda que podemos, pelo mesmo raciocínio, deduzir esta expressão para $F = (-c, 0)$ e diretriz $r: x = -\dfrac{a}{e}$. 

</aside>

<aside class="proof" data-title="Parábola como cônica pela definição geral">

<b>Demonstração (Parábola como cônica pela definição geral)</b> — Tomando $F = (0, a)$, $e = 1$ e $r: y = -a$, temos, pela definição geral das cônicas: 

$$
\begin{align*}
    d(P, F) &= e \cdot d(P, r) \\ 
    \therefore \sqrt{x^2 + (y - a)^2} &= y + a \\ 
    \therefore x^2 + (y - a)^2 &= y^2 + 2ay + a^2 \\ 
    \therefore x^2 + y^2 - 2ay + a^2 &= y^2 + 2ay + a^2 \\ 
    \therefore x^2 - 4ay &= 0 \\ 
    \therefore y &= \dfrac{1}{4a}x^2
\end{align*}
$$

</aside>

<aside class="proof" data-title="Hipérbole como cônica pela definição geral">

Tomando $F = (c, 0)$, $e = \dfrac{c}{a}$, $c = \sqrt{a^2 + b^2}$ e $r: x = \dfrac{a}{e}$, temos, pela definição geral das cônicas: 

$$
\begin{align*}
    d(P,F) &= e \cdot d(P, r) \\ 
    \therefore \sqrt{(x-c)^2 + y^2} &= e \cdot \left(x - \dfrac{a}{e}\right) \\ 
    \therefore \sqrt{(x-c)^2 + y^2} &= xe - a \\ 
    \therefore x^2 - 2xc + c^2 + y^2 &= \dfrac{x^2c^2 - 2xca^2 + a^4}{a^2} \\ 
    \therefore a^2x^2 + a^4 + a^2b^2 + a^2y^2 &= a^2x^2 + x^2b^2 + a^4 \\ 
    \therefore \dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} &= 1
\end{align*}
$$

Note que esta mesma expressão pode ser deduzida para $F = (-c, 0)$ e diretriz $r: x = -\dfrac{a}{e}$, com $c = \sqrt{a^2 - b^2}$ e $c = \sqrt{b^2 - a^2}$. 

</aside>

# Exercícios

<i>Não foram selecionados exercícios ainda...</i>

# Referências 

1. LIMA, G.; SILVA. Geometria analitica. Rio de Janeiro. 2015.