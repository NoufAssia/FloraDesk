async function villeCoordonnees(city){
    try{

        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);

        if(!response.ok)
        {
            throw new Error(`Service indisponible ${response.status}`);
        }
        const data =  await response.json();
        if (!data.results)
        {
            throw new Error("Ville introuvable");
        }
        else
            return data.results[0];

    }
    catch(error){
        console.log(error);
        if(error instanceof TypeError){
            throw new Error("Erreur réseau");
        }
        throw error;
    }
}

async function coordonneesMeteo(latitude, longitude){
    try{
         const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,dew_point_2m,cloud_cover,pressure_msl,wind_speed_10m,precipitation,weather_code&daily=precipitation_probability_max&forecast_days=1&timezone=auto`);

            if(!response.ok){
                throw new Error(`Service indisponible ${response.status}`)
            }
            const data =  await response.json();
            return data;
        }
        catch(error){
            console.log(error);
            if(error instanceof TypeError){
            throw new Error("Erreur réseau");
        }
            throw (error);
        }
}


export async function cityMeteo(city){
    const fetchOne = await villeCoordonnees(city);
    const fetchTwo = await coordonneesMeteo(fetchOne.latitude, fetchOne.longitude);
    return fetchTwo;
}


