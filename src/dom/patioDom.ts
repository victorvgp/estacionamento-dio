import { Veiculo } from "../models/Veiculo";
import { ler, salvar } from "../services/patioService";
import { calcTempo } from "../utils/calcTempo";

const $ = (query: string): HTMLInputElement | null => document.querySelector(query);

function criarLinha(veiculo: Veiculo): HTMLTableRowElement {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${veiculo.nome}</td>
    <td>${veiculo.placa}</td>
    <td>${new Date(veiculo.entrada).toLocaleString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    })}</td>
    <td>
      <button class="delete" data-placa="${veiculo.placa}">X</button>
    </td>
  `;
  row.querySelector(".delete")?.addEventListener("click", () => remover(veiculo.placa));
  return row;
}

export function adicionar(veiculo: Veiculo, persistir = false): void {
  $("#patio")?.appendChild(criarLinha(veiculo));
  if (persistir) salvar([...ler(), veiculo]);
}

export function remover(placa: string): void {
  const veiculo = ler().find((v) => v.placa === placa);
  if (!veiculo) return;
  const tempo = calcTempo(new Date().getTime() - new Date(veiculo.entrada).getTime());
  if (!confirm(`O veículo ${veiculo.nome} permaneceu por ${tempo}. Deseja encerrar?`)) return;
  salvar(ler().filter((v) => v.placa !== placa));
  render();
}

export function render(): void {
  $("#patio")!.innerHTML = "";
  ler().forEach((veiculo) => adicionar(veiculo));
}
