# 🚗 Projeto 04 - JSX e Componente (Lista de Carros)

## 🎯 Objetivo
Criar um componente `Carro.jsx` que retorne uma **lista de 5 carros** usando renderização de listas em JSX.

## 📋 O que foi feito
- Criado o componente `Carro.jsx` que renderiza uma lista de 5 carros
- Cada carro exibe: **Nome**, **Modelo**, **Marca** e **Preço**
- Utilizado o método `.map()` para renderizar a lista dinamicamente
- Cada item da lista possui uma `key` única

## 🧠 Conceitos React utilizados
**Renderização de Listas**: Em React, não podemos simplesmente colocar um `for` dentro do JSX. Em vez disso, usamos o método `.map()` do JavaScript para percorrer um array e transformar cada item em um elemento JSX.

**Key**: O atributo `key` é obrigatório quando renderizamos listas no React. Ele ajuda o React a identificar cada elemento de forma única, melhorando a performance e evitando bugs quando a lista é atualizada.

## 🛠️ Tecnologias utilizadas
- React JS
- Vite
- JSX
- Renderização de Listas
- Componentes

## 📁 Estrutura dos arquivos