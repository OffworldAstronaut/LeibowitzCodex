# Técnicas de Integração

# Introdução

Neste manuscrito estão listadas e discorridas sobre diversas técnicas que podem auxiliar no cálculo de integrais de diversos tipos de funções.

Este manuscrito está consideravelmente completo, embora esteja <b>em reforma</b>.

# Pré-requisitos

- Integração;

# Mudança de variável

A propriedade da mudança de variável nos permite mudar a variável da função que está sendo integrada, permitindo uma maior facilidade. A ideia por trás dessa propriedade é uma espécie de “inversão” da regra da cadeia.

<aside class="theorem" data-title="Mudança de variável de integração">

Seja $f$ contínua num intervalo $I$ e sejam $a$ e $b$ dois números reais quaisquer em $I$. Seja $g: [c,d] \to I$, com $g'$ contínua em $[c,d]$, tal que $g(c) = a$ e $g(d) = b$. Nestas condições:

$$
\int_{a}^{b} f(x) \ dx = \int_{c}^{d} f(g(u)) \cdot g'(u) \ du
$$

</aside>

Por exemplo, na integração $\int_{2}^{3} (x-2)^8 \ dx$, podemos substituir $u = x-2$ e, consequentemente, $du = dx$. Os limites de integração mudarão de acordo com a nova variável, com $x = 2 \to u = 0, x = 3 \to u = 1$. 

Por fim, a integral se torna $\int_{0}^{1} u^8 \ du$, tremendamente simplificando sua avaliação: 

$$ 
\int_{0}^{1} u^8 \ du = \left[\dfrac{u^9}{9}\right]_{0}^{1} = \dfrac{1^9}{9} - \dfrac{0^9}{9} = \dfrac{1}{9}
$$

<aside class="remark" data-title="Avaliada entre...">

Perceba que a primitiva entre os colchetes com os limites de integração é uma notação condensada para a subtração entre as antiderivadas. Lemos <b>avaliada entre</b> $a$ e $b$, com estes dois números sendo os limites de integração.

</aside>

Por fim, qual o motivo da origem de $du = dx$, e como essa substituição funciona? 

Nesse exemplo, definimos $u = g(x) = x-2$. Pela diferenciação, temos que $\dfrac{du}{dx} = \dfrac{d}{dx}(x-2) = 1 \to du = dx$. Curiosamente, isso <b>não funcionaria</b>, já que notações de derivadas são apenas notações, não "frações" de fato. Entretanto, isso pode ser provado de forma rigorosa, também. 

Sem a utilização de limites de integração, podemos simplesmente escrever 

$$
\int f(g(x))g'(x) \ dx= \int f(u) \ du
$$

com $u = g(x)$. 

# Integração por partes

A <b>integração por partes</b> é uma maneira de “reverter” a regra do produto. 

De fato, podemos provar a propriedade: 

$$
\int f'(x) g(x) \ dx = f(x)g(x) - \int f(x) g'(x) \ dx
$$

A demonstração é bem direta. Basta apenas encontrar a primitiva de $(fg)'$ e rearranjar os termos.

Um bom e simples exemplo para essa regra é a integral $\int x \cos{x} \ dx$. Por meio da integração por partes, podemos definir $f(x)=x$ e $g'(x) = \cos{x}$. Aplicando a regra: 

$$
\int x \cos{x} \ dx = x \sin{x} - \int 1 \cdot \sin{x} = x \sin{x} + \cos{x} + k
$$

Com $k$ sendo a constante de integração, qualquer número real. 

Por meio da inclusão dos limites de integração, isto é, levando em conta integrais definidas, a integração por partes pode ser escrita da seguinte maneira: 

$$
\int_{a}^{b} f(x) g'(x) \ dx= [f(x)g(x)]^{b}_{a} - \int_{a}^{b} f'(x)g(x) \ dx 
$$

O que pode ser útil para cálculos mais concisos.

# Integração por frações parciais

