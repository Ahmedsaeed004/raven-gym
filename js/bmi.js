function calcBMI() {
  const h = parseFloat(document.getElementById('height').value);
  const w = parseFloat(document.getElementById('weight').value);
  const isEn = document.body.classList.contains('en-mode');

  if (!h || !w || h < 100 || h > 250 || w < 30 || w > 300) {
    alert(isEn ? 'Please enter a valid height and weight.' : 'ادخل طول ووزن صحيح.');
    return;
  }

  const bmi     = w / ((h / 100) ** 2);
  const rounded = Math.round(bmi * 10) / 10;

  let cat, color, pct, advice;

  if (bmi < 18.5) {
    cat    = isEn ? 'Underweight'    : 'نقص في الوزن';
    color  = '#6BB5E8'; pct = 15;
    advice = isEn
      ? 'You need to increase calorie intake. Our coaches at Raven Gym can build a personalised gain plan for you.'
      : 'وزنك أقل من المثالي. مدربينا في Raven Gym هيساعدوك تبني خطة تضخيم مناسبة.';
  } else if (bmi < 25) {
    cat    = isEn ? 'Healthy Weight' : 'وزن مثالي';
    color  = '#6BB86B'; pct = 45;
    advice = isEn
      ? 'Great shape! Keep it up with our training programs at Raven Gym.'
      : 'أنت في وزن ممتاز! واصل مع برامج التدريب في Raven Gym.';
  } else if (bmi < 30) {
    cat    = isEn ? 'Overweight'     : 'زيادة في الوزن';
    color  = '#E8C96B'; pct = 68;
    advice = isEn
      ? 'A bit above ideal. Our diet and training plans can get you to your goal.'
      : 'وزنك فوق المثالي قليلاً. برامجنا الغذائية والتدريبية هتوصلك للهدف.';
  } else {
    cat    = isEn ? 'Obese'          : 'سمنة';
    color  = '#E86B6B'; pct = 88;
    advice = isEn
      ? 'We recommend our VIP plan — personal trainer + weekly diet program.'
      : 'نوصيك بباقة VIP — مدرب شخصي + برنامج غذائي أسبوعي.';
  }

  document.getElementById('bmi-num').textContent  = rounded;
  document.getElementById('bmi-cat').textContent  = cat;
  document.getElementById('bmi-bar').style.width  = pct + '%';
  document.getElementById('bmi-bar').style.background = color;
  document.getElementById('bmi-advice').textContent   = advice;
  document.getElementById('bmi-result').classList.add('show');
}
