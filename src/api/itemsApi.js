const URL = "http://localhost:3001/items";

const headers = {
  "Content-Type": "application/json",
};

const itemsApi = {
  getAll: () => {
    return fetch(URL).then((response) => response.json());
  },
};

export default itemsApi;
