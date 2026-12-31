
import { supabase } from './supabase.js';

// Get the selected child
const childId = sessionStorage.getItem('brightsteps_active_child');
const childName = sessionStorage.getItem('brightsteps_active_child_name');

const nameDisplay = document.getElementById('child-name');
const starDisplay = document.getElementById('star-count');
const achievementsDisplay = document.getElementById('achievements');

if (!childId) {
  window.location.replace('children.html');
}

nameDisplay.textContent = childName || 'Super Learner';

// Back button
document.getElementById('back-button').addEventListener('click', () => {
  window.location.href = 'children.html';
});

async function loadKidsHome() {
  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError || !user) {
    window.location.href = 'auth.html';
    return;
  }

  const { data: child, error: childError } = await supabase
    .from('child_profiles')
    .select('id, display_name')
    .eq('id', childId)
    .eq('parent_id', user.id)
    .single();

  if (childError || !child) {
    nameDisplay.textContent = 'Profile unavailable';
    return;
  }

  nameDisplay.textContent = child.display_name;

  const { data: results, error } = await supabase
    .from('learning_progress')
    .select('subject, score, total_questions, created_at')
    .eq('child_id', childId);

  if (error) {
    starDisplay.textContent = 'Could not load stars';
    achievementsDisplay.textContent = 'Could not load achievements.';
    return;
  }
  
// Calculate learning progress

// Calculate consecutive learning days
const dateKeys = [...new Set(
  results
    .filter(result => result.created_at)
    .map(result => {
      const date = new Date(result.created_at);

      return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
      ].join('-');
    })
)].sort().reverse();

const today = new Date();
today.setHours(0, 0, 0, 0);

const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);

function localDateKey(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('-');
}

let streak = 0;

if (
  dateKeys.length > 0 &&
  (dateKeys[0] === localDateKey(today) ||
   dateKeys[0] === localDateKey(yesterday))
) {
  const expectedDate = new Date(
    dateKeys[0] + 'T00:00:00'
  );

  for (const key of dateKeys) {
    if (key !== localDateKey(expectedDate)) break;

    streak++;
    expectedDate.setDate(expectedDate.getDate() - 1);
  }
}

// Display streak
document.getElementById('streak-count').textContent =
  `${streak} ${streak === 1 ? 'Day' : 'Days'}`;

document.getElementById('streak-message').textContent =
  streak === 0
    ? 'Start learning today! 🌱'
    : 'Amazing! Keep your learning streak alive! 🔥';

// Unlock streak badges
[
  { days: 1, id: 'streak-1' },
  { days: 3, id: 'streak-3' },
  { days: 7, id: 'streak-7' },
  { days: 30, id: 'streak-30' }
].forEach(badge => {
  document.getElementById(badge.id)
    .classList.toggle('unlocked', streak >= badge.days);
});

const totalGames = results.length;

const totalCorrect = results.reduce(
  (sum, result) => sum + result.score, 0
);

// Display completed games and correct answers
document.getElementById('games-completed').textContent = totalGames;

document.getElementById('correct-answers').textContent = totalCorrect;

// Calculate progress for each subject
function updateSubjectProgress(subject, barId, textId) {
  const subjectResults = results.filter(
    result => result.subject === subject
  );

  const correct = subjectResults.reduce(
    (sum, result) => sum + result.score, 0
  );

  const total = subjectResults.reduce(
    (sum, result) => sum + result.total_questions, 0
  );

  const percentage = total > 0
    ? Math.round((correct / total) * 100)
    : 0;

  document.getElementById(barId).style.width =
    percentage + '%';

  document.getElementById(textId).textContent =
    total > 0
      ? `${percentage}% correct answers`
      : 'Not started yet';
}

updateSubjectProgress(
  'Maths',
  'maths-progress',
  'maths-percentage'
);

updateSubjectProgress(
  'English',
  'english-progress',
  'english-percentage'
);

 
const totalStars = results.reduce(
  (sum, result) => sum + result.score * 10, 0
);

// Load rewards already unlocked by this child
const { data: redemptions, error: rewardError } = await supabase
  .from('child_reward_redemptions')
  .select('reward_key, stars_spent')
  .eq('child_id', childId);

if (rewardError) {
  console.error('Could not load rewards:', rewardError.message);
  return;
}

const spentStars = redemptions.reduce(
  (sum, reward) => sum + reward.stars_spent, 0
);

const availableStars = totalStars - spentStars;

// Display stars the child can still spend
starDisplay.textContent = `⭐ ${availableStars} Stars`;

// Display previously unlocked rewards
redemptions.forEach(reward => {
  const button = document.querySelector(
    `[data-reward="${reward.reward_key}"]`
  );

  const status = document.getElementById(
    `status-${reward.reward_key}`
  );

  if (button) {
    button.disabled = true;
    button.textContent = 'Unlocked ✓';
  }

  if (status) {
    status.textContent = '🎉 Your reward is unlocked!';
  }
});

// Connect all reward buttons
document.querySelectorAll('.reward-button').forEach(button => {
  button.addEventListener('click', async () => {
    const rewardKey = button.dataset.reward;
    const message = document.getElementById('shop-message');

    button.disabled = true;
    message.textContent = 'Unlocking your reward...';

    const { data, error } = await supabase.rpc(
      'redeem_child_reward',
      {
        p_child_id: childId,
        p_reward_key: rewardKey
      }
    );

    if (error) {
      message.textContent = 'Something went wrong. Please try again.';
      button.disabled = false;
      console.error(error);
      return;
    }

    const result = Array.isArray(data) ? data[0] : data;

    if (!result || !result.success) {
      message.textContent = result?.message || 'Could not unlock reward.';
      button.disabled = false;
      return;
    }

    message.textContent = '🎉 ' + result.message;
    starDisplay.textContent = `⭐ ${result.remaining_stars} Stars`;

    const status = document.getElementById(
      `status-${rewardKey}`
    );

    status.textContent = '🎉 Your reward is unlocked!';
    button.textContent = 'Unlocked ✓';

    // Refresh the page to update all progress information
    setTimeout(() => window.location.reload(), 1200);
  });
});


  const achievements = [];

  if (totalStars >= 1) {
    achievements.push('⭐ First Star');
  }

  const mathsResults = results.filter(
    result => result.subject === 'Maths'
  );

  if (
    mathsResults.length > 0 &&
    mathsResults.reduce((sum, result) => sum + result.score, 0) ===
    mathsResults.reduce((sum, result) => sum + result.total_questions, 0)
  ) {
    achievements.push('🧠 Maths Whiz');
  }

  if (results.length >= 10) {
    achievements.push('🏆 Super Learner');
  }

  achievementsDisplay.replaceChildren();

  if (achievements.length === 0) {
    achievementsDisplay.textContent =
      'Your first achievement is waiting!';
  } else {
    achievements.forEach(name => {
      const badge = document.createElement('span');
      badge.className = 'achievement-badge';
      badge.textContent = name;
      achievementsDisplay.appendChild(badge);
    });
  }
}

loadKidsHome();
