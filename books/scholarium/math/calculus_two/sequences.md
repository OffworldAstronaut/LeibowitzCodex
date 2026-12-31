# Sequências

# Introdução 

Este documento encontra-se consideravelmente desenvolvido. Entretanto, este encontra-se <b>em reforma</b>.

# Pré-requisitos

- Funções; 

# Sequências

Uma <b>sequência</b> (também chamada <b>sucessão</b>) é uma função $f: D_f \to \mathbb{R}$ com a restrição de que $D_f \subset \mathbb{N}$. 

Daqui em diante, iremos considerar sequências cujo domínio é da forma 

$$
D_f = \{n \in \mathbb{N} | n \ge q\}
$$

com $q$ natural fixo. 

Sendo sequências funções, estas podem ser definidas através de uma expressão para seu <b>termo geral</b> $a_n$, como por exemplo a sequência $\{1, 2, 4, 8, \dots\}$ cujo termo geral é $a_n = 2^n, n \in \mathbb{N}$ com $n \ge 0$. Por outro lado, nem toda sequência pode ser expressa por meio de uma lei de formação concisa. Muitas, assim, são definidas por expressões de recorrência, com o n-ésimo termo dependendo dos anteriores: é o caso da famosa <i>sequência de Fibonacci</i>, nomeada em homenagem ao italiano Leonardo Fibonacci (1170-1250), que encontrou-a e popularizou-a ao resolver um problema sobre a reprodução de coelhos. 

<aside class="example" data-title="Sequência de Fibonacci">

Definimos $f_n: D_f \to \mathbb{N}$ a sequência regida pelas condições: $f_1 = f_2 = 1$; $f_n = f_{n-1} + f_{n-2}$; $D_f = \{n \in \mathbb{N} | n \ge 3\}$ como a sequência de Fibonacci. Seus primeiros termos são, assim, $\{1, 1, 2, 3, 5, 8, 13, 21, \dots\}$.

</aside>

<aside class="definition" data-title="Convergência e divergência">

Considere uma sequência de termo geral $a_n$ e $a \in \mathbb{R}$ qualquer. 

Temos que: 

$$
\begin{align*}
    \lim_{n \to \infty} a_n &= a \iff \forall \varepsilon \gt 0, \exists n_0 \in \mathbb{N} \, | n \gt n_0 \implies a - \varepsilon \lt a_n \lt a + \varepsilon \\ 

    \lim_{n \to \infty} a_n &= \infty \iff \forall \varepsilon \gt 0, \exists n_0 \in \mathbb{N} \, | n \gt n_0 \implies a_n \gt \varepsilon \\ 

    \lim_{n \to \infty} a_n &= -\infty \iff \forall \varepsilon\gt 0, \exists n_0 \in \mathbb{N} \, | n \gt n_0 \implies a_n \lt -\varepsilon
\end{align*}
$$

Se $\lim_{n \to \infty} a_n$ for finito, dizemos que a sequência $a_n$ é <b>convergente</b>. Caso contrário, esta é <b>divergente</b>. 

É intuitivo perceber que todas as propriedades de limite no infinito de funções monovariáveis reais aplicam-se aqui. 

</aside>

<aside class="example" data-title="Limite infinito de uma sequência>

<b>Exemplo</b> — Avalie o limite no infinito da sequência cujo termo geral é dado por:

$$
a_n = \dfrac{n^2 + 3n - 1}{2n^2 + 5}
$$

Assim, tomando o limite da sequência no infinito, obtemos: 

$$
\begin{align*}
    \lim_{n \to \infty} \left(\dfrac{n^2 + 3n - 1}{2n^2 + 5} \right) &= \lim_{n \to \infty} \left(\dfrac{1 + 3/n - 1/n^2}{2 + 5/n^2}\right) \\ 
    &= \dfrac{1}{2}
\end{align*}
$$

</aside>

<aside class="theorem">

Se $\lim_{n \to \infty} |a_n| = 0$, então $\lim_{n \to \infty} a_n = 0$. 

</aside>

<aside class="theorem">

Se $\lim_{n \to \infty} a_n = L$ e $f: D_f \to \mathbb{R}$ contínua em $L$, então $\lim_{n \to \infty} f(a_n) = f(L)$. 

</aside>

Um resultado notável é a validade do teorema do confronto para sequências. 

<aside class="theorem" data-title="Teorema do confronto para sequências">

Dado um natural $n_1$ tal que $\forall n \ge n_1, a_n \le b_n \le c_n$ e um $L \in \mathbb{R}$, 

$$
\lim_{n \to \infty} a_n = L = \lim_{n \to \infty} c_n \implies \lim_{n \to \infty} b_n = L
$$

</aside>

<aside class="proof">

Como $\lim_{n \to \infty} a_n = L = \lim_{n \to \infty} c_n$, dado $\varepsilon \gt 0, \exists n_0 \in \mathbb{R}$ maior que $n_1$ tal que: 

