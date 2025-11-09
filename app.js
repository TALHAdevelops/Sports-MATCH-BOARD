const data = [
  {
    id: 1,
    team1: "Pakistan",
    team2: "India",
    date: "2025-10-15",
    venue: "Lahore",
    category: "Cricket",
  },
  {
    id: 2,
    team1: "Manchester United",
    team2: "Chelsea",
    date: "2025-11-20",
    venue: "Old Trafford",
    category: "Football",
  },
  {
    id: 3,
    team1: "Australia",
    team2: "England",
    date: "2025-12-01",
    venue: "MCG",
    category: "Cricket",
  },
  {
    id: 4,
    team1: "Barcelona",
    team2: "Real Madrid",
    date: "2025-12-10",
    venue: "Camp Nou",
    category: "Football",
  },
  {
    id: 5,
    team1: "New Zealand",
    team2: "South Africa",
    date: "2025-12-15",
    venue: "Auckland",
    category: "Cricket",
  },
  {
    id: 6,
    team1: "Liverpool",
    team2: "Arsenal",
    date: "2025-12-26",
    venue: "Anfield",
    category: "Football",
  },
  {
    id: 7,
    team1: "West Indies",
    team2: "Sri Lanka",
    date: "2025-01-05",
    venue: "Barbados",
    category: "Cricket",
  },
  {
    id: 8,
    team1: "Bayern Munich",
    team2: "Borussia Dortmund",
    date: "2025-01-15",
    venue: "Allianz Arena",
    category: "Football",
  },
  {
    id: 9,
    team1: "Bangladesh",
    team2: "Afghanistan",
    date: "2025-01-20",
    venue: "Dhaka",
    category: "Cricket",
  },
  {
    id: 10,
    team1: "PSG",
    team2: "Manchester City",
    date: "2025-02-01",
    venue: "Parc des Princes",
    category: "Football",
  },
  {
    id: 11,
    team1: "Zimbabwe",
    team2: "Ireland",
    date: "2025-02-10",
    venue: "Harare",
    category: "Cricket",
  },
  {
    id: 12,
    team1: "Juventus",
    team2: "AC Milan",
    date: "2025-02-15",
    venue: "Turin",
    category: "Football",
  },
  {
    id: 13,
    team1: "India",
    team2: "Australia",
    date: "2025-02-25",
    venue: "Mumbai",
    category: "Cricket",
  },
  {
    id: 14,
    team1: "Atletico Madrid",
    team2: "Sevilla",
    date: "2025-03-05",
    venue: "Wanda Metropolitano",
    category: "Football",
  },
  {
    id: 15,
    team1: "Pakistan",
    team2: "South Africa",
    date: "2025-03-15",
    venue: "Karachi",
    category: "Cricket",
  },
  {
    id: 16,
    team1: "Inter Milan",
    team2: "Roma",
    date: "2025-03-25",
    venue: "San Siro",
    category: "Football",
  },
  {
    id: 17,
    team1: "England",
    team2: "New Zealand",
    date: "2025-04-05",
    venue: "Lords",
    category: "Cricket",
  },
  {
    id: 18,
    team1: "Porto",
    team2: "Benfica",
    date: "2025-04-15",
    venue: "Estádio do Dragão",
    category: "Football",
  },
  {
    id: 19,
    team1: "Sri Lanka",
    team2: "Bangladesh",
    date: "2025-04-25",
    venue: "Colombo",
    category: "Cricket",
  },
  {
    id: 20,
    team1: "Ajax",
    team2: "PSV",
    date: "2025-05-05",
    venue: "Johan Cruyff Arena",
    category: "Football",
  },
  {
    id: 21,
    team1: "West Indies",
    team2: "Pakistan",
    date: "2025-05-15",
    venue: "Kingston",
    category: "Cricket",
  },
];

document.addEventListener("DOMContentLoaded", function () {
  const matchesContainer = document.getElementById("matches-container");
  const allBtn = document.getElementById("all-btn");
  const cricketBtn = document.getElementById("cricket-btn");
  const footballBtn = document.getElementById("football-btn");

  for (let i = 0; i < data.length; i++) {
    const match = data[i];
    const matchCard = document.createElement("div");
    matchCard.classList.add("match-card");
    matchCard.innerHTML = `
      <h2>${match.team1} vs ${match.team2}</h2>
      <p><strong>Date:</strong> ${match.date}</p>
      <p><strong>Venue:</strong> ${match.venue}</p>
      <p><span class="category ${match.category}">${match.category}</span></p>
    `;
    matchesContainer.appendChild(matchCard);
  }

  allBtn.addEventListener("click", function () {
    matchesContainer.innerHTML = "";
    for (let i = 0; i < data.length; i++) {
      const match = data[i];
      const matchCard = document.createElement("div");
      matchCard.classList.add("match-card");
      matchCard.innerHTML = `
        <h2>${match.team1} vs ${match.team2}</h2>
        <p><strong>Date:</strong> ${match.date}</p>
        <p><strong>Venue:</strong> ${match.venue}</p>
        <p><span class="category ${match.category}">${match.category}</span></p>
      `;
      matchesContainer.appendChild(matchCard);
    }
    allBtn.classList.add("active");
    cricketBtn.classList.remove("active");
    footballBtn.classList.remove("active");
  });

  cricketBtn.addEventListener("click", function () {
    matchesContainer.innerHTML = "";
    for (let i = 0; i < data.length; i++) {
      const match = data[i];
      if (match.category === "Cricket") {
        const matchCard = document.createElement("div");
        matchCard.classList.add("match-card");
        matchCard.innerHTML = `
          <h2>${match.team1} vs ${match.team2}</h2>
          <p><strong>Date:</strong> ${match.date}</p>
          <p><strong>Venue:</strong> ${match.venue}</p>
          <p><span class="category ${match.category}">${match.category}</span></p>
        `;
        matchesContainer.appendChild(matchCard);
      }
    }
    allBtn.classList.remove("active");
    cricketBtn.classList.add("active");
    footballBtn.classList.remove("active");
  });

  footballBtn.addEventListener("click", function () {
    matchesContainer.innerHTML = "";
    for (let i = 0; i < data.length; i++) {
      const match = data[i];
      if (match.category === "Football") {
        const matchCard = document.createElement("div");
        matchCard.classList.add("match-card");
        matchCard.innerHTML = `
          <h2>${match.team1} vs ${match.team2}</h2>
          <p><strong>Date:</strong> ${match.date}</p>
          <p><strong>Venue:</strong> ${match.venue}</p>
          <p><span class="category ${match.category}">${match.category}</span></p>
        `;
        matchesContainer.appendChild(matchCard);
      }
    }
    allBtn.classList.remove("active");
    cricketBtn.classList.remove("active");
    footballBtn.classList.add("active");
  });
});