A <b>integração por frações parciais</b> é uma excelente técnica para o auxílio do cálculo de primitivas de funções racionais, isto é, funções da forma 

$$
\dfrac{P(x)}{Q(x)}
$$

com $P(x)$ e $Q(x)$ ambos polinômios. Há uma restrição de grau entre esses polinômios, que será discorrida adiante. 

## Primeiro tipo

Para calcular primitivas da forma

$$
\int \dfrac{P(x)}{(x - \alpha)(x - \beta)} \ dx
$$

com $P(x)$ um polinômio e $\alpha, \beta \in \mathbb{R}$, o que podemos fazer? 

Para isso, considere o teorema a seguir: 

<aside class="theorem" data-title="Decomposição de funções racionais (Tipo 1)">

Sejam $\alpha, \beta, m, n \in \mathbb{R}$. Além disso, $\alpha \neq \beta$. Logo, $\exists A, B \in \mathbb{R}$ tais que 

$$
\begin{align*}
    \dfrac{mx + n}{(x - \alpha)(x - \beta)} &= \dfrac{A}{x - \alpha} + \dfrac{B}{x - \beta} \\ 
    \dfrac{mx + n}{(x - \alpha)^2} &= \dfrac{A}{x-\alpha} + \dfrac{B}{(x - \alpha)^2}
\end{align*}
$$

</aside>

<aside class="proof">

Como vale

$$
\dfrac{A}{x - \alpha} + \dfrac{B}{x - \beta} = \dfrac{(A+B)x - A \beta - \alpha B}{(x-\alpha)(x - \beta)}
$$

basta mostrar que existem $A, B \in \mathbb{R}$ tais que 

$$
\begin{cases}
    A + B = m \\ 
    \beta A + \alpha B = -n
\end{cases}
$$

É possível ver que esse sistema admite solução única dada por 

$$
\begin{array}{cc}
    A = \dfrac{\alpha m + n}{\alpha - \beta} & B = -\dfrac{\beta m + n}{\alpha - \beta}
\end{array}
$$

Para o segundo caso, note que 

$$
\begin{align*}
    \dfrac{xm + n}{(x - \alpha)^2} &= \dfrac{mx - m \alpha}{(x - \alpha)^2} + \dfrac{m \alpha + n}{(x - \alpha)^2} \\ 
    \therefore \dfrac{xm + n}{(x - \alpha)^2} &= \dfrac{m(x - \alpha)}{(x - \alpha)^2} + \dfrac{m \alpha + n}{(x - \alpha)^2} \\ 
\end{align*}
$$

assim, basta tomar $A = m$ e $B = m\alpha + n$. 

</aside>

Caso, em nosso integrando, tivermos $P(x) \lt 2$, poderemos aplicar o teorema e, por consequência, obter 

$$
\begin{align*}
    \int \dfrac{P(x)}{(x - \alpha)(x - \beta)} \ dx &= \int \dfrac{A}{x - \alpha} + \dfrac{B}{x - \beta} \\ 
    \therefore \int \dfrac{P(x)}{(x - \alpha)(x - \beta)} \ dx &= A \ln{|x-\alpha|} + B\ln{|x - \beta|} + k, k \in \mathbb{R}
\end{align*}
$$

Perceba que como este teorema é válido somente se o grau de $P(x)$ for menor do que o polinômio denominador, caso tivermos em mãos um integrando em que isto não aconteça, é necessário efetuar uma divisão de polinômios. De fato, após essa divisão teremos algo na forma 

$$
\dfrac{P(x)}{(x - \alpha)(x - \beta)} = Q(x) + \dfrac{R(x)}{(x - \alpha)(x - \beta)}
$$

<aside class="example" data-title="Integração por frações parciais (Tipo 1)">

Calcule a primitiva a seguir. 

$$
\int \dfrac{x+3}{x^2 - 3x + 2} \ dx 
$$

Inicialmente, note que 

$$
\int \dfrac{x+3}{x^2 - 3x + 2} \ dx = \int \dfrac{x+3}{(x-1)(x-2)} \ dx 
$$

