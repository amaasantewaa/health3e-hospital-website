import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js";

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('appointmentForm');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (name === '' || email === '' || message === '') {
        alert('Please fill out all fields before submitting.');
        return;
      }

      const db = getDatabase();
      const appointmentsRef = ref(db, 'appointments');
      push(appointmentsRef, {
        name,
        email,
        message,
        date: new Date().toISOString()
      }).then(() => {
        alert('Appointment request submitted!');
        form.reset();
      }).catch(err => alert(err.message));
    });
  }

  const newsContainer = document.getElementById('newsContainer');
  if (newsContainer) {
    fetch(`https://newsapi.org/v2/top-headlines?category=health&country=us&pageSize=3&apiKey=498d1264c1924adfa46e01a7e3866912`)
      .then(response => response.json())
      .then(data => {
        newsContainer.innerHTML = "";
        data.articles.forEach(article => {
          const p = document.createElement('p');
          p.textContent = "• " + article.title;
          newsContainer.appendChild(p);
        });
      }).catch(() => newsContainer.textContent = "Failed to load news.");
  }
});
