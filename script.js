let selectedGender = 'male';
let selectedGoal = 'maintain';


const videoData = {
  qarin: {
    title: "Qarın məşqləri",
    videos: [
      "https://youtube.com", 
      "https://youtube.com"  
    ]
  },
  sine: {
    title: "Sinə məşqləri",
    videos: [
      "https://youtube.com", 
      "https://youtube.com"  
    ]
  },
  ayaq: {
    title: "Ayaq məşqləri",
    videos: [
      "https://youtube.com",
      "https://youtube.com"  
    ]
  },
  qol: {
    title: "Qol məşqləri",
    videos: [
      "https://youtube.com", 
      "https://youtube.com"  
    ]
  },
  bel: {
    title: "Bel məşqləri",
    videos: [
      "https://youtube.com", 
      "https://youtube.com"  
    ]
  },
  ciyn: {
    title: "Çiyn məşqləri",
    videos: [
      "https://youtube.com", 
      "https://youtube.com"  
    ]
  }
};


function showVideos(part) {
  const section = document.getElementById('videoSection');
  const title = document.getElementById('selectedPart');
  const video1 = document.getElementById('video1');
  const video2 = document.getElementById('video2');
  
  const data = videoData[part];
  
  if (data && section && title && video1 && video2) {
    // Yeni əlavə: Orijinal video bölməsini aç, mətn bölməsini gizlət
    document.getElementById('videoContainer').style.display = 'flex';
    document.getElementById('textExercisesContainer').style.display = 'none';

    title.textContent = data.title;
    video1.src = data.videos[0]; 
    video2.src = data.videos[1]; 
    
    section.style.display = 'block';
    section.classList.remove('hidden');
    section.classList.add('visible');
    
    section.scrollIntoView({ behavior: 'smooth' });
  } else {
    console.error("Video məlumatları və ya HTML elementləri tapılmadı!");
  }
}


function closeVideos() {
  const section = document.getElementById('videoSection');
  const video1 = document.getElementById('video1');
  const video2 = document.getElementById('video2');
  
  if (section) {
    section.style.display = 'none';
    section.classList.remove('visible');
    section.classList.add('hidden');
  }
  if (video1) video1.src = "";
  if (video2) video2.src = "";
}


function loginUser() {
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();

  if (firstName === "" || lastName === "") {
    alert("Zəhmət olmasa ad və soyadınızı daxil edin!");
    return;
  }

  const loginOverlay = document.getElementById('login-overlay');
  const userDisplay = document.getElementById('user-display');
  const userInfo = document.getElementById('user-info');
  
  if (loginOverlay) loginOverlay.style.display = 'none';
  if (userDisplay) userDisplay.innerText = firstName;
  if (userInfo) userInfo.classList.remove('hidden');
}

// 5. Menyu Bölmələri Arası Keçid
function switchTab(tabName, element) {
  document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
  if (element) element.classList.add('active');

  const workoutsSection = document.getElementById('workouts-section');
  const calculatorSection = document.getElementById('calculator-section');

  if (tabName === 'workouts') {
    if (workoutsSection) workoutsSection.classList.add('active');
    if (calculatorSection) calculatorSection.classList.remove('active');
  } else {
    if (workoutsSection) workoutsSection.classList.remove('active');
    if (calculatorSection) calculatorSection.classList.add('active');
  }
}

// 6. Kalkulyatorda Cinsiyyət Seçimi
function selectGender(gender, element) {
  document.querySelectorAll('.gender-option').forEach(opt => opt.classList.remove('selected'));
  if (element) element.classList.add('selected');
  selectedGender = gender;
}

// 7. Kalkulyatorda Məqsəd Seçimi
function selectGoal(goal, element) {
  document.querySelectorAll('.goal-card').forEach(card => card.classList.remove('selected'));
  if (element) element.classList.add('selected');
  selectedGoal = goal;
}

