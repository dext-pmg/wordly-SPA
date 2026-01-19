
async function fetchSearchResults(query) {
  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${query}`);
    if (!response.ok) throw new Error(' request failed');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch error:', error);
    displayError('Failed to fetch results');
  }
}

async function fetchAudio(word) {
  try {
    const response = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/');
    if (!response.ok) throw new Error('Audio fetch failed');
    return await response.blob();
  } catch (error) {
    console.error('Audio fetch error:', error);
  } 
}

function displayResults(data) {
  const resultsContainer = document.querySelector('.results');
  const existingItems = resultsContainer.querySelectorAll('.result-item');
  existingItems.forEach(item => item.remove());

  if (!data || data.length === 0) {
    resultsContainer.innerHTML += '<p>No results found</p>';
    return;
  }

  data.forEach(item => {
    const resultHTML = createResultElement(item);
    resultsContainer.innerHTML += resultHTML;
  });
}
function createResultElement(item) {
  const definition = item.meanings?.[0]?.definitions?.[0]?.definition || 'No definition available';
  const audioUrl = item.phonetics?.find(p => p.audio)?.audio || '';
  
  return `
    <div class="result-item">
      <h3>${item.word}</h3>
      <p>${definition}</p>
      <button class="play-button" data-audio="${audioUrl}" ${!audioUrl ? 'disabled' : ''}>
        Play Audio
      </button>
    </div>
  `;
}



function displayError(message) {
  const resultsContainer = document.querySelector('.results');
  resultsContainer.innerHTML += `<p style="color: red;">${message}</p>`;
}

function initializeEventListeners() {
  const searchForm = document.querySelector('form');
  const playButtons = document.querySelectorAll('.play-button');

  searchForm.addEventListener('submit', handleSearch);


  playButtons.forEach(button => {
    button.addEventListener('click', handlePlayAudio);
  });
}

async function handleSearch(event) {
  event.preventDefault();
  const query = event.target.querySelector('input[name="query"]').value.trim();
  
  if (!query) return;

  const results = await fetchSearchResults(query);
  displayResults(results);
  
  attachPlayButtonListeners();
}

async function handlePlayAudio(event) {
  const word = event.target.dataset.word;
  const audioBlob = await fetchAudio(word);
  
  if (audioBlob) {
    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);
    audio.play();
  }
}

function attachPlayButtonListeners() {
  const playButtons = document.querySelectorAll('.play-button');
  playButtons.forEach(button => {
    button.removeEventListener('click', handlePlayAudio);
    button.addEventListener('click', handlePlayAudio);
  });
}

document.addEventListener('DOMContentLoaded', initializeEventListeners);