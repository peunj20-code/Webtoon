const episodes = [
  { title: "먼저 나간 발자국", file: "episode-01-rough-01-20.png", width: 1600, height: 8840 },
  { title: "물 위의 자리", file: "episode-02-rough-01-20-v6.png", width: 1600, height: 12085 },
  { title: "처음 잡은 손", file: "episode-03-01-20-v3.png", width: 1024, height: 5918 },
];

const requested = Number(new URLSearchParams(location.search).get("episode"));
const number = Number.isInteger(requested) && requested >= 1 && requested <= episodes.length
  ? requested
  : 1;
const episode = episodes[number - 1];
const title = `${number}화. ${episode.title}`;
document.title = `${title} | 동굴 밖의 호랑이`;
document.querySelector("#episode-title").textContent = title;

function episodeLink(target, label) {
  if (target < 1 || target > episodes.length) {
    const disabled = document.createElement("span");
    disabled.setAttribute("aria-disabled", "true");
    disabled.textContent = label;
    return disabled;
  }
  const link = document.createElement("a");
  link.href = `?episode=${target}`;
  link.textContent = label;
  return link;
}

for (const nav of document.querySelectorAll(".episode-nav")) {
  const position = document.createElement("span");
  position.setAttribute("aria-current", "page");
  position.textContent = `${number} / ${episodes.length}`;
  nav.append(episodeLink(number - 1, "이전화"), position, episodeLink(number + 1, "다음화"));
}

const image = document.querySelector("#art");
image.width = episode.width;
image.height = episode.height;
image.alt = `동굴 밖의 호랑이 ${title}, 20컷`;
image.addEventListener("error", () => {
  image.hidden = true;
  document.querySelector("#error").hidden = false;
});
image.hidden = false;
image.src = episode.file;
