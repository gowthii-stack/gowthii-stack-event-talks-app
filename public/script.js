document.addEventListener('DOMContentLoaded', () => {
  const scheduleContainer = document.getElementById('schedule');
  const searchInput = document.getElementById('category-search');
  let allTalks = [];

  // Fetch talks from the server
  async function fetchTalks() {
    try {
      const response = await fetch('/api/talks');
      if (!response.ok) throw new Error('Failed to fetch talks');
      allTalks = await response.json();
      renderSchedule(allTalks);
    } catch (error) {
      console.error('Error fetching talks:', error);
      scheduleContainer.innerHTML = '<p class="error">Failed to load schedule. Please try again later.</p>';
    }
  }

  function renderSchedule(talks) {
    scheduleContainer.innerHTML = '';
    
    if (talks.length === 0) {
      scheduleContainer.innerHTML = '<p style="text-align:center; padding: 2rem;">No talks found for this category.</p>';
      return;
    }

    const isFiltered = searchInput.value.trim().length > 0;

    if (!isFiltered) {
      // Full Schedule Mode (with Breaks)
      talks.forEach((talk, index) => {
        // Add Talk
        const talkCard = createTalkCard(talk);
        scheduleContainer.appendChild(talkCard);

        // Add Break or Lunch
        if (index === 2) {
          // After 3rd talk, add Lunch
          const lunchCard = document.createElement('div');
          lunchCard.className = 'lunch-card';
          lunchCard.innerHTML = `
            <div class="lunch-title">🍱 Lunch Break</div>
            <div class="event-time" style="margin-top: 0.5rem;">01:20 PM - 02:20 PM</div>
          `;
          scheduleContainer.appendChild(lunchCard);
        } else if (index < talks.length - 1) {
          // Add 10-minute transition
          const breakCard = document.createElement('div');
          breakCard.className = 'break-card';
          breakCard.innerText = '10 Minute Transition';
          scheduleContainer.appendChild(breakCard);
        }
      });
    } else {
      // Filtered Mode (Only Talks)
      talks.forEach(talk => {
        scheduleContainer.appendChild(createTalkCard(talk));
      });
    }
  }

  function createTalkCard(talk) {
    const card = document.createElement('article');
    card.className = 'event-card';
    
    const speakers = talk.speakers.join(', ');
    const categories = talk.categories.map(cat => `<span class="category-tag">${cat}</span>`).join('');

    card.innerHTML = `
      <div class="event-time">${talk.time}</div>
      <h2 class="event-title">${talk.title}</h2>
      <div class="event-speakers">By <span>${speakers}</span></div>
      <p class="event-description">${talk.description}</p>
      <div class="event-categories">${categories}</div>
    `;
    
    return card;
  }

  // Handle real-time search
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    const filteredTalks = allTalks.filter(talk => 
      talk.categories.some(cat => cat.toLowerCase().includes(searchTerm))
    );
    renderSchedule(filteredTalks);
  });

  // Initial fetch
  fetchTalks();
});
