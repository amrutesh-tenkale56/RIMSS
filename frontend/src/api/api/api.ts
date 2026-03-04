import axios from "axios";
import { API_URL } from "../types/constants";

export const fetchApiHealthApi = async (): Promise<string> => {
  const { data } = await axios.get<string>(API_URL);
  return data;
};
