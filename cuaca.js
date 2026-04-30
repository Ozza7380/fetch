//konfigurasi
const API_KEY = `b4cbd9bc46a809ac363bcf6136c7d08b`
const DEFAULT_CITY = `Jakarta`

//helper
function formatDate(timestamp) {
    return new Date(timestamp * 1000).toLocaleString('id-ID')
}

function printWeather(city, weather) {
    console.log(city, weather)
    console.log(`=================================`)
    console.log(`Kota       : ${city}`)
    console.log(`Tanggal    : ${formatDate(weather.dt)}`)
    console.log(`-------------------------------`)
    console.log(`Suhu       : ${weather.main.temp}*C`)
    console.log(`Kelembaban : ${weather.main.humidity}%`)
    console.log(`Suhu terasa: ${weather.main.feels_like}*C`)
    console.log(`Cuaca      : ${weather.weather[0].description}`)
    console.log(`=================================`)
}

//core function
async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=Sragen&appid=b4cbd9bc46a809ac363bcf6136c7d08b&units=metric&lang=id`

    try {
        const response = await fetch(url)

        // validasi HTTP status
        if (!response.ok) {
            if (response.status === 404){
                 throw new Error(`Kota "${city}" tidak ditemukan`)
            }
             if (response.status === 401) {
                throw new Error(`API key tidak valid`);    
            }
            throw new Error(`HTTP Eror: ${response.status}`);
        }
        const data = await response.json();

        //validasii struktur data
        if (!data.list || data.list.length === 0) {
        throw new Error(`Data cuaca tidak tersedia`);
        }
        const weather = data.list[0]

        printWeather(city, weather)
    } catch (error) {
        console.log(`Eror:`, error.message)
    }
}

//entry point
const city = process.argv[2] || DEFAULT_CITY
getWeather(city)