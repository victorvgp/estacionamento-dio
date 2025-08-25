import { Veiculo } from "../models/Veiculo";

const STORAGE_KEY = "patio";

export function ler(): Veiculo[] {
  return localStorage.getItem(STORAGE_KEY) ? (JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Veiculo[]) : [];
}

export function salvar(veiculos: Veiculo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(veiculos));
}