Assim, pelo primeiro caso do teorema, temos que 

$$
\begin{align*}
    \int \dfrac{x+3}{(x-1)(x-2)} \ dx &= \int -\dfrac{4}{x-1} \ dx + \int \dfrac{5}{x-2} \ dx \\ 
    \therefore \int \dfrac{x+3}{(x-1)(x-2)} \ dx &= -4\ln{|x-1|} + 5\ln{|x-2|} + k
\end{align*}
$$

</aside>

## Segundo tipo

O que pode ser feito para o cálculo de primitivas da forma 

$$
\int \dfrac{P(x)}{(x - \alpha)(x - \beta)(x - \gamma)}
$$

com $P(x)$ polinômio e $\alpha, \beta, \gamma \in \mathbb{R}$? 

De forma semelhante, há um teorema que nos pode ser útil. 

<aside class="theorem" data-title="Decomposição de frações racionais (Tipo II)">

Sejam $\alpha, \beta, \gamma, m, n, p \in \mathbb{R}$ com $\alpha,\beta$ e $\gamma$ três números distintos. Logo, $\exists A, B, C \in \mathbb{R}$ tais que

$$
\begin{align*}
    \dfrac{mx^2 + nx + p}{(x - \alpha)(x - \beta)(x - \gamma)} &= \dfrac{A}{x - \alpha} + \dfrac{B}{x - \beta} + \dfrac{C}{x - \gamma} \\ 
    \dfrac{mx^2 + nx + p}{(x - \alpha)(x - \beta)^2} &= \dfrac{A}{x - \alpha} + \dfrac{B}{x - \beta} + \dfrac{C}{(x - \beta)^2}
\end{align*}
$$

</aside>

Assim como o caso anterior, a aplicação do teorema é condicionada ao grau do numerador, que deve ser menor que o do denominador. Caso esta condição não seja atendida, uma divisão de polinômios deve ser efetuada. 

Para o fim dessa discussão sobre frações parciais, uma nota: quando uma função racional possui em seu denominador um polinômio que não pode ser decomposto como nos casos anteriores, uma estratégia interessante a se seguir pode ser escrever esse denominador como uma soma de quadrados e, posteriormente, efetuar uma mudança de variável.

# Substituição trigonométrica 

Ao integramos funções que possuem raízes, pode ser útil realizar uma mudança de variável comumente denominada <b>substituição trigonométrica</b>. Na substituição trigonométrica, radicandos nos formatos $x^2 - a^2$, $x^2 + a^2$ ou $a^2 - x^2$ são simplificados por meio de substituições da forma $x = af(\theta)$, com $f(\theta)$ sendo alguma função trigonométrica — seno, tangente ou secante.

A relação entre as expressões e suas respectivas substituições e identidades úteis é dada pela tabela abaixo: 

|      Expressão     |   Substituição    |             Identidade              |
|--------------------|-------------------|-------------------------------------|
| $\sqrt{a^2 - x^2}$ | $x=a\sin{\theta}$ | $1-\sin^2{\theta} = \cos^2{\theta}$ |
| $\sqrt{a^2 + x^2}$ | $x=a\tan{\theta}$ | $1+\tan^2{\theta} = \sec^2{\theta}$ |
| $\sqrt{x^2-a^2}$   | $x=a\sec{\theta}$ | $\sec^2{\theta}-1 = \tan^2{\theta}$ |

<aside class="example" data-title="Substituição trigonométrica $x=a\sin{\theta}$">

Encontre a primitiva a seguir. 

$$
\int \dfrac{\sqrt{9-x^2}}{x^2} \ dx
$$

Fazendo $x = 3\sin{\theta}$, obtemos: 

$$
\begin{align*}
    \int \dfrac{\sqrt{9-x^2}}{x^2} \ dx &= \int \dfrac{\cos^2{\theta}}{\sin^2{\theta}} \ d\theta \\ 
    &= \int \cot^2{\theta} \ d\theta \\ 
    &= \int \csc^2{\theta} \ d\theta - \int 1 \ d\theta \\ 
    &= -\cot{\theta} - \theta + C
