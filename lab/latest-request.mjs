export function createLatestRequest(load, render) {
  let generation = 0;
  return async function request(query) {
    const current = ++generation;
    render({status:'loading', query});
    try {
      const data = await load(query);
      if (current === generation) render({status:'success', query, data});
    } catch (error) {
      if (current === generation) render({status:'error', query, message: String(error)});
    }
  };
}
