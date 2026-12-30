/**
 * Canal servidor a servidor para o portal da SELIM. A chave fica nas
 * propriedades do projeto e no servidor. A interface do GitHub continua
 * usando google.script.run e as mesmas funções de ficha.
 */
function doPost(event) {
  const json = result => ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
  try {
    const body = event?.postData?.contents;
    if (!body || body.length > 256000) return json({ error: 'Requisição inválida.' });
    const request = JSON.parse(body);
    const key = PropertiesService.getScriptProperties().getProperty('SELIM_PORTAL_HOSPITALAR_KEY');
    if (!key || !/^[0-9a-f]{64}$/.test(request?.key || '') || request.key !== key) {
      return json({ error: 'Acesso não permitido.' });
    }
    if (request.method === 'getDadosSalvos' && Array.isArray(request.args) && request.args.length === 3) {
      return json(getDadosSalvos(...request.args));
    }
    if (request.method === 'salvarTudo' && Array.isArray(request.args) && request.args.length === 1) {
      return json(salvarTudo(request.args[0]));
    }
    return json({ error: 'Operação não permitida.' });
  } catch (error) {
    return json({ error: 'Não foi possível concluir a operação no Hospitalar.' });
  }
}