\end{align*}
$$

Como $\theta = \arcsin{\left(\dfrac{x}{3}\right)}$, podemos construir um triângulo retângulo e concluir que: 

$$
\int \dfrac{\sqrt{9-x^2}}{x^2} \ dx = -\dfrac{\sqrt{9-x^2}}{x}-\arcsin{\left(\dfrac{x}{3}\right)} + C
$$

</aside>

<aside class="example" data-title="Substituição trigonométrica $x=a\tan{\theta}$">

Encontre a primitiva a seguir. 

$$
\int \dfrac{1}{x^2\sqrt{x^2 + 4}} \ dx
$$

Fazendo $x = 2\tan{\theta}$, obtemos: 

$$
\begin{align*}
    \int \dfrac{1}{x^2\sqrt{x^2+4}} \ dx &= \dfrac{2}{8}\int \dfrac{\sec{\theta}}{\tan^2{\theta}} \ d \theta \\ 
    &= \dfrac{2}{8} \int \cot{\theta}\csc{\theta} \ d\theta \\ 
    &= -\dfrac{2}{8}\csc{\theta} + C 
\end{align*}
$$

Como $\theta = \arctan{\left(\dfrac{x}{2}\right)}$, podemos construir um retângulo retângulo e concluir que: 

$$
\int \dfrac{1}{x^2\sqrt{x^2 + 4}} \ dx = -\dfrac{2}{8}\dfrac{\sqrt{x^2 + 4}}{x} = -\dfrac{\sqrt{x^2 + 4}}{4x} + C
$$

</aside>

<aside class="example" data-title="Substituição trigonométrica $x=a\sec{\theta}$>

Encontre a primitiva a seguir. 

$$
\int \dfrac{x^2 - 4}{x} \ dx 
$$

Fazendo $x = 2\sec{\theta}$, obtemos: 

$$
\begin{align*}
    \int \dfrac{\sqrt{x^2 - 4}}{x} \ dx &= 2 \int \tan^2{\theta} \ d\theta \\ 
    &= 2 \tan{\theta} - 2\theta + C 
\end{align*}
$$

Como $\theta = \sec^{-1}{\left(\dfrac{x}{2}\right)}$, podemos construir um triângulo retângulo e concluir que: 

$$
\int \dfrac{\sqrt{x^2 - 4}}{x} \ dx = \sqrt{x^2 - 4} - 2 \sec^{-1}{\left(\dfrac{x}{2}\right)} + C
$$

</aside>

# Substituição pela tangente da metade de um arco

A mudança de variável

$$
u = \tan{\dfrac{\alpha x}{2}}
$$

pode ser útil sempre que o integrando for uma função racional cujas variáveis do numerador e do denominador são, respectivamente, $\sin{\alpha x}$ e $\cos{\alpha x}$.

Durante esse processo é importante a consideração de duas identidades trigonométricas: 

$$
\begin{align*}
    \sin{\alpha x} &= \dfrac{2 \tan{\dfrac{\alpha x}{2}}}{1 + \tan^2{\dfrac{\alpha x}{2}}} \\ 
    \cos{\alpha x} &= \dfrac{1 - \tan^2{\dfrac{\alpha x}{2}}}{1 + \tan^2{\dfrac{\alpha x}{2}}}
\end{align*}
$$

Para ilustrar isso, vamos recorrer a um exemplo. 

<aside class="example" data-title="Substituição pela tangente da metade de um arco">

Calcule a primitiva a seguir. 

$$
\int \dfrac{1}{\cos{x}} \ dx 
$$

Note que 

$$
\int \dfrac{1}{\cos{x}} \ dx  = \int \dfrac{1 + \tan^2{\dfrac{x}{2}}}{1 - \tan^2{\dfrac{x}{2}}} \ dx 
$$

