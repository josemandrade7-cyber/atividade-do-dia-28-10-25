
const map = L.map("map").setView([-23.5505, -46.6333], 12);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors",
}).addTo(map);

async function mostrarClima(lat, lon, localNome) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=pt_br`;
  try {
    const resposta = await fetch(url);
    const dados = await resposta.json();
    const clima = dados.weather[0].description;
    const temp = dados.main.temp;
    alert(`☁️ Clima em ${localNome}: ${clima}, 🌡️ ${temp}°C`);
  } catch (erro) {
    console.error("Erro ao buscar clima:", erro);
  }
}
const locais = [
  {
    nome: "Parque Ibirapuera",
    coords: [-23.5874, -46.6576],
    info: "Um dos parques mais famosos de São Paulo.",
  },
  {
    nome: "Museu do Ipiranga",
    coords: [-23.5855, -46.6096],
    info: "Museu histórico brasileiro.",
  },
  {
    nome: "Mercadão Municipal",
    coords: [-23.5412, -46.6296],
    info: "Famoso pelos sanduíches de mortadela!",
  },
];
locais.forEach((local) => {
  const marcador = L.marker(local.coords).addTo(map);
  marcador.bindPopup(
    `<b>${local.nome}</b><br>${local.info}<br><button onclick="mostrarClima(${local.coords[0]}, ${local.coords[1]}, '${local.nome}')">Ver Clima</button>`
  );
});
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;

      const marcadorUsuario = L.marker([latitude, longitude])
        .addTo(map)
        .bindPopup("<b>Você está aqui!</b>")
        .openPopup();

      map.setView([latitude, longitude], 13);
      mostrarClima(latitude, longitude, "sua localização");
    },
    () => {
      alert("Não foi possível obter sua localização.");
    }
  );
} else {
  alert("Geolocalização não suportada pelo navegador.");
}
