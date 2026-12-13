(function () {
  const data = window.FitmateData;
  if (!data) return;

  data.applyTheme(data.getTheme());

  const signinView = document.getElementById('signin-view');
  const forgotView = document.getElementById('forgot-view');
  const signinForm = document.getElementById('signin-form');
  const emailInput = document.getElementById('login-email');
  const passwordInput = document.getElementById('login-password');
  const togglePwBtn = document.getElementById('toggle-pw-btn');
  const fillDemoBtn = document.getElementById('fill-demo-btn');
  const signinError = document.getElementById('signin-error');
  const signinErrorText = document.getElementById('signin-error-text');
  const submitBtn = document.getElementById('signin-submit-btn');

  const forgotBtn = document.getElementById('forgot-btn');
  const backSigninBtn = document.getElementById('back-signin-btn');
  const forgotForm = document.getElementById('forgot-form');
  const resetEmailInput = document.getElementById('reset-email');
  const forgotError = document.getElementById('forgot-error');
  const forgotErrorText = document.getElementById('forgot-error-text');
  const forgotSuccess = document.getElementById('forgot-success');
  const forgotSentEmail = document.getElementById('forgot-sent-email');

  const supportModal = document.getElementById('support-modal');
  const openSupportBtn = document.getElementById('open-support-btn');
  const closeSupportBtn = document.getElementById('close-support-btn');

  function showError(msg) {
    if (!signinError || !signinErrorText) return;
    signinErrorText.textContent = msg;
    signinError.classList.remove('hidden');
  }

  function clearError() {
    if (signinError) signinError.classList.add('hidden');
  }

  if (togglePwBtn && passwordInput) {
    togglePwBtn.addEventListener('click', function () {
      const showing = passwordInput.type === 'text';
      passwordInput.type = showing ? 'password' : 'text';
      togglePwBtn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
      togglePwBtn.innerHTML = showing
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>';
    });
  }

  if (fillDemoBtn && emailInput && passwordInput) {
    fillDemoBtn.addEventListener('click', function () {
      emailInput.value = 'admin@eaglefitness.com';
      passwordInput.value = 'Fitmate@2026';
      clearError();
    });
  }

  if (signinForm) {
    signinForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearError();

      const email = (emailInput ? emailInput.value : '').trim();
      const password = passwordInput ? passwordInput.value : '';

      if (!email) {
        showError('Enter your staff email or username.');
        return;
      }
      if (!password || password.length < 4) {
        showError('Enter your password (minimum 4 characters).');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Signing in...</span>';
      }

      data.saveSession({
        email: email,
        name: email.includes('admin') ? 'Club Administrator' : email.split('@')[0],
        role: 'Branch Administrator',
        company: 'Eagle Fitness',
        branchId: 'wukair',
        branchName: 'Wukair',
      });

      window.setTimeout(function () {
        window.location.href = '/dashboard.html';
      }, 220);
    });
  }

  document.querySelectorAll('[data-sso]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const provider = btn.getAttribute('data-sso') || 'Google';
      clearError();
      data.saveSession({
        email: provider === 'Google' ? 'admin@eaglefitness.com' : 'operations@eaglefitness.com',
        name: provider + ' SSO',
        role: 'Branch Administrator',
        company: 'Eagle Fitness',
        branchId: 'wukair',
        branchName: 'Wukair',
      });
      window.setTimeout(function () {
        window.location.href = '/dashboard.html';
      }, 220);
    });
  });

  if (forgotBtn && signinView && forgotView) {
    forgotBtn.addEventListener('click', function () {
      signinView.classList.add('hidden');
      forgotView.classList.remove('hidden');
      if (forgotError) forgotError.classList.add('hidden');
      if (forgotSuccess) forgotSuccess.classList.add('hidden');
    });
  }

  if (backSigninBtn && signinView && forgotView) {
    backSigninBtn.addEventListener('click', function () {
      forgotView.classList.add('hidden');
      signinView.classList.remove('hidden');
    });
  }

  if (forgotForm) {
    forgotForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (forgotError) forgotError.classList.add('hidden');
      if (forgotSuccess) forgotSuccess.classList.add('hidden');

      const resetVal = (resetEmailInput ? resetEmailInput.value : '').trim();
      if (!resetVal || !resetVal.includes('@')) {
        if (forgotError && forgotErrorText) {
          forgotErrorText.textContent = 'Enter a valid email address to receive reset instructions.';
          forgotError.classList.remove('hidden');
        }
        return;
      }

      if (forgotSentEmail && forgotSuccess) {
        forgotSentEmail.textContent = resetVal;
        forgotSuccess.classList.remove('hidden');
      }
    });
  }

  if (openSupportBtn && supportModal) {
    openSupportBtn.addEventListener('click', function () {
      supportModal.classList.remove('hidden');
    });
  }

  if (closeSupportBtn && supportModal) {
    closeSupportBtn.addEventListener('click', function () {
      supportModal.classList.add('hidden');
    });
  }

  if (supportModal) {
    supportModal.addEventListener('click', function (e) {
      if (e.target === supportModal) supportModal.classList.add('hidden');
    });
  }
})();