Assim, fazendo $u = \tan{\dfrac{x}{2}}$, temos que $du = \dfrac{1}{2}\left(1 + \tan^2{\dfrac{x}{2}}\right) \ dx$, obtemos

$$
\int \dfrac{1}{\cos{x}} \ dx = \int \dfrac{1+u^2}{1 - u^2} \cdot \dfrac{2 du}{1 + u^2} = \int \dfrac{2}{1-u^2} \ du
$$

Como $\dfrac{2}{1 - u^2} = \dfrac{1}{1-u} + \dfrac{1}{1 + u}$, temos então que 

$$
\int \dfrac{1}{\cos{x}} \ dx = - \ln{|1-u|} + \ln{|1+u|} + k = \ln{\left|\dfrac{1 + u}{1 - u}\right|} + k
$$

E, portanto 

$$
\int \dfrac{1}{\cos{x}} \ dx = \ln{\left|\dfrac{1 + \tan{\dfrac{x}{2}}}{1 - \tan{\dfrac{x}{2}}}\right|} + k, k \in \mathbb{R}
$$

Por outro lado, como $\dfrac{1 + \tan{\dfrac{x}{2}}}{1 - \tan{\dfrac{x}{2}}} = \sec{x} + \tan{x}$, temos, finalmente, que 

$$
\int \dfrac{1}{\cos{x}} \ dx = \ln{|\sec{x} + \tan{x}|} + k, k \in \mathbb{R}
$$

</aside>

# Primitivas de potências de trigonométricas

É possível encontrar algumas propriedades que facilitam o cálculo das primitivas de produtos de funções trigonométricas e em especial suas potências, inclusive por <b>fórmulas de recorrência</b>. 

O primeiro caso notável é o da integral $\int \sin^n{x} \cdot \cos^m{x} \ dx$.

Caso $n$ seja ímpar, um atalho rápido é substituir $u = \cos{x}$. Caso $m$ seja ímpar, um outro atalho é substituir $u=\sin{x}$. Se ambos forem pares, a decisão mais prática é reescrever 

$$
\begin{align*} 
\sin^2{x} &= \dfrac{1 - \cos{2x}}{2} \\ 
\cos^2{x} &= \dfrac{1 + \cos{2x}}{2}
\end{align*}
$$

Além disso, temos o caso da integral $\int \sec^n{x} \tan^m{x} \ dx$, que pode ser da maneira:

$$
\int \sec^n{x} \tan^m{x} \ dx = \begin{cases}
\int \sec^{n-1}{x} \cdot (\sec^2{x} - 1)^{\dfrac{m-1}{2}} \sec{x} \tan{x} \ dx & m\text{ ímpar} \\ 
\int \sec^n{x} \cdot (\sec^2{x} - 1)^\dfrac{m}{2} \ dx & m \text{ par}
\end{cases}
$$

No primeiro caso de paridade, ainda é útil a substituição $u=\sec{x}$. 

## Fórmulas de recorrência

Abaixo estão listadas algumas expressões de recorrência para o cálculo das primitivas das potências de diversas funções trigonométricas. 

$$
\begin{align*}
    \int \sin^n{x} \ dx &= -\dfrac{1}{n} \sin^{n-1} x \cos x + \dfrac{n-1}{n} \int \sin^{n-2}{x} \ dx \ (n \ge 2) \\ 
    \\
    \int \cos^n{x} \ dx &= \dfrac{1}{n} \cos^{n-1}{x} \sin{x} + \dfrac{n-1}{n} \int \cos^{n-2}{x} \ dx \ (n \ge 2) \\ 
    \\
    \int \tan^n{x} \ dx &= \dfrac{\tan^{n-1}{x}}{n-1} - \int \tan^{n-2}{x} \ dx \ (n \ge 2)\\ 
    \\
    \int \sec^n{x} \ dx &= \dfrac{\sec^{n-2}{x}  \tan{x}}{n-1} + \dfrac{n-2}{n-1} \int \sec^{n-2}{x} \ dx \ (n \ge 2) \\
\end{align*}
$$

