
import { supabase } from './supabase.js';

const form = document.getElementById('auth-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const title = document.getElementById('form-title');
const description = document.getElementById('form-description');
const submitButton = document.getElementById('submit-button');
const toggleButton = document.getElementById('toggle-mode');
const resetButton = document.getElementById('reset-password');
const statusMessage = document.getElementById('status-message');
const accountPanel = document.getElementById('account-panel');
const accountEmail = document.getElementById('account-email');
const logoutButton = document.getElementById('logout-button');

let mode = 'register';

function showMessage(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.style.color = isError ? '#c0392b' : '#237a46';
}

function setMode(nextMode) {
  mode = nextMode;
  form.hidden = false;
  accountPanel.hidden = true;
  emailInput.disabled = false;
  passwordInput.value = '';
  resetButton.hidden = mode === 'reset';

  if (mode === 'register') {
    title.textContent = 'Welcome, parents!';
    description.textContent =
      "Create your account to support your child's learning journey.";
    submitButton.textContent = 'Create parent account';
    toggleButton.textContent = 'Already have an account? Log in';
    passwordInput.autocomplete = 'new-password';
    passwordInput.placeholder = 'At least 8 characters';
    passwordInput.minLength = 8;
  } else if (mode === 'login') {
    title.textContent = 'Welcome back!';
    description.textContent = 'Log in to your BrightSteps parent account.';
    submitButton.textContent = 'Log in';
    toggleButton.textContent = "Don't have an account? Register";
    passwordInput.autocomplete = 'current-password';
    passwordInput.placeholder = 'Enter your password';
    passwordInput.minLength = 1;
  } else {
    title.textContent = 'Choose a new password';
    description.textContent = 'Enter a new password for your account.';
    submitButton.textContent = 'Update password';
    toggleButton.hidden = true;
    resetButton.hidden = true;
    emailInput.disabled = true;
    passwordInput.autocomplete = 'new-password';
    passwordInput.placeholder = 'At least 8 characters';
    passwordInput.minLength = 8;
  }

  showMessage('');
}

toggleButton.addEventListener('click', () => {
  toggleButton.hidden = false;
  setMode(mode === 'register' ? 'login' : 'register');
});

resetButton.addEventListener('click', async () => {
  const email = emailInput.value.trim();

  if (!email) {
    showMessage('Enter your email address first.', true);
    emailInput.focus();
    return;
  }

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth.html?mode=reset`
  });

  if (error) {
    showMessage(error.message, true);
  } else {
    showMessage('If an account exists for that email, a password reset link will be sent.');
  }
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  submitButton.disabled = true;
  showMessage('Please wait...');

  try {
    if (mode === 'register') {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth.html`
        }
      });

      if (error) throw error;

      if (data.session) {
        showMessage('Your account has been created and you are signed in.');
        await updateAccountPanel();
      } else {
        showMessage('Registration received. Check your email for a confirmation link.');
      }
    } else if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      showMessage('Login successful!');
      await updateAccountPanel();
    } else {
      const { error } = await supabase.auth.updateUser({ password });

      if (error) throw error;

      showMessage('Password updated. You can now use your new password.');
      toggleButton.hidden = false;
      setMode('login');
    }
  } catch (error) {
    showMessage(error.message || 'Something went wrong. Please try again.', true);
  } finally {
    submitButton.disabled = false;
  }
});

async function updateAccountPanel() {
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) return;

  form.hidden = true;
  toggleButton.hidden = true;
  resetButton.hidden = true;
  accountPanel.hidden = false;
  accountEmail.textContent = `Signed in as ${user.email}`;
  title.textContent = 'Welcome to BrightSteps!';
  description.textContent = 'Your parent account is ready.';
}

logoutButton.addEventListener('click', async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    showMessage(error.message, true);
    return;
  }

  toggleButton.hidden = false;
  setMode('login');
  showMessage('You have logged out successfully.');
});

async function initialise() {
  const params = new URLSearchParams(window.location.search);
  const isReset = params.get('mode') === 'reset';

  if (isReset) {
    setMode('reset');
    const { data: { session } } = await supabase.auth.getSession();

    if (session) {
      showMessage('Enter your new password below.');
    } else {
      showMessage('Open the password reset link from your email again.', true);
    }
    return;
  }

  const { data: { session } } = await supabase.auth.getSession();

  if (session) {
    await updateAccountPanel();
  } else {
    setMode('register');
  }
}

initialise();
