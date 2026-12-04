// デッキ紹介記事の一覧を article-list-embed の生成データから表示する。
// 取得に失敗した場合は節ごと非表示のままにし、ツール本体には影響させない。
(async () => {
  const section = document.getElementById("deck-articles");
  const list = document.getElementById("deck-articles-list");
  if (!section || !list) return;
  try {
    const res = await fetch("../article-list-embed/data/pokepoke-decks-articles.json", { cache: "no-cache" });
    if (!res.ok) return;
    const data = await res.json();
    const items = (data.items || []).slice(0, 5);
    if (!items.length) return;
    for (const it of items) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.className = "article-link";
      a.href = it.url;
      a.target = "_blank";
      a.rel = "noopener";
      const title = document.createElement("span");
      title.className = "article-link-title";
      title.textContent = it.title;
      a.appendChild(title);
      if (it.publishedDate || it.published) {
        const date = document.createElement("span");
        date.className = "article-link-date";
        date.textContent = it.publishedDate || String(it.published).slice(0, 10);
        a.appendChild(date);
      }
      const arrow = document.createElement("span");
      arrow.className = "article-link-arrow";
      arrow.textContent = "›";
      a.appendChild(arrow);
      li.appendChild(a);
      list.appendChild(li);
    }
    section.classList.remove("hidden");
  } catch {
    // 非表示のまま
  }
})();
