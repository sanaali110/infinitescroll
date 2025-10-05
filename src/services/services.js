const recepieURL = 'https://dummyjson.com/recipes'

export const fetchRecepieApi = async ({ limit, skip }) => {
    const url = `${recepieURL}?limit=${limit}&skip=${skip}`
    try {
        const res = await fetch(url)
        const data = await res.json()
        return data
    } catch (error) {
        console.log(error);
    }
};