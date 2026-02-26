async function getWeather() {
  const response = await fetch('https://tarotapi.dev/api/v1/cards/courts');
  const data = await response.json();
  console.log(data);
  document.querySelector("h1").textContent = data.message
}

const button = document.querySelector('button');

button.addEventListener('click', function() {
 getWeather()
  console.log('Button clicked!');
});