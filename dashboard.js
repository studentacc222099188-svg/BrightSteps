
import { supabase } from './supabase.js';

const parentEmail = document.getElementById('parent-email');
const childForm = document.getElementById('child-form');
const childName = document.getElementById('child-name');
const childAge = document.getElementById('child-age');
const childrenList = document.getElementById('children-list');
const statusMessage = document.getElementById('status-message');
const addButton = document.getElementById('add-button');
const logoutButton = document.getElementById('logout-button');

let currentUser = null;
function createEditForm(child) {
  const form = document.createElement('form');
  form.style.marginTop = '15px';
  form.hidden = true;

  const nameLabel = document.createElement('label');
  nameLabel.textContent = 'Child name';

  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.value = child.display_name;
  nameInput.required = true;
  nameInput.maxLength = 60;
  nameInput.style.display = 'block';
  nameInput.style.width = '100%';
  nameInput.style.margin = '8px 0 14px';
  nameInput.style.padding = '10px';

  const ageLabel = document.createElement('label');
  ageLabel.textContent = 'Age group';

  const ageSelect = childAge.cloneNode(true);
  ageSelect.value = child.age_group;
  ageSelect.style.display = 'block';
  ageSelect.style.width = '100%';
  ageSelect.style.margin = '8px 0 14px';
  ageSelect.style.padding = '10px';

  const saveButton = document.createElement('button');
  saveButton.type = 'submit';
  saveButton.textContent = 'Save changes';

  const cancelButton = document.createElement('button');
  cancelButton.type = 'button';
  cancelButton.textContent = 'Cancel';
  cancelButton.style.marginLeft = '10px';

  cancelButton.addEventListener('click', () => {
    form.hidden = true;
  });

  form.append(
    nameLabel,
    nameInput,
    ageLabel,
    ageSelect,
    saveButton,
    cancelButton
  );

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const newName = nameInput.value.trim();
    const newAgeGroup = ageSelect.value;

    if (!newName || !newAgeGroup) {
      showStatus('Please enter a name and choose an age group.', true);
      return;
    }

    saveButton.disabled = true;
    saveButton.textContent = 'Saving...';

    const { error } = await supabase
      .from('child_profiles')
      .update({
        display_name: newName,
        age_group: newAgeGroup
      })
      .eq('id', child.id)
      .eq('parent_id', currentUser.id);

    saveButton.disabled = false;
    saveButton.textContent = 'Save changes';

    if (error) {
      showStatus('Could not update profile: ' + error.message, true);
      return;
    }

    showStatus('Child profile updated successfully! 🌟');
    await loadChildren();
  });

  return form;
}

function showStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.style.color = isError ? '#c0392b' : '#237a46';
}


