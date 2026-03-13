document.addEventListener('DOMContentLoaded', () => {
  const scheduleContainer = document.getElementById('schedule');
  const searchInput = document.getElementById('searchInput');

  // This talks variable will be replaced by the build script
  const talks = [];

  const createSchedule = () => {
    const schedule = [];
    const startTime = new Date();
    startTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

    const addMinutes = (date, minutes) => new Date(date.getTime() + minutes * 60000);

    let currentTime = startTime;

    talks.slice(0, 3).forEach(talk => {
      const endTime = addMinutes(currentTime, 60);
      schedule.push({ talk, startTime: new Date(currentTime), endTime });
      currentTime = addMinutes(endTime, 10); // 10-minute break
    });

    // Lunch Break
    const lunchStartTime = new Date(currentTime);
    const lunchEndTime = addMinutes(lunchStartTime, 60);
    schedule.push({ talk: { title: 'Lunch Break' }, startTime: lunchStartTime, endTime: lunchEndTime, isBreak: true });
    currentTime = addMinutes(lunchEndTime, 10); // 10-minute break

    talks.slice(3).forEach(talk => {
      const endTime = addMinutes(currentTime, 60);
      schedule.push({ talk, startTime: new Date(currentTime), endTime });
      currentTime = addMinutes(endTime, 10); // 10-minute break
    });

    return schedule;
  };

  const formatTime = (date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const renderSchedule = (schedule) => {
    scheduleContainer.innerHTML = '';
    schedule.forEach(item => {
      const itemEl = document.createElement('div');
      itemEl.classList.add('schedule-item');
      if (item.isBreak) {
        itemEl.classList.add('break');
      }

      let categoriesHTML = '';
      if (item.talk.categories) {
        categoriesHTML = `<div class="categories">
          ${item.talk.categories.map(cat => `<span class="category">${cat}</span>`).join('')}
        </div>`;
      }
      
      let speakersHTML = '';
      if(item.talk.speakers) {
        speakersHTML = `<div class="speakers">${item.talk.speakers.join(', ')}</div>`
      }

      itemEl.innerHTML = `
        <div class="time">${formatTime(item.startTime)} - ${formatTime(item.endTime)}</div>
        <h2>${item.talk.title}</h2>
        ${speakersHTML}
        <p>${item.talk.description || ''}</p>
        ${categoriesHTML}
      `;
      scheduleContainer.appendChild(itemEl);
    });
  };

  const filterSchedule = (term) => {
    const scheduleItems = document.querySelectorAll('.schedule-item');
    scheduleItems.forEach(item => {
      if (item.classList.contains('break')) {
        item.classList.remove('hidden');
        return;
      }
      const categories = Array.from(item.querySelectorAll('.category')).map(c => c.textContent.toLowerCase());
      const shouldShow = categories.some(cat => cat.includes(term.toLowerCase()));
      item.classList.toggle('hidden', !shouldShow);
    });
  };

  const fullSchedule = createSchedule();
  renderSchedule(fullSchedule);

  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value;
    if (searchTerm) {
      filterSchedule(searchTerm);
    } else {
      // show all
      document.querySelectorAll('.schedule-item').forEach(item => item.classList.remove('hidden'));
    }
  });
});
