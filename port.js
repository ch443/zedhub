// Tab navigation
    function selectTab(tab) {
      document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
      document.getElementById(tab).classList.add('active');
      document.querySelectorAll('nav button').forEach(btn => btn.classList.remove('active'));
      if(document.getElementById('tab-'+tab)) document.getElementById('tab-'+tab).classList.add('active');
    }

    // Settings menu logic
    const settingsBtn = document.getElementById('settingsBtn');
    const menu = document.getElementById('settingsMenu');
    settingsBtn.addEventListener('click', function(e) {
      menu.classList.toggle('open');
      e.stopPropagation();
    });
    function toggleMenu(open) {
      if(typeof open==='boolean'){
        if(open) menu.classList.add('open');
        else menu.classList.remove('open');
      } else menu.classList.toggle('open');
    }
    document.addEventListener('click', e=>{menu.classList.remove('open');});

    // Theme logic
    let theme = localStorage.getItem('theme') || 'light';
    setTheme(theme);
    function setTheme(t) {
      document.body.setAttribute('data-theme', t==='dark'?'dark':'light');
      theme = t;
      localStorage.setItem('theme',t);
      document.getElementById('theme-light').classList.toggle('active', t==='light');
      document.getElementById('theme-dark').classList.toggle('active', t==='dark');
    }
    // Contact form
    function handleContact(e) {
      e.preventDefault();
      let btn = e.target.querySelector('button[type=submit]')
      let msg = document.getElementById('contactMsg');
      btn.disabled = true;
      msg.textContent = "Sending...";
      msg.className = "support-msg";
      setTimeout(()=>{
        msg.textContent = "Message sent! I'll reply soon.";
        msg.className = "support-msg success-msg"
        btn.disabled = false;
        e.target.reset();
      },1000);
      // Wire up to real API/email provider in production
    }
    // Tab route on load hash
    window.addEventListener('hashchange', ()=>{
      let tab = location.hash.replace('#','');
      if(tab && document.getElementById(tab)) selectTab(tab);
    });
    // On page load set tab (optional)
    if(location.hash && document.getElementById(location.hash.replace('#',''))) {
      selectTab(location.hash.replace('#',''));
    }
    // Save theme on first load
    document.getElementById('theme-light').classList.toggle('active', theme==='light');
    document.getElementById('theme-dark').classList.toggle('active', theme==='dark');
    function handleContact(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  fetch('/send-email', {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    alert(data.message); // Display success/error notification
  })
  .catch(error => {
    alert('There was an error sending the email.');
  });
}
function handleContact(event) {
  event.preventDefault(); // Stop default form submit
  const formData = new FormData(event.target);

  fetch('http://localhost:5000/send-email', {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    alert(data.message); // Show success or error message
  })
  .catch(error => {
    alert('There was an error sending the email.');
    console.error(error);
  });
}