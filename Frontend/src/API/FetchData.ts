import api from "./config";

export const fetchAllAnnouncements = async () => {
  try {
    const response = await api.get("/announcement");
    if (response.status === 200) {
      return response;
    }
  } catch (err) {
    console.log(err);
    throw err;
  }
};

export const fetchAllQuizzes = async () => {
  try {
    const response = await api.get("/quiz");
    if (response.status === 200) {
      return response;
    }
  } catch (err) {
    console.log(err);
    throw err;
  }
};

export const login = async () => {
  try {
    const response = await api.post("/login", {
      email: "Test@test.com",
      password: "123",
    });
    if (response.status === 200) return response;
  } catch (err) {
    console.log(err);
    throw err;
  }
};
