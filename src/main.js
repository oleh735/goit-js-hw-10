import { PREP_TIME } from './js/menu';

const form = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

const makeOrder = ({ delay, shouldResolve }) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
};

const addOrderRow = drink => {
  const newOrder = document.createElement('li');
  newOrder.classList.add('row-pending');
  newOrder.textContent = `${drink} у роботі…`;
  orderLog.append(newOrder);
  return newOrder;
};

form.addEventListener('submit', event => {
  event.preventDefault();

  const formdata = new FormData(event.currentTarget);
  const drinkName = formdata.get('drink');
  const drinkState = formdata.get('state');
  const drinkDelay = PREP_TIME[drinkName];
  const row = addOrderRow(drinkName);

  const shouldResolve = drinkState === 'fulfilled' ? true : false;
  makeOrder({ delay: drinkDelay, shouldResolve })
    .then(delay => {
      row.classList.remove('row-pending');
      row.classList.add('row-ok');
      row.textContent = `✅ ${drinkName} · готове · ${delay} ms`;
    })
    .catch(delay => {
      row.classList.remove('row-pending');
      row.classList.add('row-err');
      row.textContent = `❌ ${drinkName} · скасовано · ${delay} ms`;
    })
    .finally(() => {
      row.append(` · ${new Date().toLocaleTimeString('uk-UA')}`);
    });
});
