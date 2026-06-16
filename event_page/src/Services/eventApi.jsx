import axios from "axios";

const API_URL = "https://brillon-tasks.onrender.com/api/events";

export const getEvents = async () => {
    try {
        const response = await axios.get(API_URL);

        // API lo data unte adhi use chesthadhi
        if (response.data && response.data.length > 0) {
            return response.data;
        }

    } catch (error) {
        console.log("API Error:", error);
    }

    // API work avvakapothe fallback data
    return [
        {
            _id: 1,
            name: "React JS Workshop",
            date: "15 June 2026",
            image:
                "https://images.unsplash.com/photo-1633356122544-f134324a6cee"
        },
        {
            _id: 2,
            name: "AI & Machine Learning",
            date: "20 June 2026",
            image:
                "https://images.unsplash.com/photo-1677442136019-21780ecad995"
        },
        {
            _id: 3,
            name: "Full Stack Development",
            date: "25 June 2026",
            image:
                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
        },
        {
            _id: 4,
            name: "VLSI",
            date: "28 June 2026",
            image:
                "https://images.unsplash.com/photo-1518770660439-4636190af475"
        }
    ];
};