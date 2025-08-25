export function calcTempo(milissegundos: number): string {
  const minutos = Math.floor(milissegundos / 60000);
  const segundos = Math.floor((milissegundos % 60000) / 1000);
  return `${minutos}m e ${segundos}s`;
}
