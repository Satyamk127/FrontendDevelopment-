 //Google Sheet connect code
  var scriptURL = "https://script.google.com/macros/s/AKfycbzblK_lABiqVyxE9GnZrYEtU-yFhqUuoCoV4b_PUptik2LoqkHxp3yZbBwhk4y8Ou16/exec";
  var form = document.forms['google-sheet'];
  form.addEventListener('submit', e => {
  e.preventDefault()
  fetch(scriptURL, { method: 'POST', body: new FormData(form)})
    .then(response => alert("Thanks for Contacting us..! We Will Contact You Soon..."))
    .catch(error => console.error('Error!', error.message))
  });