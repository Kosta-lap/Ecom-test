const URL = "http://localhost:3001/items";

const headers = {
  "Content-Type": "application/json",
};

const itemsApi = {
  getAll: () => {
    return fetch(URL).then((response) => response.json());
  },
  getByTitle: (title) => {
    return fetch(`${URL}?title:contains=${encodeURIComponent(title)}`).then((response) => {
      return response.json();
    });
  },
};

export default itemsApi;
