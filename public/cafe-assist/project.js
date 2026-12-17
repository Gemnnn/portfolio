(() => {
  const root = document.getElementById('root');
  const policyPath = '/cafe-assist/privacy/';

  function addPolicyLink() {
    const title = [...root.querySelectorAll('#projects .project-box > h3')]
      .find(heading => heading.textContent.trim() === 'Starbucks Shelf Life Tracker App');
    if (!title) return;

    const card = title.parentElement;
    const github = card.querySelector(':scope > a[href^="https://github.com/"]');
    if (!github || card.querySelector(`a[href="${policyPath}"]`)) return;

    const policy = github.cloneNode(false);
    policy.href = policyPath;
    policy.textContent = 'Privacy Policy ↗';

    const actions = document.createElement('div');
    actions.className = 'cafe-assist-actions';
    github.before(actions);
    actions.append(github, policy);
  }

  // React can mount the projects section after load or recreate it on navigation.
  new MutationObserver(addPolicyLink).observe(root, { childList: true, subtree: true });
  addPolicyLink();
})();
