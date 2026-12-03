async function readData(file) {
  const response = await fetch("data/" + file);
  if (!response.ok) throw new Error("Ошибка загрузки " + file);
  return response.json();
}

function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function picture(src, alt) {
  const img = element("img");
  img.src = src;
  img.alt = alt;
  return img;
}

function link(title, url) {
  const a = element("a", title);
  a.href = url;
  return a;
}

async function showModels(container) {
  const models = await readData("models.json");
  container.replaceChildren();
  for (const model of models) {
    const card = element("article");
    card.className = "card";
    const body = element("div");
    body.className = "card-body";
    body.append(element("small", model.body), element("h2", model.name),
      element("p", model.description), link("Страница модели", model.url));
    if (model.credit) {
      const credit = element("small");
      credit.append(link(model.credit, model.source), " · ", link(model.license, model.licenseUrl));
      body.append(credit);
    }
    card.append(picture(model.photo, model.name), body);
    container.append(card);
  }
}

async function showProgram() {
  const student = await readData("student.json");
  const info = element("div");
  const works = element("p");
  works.className = "links";
  for (const work of student.works) works.append(link(work.title, work.url));
  info.append(element("h2", student.name), element("p", "Студент НИУ ВШЭ · " + student.group),
    link(student.email, "mailto:" + student.email), works);
  document.getElementById("student").append(picture(student.photo, student.name), info);

  const program = await readData("program.json");
  document.getElementById("program").append(element("h2", program.title),
    element("p", program.description), link("Программа на сайте НИУ ВШЭ", program.url));
  for (const person of program.staff) {
    const card = element("article");
    card.className = "card";
    const body = element("div");
    body.className = "card-body";
    body.append(element("small", person.role), element("h3", person.name));
    if (person.email) body.append(link(person.email, "mailto:" + person.email));
    const profile = element("p");
    profile.append(link("Страница в НИУ ВШЭ", person.url));
    body.append(profile);
    if (person.photo) card.append(picture(person.photo, person.name));
    card.append(body);
    document.getElementById("people").append(card);
  }
  document.getElementById("status").textContent = "";
}

const catalog = document.querySelector(".grid");
const statusLine = document.getElementById("status");
function showError(container) {
  container.textContent = "Не удалось загрузить данные. Откройте сайт через Live Server или обновите страницу.";
}
if (catalog) showModels(catalog).catch(() => showError(catalog));
if (statusLine) showProgram().catch(() => showError(statusLine));
