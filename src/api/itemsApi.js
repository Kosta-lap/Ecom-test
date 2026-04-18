const URL = "http://localhost:3001/items";

const headers = {
  "Content-Type": "application/json",
};

const itemsApi = {
  getItems: (page = 1, pageSize = 12, query = "") => {
    return fetch(`${URL}?title:contains=${encodeURIComponent(query)}&_page=${page}&_per_page=${pageSize}`).then((response) => {
      return response.json();
    });
  },
};

export default itemsApi;