$$
n \gt n_0 \implies 
\begin{cases}
    L - \varepsilon \lt a_n \lt L + \varepsilon \\ 
    L - \varepsilon \lt c_n \lt L + \varepsilon
\end{cases}
$$

Por hipótese, vale $n \gt n_0 \implies L - \varepsilon \lt a_n \le b_n \le c_n \lt L + \varepsilon$ e, portanto, $n \gt n_0 \implies L - \varepsilon \lt b_n \lt L + \varepsilon$, isto é: 

$$
\lim_{n \to \infty} b_n = L
$$

Provado.

</aside>

<aside class="lemma">

Dada uma sequência de termo geral 

$$
s_n = \sum_{k = 0}^n t^k
$$

com $t \in [0, 1)$, temos que $s_n = \dfrac{1 - t^{n+1}}{1 - t}$. 

</aside>

<aside class="proof">

Temos que $s_n = 1 + t + t^2 + \dots + t^{n-1} + t^n$. 

Multiplicando ambos os membros por $t$: 

$$
ts_n = t + t^2 + \dots + t^n + t^{n+1}
$$

Subtraindo membro a membro, obtemos: 

$$
s_n(1-t) = 1-t^{n+1}
$$

E, consequentemente: 

$$
s_n = \dfrac{1-t^{n+1}}{1-t}
$$

Perceba que $s_n$ é precisamente a soma dos termos da progressão geométrica $1, t, t^2, \dots, t^n$. 

</aside>

<aside class="theorem">

Dada uma sequência de termo geral $t^k, t \in [0, 1)$, é válido que 

$$
\lim_{n \to \infty}\sum_{k=1}^n t^k = \dfrac{t}{1-t}
$$

</aside>

<aside class="proof">

Temos que: 

$$
\sum_{k=1}^n t^k = 1 + t + t^2 + \dots + t^n = t(1 + t + \dots + t^{n-1})
$$

Pelo lema anterior, vale: 

$$
\sum_{k=1}^n t^k = t\left(\dfrac{1-t^n}{1-t}\right)
$$

Além disso, como $t \in [0,1)$, $\lim_{n \to \infty}t^n = 0$. 

Segue que: 

$$
\lim_{n \to \infty} \sum_{k=1}^n t^k = \dfrac{t}{1-t}
$$

Provado.

</aside>

<aside class="theorem">

Seja $a_n$ uma sequência de forma que

$$
\lim_{n \to \infty} a_n = a
$$

Logo, $\lim_{n \to \infty} \dfrac{a_1 + \dots + a_n}{n} = a$. 

</aside>

<aside class="proof">

Precisamos mostrar que $\forall \varepsilon \gt 0, \exists n_0 \in \mathbb{N}$ tal que 

$$
n \gt n_0 \implies \left|\dfrac{a_1 + \dots + a_n}{n}-a\right| \lt \varepsilon 
$$

Por hipótese, sabemos que $\lim_{n \to \infty} a_n = a$. Segue que $\forall \varepsilon \gt 0, \exists p \in \mathbb{N}$ tal que 

$$
n \gt p \implies a - \dfrac{\varepsilon}{2} \lt a_n \lt a + \dfrac{\varepsilon}{2} \iff n \gt p \implies -\dfrac{\varepsilon}{2} \lt a_n - a \lt \dfrac{\varepsilon}{2}
$$

Tomemos então $n \gt p$. Consequentemente, teremos as $(n-p)$ desigualdades: 

$$
\begin{align*}
    -\dfrac{\varepsilon}{2} \lt a_{p+1} &- a \lt \dfrac{\varepsilon}{2} \\ 
    &\vdots \\ 
    -\dfrac{\varepsilon}{2} \lt a_n &- a \lt \dfrac{\varepsilon}{2}
\end{align*}
$$

Somando-as membro a membro, obtemos: 

$$
n \gt p \implies -\dfrac{\varepsilon}{2} \lt \dfrac{(a_{p+1} - a) + \dots + (a_n - a)}{n-p} \lt \dfrac{\varepsilon}{2}
\iff n \gt p \implies \left|\dfrac{(a_{p+1} - a) + \dots + (a_n - a)}{n-p}\right| \lt \dfrac{\varepsilon}{2}
$$

Como $p$ é um natural fixo, resulta: 

$$
\lim_{n \to \infty} \dfrac{(a_1-a)+(a_2-a)+\dots+(a_p-a)}{n} = 0
$$

Logo, $\exists q \in \mathbb{N}$ tal que: 

$$
n \gt q \implies \left|\dfrac{(a_1-a)+\dots+(a_p-a)}{n}\right| \lt \dfrac{\varepsilon}{2}
$$

Assim, defina $n_0 = \max{\{p, q\}}$. Das duas expressões anteriores segue que $\forall n \gt n_0$, 

