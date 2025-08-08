import { listarcomidaa, inserircomidaa} from './comidaaRepository.js'

import express from 'express'
const api = express();
api.use(express.json());


api.get('/comidaa', async (req, resp) => {
  let registros = await listarcomidaa();
  resp.send(registros);
})

api.post('/comidaa', async (req, resp) => {
  let novacomidaa = req.body;
  
  let id = await inserircomidaa(novacomidaa);
  
  resp.send({
    novoId: id
  })
})

api.listen(5010, () => console.log('..: API subiu com sucesso'))