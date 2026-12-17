# React practice exam

**Suggested time:** 2 hours. Start from an empty folder, use the theory notes freely, and don't look at `react-exam-prep` until you're done.

Follow the course conventions: lists built with `for...of` into a `JSX.Element[]`, named `useEffect` functions, and props typed with type aliases.

---

## 0. Setup and menu (do this first)

1. Create a Vite + React + TypeScript project and install `axios` and `react-router-dom`.
2. Put each exercise in its own file under `src/exercicis/` (`Exercici1.tsx` ... `Exercici6.tsx`). Sub-components can live in the same file or next to it.
3. Build a menu with react-router:
   - a layout with a `<nav>` of `<Link>`s to every exercise, and an `<Outlet />`
   - an index route showing your name and "Pràctica examen React"
   - one route per exercise (`/exercici1` ... `/exercici6`)
   - a `*` route showing "Pàgina no trobada"

**Check:** every link works, the nav stays visible on every page, and `/whatever` shows the 404.

---

## 1. Llibreria (props, events, conditions, lists)

Hard-code an array of at least 5 books in the parent:

```ts
type Book = { id: number; title: string; author: string; available: boolean };
```

1. A `BookCard` child receives a `book` and an `onBorrow: (id: number) => void` prop.
   - It shows the title and author, plus "Disponible" or "Prestat" (ternary).
   - Its "Agafar" button only renders when the book is available (`&&`), and it calls `onBorrow`.
2. The parent keeps the books in state. Borrowing marks that book as not available. Don't mutate the array: build a new one.
3. A checkbox "Només disponibles" filters the list.
4. When nothing matches, show "No hi ha llibres" instead of an empty list.
5. A counter at the top shows how many books are available. Compute it during render, not in an effect.

**Check:** borrow every book with the filter on. The empty message should appear.

---

## 2. Cronòmetre (useState, useRef, mount/unmount)

1. Start, Stop and Reset buttons, showing tenths of a second (e.g. `12.3 s`).
   - Keep the interval id in a `useRef`. Pressing Start twice must not run two intervals.
2. An input "Nom de la volta" plus a "Volta" button that saves `{ name, time }` into a list of laps. After saving, clear the input and focus it again using a ref.
3. Show the laps in a `LapList` child (laps passed as a prop). A "Mostrar/Amagar voltes" button mounts and unmounts it with `&&`.
   - The laps live in the parent, so they survive while `LapList` is hidden.

**Check:** save a few laps, hide the list, save another, and show it again. All of them should be there.

---

## 3. Idiomes (useContext)

1. Create a `LanguageContext` holding `{ language, setLanguage }`, where `language` is `'ca' | 'es' | 'en'`.
2. Write a translations object with at least `title`, `welcome` and `footer` for each language.
3. Component tree (no props passed down except `children`, if you use it):

   ```
   Exercici3 (owns the state, provides the context)
   └── Page
       ├── Header      → shows title + a <select> to change the language
       ├── Content
       │   └── Welcome → shows welcome
       └── Footer      → shows footer
   ```

**Check:** changing the select updates all three texts. `Welcome`, three levels down, reads the context directly.

---

## 4. Directori d'usuaris (useEffect, fetch, axios, useMemo)

API: `https://jsonplaceholder.typicode.com`

1. On mount, load `/users` with **fetch**. Check `response.ok`, and show "Carregant..." while loading and an error message on failure.
2. Show the users in a `<table>` (name, email, city: `address.city`).
3. A search input filters the table by name. Compute the filtered list with `useMemo`.
4. Clicking a row selects that user. Then load their posts with **axios** from `/posts`, using `params: { userId }`, and list the titles below the table.
   - Ignore stale responses in the effect cleanup.
   - Show "Carregant posts..." while they load.

**Check:** change the URL to a wrong one and you should see your error message. Click rows quickly: the posts shown must always match the last row you clicked.

---

## 5. Entrades de concert (useActionState, no API)

Concerts: hard-code 3, each with a name and a price.

1. Each concert is its own `<form>` sharing the same `formAction`, with:
   - a hidden input holding the concert name, and another holding its price
   - two buttons with the same `name` and different `value`s: "+1" and "-1"
2. The action `(previousState, formData)` returns the new state:
   - a quantity per concert (never below 0)
   - the total price
   - a `lastMessage` like "Afegida 1 entrada per a X" or "No en tens cap de X"
3. Show the quantities, total and last message under the forms.

**Check:** pressing -1 on a concert you have 0 tickets for shows the message and leaves the state unchanged.

---

## 6. Gestor de posts (useActionState with an API)

API: `https://dummyjson.com`

1. **Search form:** an input `q` and a "Cercar" button.
   - The async action GETs `/posts/search` with `params: { q, limit: 5 }` and returns `{ posts, error }`.
   - While `isPending`, disable the button and show "Cercant...".
   - Response shape: `{ posts: [{ id, title, ... }], total, ... }`.
2. **Create form:** inputs `title` and `body` (both `required`) and a "Crear" button.
   - The async action POSTs `{ title, body, userId: 5 }` as `data` to `/posts/add`.
   - It returns `{ createdPost, error }`, and the page shows "Creat el post #<id>: <title>".
   - While `isPending`, disable the button.
3. Both actions catch errors themselves and return an error message instead of throwing.

**Check:** search "love" and you should get results. Break the URL and you should see your error rather than a crash.

---

## Self-review before you call it done

- [ ] No `.map()`. Lists use `for...of` with a `key` on every item.
- [ ] Every `useEffect` uses a named function, with a named cleanup where needed.
- [ ] Every prop is typed with a type alias.
- [ ] Event handlers are references, e.g. `onClick={handleX}`, never `onClick={handleX()}`.
- [ ] No state is mutated directly (use spreads, and build new arrays and objects).
- [ ] The console is clean of key warnings and errors.
