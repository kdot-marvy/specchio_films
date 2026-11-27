async function getConfig() {
  const response = await fetch('../config.json');

  if (!response.ok) {
    throw new Error('Unable to load config.json');
  }

  return await response.json();
}