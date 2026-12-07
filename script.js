// AUTO STUDIO — интерактивность. Сервер не используется.
'use strict';
const services = {
  polish: { name: 'Полировка кузова', price: 15000 },
  ceramic: { name: 'Керамическая защита', price: 30000 },
  interior: { name: 'Химчистка салона', price: 11000 },
  film: { name: 'Защитная плёнка', price: 20000 }
};
const carClass = document.querySelector('#car-class');
const checks = [...document.querySelectorAll('.calculator input[type="checkbox"]')];
const total = document.querySelector('#total');
const request = document.querySelector('#request');
const currency = new Intl.NumberFormat('ru-RU', {style:'currency',currency:'RUB',maximumFractionDigits:0});
function selectedServices(){ return checks.filter(item => item.checked).map(item => services[item.value]); }
function calculate(){
  const sum = selectedServices().reduce((acc,item) => acc + item.price,0);
  const result = Math.round(sum * Number(carClass.value));
  total.textContent = currency.format(result);
  return result;
}
carClass.addEventListener('change',calculate);
checks.forEach(item => item.addEventListener('change',calculate));
calculate();
// Стрелки в карточках услуг выбирают соответствующую услугу.
document.querySelectorAll('[data-service]').forEach(button => {
  button.addEventListener('click', () => {
    const checkbox = checks.find(item => item.value === button.dataset.service);
    if(checkbox) checkbox.checked = true;
    calculate();
    document.querySelector('#calculator').scrollIntoView();
    carClass.focus({preventScroll:true});
  });
});
document.querySelector('#use-estimate').addEventListener('click', () => {
  const names = selectedServices().map(item => item.name).join(', ');
  if(!names){ checks[0].focus(); return; }
  request.value = `${names}\nКласс: ${carClass.selectedOptions[0].textContent}\nОриентир: ${currency.format(calculate())}`;
  document.querySelector('#booking').scrollIntoView();
  document.querySelector('#name').focus({preventScroll:true});
});
// Мобильное меню.
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav-links');
function closeMenu(){ nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Открыть меню'); }
menu.addEventListener('click', () => {
  if(nav.classList.contains('open')) closeMenu();
  else { nav.classList.add('open'); menu.setAttribute('aria-expanded','true'); menu.setAttribute('aria-label','Закрыть меню'); }
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event => { if(event.key==='Escape' && nav.classList.contains('open')){closeMenu();menu.focus();} });
// Демонстрационная форма: никакие данные не отправляются и не сохраняются.
const form = document.querySelector('#booking-form');
const status = document.querySelector('#form-status');
form.addEventListener('submit',event => {
  event.preventDefault();
  status.hidden = false;
  status.textContent = 'Проверка успешна! Это демонстрация: заявка не отправлена, данные не сохранены.';
  form.reset();
});
form.addEventListener('input',()=>{status.hidden=true;});
// Если внешняя фотография недоступна, остаётся запасное оформление.
document.querySelectorAll('.remote-photo').forEach(img => {
  const fallback = () => img.classList.add('failed');
  img.addEventListener('error',fallback);
  if(img.complete && !img.naturalWidth) fallback();
});
