import { conection } from "./conection.js"


export async function listarcomidaa() {
  const comando = `
    SELECT * 
      FROM comidaa
  `
  let [registros] = await conection.query(comando);
  return registros;
}

export async function inserircomidaa(novacomidaa) {
  const comando = `
    INSERT INTO comidaa (nm_lugar, nm_comida, nm_marca)
               values (?, ?, ?)
  `

  let [info] = await conection.query(comando, [novacomidaa.nm_lugar, novacomidaa.nm_comida, novacomidaa.nm_marca]);
  return info.insertId;
}