import api from "./config";
import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

test("fetches announcements", async () => {
  mockedAxios.get.mockResolvedValue({ data: [{ title: "Test" }] });

  const response = await api.get("/announcement");
  expect(response.data[0].title).toBe("Test");
});
