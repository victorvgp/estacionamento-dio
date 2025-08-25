import { adicionar, render } from "./dom/patioDom";
import { Veiculo } from "./models/Veiculo";

(function () {
  const $ = (query: string): HTMLInputElement | null => document.querySelector(query);

  $("#cadastrar")?.addEventListener("click", () => {
    const nome = $("#nome")?.value;
    const placa = $("#placa")?.value;

    if (!nome || !placa) {
      alert(`Preencha os campos para cadastrar o veículo: ${!nome ? "Nome" : ""} ${!placa ? "Placa" : ""}`);
      return;
    }
    adicionar({ nome, placa, entrada: new Date().toISOString() }, true);
  });

  render();
})();
