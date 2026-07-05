
const BASE_URL = 'https://demohotelsapi.pythonanywhere.com/hotels/';

export const hotelService = {
    getAll: async (params = {}) => {
        const queryString = new URLSearchParams();
        for (const key in params) {
            if (params[key] !== '' && params[key] !== null && params[key] !== undefined) {
                queryString.append(key, params[key]);
            }
        }

        const response = await fetch(`${BASE_URL}?${queryString.toString()}`);
        if (!response.ok) throw new Error('Failed to fetch hotels');
        return await response.json();
    },

    getOne: async (id) => {
        const response = await fetch(`${BASE_URL}${id}/`);
        if (!response.ok) throw new Error(`Hotel ${id} not found`);
        return await response.json();
    }
};