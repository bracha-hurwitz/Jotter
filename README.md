# Jotter

A React app for todos, posts (with comments) and photo albums, working against a local `json-server`.
Built with: React, React Router v6, Fetch + async/await, Hooks (including custom hooks), controlled forms.

## Run it

```bash
npm install
npm run server      # terminal 1: json-server on http://localhost:3000
npm run dev         # terminal 2: the app on http://localhost:5173
```

Log in with any user from `db.json`. The password of every user is the same as their `website` field.
Example: username `Bret`, password `hildegard.org`.
`npm run seed` rebuilds `db.json` from scratch (erases changes made in the app).

## Structure

```
src/
  App.jsx                    routes only (useRoutes)
  main.jsx
  index.css                  global styles: colors, fonts, buttons, form fields, small shared helpers
  api/api.js                 the only file that calls fetch; error handling and the cache
  context/                   AuthContext (user + Local Storage), ToastContext (messages)
  hooks/                     useResource (all lists + CRUD + paging), useForm, useQueryParam, useLocalStorage
  utils/                     validators.js, filters.js
  components/                shared pieces used by several pages
    Feedback/                DataState (loading / error / empty)
    Form/                    Field, QuickAddForm, InlineEditor
    Layout/                  HomeLayout, AuthLayout
    Modal/                   Modal
    SearchBar/               SearchBar
    DeleteButton.jsx, ProtectedRoute.jsx, HomeRedirect.jsx
  pages/                     each screen with the components only it uses
    auth/                    LoginPage, RegisterPage, RegisterDetailsPage
    home/                    WelcomePage, InfoModal
    todos/                   TodosPage, TodoItem
    posts/                   PostsPage, PostDetail, PostForm, CommentsSection, CommentForm
    albums/                  AlbumsPage, AlbumPhotosPage, AlbumCard, PhotoGallery, PhotoCard, PhotoForm
    NotFoundPage.jsx
```

Every component has its own CSS file next to it (for example `TodoItem.jsx` + `TodoItem.css`) and imports it.
Only `index.css` is global; it is imported first in `main.jsx`.

## Decisions worth explaining

- **One `useResource` hook** serves todos, posts, comments, albums and photos, so CRUD logic is written once.
- **`api/api.js` is the only place with `fetch`.** It checks `response.ok`, turns network failures into readable messages, and keeps a small cache that is cleared after any change.
- **Search, filter, sort and the selected post live in the URL** (`?q=`, `?show=`, `?selected=`), so a page refresh keeps them.
- **Photos load 8 at a time** with `_start` / `_limit`, newest first. "Load more" fetches the next 8.
- **Access control:** `ProtectedRoute` sends a logged-in user back to their own `/users/:username`; every request is filtered by `userId`; an album that isn't yours shows "Album not found".
  json-server has no real authentication, so this protects the screens, not the server.
- **Ownership:** posts and comments can be edited / deleted only when `userId` matches the logged-in user.