<aside class="proof" data-title="Fórmula de recorrência para o seno">

Iremos nos utilizar de integração por partes. 

$$
\begin{align*}
    \int \sin^n{x} \ dx &= \int \sin{x} \sin^{n-1}{x} \ dx \\ 
                        &= -\cos{x} \sin^{n-1}{x} + \int (n-1)\cos^2{x} \sin^{n-2}{x} \ dx \\ 
                        &= -\sin^{n-1}{x}\cos{x} + (n-1)\int \sin^{n-2}{x} \ dx + (1-n) \int \sin^n {x} \ dx
\end{align*}
$$

Logo, 

$$
\begin{align*}
    \int \sin^{n}{x} \ dx &= -\dfrac{1}{n}\sin^{n-1}{x} \cos{x} + \dfrac{n-1}{n}\int \sin^{n-2} \ dx
\end{align*}
$$

</aside>

<aside class="proof" data-title="Fórmula de recorrência para o cosseno">

Iremos nos utilizar de integração por partes. 

$$
\begin{align*}
    \int \cos^{n}{x} \ dx &= \int \cos{x} \cos^{n-1}{x} \ dx \\ 
                          &= \sin{x} \cos^{n-1}{x} + \int (n-1)\sin^2{x} \cos^{n-2}{x} \ dx \\ 
                          &= \sin{x} \cos^{n-1}{x} + (n-1)\int \cos^{n-2}{x} \ dx + (1-n) \int \cos^{n}{x} \ dx
\end{align*}
$$

Portanto, 

$$
\begin{align*}
    \int \cos^{n}{x} \ dx &= \dfrac{1}{n}\sin{x} \cos^{n-1}{x} + \dfrac{n-1}{n} \int \cos^{n-2}{x} \ dx
\end{align*}
$$

</aside>

<aside class="proof" data-title="Fórmula de recorrência para a tangente">

Iremos nos utilizar de integração por partes. 

$$
\begin{align*}
    \int \tan^n{x} \ dx &= \int \tan^{n-2}{x}\tan^2{x}  \ dx \\ 
                        &= \int (\tan^{n-2}{x})(\sec^2{x} - 1) \ dx \\ 
                        &= \int \tan^{n-2}{x} \sec^2{x} \ dx - \int \tan^{n-2}{x} \ dx
\end{align*}
$$

Tomando $u = \tan{x}$: 

$$
\begin{align*}
    \int \tan^n{x} \ dx &= \int u^{n-2} \ du - \int \tan^{n-2}{x} \ dx \\ 
    &= \dfrac{\tan^{n-1}{x}}{n-1} - \int \tan^{n-2}{x} \ dx 
\end{align*}
$$

</aside>

<aside class="proof" data-title="Fórmula de recorrência para a secante">

Iremos nos utilizar de integração por partes. 

$$
\begin{align*}
    \int \sec^n{x} \ dx &= \int \sec^{n-2}{x} \sec^{2}{x} \ dx \\ 
                        &= \tan{x} \sec^{n-2}{x} - \int (n-2)\tan^2{x} \sec^{n-2}{x} \ dx \\ 
                        &= \tan{x} \sec^{n-2}{x} - (n-2)\int \sec^n{x} \ dx + (n-2) \int \sec^{n-2}{x} \ dx 
\end{align*}
$$

Assim, 

$$
\begin{align*}
    \int \sec^{n}{x} \ dx &= \tan{x} \sec^{n-2}{x} - (n-2) \int \sec^{n}{x} \ dx + (n-2) \int \sec^{n-2} \ dx \\ 
                          &= \dfrac{\tan{x}\sec^{n-2}{x}}{n-1} + \dfrac{n-2}{n-1}\int \sec^{n-2}{x} \ dx 
\end{align*}
$$

</aside>

# Exercícios 

## Problemas 

<aside class="exercise" data-title="Problema 1">

Calcule as primitivas: 

$$
\int 2x \sqrt{1 + x^2} \, dx
$$

</aside>

