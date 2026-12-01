// Builds db.json: a local copy of the jsonplaceholder data model.
// Run with:  npm run seed      (this overwrites db.json and erases any changes made in the app)
import { writeFileSync } from "node:fs";

// small seeded random generator, so every run gives the same data
let seed = 42;
function random() {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
}
const pick = (list) => list[Math.floor(random() * list.length)];

const WORDS = ["morning", "garden", "harbor", "paper", "window", "river", "lantern", "market", "bridge", "orchard", "winter", "signal", "copper", "meadow", "story", "harvest", "compass", "canvas", "ribbon", "pocket", "summit", "whistle", "journal", "pebble"];
const title = (count) => Array.from({ length: count }, () => pick(WORDS)).join(" ");
const sentence = () => `${title(8)}. ${title(7)}.`;

// [name, username, email, phone, website, city, company]
const USERS = [
  ["Leanne Graham", "Bret", "Sincere@april.biz", "1-770-736-8031 x56442", "hildegard.org", "Gwenborough", "Romaguera-Crona"],
  ["Ervin Howell", "Antonette", "Shanna@melissa.tv", "010-692-6593 x09125", "anastasia.net", "Wisokyburgh", "Deckow-Crist"],
  ["Clementine Bauch", "Samantha", "Nathan@yesenia.net", "1-463-123-4447", "ramiro.info", "McKenziehaven", "Romaguera-Jacobson"],
  ["Patricia Lebsack", "Karianne", "Julianne.OConner@kory.org", "493-170-9623 x156", "kale.biz", "South Elvis", "Robel-Corkery"],
  ["Chelsey Dietrich", "Kamren", "Lucio_Hettinger@annie.ca", "(254)954-1289", "demarco.info", "Roscoeview", "Keebler LLC"],
  ["Mrs. Dennis Schulist", "Leopoldo_Corkery", "Karley_Dach@jasper.info", "1-477-935-8478 x6430", "ola.org", "South Christy", "Considine-Lockman"],
  ["Kurtis Weissnat", "Elwyn.Skiles", "Telly.Hoeger@billy.biz", "210.067.6132", "elvis.io", "Howemouth", "Johns Group"],
  ["Nicholas Runolfsdottir V", "Maxime_Nienow", "Sherwood@rosamond.me", "586.493.6943 x140", "jacynthe.com", "Aliyaview", "Abernathy Group"],
  ["Glenna Reichert", "Delphine", "Chaim_McDermott@dana.io", "(775)976-6794 x41206", "conrad.com", "Bartholomebury", "Yost and Sons"],
  ["Clementina DuBuque", "Moriah.Stanton", "Rey.Padberg@karina.biz", "024-648-3804", "ambrose.net", "Lebsackbury", "Hoeger LLC"],
];

// The password of every user is the same as the "website" field (for example: hildegard.org).
const users = USERS.map(([name, username, email, phone, website, city, company], index) => ({
  id: index + 1,
  name,
  username,
  password: website,
  email,
  phone,
  website,
  address: { city },
  company: { name: company },
}));

const todos = [];
const posts = [];
const comments = [];
const albums = [];
const photos = [];

users.forEach((user) => {
  for (let n = 0; n < 12; n++) {
    todos.push({ id: todos.length + 1, userId: user.id, title: title(4), completed: random() < 0.4 });
  }
  for (let n = 0; n < 10; n++) {
    const post = { id: posts.length + 1, userId: user.id, title: title(5), body: sentence() };
    posts.push(post);
    for (let c = 0; c < 4; c++) {
      const author = pick(users);
      comments.push({ id: comments.length + 1, postId: post.id, userId: author.id, name: title(3), email: author.email, body: sentence() });
    }
  }
  for (let n = 0; n < 5; n++) {
    const album = { id: albums.length + 1, userId: user.id, title: title(3) };
    albums.push(album);
    for (let p = 0; p < 18; p++) {
      const pictureSeed = `jotter${photos.length + 1}`;
      photos.push({
        id: photos.length + 1,
        albumId: album.id,
        title: title(3),
        url: `https://picsum.photos/seed/${pictureSeed}/800/600`,
        thumbnailUrl: `https://picsum.photos/seed/${pictureSeed}/240/240`,
      });
    }
  }
});

writeFileSync("db.json", JSON.stringify({ users, todos, posts, comments, albums, photos }, null, 2));
console.log(`db.json written: ${users.length} users, ${todos.length} todos, ${posts.length} posts, ${comments.length} comments, ${albums.length} albums, ${photos.length} photos`);
