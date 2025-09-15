const lessons = [
  {
    id: 1,
    title: "Introduction à l'ordinateur",
    content: `
      <p>Un ordinateur est une machine qui traite des informations.</p>
      <ul>
        <li>Matériel : écran, clavier, souris</li>
        <li>Logiciel : navigateur, traitement de texte</li>
      </ul>`
  },
  {
    id: 2,
    title: "Types de données (int, float, str, bool)",
    content: `
      <p>Exemple en Python :</p>
      <pre><code>age = 14
prix = 2500.5
nom = "Amina"
est_eleve = True</code></pre>`
  },
  {
    id: 3,
    title: "Boucles while",
    content: `
      <p>Exemple :</p>
      <pre><code>n = 1
somme = 0
while n <= 5:
    somme += n
    n += 1
print(somme)  # affiche 15</code></pre>`
  }
];

let currentLessonId = null;

function renderLessonList(filterText = "") {
  const container = document.getElementById("lessonList");
  container.innerHTML = "";
  const items = lessons.filter(l => l.title.toLowerCase().includes(filterText.toLowerCase()));
  items.forEach(l => {
    const btn = document.createElement("button");
    btn.className = "lesson-btn" + (l.id === currentLessonId ? " active" : "");
    btn.textContent = l.title;
    btn.onclick = () => showLesson(l.id);
    container.appendChild(btn);
  });
}

function showLesson(id) {
  const lesson = lessons.find(l => l.id === id);
  if (!lesson) return;
  currentLessonId = id;
  document.getElementById("lessonTitle").innerText = lesson.title;
  document.getElementById("lessonContent").innerHTML = lesson.content;
  renderLessonList(document.getElementById("searchInput").value);
}

document.getElementById("addLessonForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const title = document.getElementById("newTitle").value.trim();
  const content = document.getElementById("newContent").value.trim();
  if (!title || !content) return alert("Titre et contenu requis");
  const id = Date.now();
  lessons.push({id, title, content});
  this.reset();
  renderLessonList();
  showLesson(id);
});

function resetForm() {
  document.getElementById("addLessonForm").reset();
}

function filterLessons() {
  const q = document.getElementById("searchInput").value;
  renderLessonList(q);
}

function downloadCurrentLesson() {
  if (!currentLessonId) return alert("Sélectionne une leçon");
  const lesson = lessons.find(l => l.id === currentLessonId);
  const title = lesson.title.replace(/[^a-z0-9_\\- ]/gi, "_");
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${lesson.title}</title></head><body>${lesson.content}</body></html>`;
  const blob = new Blob([html], {type: "text/html"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = title + ".html";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

renderLessonList();
if (lessons.length > 0) showLesson(lessons[0].id);
