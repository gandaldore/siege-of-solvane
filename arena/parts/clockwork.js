/* packed script, see tools/parts/scripts.mjs */
(async () => {
  const name = "parts/clockwork.js";
  let code;
  try {
    const answer = await fetch(name + '.gz?8b80706d');
    if (!answer.ok) throw new Error(name + ' did not load: ' + answer.status);
    code = await new Response(answer.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  } catch (error) {
    document.querySelector('script[src^="' + name + '"]')?.onerror?.(error);
    throw error;
  }
  await import(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
})();