async function loadChildren() {
  childrenList.textContent = 'Loading profiles...';

  const { data, error } = await supabase
    .from('child_profiles')
    .select('id, display_name, age_group, created_at')
    .eq('parent_id', currentUser.id)
    .order('created_at', { ascending: false });

  if (error) {
    childrenList.textContent = 'Could not load profiles: ' + error.message;
    return;
  }

  childrenList.replaceChildren();

  if (!data || data.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'No child profiles yet. Add your first child above!';
    childrenList.appendChild(empty);
    return;
  }

  for (const child of data) {
    const card = document.createElement('article');
    card.className = 'child-card';

    const heading = document.createElement('h3');
    heading.textContent = '🦉 ' + child.display_name;

    const age = document.createElement('p');
    age.textContent = 'Age group: ' + child.age_group;

    const progress = document.createElement('p');
    progress.textContent = 'Loading learning progress...';

    card.append(heading, age, progress);

const editButton = document.createElement('button');
editButton.type = 'button';
editButton.textContent = '✏️ Edit profile';
editButton.style.marginTop = '12px';

const editForm = createEditForm(child);

editButton.addEventListener('click', () => {
  editForm.hidden = !editForm.hidden;
});

card.append(editButton, editForm);
childrenList.appendChild(card);

    const { data: results, error: progressError } = await supabase
      .from('learning_progress')
      .select('subject, score, total_questions')
      .eq('child_id', child.id);

    if (progressError) {
      progress.textContent = 'Could not load learning progress.';
      continue;
    }

    if (!results || results.length === 0) {
      progress.textContent = 'Learning progress: Ready to begin!';
      continue;
    }

    const totalCorrect = results.reduce(
      (sum, result) => sum + result.score, 0
    );

    const totalQuestions = results.reduce(
      (sum, result) => sum + result.total_questions, 0
    );

    const percentage = Math.round(
      (totalCorrect / totalQuestions) * 100
    );
    const totalStars = results.reduce(
     (sum, result) => sum + (result.score * 10), 0
    );
    const mathsGames = results.filter(
      result => result.subject === 'Maths'
    ).length;

    const englishGames = results.filter(
      result => result.subject === 'English'
    ).length;
    const mathsResults = results.filter(
  result => result.subject === 'Maths'
);

const englishResults = results.filter(
  result => result.subject === 'English'
);

function calculateSubjectScore(subjectResults) {
  if (subjectResults.length === 0) return 0;

  const correct = subjectResults.reduce(
    (sum, result) => sum + result.score, 0
  );

  const total = subjectResults.reduce(
    (sum, result) => sum + result.total_questions, 0
  );

  return Math.round((correct / total) * 100);
}

const mathsPercentage = calculateSubjectScore(mathsResults);
const englishPercentage = calculateSubjectScore(englishResults);
  progress.textContent =
  `🌟 Overall score: ${percentage}% | ` +
  `Games completed: ${results.length} | ` +
  `🧮 Maths: ${mathsResults.length ? mathsPercentage + '%' : 'Not started'} | ` +
  `📚 English: ${englishResults.length ? englishPercentage + '%' : 'Not started'} | ` +
  `⭐ Stars earned: ${totalStars}`;
const progressTrack = document.createElement('div');
progressTrack.style.width = '100%';
progressTrack.style.height = '14px';
progressTrack.style.backgroundColor = '#e8e2f5';
progressTrack.style.borderRadius = '20px';
progressTrack.style.overflow = 'hidden';
progressTrack.style.marginTop = '12px';

const progressFill = document.createElement('div');
progressFill.style.width = percentage + '%';
progressFill.style.height = '100%';
progressFill.style.background =
  'linear-gradient(90deg, #7051d8, #c02ed1)';
progressFill.style.borderRadius = '20px';
progressFill.style.transition = 'width 0.5s ease';

progressTrack.appendChild(progressFill);
card.appendChild(progressTrack);
function addSubjectBar(title, percentage, color, started) {
  const section = document.createElement('div');
  section.style.marginTop = '18px';

  const heading = document.createElement('p');
  heading.textContent = `${title}: ${started ? percentage + '%' : 'Not started'}`;
  heading.style.fontWeight = 'bold';

  const track = document.createElement('div');
  track.style.width = '100%';
  track.style.height = '12px';
  track.style.background = '#eeeaf8';
  track.style.borderRadius = '20px';
  track.style.overflow = 'hidden';

  const fill = document.createElement('div');
  fill.style.width = (started ? percentage : 0) + '%';
  fill.style.height = '100%';
  fill.style.background = color;
  fill.style.borderRadius = '20px';
  fill.style.transition = 'width .5s ease';

  track.appendChild(fill);
  section.append(heading, track);
  card.appendChild(section);
}

addSubjectBar('🧮 Maths', mathsPercentage, '#7052d9', mathsGames > 0);
addSubjectBar('📚 English', englishPercentage, '#e879bd', englishGames > 0);

const achievements = [];

if (totalStars >= 1) {
  achievements.push('⭐ First Star');
}

if (mathsPercentage === 100 && mathsGames > 0) {
  achievements.push('🧠 Maths Whiz');
}

if (results.length >= 10) {
  achievements.push('🏆 Super Learner');
}

const badgeSection = document.createElement('div');
badgeSection.style.marginTop = '22px';

const badgeTitle = document.createElement('h4');
badgeTitle.textContent = '🏅 Achievements';
badgeSection.appendChild(badgeTitle);

const badgeList = document.createElement('div');
badgeList.style.display = 'flex';
badgeList.style.flexWrap = 'wrap';
badgeList.style.gap = '10px';

if (achievements.length === 0) {
  badgeList.textContent = 'Your first achievement is waiting!';
} else {
  achievements.forEach(name => {
    const badge = document.createElement('span');
    badge.textContent = name;
    badge.style.background = '#fff2d6';
    badge.style.color = '#745019';
    badge.style.padding = '9px 13px';
    badge.style.borderRadius = '20px';
    badge.style.fontWeight = 'bold';
    badgeList.appendChild(badge);
  });
}

badgeSection.appendChild(badgeList);
card.appendChild(badgeSection);

const activityTitle = document.createElement('h4');
activityTitle.textContent = '📚 Recent learning activity';
activityTitle.style.marginTop = '18px';

card.appendChild(activityTitle);

const activityList = document.createElement('div');

const { data: activities, error: activityError } = await supabase
  .from('learning_progress')
  .select('subject, score, total_questions, created_at')
  .eq('child_id', child.id)
  .order('created_at', { ascending: false })
  .limit(5);

if (activityError) {
  activityList.textContent =
  'Could not load recent activity: ' + activityError.message;
} else if (!activities || activities.length === 0) {
  activityList.textContent = 'No learning activities yet.';
} else {
  for (const activity of activities) {
    const item = document.createElement('p');

    const date = new Date(activity.created_at).toLocaleDateString();

    item.textContent =
      `${activity.subject} — ${activity.score}/${activity.total_questions} correct — ${date}`;

    activityList.appendChild(item);
  }
}

card.appendChild(activityList);
  }
}


childForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = childName.value.trim();
  const ageGroup = childAge.value;

  if (!name || !ageGroup) {
    showStatus('Please enter a name and choose an age group.', true);
    return;
  }

  addButton.disabled = true;
  showStatus('Creating child profile...');

  const { error } = await supabase
    .from('child_profiles')
    .insert({
      parent_id: currentUser.id,
      display_name: name,
      age_group: ageGroup
    });

  addButton.disabled = false;

  if (error) {
    showStatus('Could not create profile: ' + error.message, true);
    return;
  }

  childForm.reset();
  showStatus('Child profile created successfully! 🌟');
  await loadChildren();
});

logoutButton.addEventListener('click', async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    showStatus('Logout failed: ' + error.message, true);
    return;
  }

  window.location.href = 'auth.html';
});

async function initialiseDashboard() {
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    window.location.href = 'auth.html';
    return;
  }

  currentUser = data.user;
  parentEmail.textContent = 'Signed in as ' + currentUser.email;

  await loadChildren();
}

initialiseDashboard();