// 8. Kalori və BMI Hesablama Funksiyası
function calculateNutrition() {
  const age = parseInt(document.getElementById('calc-age').value);
  const height = parseInt(document.getElementById('calc-height').value);
  const weight = parseFloat(document.getElementById('calc-weight').value);
  const activity = parseFloat(document.getElementById('calc-activity').value);

  if (!age || !height || !weight) {
    alert("Zəhmət olmasa bütün boşluqları doldurun!");
    return;
  }

  if (age < 10 || age > 120 || height < 50 || height > 300 || weight < 20 || weight > 500) {
    alert("Zəhmət olmasa düzgün dəyərlər daxil edin!");
    return;
  }

  let bmr = 0;
  if (selectedGender === 'male') {
    bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
  } else {
    bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
  }

  let tdee = bmr * activity;
  let targetCalories = tdee;
  if (selectedGoal === 'lose') targetCalories = tdee - 500;
  if (selectedGoal === 'gain') targetCalories = tdee + 300;

  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  const resultsPanel = document.getElementById('resultsPanel');
  if (resultsPanel) {
    resultsPanel.style.display = 'block';
    resultsPanel.classList.add('visible');
  }
  
  const resBmr = document.getElementById('res-bmr');
  const resTdee = document.getElementById('res-tdee');
  const resTarget = document.getElementById('res-target');
  const resBmi = document.getElementById('res-bmi');
  const bmiBadge = document.getElementById('bmiBadge');

  if (resBmr) resBmr.innerText = Math.round(bmr).toLocaleString();
  if (resTdee) resTdee.innerText = Math.round(tdee).toLocaleString();
  if (resTarget) resTarget.innerText = Math.round(targetCalories).toLocaleString();
  if (resBmi) resBmi.innerText = bmi.toFixed(1);

  if (bmiBadge) {
    if (bmi < 18.5) {
      bmiBadge.innerText = `BMI: ${bmi.toFixed(1)} - Çəki Azlığı`;
      bmiBadge.className = "bmi-badge bmi-under";
    } else if (bmi >= 18.5 && bmi < 25) {
      bmiBadge.innerText = `BMI: ${bmi.toFixed(1)} - Normal`;
      bmiBadge.className = "bmi-badge bmi-normal";
    } else if (bmi >= 25 && bmi < 30) {
      bmiBadge.innerText = `BMI: ${bmi.toFixed(1)} - Artıq Çəki`;
      bmiBadge.className = "bmi-badge bmi-over";
    } else {
      bmiBadge.innerText = `BMI: ${bmi.toFixed(1)} - Piylənmə`;
      bmiBadge.className = "bmi-badge bmi-obese";
    }
  }
}

// ==========================================
// 🛠️ BURADAN AŞAĞISI SİZİN ÜÇÜN ƏLAVƏ EDİLƏN CRUD SİSTEMİDİR
// ==========================================

if (!localStorage.getItem('fitZoneOnlyCustoms')) {
  localStorage.setItem('fitZoneOnlyCustoms', JSON.stringify({}));
}
let customWorkouts = JSON.parse(localStorage.getItem('fitZoneOnlyCustoms'));

function renderCustomExercises() {
  const customArea = document.getElementById('custom-exercises-area');
  if (!customArea) return;
  customArea.innerHTML = "";

  Object.keys(customWorkouts).forEach(key => {
    const data = customWorkouts[key];
    const card = document.createElement('div');
    card.className = "body-part-card";
    card.style.position = "relative";
    
    card.innerHTML = `
      <button onclick="deleteCustomExercise(event, '${key}')" style="position:absolute; top:8px; right:8px; background:rgba(217,83,79,0.9); color:white; border:none; border-radius:50%; width:24px; height:24px; cursor:pointer; font-weight:bold; z-index:5;">✕</button>
      <div class="part-image" onclick="showCustomMoves('${key}')">
        <img src="${data.image}" alt="${data.title}" />
      </div>
      <h3 onclick="showCustomMoves('${key}')">${data.title}</h3>
    `;
    customArea.appendChild(card);
  });
}

function showCustomMoves(key) {
  const section = document.getElementById('videoSection');
  const titleDisplay = document.getElementById('selectedPart');
  const listContainer = document.getElementById('exercises-list');
  const data = customWorkouts[key];

  if (data && section && titleDisplay && listContainer) {
    document.getElementById('videoContainer').style.display = 'none';
    document.getElementById('textExercisesContainer').style.display = 'block';

    titleDisplay.textContent = data.title;
    listContainer.innerHTML = "";
    
    data.moves.forEach(move => {
      const li = document.createElement('li');
      li.textContent = move;
      listContainer.appendChild(li);
    });

    section.style.display = 'block';
    section.classList.remove('hidden');
    section.classList.add('visible');
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

function createNewExerciseViaPrompt() {
  const title = prompt("Bədən hissəsinin adını yazın:\n(Məsələn: Bilək, Kardiye)");
  if (!title) return;

  const movesInput = prompt("Hərəkətləri aralarında VERGÜL qoyaraq yazın:\n(Məsələn: Jim 3x10, Turnik 3x5)");
  if (!movesInput) return;

  const movesArray = movesInput.split(',').map(item => item.trim());
  const key = "custom_" + Date.now();
  const defaultImg = "https://unsplash.com";

  customWorkouts[key] = { title: title, image: defaultImg, moves: movesArray };
  localStorage.setItem('fitZoneOnlyCustoms', JSON.stringify(customWorkouts));
  renderCustomExercises();
  alert(`"${title}" bölməsi uğurla əlavə olundu!`);
}

function deleteCustomExercise(event, key) {
  event.stopPropagation();
  if (confirm(`Bu bölməni silmək istəyirsiniz?`)) {
    delete customWorkouts[key];
    localStorage.setItem('fitZoneOnlyCustoms', JSON.stringify(customWorkouts));
    closeVideos();
    renderCustomExercises();
  }
}

document.addEventListener("DOMContentLoaded", renderCustomExercises);
