const form = document.getElementById('request');
const visitor = document.getElementById('name');
const phone = document.getElementById('phone');
const statusText = document.getElementById('status');
const button = form.querySelector('button');

form.oninput = function ()
{
  visitor.setCustomValidity('');
  phone.setCustomValidity('');
  statusText.textContent = '';
  button.textContent = 'Отправить заявку';
};

form.onsubmit = function (event)
{
  event.preventDefault();
  const number = phone.value.replace(/[\s()-]/g, '');

  if (!visitor.value.trim())
  {
    visitor.setCustomValidity('Введите ваше имя.');
  }
  if (!/^(\+7|7|8)?\d{10}$/.test(number))
  {
    phone.setCustomValidity('Введите номер из 10 цифр или 11 цифр с 7 или 8 в начале.');
  }
  if (form.reportValidity())
  {
    button.textContent = 'Готово';
    statusText.textContent = 'Данные заполнены верно.';
  }
};