<aside class="exercise" data-title="Problema 2">

Calcule as primitivas: 

$$
\int x^3 \cos{(x^4 + 2)} \, dx
$$

</aside>

<aside class="exercise" data-title="Problema 3">

Calcule as primitivas:

$$
\int \dfrac{x}{\sqrt{1-4x^2}} \, dx
$$

</aside>

<aside class="exercise" data-title="Problema 4">

Calcule as primitivas: 

$$
\int e^{5x} \, dx
$$

</aside>

<aside class="exercise" data-title="Problema 5">

Calcule as primitivas: 

$$
\int  x^5\sqrt{1 + x^2} \, dx 
$$

</aside>

<aside class="exercise" data-title="Problema 6">

Calcule as primitivas: 

$$
\int e^x \sin{e^x} \, dx 
$$

</aside>

<aside class="exercise" data-title="Problema 7">

Calcule as primitivas: 

$$
\int \dfrac{1+x}{1+x^2} \, dx 
$$

</aside>

<aside class="exercise" data-title="Problema 8">

Calcule as primitivas: 

$$
\int t\sin{(2t)} \, dt 
$$

</aside>

<aside class="exercise" data-title="Problema 9">

Calcule as primitivas: 

$$
\int \cos{x}\ln{(\sin{x})} \, dx 
$$

</aside>

<aside class="exercise" data-title="Problema 10">

Calcule as primitivas: 

$$
\int x \sin^3{x} \, dx 
$$

</aside>

<aside class="exercise" data-title="Problema 11">

Calcule as primitivas: 

$$
\int \dfrac{1-\tan^2{x}}{\sec^2{x}} \, dx
$$

</aside>

<aside class="exercise" data-title="Problema 12">

Calcule as primitivas: 

$$
\int \dfrac{dx}{\cos{(x)}-1}
$$

</aside>

## Soluções

<aside class="exercise" data-title="Solução 1">

Tomando $x^2 + 1 = u$, temos que $du = 2xdx \iff dx = \dfrac{du}{2x}$.

$$
\begin{align*}
    \int 2x \sqrt{1+x^2} \ dx &= \int \sqrt{u} \ du \\ 
                              &= \dfrac{u^{3/2}}{\frac{3}{2}} = \dfrac{2}{3}u^{3/2} \\ 
                              &= \dfrac{2}{3}(x^2 + 1)^{3/2} + C
\end{align*}
$$

</aside>

<aside class="exercise" data-title="Solução 2">

Tomando $u = x^4 + 2$, temos que $du = 4x^3 dx \iff dx = \dfrac{du}{4x^3}$. 

$$
\begin{align*}
    \int x^3 \cos{(x^4 + 2)} \ dx &= \frac{1}{4}\int \cos{u} \ du \\ 
                                  &= \frac{1}{4}\sin{u} = \frac{1}{4}\sin{x^4 + 2} + C 
\end{align*}
$$

</aside>

<aside class="exercise" data-title="Solução 3">

Tomando $u = 1-4x^2$, temos que $du = -8xdx \iff dx = \dfrac{du}{-8x}$.

$$
\begin{align*}
    \int \dfrac{x}{\sqrt{1 - 4x^2}} \ dx &= -\dfrac{1}{8}\int \dfrac{1}{\sqrt{u}} \ du \\ 
                                         &= -\dfrac{1}{4} \sqrt{u} + C \\ 
                                         &= -\dfrac{1}{4} \sqrt{1 - 4x^2} + C
\end{align*}
$$

</aside>

<aside class="exercise" data-title="Solução 4">

Tomando $u = 5x$, temos que $du = 5dx \iff dx = \dfrac{du}{5}$. 

$$
\begin{align*}
    \int e^{5x} \ dx &= \dfrac{1}{5} \int e^u \ du = \dfrac{1}{5}e^{5x} + C
\end{align*}
$$

</aside>

<aside class="exercise" data-title="Solução 5">

