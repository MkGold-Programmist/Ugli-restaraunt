import axios from "axios";
import { productsUrl } from "./source";
export default async function getData() {
  return (await axios.get(productsUrl)).data;
}
export async function getProduct(id) {
  return (await axios.get(productsUrl + "/" + encodeURIComponent(id))).data;
}
export const money = (value) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 2,
  }).format(value);

