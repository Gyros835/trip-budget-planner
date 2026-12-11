export default async function handler(req, res) {
    try {
        const params = new URLSearchParams(req.query);

        const response = await fetch(
            `https://api.restcountries.com/countries/v5?${params}`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.REST_COUNTRIES_API_KEY}`
                }
            }
        );

        const data = await response.json();

        return res.status(response.status).json(data);
    } catch (error) {
        return res.status(500).json({
            error: "Nie udało się pobrać danych o krajach"
        });
    }
}