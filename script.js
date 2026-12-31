function perPerson(bill, tip, people) { return bill * (1 + tip / 100) / people; }
document.getElementById('go').onclick = () => {
  const v = (id) => Number(document.getElementById(id).value);
  document.getElementById('out').textContent =
    v('bill') > 0 && v('people') >= 1
      ? `Ар бирине: ${perPerson(v('bill'), v('tip'), v('people')).toFixed(2)} сом`
      : 'Туура маани киргизиңиз';
};
