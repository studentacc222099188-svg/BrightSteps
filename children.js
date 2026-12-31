
import { supabase } from './supabase.js';

const childrenList = document.getElementById('children-list');
const statusMessage = document.getElementById('status-message');
const logoutButton = document.getElementById('logout-button');

const avatars = ['🦊', '🐼', '🐻', '🐰', '🦁', '🐸'];

async function initialise() {
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    window.location.href = 'auth.html';
    return;
  }

  await loadChildren(user);
}

async function loadChildren(user) {
  const { data, error } = await supabase
    .from('child_profiles')
    .select('id, display_name, age_group')
    .eq('parent_id', user.id)
    .order('created_at', { ascending: true });

  if (error) {
    statusMessage.textContent = 'Could not load profiles: ' + error.message;
    childrenList.replaceChildren();
    return;
  }

  childrenList.replaceChildren();

  if (!data || data.length === 0) {
    const message = document.createElement('p');
    message.textContent = 'No learners yet. Add a child in your parent dashboard.';
    childrenList.appendChild(message);
    return;
  }

  data.forEach((child, index) => {
    const card = document.createElement('article');
    card.className = 'child-card';

    const avatar = document.createElement('div');
    avatar.className = 'child-avatar';
    avatar.textContent = avatars[index % avatars.length];

    const name = document.createElement('h2');
    name.textContent = child.display_name;

    const age = document.createElement('p');
    age.textContent = `Age group: ${child.age_group}`;

    const button = document.createElement('button');
    button.textContent = 'Start learning';

    button.addEventListener('click', () => {
      sessionStorage.setItem('brightsteps_active_child', child.id);
      sessionStorage.setItem('brightsteps_active_child_name', child.display_name);
      sessionStorage.setItem('brightsteps_active_child_age', child.age_group);

      window.location.href = 'kids-home.html';
    });

    card.append(avatar, name, age, button);
    childrenList.appendChild(card);
  });
}

logoutButton.addEventListener('click', async () => {
  await supabase.auth.signOut();
  sessionStorage.removeItem('brightsteps_active_child');
  sessionStorage.removeItem('brightsteps_active_child_name');
  sessionStorage.removeItem('brightsteps_active_child_age');
  window.location.href = 'auth.html';
});

initialise();