$$
\left|\dfrac{a_1 + a_2 + \dots + a_n}{n}-a\right| \le \left|\dfrac{(a_1 - a) + (a_2 - a) + \dots + (a_p - a)}{n}\right| + \left|\dfrac{(a_{p+1}-a)+(a_{p+2}-a)+\dots+(a_n-a)}{n}\right| \lt \dfrac{\varepsilon}{2} + \left|\dfrac{(a_{p+1}-a)+(a_{p+2}-a)+\dots+(a_n-a)}{n-p}\right|\dfrac{n-p}{n} \lt \varepsilon
$$

(Note que $n \gt p \implies \dfrac{n-p}{n} \lt 1$)

Logo, $n \gt n_0 \implies \left|\dfrac{a_1 + a_2 + \dots + a_n}{n} - a \right| \lt \varepsilon$ 

e, portanto, 

$$
\lim_{n \to \infty} \dfrac{a_1 + a_2 + \dots + a_n}{n} = a
$$

Uma interpretação para esse resultado é que a média aritmética dos $n$ primeiros termos de uma sequência $a_n$ converge para $a$ se a sequência também converge para $a$. 

</aside>

<aside class="remark">

Seja $f(x): [q, +\infty] \to \mathbb{R}, q \in \mathbb{N}$. Além disso, seja a sequência de termo geral 

$$
a_n = f(x), n \ge q
$$

Verifica-se que $\lim_{n \to \infty}a_n = \lim_{x \to \infty} f(x)$. Desde que o limite do segundo membro exista (finito ou infinito).

</aside>

## Sequências crescentes e sequências decrescentes 

Como ressalva inicial, todos os resultados desta seção em diante serão expressos para sequências $a_n, n \ge 0$. Isto se deve à constatação de que trabalhar com uma sequência $a_n, n \ge q, q \in \mathbb{N}$ fixo é equivalente a trabalhar com uma sequência $a_{n+q}, n \ge 0$. 

Assim, seja $a_n$ uma sequência. Dizemos que $a_n$ é crescente se, dados $m, n \in \mathbb{N}$, vale

$$
m \lt n \implies a_m \le a_n
$$

Caso $m \lt n \implies a_n \le a_m$, dizemos que a sequência $a_n$ é decrescente. 

Sequências <b>monótonas</b> são crescentes ou decrescentes em todo o seu domínio. Sequências limitadas <b>superiormente</b> possuem um teto: $\exists \beta \in \mathbb{R}$ tal que $\forall n \in \mathbb{N}, a_n \le \beta$. Por outro lado, sequências limitadas <b>inferiormente</b> possuem um piso: $\exists \alpha \in \mathbb{R}$ tal que $\forall n \in \mathbb{N}, a_n \ge \alpha$. 

Uma sequência é dita <b>limitada</b> se esta for limitada superiormente e inferiormente.

<aside class="theorem">

Seja $a_n$ uma sequência crescente.[^1]

Logo, se $a_n$ for uma sequência limitada superiormente, $a_n$ é convergente. Por outro lado, se $a_n$ não é limitada superiormente, $a_n$ diverge para $\infty$.

</aside>

<aside class="proof">

Inicialmente, vamos provar a primeira afirmação. Considere o conjunto $\{a_n | n \ge 0\}$. Perceba que este é não-vazio e limitado superiormente. Consequentemente, admite supremo. Vamos denotá-lo por $a = \sup{\{a_n, n \ge 0\}}$. 

Nosso objetivo será mostrar que $\lim_{n \to \infty}a_n = a$. 

Como $a$ é o supremo deste conjunto, $\forall \varepsilon \gt 0$ existe pelo menos um $n_0 \in \mathbb{N}$ tal que 

$$
a - \varepsilon \lt a_n \le a 
$$

(Se não existisse $n_0$ que satisfizesse esta condição, $a$ não seria supremo do conjunto e estaríamos caindo em contradição)

Como $a_n$ é crescente, por hipótese: 

$$
n \gt n_0 \implies a - \varepsilon \lt a_n \implies a - \varepsilon \le a \lt a + \varepsilon
$$

Consequentemente, $\lim_{n \to \infty} a_n = a$. 

Para a segunda afirmação, perceba que $a_n$ não é limitada superiormente e, portanto, $\forall \varepsilon \gt 0$, existe pelo menos um natural $n_0$ tal que $a_{n_0} \gt \varepsilon$. Como $a_n$ é crescente por hipótese, 

$$
n \gt n_0 \implies a_n \ge \varepsilon
$$

Isto é, $\lim_{n \to \infty} a_n = \infty$. Para uma sequência crescente só há dois caminhos: convergir ou divergir para $\infty$.

</aside>

# Exercícios

<i>Os exercícios não foram selecionados ainda...</i>

# Referências 

1. GUIDORIZZI, Hamilton Luiz. Um curso de cálculo. Vol. 4. 5.ed., reimpr. Rio de Janeiro: LTC, 2011. LTC. 
2. STEWART, James. Cálculo. Volume 2. 7. ed. São Paulo: Cengage Learning, 2013.

[^1]: Este resultado é análogo para sequências decrescentes e limitadas inferiormente. De forma geral, toda sequência monótona e limitada deve convergir. 