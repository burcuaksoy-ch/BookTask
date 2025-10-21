async function searchBooks() {
  try {
    const query = document.getElementById('searchInput').value.trim();
    if (!query) return alert('Lütfen arama terimi girin.');

    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Sunucu hatası: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    const resultsDiv = document.getElementById('results');
    // Map ile her kitabı bir HTML bloğuna dönüştür, sonra join ile birleştir
    const html = data.docs.slice(0, 10).map(book => `
      <div>
        <h3>${book.title}</h3>
        <p>Yazar: ${book.author_name ? book.author_name.join(', ') : 'Bilinmiyor'}</p>
        <img src="https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg" alt="Kapak" onerror="this.style.display='none'"/>
      </div>
    `).join('');

    resultsDiv.innerHTML = html;

  } catch (error) {
    alert('Bir hata oluştu: ' + error.message);
    console.error('Hata detayları:', error);
  }
}
