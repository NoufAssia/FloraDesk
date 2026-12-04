async function villeCoordonnees(city){
    try{

        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);

        if(!response.ok)
        {
            throw new Error(`Geocoding api request fail ${response.status}`);
        }
        const data =  await response.json();
        console.log(data.results.length);
        if (data.results[0] ===  undefined)
        {
            throw new Error("Ville introuvable");
        }
        else
            return data.results[0];

    }
    catch(error){
        console.log("geo coordonee error",error )
        throw (error)
    }
}

async function coordonneesMeteo(latitude, longitude){
    try{
         const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,dew_point_2m,cloud_cover,pressure_msl,wind_speed_10m,precipitation,weather_code&daily=precipitation_probability_max&forecast_days=1&timezone=auto`);

            if(!response.ok){
                throw new Error(`city meteo fail ${response.status}`)
            }
            const data =  await response.json();
            return data;
        }
        catch(error){
            console.log("meteo error", error)
            throw (error);
        }
}


export async function cityMeteo(city){
    const fetchOne = await villeCoordonnees(city);
    if(!fetchOne)
    {
        return false;
    }
    const fetchTwo = await coordonneesMeteo(fetchOne.latitude, fetchOne.longitude);
    if(!fetchTwo)
    {
        return false;
    }
    return fetchTwo;
}