Tomando $u = 1+x^2$, temos que $du = 2xdx \iff xdx = \dfrac{1}{2} du$. Além disso, $u = 1+x^2 \implies (u-1)^2 = x^4$.

$$
\begin{align*}
    \int x^5\sqrt{1+x^2} \ dx &= \int x \cdot  x^4\sqrt{1 + x^2} \ dx \\ 
                               &= \dfrac{1}{2}\int (u-1)^2 \sqrt{u} \ du \\ 
                               &= \dfrac{1}{2}\left(\int u^{5/2} \ du - 2 \int u^{3/2} \ du + \int u^{1/2} \ du\right) \\ 
                               &= \dfrac{1}{7}u^{7/2} - \dfrac{2}{5}u^{5/2} + \dfrac{1}{3}u^{3/2} + C
\end{align*}
$$

</aside>

<aside class="exercise" data-title="Solução 6">

Tomando $e^x = u$, $du = e^x dx$.

$$
\int e^x \sin{e^x} \ dx = \int \sin{u} \ du = -\cos{u} = -\cos{e^x} + C
$$

</aside>

<aside class="exercise" data-title="Solução 7">

Rearranjando a integral: 

$$
\int \dfrac{1+x}{1+x^2} \ dx = \int \dfrac{1}{1+x^2} \ dx + \int \dfrac{x}{1+x^2} \ dx = \arctan{x} + \int \dfrac{x}{1+x^2} \ dx 
$$

Se $1+x^2 = u$, $du = 2xdx$. Logo, 

$$
\int \dfrac{x}{1+x²} \ dx = \dfrac{1}{2}\int \dfrac{1}{u} \ du = \dfrac{1}{2}\ln|1+x^2| + C
$$

Portanto, 

$$
\int \dfrac{1+x}{1+x^2} \ dx = \arctan{x} + \dfrac{1}{2}\ln|1+x^2| + C 
$$

</aside>

<aside class="exercise" data-title="Solução 8">

Por integração por partes: 

$$
\begin{align*}
    \int t \sin{2t} \ dt &= -\dfrac{1}{2}t\cos{2t} + \dfrac{1}{2}\int \cos{2t} \ dt 
                         &= \dfrac{\sin{2t}-2t\cos{2t}}{4} + C
\end{align*}
$$

</aside>

<aside class="exercise" data-title="Solução 9">

Por integração por partes: 

$$
\begin{align*}
    \int \cos{x} \ln{\sin{x}} \ dx &= \sin{x}\ln{(\sin{x})} - \int \cos{x} \ dx \\ 
                                   &= \sin{x}(\ln{\sin{x}}-1) + C
\end{align*}
$$

</aside>

<aside class="exercise" data-title="Solução 10">

<i>Esta solução ainda não foi escrita...</i>

</aside>

<aside class="exercise" data-title="Solução 11">

Utilizando a identidade $\tan^2{x} + 1 = \sec^2{x}$ e simplificando a integral: 

$$
\begin{align*}
    \int \dfrac{1-\tan^2{x}}{\sec^2{x}} \ dx &= \int \dfrac{1}{\sec^2{x}} \ dx - \int \dfrac{\tan^2{x}}{\sec^2{x}} \ dx \\
    
    &= \int \cos^2{x} - \sin^2{x} \ dx \\
    &= \int \cos{2x} \ dx = \dfrac{1}{2}\sin{2x} + C
    
\end{align*}
$$

</aside>

<aside class="exercise" data-title="Solução 12">

<i>Esta solução ainda não foi escrita...</i>

</aside>

# Referências 

1. <i>Playlist</i> de cálculo diferencial e integral da USP — Coleção de aulas com o prof. Dr. Alexandre Lymberopoulos (<a target="_blank" href="https://www.youtube.com/playlist?list=PLAudUnJeNg4tr-aiNyYCXE46L3qEZ2Nzx">Acesse aqui</a>);
2. GUIDORIZZI, Hamilton Luiz. Um curso de cálculo. 5.ed., reimpr. Rio de Janeiro: LTC, 2011. 530 p. LTC